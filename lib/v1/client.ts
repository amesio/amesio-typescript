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
  installRequestCredentials,
  type CommandOutput,
  type CommandRequest,
  type RequestHeaders,
} from './command.ts';
import {
  installRequestCompression,
  type CompressionOptions,
} from './compression.ts';

/*
 * Module types
 */

/**
 * URL path pattern: a versioned route, or a well-known discovery document
 * (RFC 8615), which the OAuth metadata routes serve unversioned.
 */
export type HttpPath = `/v${number}/${string}` | `/.well-known/${string}`;

/**
 * HTTP methods supported by the API.
 */
export type HttpMethod =
  | 'delete'
  | 'patch'
  | 'post'
  | 'get'
  | 'put'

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
  /**
   * A workspace API key, sent as `X-API-Key`. For server-side code only: a key
   * acts for its workspace with nobody present, so never ship one to a browser
   * or an app.
   */
  apiKey?: string;
  /**
   * An OAuth access token, sent as `Authorization: Bearer <token>`.
   */
  accessToken?: string;
  /**
   * Headers sent with every request, untouched. An `X-User-Agent` here
   * replaces the SDK's own, `amesio-typescript/<version>`, products included.
   * The SDK never sets `User-Agent` itself: it stays what the runtime or the
   * browser sends, unless you pass one here.
   */
  headers?: RequestHeaders;
  /**
   * Products that name what is built on this client, each one `name/version`
   * (RFC 9110 token characters on both sides), put in front of the SDK's own
   * in the order given: `['my-crm-sync/2.1.0']` sends
   * `my-crm-sync/2.1.0 amesio-typescript/<version>`. An
   * entry that is not one such product, or is longer than 64 characters, is
   * ignored rather than thrown on, and only the first 8 valid entries are kept.
   */
  userAgentProducts?: string[];
  /**
   * Sends no `X-User-Agent`, and ignores `userAgentProducts`. Outside a
   * browser, setting the environment variable `AMESIO_TELEMETRY_DISABLED` to
   * `1` or `true` (any casing) does the same; it is read once, when the client
   * is created. A browser has no environment, so there only this option turns
   * it off. Headers passed in `headers` are sent either way.
   */
  telemetryDisabled?: boolean;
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
 * Options for one `send`: a credential for that request alone. One given here
 * replaces the client's for that request, whether the client's came from
 * `apiKey`, `accessToken` or `headers`; headers set on the command itself
 * still win. Pass one or the other, not both. An empty string counts as not
 * given, as it does on the client.
 */
export type RequestOptions = {
  /**
   * A workspace API key for this request alone, sent as `X-API-Key`. For
   * server-side code only, as on the client.
   */
  apiKey?: string;
  /**
   * An OAuth access token for this request alone, sent as
   * `Authorization: Bearer <token>`.
   */
  accessToken?: string;
};

/**
 * Default request timeout. Without one, a request to a host that accepts the
 * connection and never answers hangs its caller indefinitely. A minute rather
 * than the gateway's 30 s integration limit, because the upload of a large
 * multipart body on a slow link is not covered by that limit and counts here.
 */
export const DEFAULT_TIMEOUT_MS = 60_000;

/**
 * The globals the browser check reads, typed here rather than through the DOM
 * lib so the check compiles and runs anywhere.
 */
type BrowserGlobals = {
  window?: unknown;
  document?: unknown;
};

/**
 * The part of Node's `process` the opt-out reads, typed here so the client
 * needs no Node types.
 */
type ProcessGlobals = {
  process?: {
    env?: Record<string, string | undefined>;
  };
};

/*
 * Module variables
 */

/** One `name/version` product, both halves RFC 9110 tokens. */
const USER_AGENT_PRODUCT = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;

/** How many products a client sends in front of its own. */
export const MAX_USER_AGENT_PRODUCTS = 8;
const MAX_USER_AGENT_PRODUCT_LENGTH = 64;

/** The environment variable that turns `X-User-Agent` off. */
const TELEMETRY_DISABLED_VARIABLE = 'AMESIO_TELEMETRY_DISABLED';

/*
 * Module
 */

/**
 * The header a credential travels in. Both at once would leave the API to pick
 * one, so the client refuses that rather than guess.
 *
 * @param options - The client options, or one request's
 * @returns The credential header, or none
 */
const credentialHeadersOf = (options: Pick<ClientOptions, 'apiKey' | 'accessToken'>): RequestHeaders => {
  if (options.apiKey && options.accessToken) {
    throw new Error('Pass either `apiKey` or `accessToken` to the Amesio client, not both.');
  }

  if (options.apiKey) {
    return {
      'X-API-Key': options.apiKey,
    };
  }

  if (options.accessToken) {
    return {
      Authorization: `Bearer ${options.accessToken}`,
    };
  }

  return {};
};

/**
 * Whether the code runs in a browser, which has no environment to read.
 *
 * @returns Whether a window and its document exist
 */
const isBrowser = (): boolean => {
  const scope = globalThis as BrowserGlobals;

  return typeof scope.window !== 'undefined' && typeof scope.document !== 'undefined';
};

