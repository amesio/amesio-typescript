/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import axios, {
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
 * Regex pattern for matching path parameter placeholders.
 */
const pathParamsRe = /{([a-zA-Z0-9]+)}/g;

/**
 * Replaces path parameter placeholders with actual values.
 *
 * @param path - The URL path template containing placeholder variables
 * @param params - Optional map of parameter names to their replacement values
 * @returns The path with all placeholders replaced by their corresponding values
 */
const compilePath = (path: string, params?: Record<string, any>): string => {
  if (!params) {
    return path;
  }

  return path.replaceAll(pathParamsRe, (match, key) => params[key]);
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
  const fieldMap = new Map(fields.map((f) => [
    f.name,
    f,
  ]));

  for (const [
    key,
    value,
  ] of Object.entries(body)) {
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
        blob = new Blob([
          fileValue.buffer,
        ], {
          type: fileValue.mimeType, 
        });
      } else if (typeof Buffer !== 'undefined' && Buffer.isBuffer(fileValue.buffer)) {
        blob = new Blob([
          new Uint8Array(fileValue.buffer),
        ], {
          type: fileValue.mimeType, 
        });
      } else {
        blob = new Blob([
fileValue.buffer as any,
        ], {
          type: fileValue.mimeType, 
        });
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
