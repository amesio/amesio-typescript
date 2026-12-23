/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import axios from 'axios';
import {
  type AxiosInstance,
  type AxiosProgressEvent,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import {
  type HttpMethod,
  type HttpPath,
  type Client,
  type HttpStatusCodeSuccess,
  type HttpStatusCodeFailure,
} from './client.ts';
import { type Request } from './types/request.ts';

/*
 * Module types
 */

/**
 * Base request type alias for all SDK commands.
 */
export type CommandRequest = Request;

/**
 * Headers sent with a request.
 */
export type RequestHeaders = Record<string, string>;

/**
 * Headers of a response, as the transport hands them over.
 */
export type ResponseHeaders = Record<string, unknown>;

/**
 * Configuration for a single field in a multipart form upload.
 */
export type MultipartFieldConfig = {
  name: string;
  isFile: boolean;
};

/**
 * How much of a request's body has gone out: `sent` bytes of `total`, or of an
 * unknown size (`total: null`) when the transport cannot tell it.
 */
export type UploadProgress = {
  sent: number;
  total: number | null;
};

/**
 * Options for constructing a Command including path, method, and input data.
 */
export type CommandOptions<Request extends CommandRequest> = {
  path: HttpPath;
  method: HttpMethod;
  input: CommandInput<Request>;
  contentType?: string;
  multipartFields?: MultipartFieldConfig[];
  /**
   * Host for this one command, overriding the client's own.
   *
   * Absent — the normal case — the request goes wherever the client was built
   * to point. Present, it wins for this request alone, which is how a subset of
   * routes reaches a different host without a second client: one broker, one
   * interceptor chain, one compression layer, one `X-User-Agent`.
   */
  endpoint?: string;
  /**
   * Send this host's cookies with this one command (CORS credentials).
   *
   * Absent — the normal case — the request is byte for byte what it was before.
   * Present, axios sends cookies on the xhr adapter and `credentials: 'include'`
   * on the fetch adapter, which only the routes that read a cookie should ask for.
   */
  withCredentials?: boolean;
  /**
   * Hear this one command's body going out.
   *
   * Absent — the normal case — the request is byte for byte what it was before.
   * Present, axios listens on the request it already sends (`xhr.upload` on the
   * xhr adapter): same URL, headers, credentials, timeout and abort, no second
   * transport. Bytes are counted after the client's request compression.
   */
  onUploadProgress?: (progress: UploadProgress) => void;
};

/**
 * Extracts the input type from a request definition. Every command also takes
 * per-request `headers` (an `Idempotency-Key`, say), whether or not its route
 * declares any.
 */
export type CommandInput<Request extends CommandRequest> = Request['Input'] & {
  headers?: RequestHeaders;
};

/**
 * Every part an input may hold, for the transport, which handles any command.
 */
type InputParts = {
  headers?: RequestHeaders;
  params?: Record<string, unknown>;
  query?: Record<string, unknown>;
  body?: unknown;
};

/**
 * The body of an error answer: `code` names the status (`TooManyRequests`,
 * `ServiceUnavailable`, ...), and `details.code`, when there, the specific
 * reason. A 5xx carries `code` alone.
 */
export type ApiErrorBody = {
  kind: 'error';
  code: string;
  message?: string;
  details?: {
    code?: string;
    [key: string]: unknown;
  };
};

/**
 * An error answer any route can give whether or not it declares that status:
 * a 429 from the rate limiter, a 503 while a dependency is down, a 500. Part of
 * every command's failure type, so handling the declared statuses alone does
 * not read as exhaustive.
 */
export type ApiErrorOutput = {
  statusCode: `4${number}` | `5${number}`;
  headers: ResponseHeaders;
  body: ApiErrorBody;
};

/**
 * Extracts the output type from a request definition based on success or
 * failure: a declared 2xx on success; a declared error status, or any error
 * answer, on failure.
 */
export type CommandOutput<Request extends CommandRequest, Options extends {
  success: boolean;
}> = Options extends {
  success: true;
}
  ? {
    success: true;
  } & Extract<Request['Output'], {
    statusCode: HttpStatusCodeSuccess;
  }>
  : {
    success: false;
  } & (Extract<Request['Output'], {
    statusCode: HttpStatusCodeFailure;
  }> | ApiErrorOutput);

/**
 * A request config that may carry the credential headers of its own `send`.
 */
type CredentialConfig = {
  amesioRequestCredential?: RequestHeaders;
};

/*
 * Module variables
 */

/**
 * The headers a credential travels in, lowercased. A request's own credential
 * replaces every one of them that the client set.
 */
const CREDENTIAL_HEADER_NAMES = new Set([
  'x-api-key',
  'authorization',
]);

/*
 * Module
 */

/**
 * The headers among `headers` that carry a credential, under any casing.
 *
 * @param headers - The headers to read
 * @returns Those named `X-API-Key` or `Authorization`
 */
const credentialHeadersIn = (headers: RequestHeaders): RequestHeaders => Object.fromEntries(Object.entries(headers)
  .filter(([name]) => CREDENTIAL_HEADER_NAMES.has(name.toLowerCase())));

/**
 * Applies a request's own credential once axios has merged the client's
 * headers with the command's into one case-insensitive set: it removes every
 * `X-API-Key` and `Authorization` there, whatever set them, then adds the
 * request's credential and the command's own credential headers, the
 * command's last. Done here rather than in the config's `headers`, because
 * axios merges those by exact name first, so a client header under another
 * casing could outlive the request's. The interceptor reads only the request
 * it is handed, so concurrent requests never see each other's credential.
 *
 * Installed by the client on its broker; a request that carries no credential
 * of its own passes through untouched.
 *
 * @param broker - The client's axios instance
 */
export const installRequestCredentials = (broker: AxiosInstance): void => {
  broker.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const carrier = config as InternalAxiosRequestConfig & CredentialConfig;
    const credentialHeaders = carrier.amesioRequestCredential;

    if (!credentialHeaders) {
      return config;
    }

    // Off the config before the request goes out, so an error that carries the
    // config holds the credential in its headers only.
    delete carrier.amesioRequestCredential;

    for (const name of CREDENTIAL_HEADER_NAMES) {
      config.headers.delete(name);
    }

    for (const [
      name,
      value,
    ] of Object.entries(credentialHeaders)) {
      config.headers.set(name, value);
    }

    return config;
  });
};

