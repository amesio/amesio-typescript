/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import axios, { type AxiosInstance } from 'axios';
import {
  Command,
  type CommandRequest,
} from './command';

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
  | '201'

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
};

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
      headers: {
        ...options.headers,
        'X-User-Agent': `@amesio/typescript@${this.version}`,
      },
    });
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
