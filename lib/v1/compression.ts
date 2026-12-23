/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { gzipSync, strToU8 } from 'fflate';
import {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';

/*
 * Module types
 */

/**
 * Request-body compression options.
 *
 * Compression lives here, in the SDK's transport, so that every consumer of the
 * client — the web app, the mobile app, the RTK Query integration, a script —
 * inherits it without knowing it exists. Nothing above this layer sees a
 * compressed byte.
 */
export type CompressionOptions = {
  /**
   * Compress JSON request bodies whose UTF-8 encoding is at least this many
   * bytes. Below it the gzip header and the CPU cost more than they save.
   */
  threshold?: number;
};

/*
 * Module variables
 */

/**
 * Default minimum body size, in UTF-8 bytes, before a request body is gzipped.
 *
 * A gzip member costs ~18 bytes of framing plus the deflate block overhead, and
 * JSON under a kilobyte rarely compresses below two-thirds of its size, so the
 * saving only turns positive around here.
 */
export const DEFAULT_COMPRESSION_THRESHOLD = 1024;

/**
 * The only request encoding the SDK emits.
 *
 * gzip rather than brotli or deflate: it is the one encoding every server-side
 * runtime the API runs on (Node, the Lambda adapter) decodes natively, and the
 * one fflate produces synchronously in a bundle small enough for the mobile
 * runtime.
 */
export const COMPRESSION_ENCODING = 'gzip';

const CONTENT_ENCODING_HEADER = 'Content-Encoding';

const CONTENT_TYPE_HEADER = 'Content-Type';

/*
 * Module
 */

/**
 * Whether `data` is a body that axios would JSON-serialize itself.
 *
 * Anything axios treats as already-encoded (strings, FormData, URLSearchParams,
 * ArrayBuffer/typed arrays, Blob, streams) is left alone: those bodies carry
 * their own content type and are not JSON — and multipart uploads in
 * particular are mostly incompressible file bytes.
 *
 * @param data - The request body as the caller set it
 * @returns True when the body is a plain object or array
 */
export const isJsonBody = (data: unknown): data is Record<string, unknown> | unknown[] => {
  if (data === null || typeof data !== 'object') {
    return false;
  }

  if (Array.isArray(data)) {
    return true;
  }

  if (ArrayBuffer.isView(data) || data instanceof ArrayBuffer) {
    return false;
  }

  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    return false;
  }

  if (typeof URLSearchParams !== 'undefined' && data instanceof URLSearchParams) {
    return false;
  }

  if (typeof Blob !== 'undefined' && data instanceof Blob) {
    return false;
  }

  const prototype = Object.getPrototypeOf(data) as unknown;

  return prototype === Object.prototype || prototype === null;
};

/**
 * Serializes and gzips a JSON body when it is large enough to be worth it.
 *
 * Returns an ArrayBuffer rather than the Uint8Array fflate produces because
 * that is the one binary body shape every axios adapter forwards verbatim:
 * XHR sends it as-is, the Node adapter wraps it in a Buffer, and the mobile
 * runtime's XMLHttpRequest shim base64-encodes it for the native bridge.
 *
 * @param data - The JSON body
 * @param threshold - Minimum UTF-8 size, in bytes, before compressing
 * @returns The compressed body with its sizes, or null when the body is below the threshold
 */
export const compressJsonBody = (
  data: unknown,
  threshold: number = DEFAULT_COMPRESSION_THRESHOLD
): { body: ArrayBuffer; rawBytes: number; compressedBytes: number } | null => {
  const raw = strToU8(JSON.stringify(data));

  if (raw.length < threshold) {
    return null;
  }

  const compressed = gzipSync(raw);
  // A copy rather than `compressed.buffer`: fflate may hand back a view over a
  // larger scratch buffer, and sending that would leak trailing garbage.
  const body = compressed.buffer.slice(
    compressed.byteOffset,
    compressed.byteOffset + compressed.byteLength
  ) as ArrayBuffer;

  return {
    body,
    rawBytes: raw.length,
    compressedBytes: compressed.length,
  };
};

/**
 * Reads a header from an axios config regardless of whether `headers` is an
 * `AxiosHeaders` instance (interceptor time) or a plain object (a caller's
 * override).
 */
const readHeader = (config: InternalAxiosRequestConfig, name: string): unknown => {
  const headers = config.headers as unknown as {
    get?: (key: string) => unknown;
  } & Record<string, unknown>;

  if (typeof headers.get === 'function') {
    return headers.get(name);
  }

  return headers[name] ?? headers[name.toLowerCase()];
};

const writeHeader = (config: InternalAxiosRequestConfig, name: string, value: string): void => {
  const headers = config.headers as unknown as {
    set?: (key: string, value: string) => unknown;
  } & Record<string, unknown>;

  if (typeof headers.set === 'function') {
    headers.set(name, value);

    return;
  }

  headers[name] = value;
};

/**
 * The axios request interceptor: gzips a JSON body over the threshold and
 * labels it with `Content-Encoding: gzip`.
 *
 * Runs before axios's own `transformRequest`, which is what lets it replace the
 * object body with bytes: axios forwards an ArrayBuffer untouched and skips its
 * JSON serialization, so the wire body is exactly the gzip member built here.
 *
 * Responses need no counterpart. Every transport the SDK runs on negotiates and
 * decodes response compression itself — the browser, Node's http adapter,
 * URLSession and OkHttp on mobile — so long as nothing sets `Accept-Encoding`
 * by hand: browsers forbid it and OkHttp stops decoding transparently the
 * moment a caller supplies the header. That is why this module never touches it.
 *
 * @param options - Threshold override
 * @returns The interceptor
 */
export const createCompressionInterceptor = (
  options: CompressionOptions = {}
): (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig => {
  const threshold = options.threshold ?? DEFAULT_COMPRESSION_THRESHOLD;

  return (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    if (!isJsonBody(config.data)) {
      return config;
    }

    // A caller that already encoded the body knows better than we do.
    if (readHeader(config, CONTENT_ENCODING_HEADER)) {
      return config;
    }

    const compressed = compressJsonBody(config.data, threshold);

    if (!compressed) {
      return config;
    }

    config.data = compressed.body;
    writeHeader(config, CONTENT_TYPE_HEADER, 'application/json');
    writeHeader(config, CONTENT_ENCODING_HEADER, COMPRESSION_ENCODING);

    return config;
  };
};

/**
 * Installs transparent request-body compression on an axios instance.
 *
 * @param broker - The axios instance the client sends through
 * @param options - Pass `false` to opt out entirely, or a threshold override
 * @returns A function that removes the interceptor again
 */
export const installRequestCompression = (
  broker: AxiosInstance,
  options: CompressionOptions | false = {}
): () => void => {
  if (options === false) {
    return () => undefined;
  }

  const id = broker.interceptors.request.use(createCompressionInterceptor(options));

  return () => {
    broker.interceptors.request.eject(id);
  };
};