/**
 * Regex pattern for matching path parameter placeholders. The braces are escaped
 * so they are unambiguous literals: Hermes (React Native / Android) parses a bare
 * leading `{` as a quantifier and rejects the pattern at runtime, whereas V8/JSC
 * treat it as a literal. `\{ ... \}` is a literal in every engine.
 */
const pathParamsRe = /\{([a-zA-Z0-9]+)\}/g;

/**
 * Replaces path parameter placeholders with actual values.
 *
 * Each value is percent-encoded as one path segment: pasted raw, a `/` would add
 * a segment (and `..` climb to another route), a `?` would start the query and
 * a `#` the fragment, so a caller-supplied id could address a different
 * endpoint than the one this command names.
 *
 * @param path - The URL path template containing placeholder variables
 * @param params - Optional map of parameter names to their replacement values
 * @returns The path with all placeholders replaced by their corresponding values
 */
const compilePath = (path: string, params?: Record<string, unknown>): string => {
  if (!params) {
    return path;
  }

  return path.replace(pathParamsRe, (match, key) => encodeURIComponent(String(params[key])));
};

/**
 * Constructs a FormData instance from a body object and field configuration.
 *
 * @param body - The request body object containing field values
 * @param fields - Configuration array describing which fields are file uploads
 * @returns A FormData instance populated with the body fields
 */
const buildFormData = (
  body: Record<string, any>,
  fields: MultipartFieldConfig[]
): FormData => {
  const formData = new FormData();
  const fieldMap = new Map(fields.map((f) => [f.name, f]));

  for (const [key, value] of Object.entries(body)) {
    if (value === undefined || value === null) {
      continue;
    }

    const config = fieldMap.get(key);

    if (config?.isFile && typeof value === 'object' && 'buffer' in value) {
      // A Node.js Buffer is a Uint8Array, so ArrayBuffer.isView takes it
      // without naming Buffer, which Deno and browsers do not have.
      const fileValue = value as { buffer: ArrayBufferView | Blob | ArrayBuffer; filename?: string; mimeType?: string };
      let blob: Blob;

      if (fileValue.buffer instanceof Blob) {
        blob = fileValue.buffer;
      } else if (fileValue.buffer instanceof ArrayBuffer) {
        blob = new Blob([fileValue.buffer], { type: fileValue.mimeType });
      } else if (ArrayBuffer.isView(fileValue.buffer)) {
        const { buffer, byteOffset, byteLength } = fileValue.buffer;
        const bytes = new Uint8Array(byteLength);

        bytes.set(new Uint8Array(buffer, byteOffset, byteLength));
        blob = new Blob([bytes], { type: fileValue.mimeType });
      } else {
        blob = new Blob([fileValue.buffer as any], { type: fileValue.mimeType });
      }

      formData.append(key, blob, fileValue.filename || key);
    } else {
      formData.append(key, String(value));
    }
  }

  return formData;
};

