/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import axios from 'axios';
import { type AxiosInstance } from 'axios';
import {
  Command,
  type CommandRequest,
} from './command';
import {
  installRequestCompression,
  type CompressionOptions,
} from './compression';

/*
 * Module types
 */

/**
 * URL path pattern starting with a versioned prefix.
 */
export type HttpPath = `/v${number}/${string}`;

/**
 * HTTP methods supported by the API.
 */
export type HttpMethod =
  | 'post'
  | 'get'

/**
 * HTTP status codes indicating a successful response.
 */
export type HttpStatusCodeSuccess =
  | '200'

/**
 * HTTP status codes indicating a failed response.
 */
export type HttpStatusCodeFailure =
  | '400'
  | '401'
  | '403'
  | '404'
  | '500'

/**
 * Configuration options for the API client.
 */
export type ClientOptions = {
  endpoint?: `https://${string}`;
  headers?: Partial<CommandRequest['Input']['headers']>;
  /**
   * Transparent gzip of JSON request bodies. On by default with a 1 KiB
   * threshold; pass `false` to send every body as plain JSON, or a threshold
   * to tune when compression kicks in. Response decompression is handled by
   * the transport and needs no option.
   */
  compression?: CompressionOptions | false;
  /**
   * Milliseconds before a request is abandoned; `0` waits forever. Defaults to
   * `DEFAULT_TIMEOUT_MS`.
   */
  timeout?: number;
};

/**
 * Default request timeout. Without one, a request to a host that accepts the
 * connection and never answers hangs its caller indefinitely. A minute rather
 * than the gateway's 30 s integration limit, because the upload of a large
 * multipart body on a slow link is not covered by that limit and counts here.
 */
export const DEFAULT_TIMEOUT_MS = 60_000;

/*
 * Module
 */

/**
 * HTTP client for communicating with the Amesio API.
 */
export class Client {

  /**
   * SDK version identifier injected at build time.
   */
  version = '__VERSION__';

  /**
   * Axios instance used for HTTP communication.
   */
  broker: AxiosInstance;

  /**
   * Creates a new Client with the given configuration options.
   *
   * @param options - Optional client configuration including endpoint URL and default headers
   */
  constructor(options: ClientOptions = {}) {
    this.broker = axios.create({
      baseURL: options.endpoint || 'https://api.amesio.com',
      timeout: options.timeout ?? DEFAULT_TIMEOUT_MS,
      headers: {
        ...(options.headers || {}),
        'X-User-Agent': `@amesio/typescript@${this.version}`,
      },
    });

    // Installed on the broker rather than in `Command.send` so that anything
    // sent through this axios instance — a Command, or a caller using the
    // broker directly — is compressed the same way.
    installRequestCompression(this.broker, options.compression);
  }

  /**
   * Sends a command to the API and returns the typed response.
   *
   * @param command - The command instance to execute against the API
   * @returns A typed response object with success flag, status code, headers, and body
   */
  async send<Request extends CommandRequest>(
    command: Command<Request>
  ) {
    return command.send(this);
  }
}