/**
 * Whether the environment turns `X-User-Agent` off:
 * `AMESIO_TELEMETRY_DISABLED` set to `1` or `true`, any casing, surrounding
 * whitespace ignored. A browser has no environment, and a bundler's `process`
 * stub there is not the user's, so it is never read in one.
 *
 * @returns Whether the variable opts out
 */
const isTelemetryDisabledByEnvironment = (): boolean => {
  if (isBrowser()) {
    return false;
  }

  const value = (globalThis as ProcessGlobals).process?.env?.[TELEMETRY_DISABLED_VARIABLE];

  if (typeof value !== 'string') {
    return false;
  }

  const flag = value.trim().toLowerCase();

  return flag === '1' || flag === 'true';
};

/**
 * The caller's products that are valid, at most the first `max`. A bad entry,
 * such as a library's undefined version, is dropped rather than thrown on, so
 * it never fails its users' requests. Exported for packages built on this
 * client (`@amesio/redux`, `@amesio/pinia`), which keep one place for their
 * own product: `max` of `MAX_USER_AGENT_PRODUCTS - 1`.
 *
 * @param products - The products the caller passed
 * @param max - How many to keep, default `MAX_USER_AGENT_PRODUCTS`
 * @returns The products to send
 */
export const userAgentProductsOf = (products: unknown, max: number = MAX_USER_AGENT_PRODUCTS): string[] => {
  if (!Array.isArray(products)) {
    return [];
  }

  return products
    .filter((product): product is string => typeof product === 'string'
      && product.length <= MAX_USER_AGENT_PRODUCT_LENGTH
      && USER_AGENT_PRODUCT.test(product))
    .slice(0, max);
};

/**
 * The header that names the SDK to the API: `X-User-Agent` only. The standard
 * `User-Agent` stays whatever the runtime or the browser sends.
 *
 * @param version - The SDK version
 * @param products - The caller's products, put in front of the SDK's
 * @returns The `X-User-Agent` header
 */
const userAgentHeadersOf = (version: string, products: unknown): RequestHeaders => {
  const userAgent = [
    ...userAgentProductsOf(products),
    `amesio-typescript/${version}`,
  ].join(' ');

  return {
    'X-User-Agent': userAgent,
  };
};

/**
 * The SDK's default headers without those the caller set under any casing, so
 * a caller's `X-User-Agent` replaces the SDK's rather than racing it.
 *
 * @param defaults - The SDK's headers
 * @param headers - The caller's headers
 * @returns The defaults the caller left alone
 */
const defaultsNotIn = (defaults: RequestHeaders, headers: RequestHeaders): RequestHeaders => {
  const taken = new Set(Object.keys(headers).map((name) => name.toLowerCase()));

  return Object.fromEntries(Object.entries(defaults).filter(([name]) => !taken.has(name.toLowerCase())));
};

/**
 * HTTP client for communicating with the Amesio API.
 */
export class Client {

  /**
   * SDK version identifier injected at build time.
   */
  version = '1.0.8';

  /**
   * Axios instance used for HTTP communication.
   */
  broker: AxiosInstance;

  /**
   * Creates a new Client with the given configuration options.
   *
   * @param options - Optional client configuration including endpoint URL, default headers, user-agent products
   *   and the telemetry opt-out
   */
  constructor(options: ClientOptions = {}) {
    const headers = options.headers || {};
    const isTelemetryDisabled = Boolean(options.telemetryDisabled) || isTelemetryDisabledByEnvironment();
    const userAgentHeaders = isTelemetryDisabled ? {} : userAgentHeadersOf(this.version, options.userAgentProducts);

    this.broker = axios.create({
      baseURL: options.endpoint || 'https://api.amesio.com',
      timeout: options.timeout ?? DEFAULT_TIMEOUT_MS,
      headers: {
        ...defaultsNotIn(userAgentHeaders, headers),
        ...headers,
        ...credentialHeadersOf(options),
      },
    });

    // Installed before compression: request interceptors run last-installed
    // first, so a request's own credential is applied after every other one.
    installRequestCredentials(this.broker);

    // Installed on the broker rather than in `Command.send` so that anything
    // sent through this axios instance — a Command, or a caller using the
    // broker directly — is compressed the same way.
    installRequestCompression(this.broker, options.compression);
  }

  /**
   * Sends a command to the API and returns the typed response.
   *
   * @param command - The command instance to execute against the API
   * @param options - A credential for this request alone, `{ apiKey }` or
   *   `{ accessToken }`: it replaces the client's for this request only, and
   *   headers set on the command still win. Both at once throw, and nothing is
   *   sent. The client keeps its own credential for the next request.
   * @returns A typed response object with success flag, status code, headers, and body
   */
  async send<Request extends CommandRequest>(
    command: Command<Request>,
    options: RequestOptions = {}
  ): Promise<CommandOutput<Request, {
    success: true;
  }> | CommandOutput<Request, {
    success: false;
  }>> {
    return command.send(this, credentialHeadersOf(options));
  }
}
