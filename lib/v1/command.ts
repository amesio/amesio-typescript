/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import axios from 'axios';
import {
  type AxiosRequestConfig,
  type RawAxiosRequestHeaders,
} from 'axios';
import {
  type HttpMethod,
  type HttpPath,
  type Client,
  type HttpStatusCodeSuccess,
  type HttpStatusCodeFailure,
} from './client';
import { type Request } from './types/request';

/*
 * Module types
 */

/**
 * Base request type alias for all SDK commands.
 */
export type CommandRequest = Request;

/**
 * Configuration for a single field in a multipart form upload.
 */
export type MultipartFieldConfig = {
  name: string;
  isFile: boolean;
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
};

/**
 * Extracts the input type from a request definition.
 */
export type CommandInput<Request extends CommandRequest> = Request['Input'];

/**
 * Extracts the output type from a request definition based on success or failure.
 */
export type CommandOutput<Request extends CommandRequest, Options extends {
  success: boolean;
}> = {
  success: Options['success'];
} & Extract<Request['Output'], {
  statusCode: Options extends {
    success: true;
  }
    ? HttpStatusCodeSuccess
    : HttpStatusCodeFailure;
}>;

/*
 * Module
 */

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
const compilePath = (path: string, params?: Record<string, any>): string => {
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
      const fileValue = value as { buffer: Buffer | Blob | ArrayBuffer; filename?: string; mimeType?: string };
      let blob: Blob;

      if (fileValue.buffer instanceof Blob) {
        blob = fileValue.buffer;
      } else if (fileValue.buffer instanceof ArrayBuffer) {
        blob = new Blob([fileValue.buffer], { type: fileValue.mimeType });
      } else if (typeof Buffer !== 'undefined' && Buffer.isBuffer(fileValue.buffer)) {
        blob = new Blob([new Uint8Array(fileValue.buffer)], { type: fileValue.mimeType });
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
  }

  /**
   * Executes the command against the API client and returns a typed result.
   *
   * @param client - The API client to use for sending the HTTP request
   * @returns A typed response object with success flag, status code, headers, and body
   */
  async send(client: Client) {
    const headers = this.input.headers;
    const params = this.input.params;
    const query = this.input.query;
    const body = (this.input as any).body;
    const isMultipart = this.contentType === 'multipart/form-data' && this.multipartFields && body;

    const config: AxiosRequestConfig = {
      method: this.method,
      url: params ? compilePath(this.path, params) : this.path,
      params: query,
      headers: headers as RawAxiosRequestHeaders || {},
      data: isMultipart
        ? buildFormData(body, this.multipartFields!)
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
    };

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