/**
 * Encapsulates an API request with typed input, output, and HTTP transport logic.
 */
export class Command<
  Request extends CommandRequest,
  OutputSuccess = CommandOutput<Request, {
    success: true;
  }>,
  OutputFailure = CommandOutput<Request, {
    success: false;
  }>
> {

  /**
   * Command input containing headers, params, query, and body.
   */
  input: CommandInput<Request>;

  /**
   * API endpoint path pattern with parameter placeholders.
   */
  path: HttpPath;

  /**
   * HTTP method for this command.
   */
  method: HttpMethod;

  /**
   * Content type override for multipart requests.
   */
  contentType?: string;

  /**
   * Field configuration for multipart form data uploads.
   */
  multipartFields?: MultipartFieldConfig[];

  /**
   * Host override for this command, applied as the request's base URL.
   */
  endpoint?: string;

  /**
   * Hears this command's body going out, when set.
   */
  onUploadProgress?: (progress: UploadProgress) => void;

  /**
   * Whether this command sends the host's cookies (CORS credentials).
   */
  withCredentials?: boolean;

  /**
   * Creates a new Command with the given path, method, and input options.
   *
   * @param options - Configuration options including path, method, input, and optional multipart settings
   */
  constructor(options: CommandOptions<Request>) {
    this.path = options.path;
    this.method = options.method;
    this.input = options.input;
    this.contentType = options.contentType;
    this.multipartFields = options.multipartFields;
    this.endpoint = options.endpoint;
    this.withCredentials = options.withCredentials;
    this.onUploadProgress = options.onUploadProgress;
  }

  /**
   * Executes the command against the API client and returns a typed result.
   *
   * @param client - The API client to use for sending the HTTP request
   * @param credentialHeaders - The credential header of this one request, in
   *   place of the client's; the command's own headers still win. `Client.send`
   *   passes it from its `apiKey` or `accessToken` option.
   * @returns A typed response object with success flag, status code, headers, and body
   */
  async send(client: Client, credentialHeaders: RequestHeaders = {}): Promise<OutputSuccess | OutputFailure> {
    // A command with no declared input is built with `undefined`.
    const input = (this.input ?? {}) as InputParts;
    const params = input.params;
    const body = input.body;
    const isMultipart = this.contentType === 'multipart/form-data' && this.multipartFields && body;
    const onUploadProgress = this.onUploadProgress;

    const config: AxiosRequestConfig = {
      method: this.method,
      url: params ? compilePath(this.path, params) : this.path,
      params: input.query,
      headers: {
        ...(input.headers ?? {}),
      },
      data: isMultipart
        ? buildFormData(body as Record<string, unknown>, this.multipartFields!)
        : body,
      // Per-request base URL beats the instance's, by axios's own merge rules.
      // Omitted entirely when unset, so a command that names no host is byte
      // for byte the request it was before this option existed.
      ...(this.endpoint ? {
        baseURL: this.endpoint,
      } : {}),
      // Same rule: absent unless asked for, so no other request changes shape.
      ...(this.withCredentials ? {
        withCredentials: true,
      } : {}),
      // Same rule: a listener on `xhr.upload` makes a CORS request preflighted
      // and the mobile XMLHttpRequest shim switch transports, so only a watched
      // command carries one.
      ...(onUploadProgress ? {
        onUploadProgress: (event: AxiosProgressEvent) => {
          onUploadProgress({
            sent: event.loaded,
            total: typeof event.total === 'number' && event.total > 0 ? event.total : null,
          });
        },
      } : {}),
    };

    // Absent unless the send named a credential, so every other request keeps
    // its shape and the client's credential.
    if (Object.keys(credentialHeaders).length) {
      (config as AxiosRequestConfig & CredentialConfig).amesioRequestCredential = {
        ...credentialHeaders,
        ...credentialHeadersIn(input.headers ?? {}),
      };
    }

    try {
      const response = await client.broker.request(config);

      return {
        success: true,
        statusCode: String(response.status),
        headers: response.headers,
        body: response.data,
      } as OutputSuccess;
    }
    catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const response = error.response;

        return {
          success: false,
          statusCode: String(response.status),
          headers: response.headers,
          body: response.data,
        } as OutputFailure;
      }

      throw error;
    }
  };
}
