/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type ResponseHeaders } from '../../command.ts';
import { type Input } from './input/client-v1-workspaces-archive-client.ts';
import { type OutputOk } from './output/client-v1-workspaces-archive-client-ok.ts';
import { type OutputBadRequest } from './output/client-v1-workspaces-archive-client-bad-request.ts';
import { type OutputUnauthorized } from './output/client-v1-workspaces-archive-client-unauthorized.ts';
import { type OutputForbidden } from './output/client-v1-workspaces-archive-client-forbidden.ts';
import { type OutputNotFound } from './output/client-v1-workspaces-archive-client-not-found.ts';
import { type OutputInternalServerError } from './output/client-v1-workspaces-archive-client-internal-server-error.ts';

/*
 * Module types
 */

/**
 * Request/response type definition for the client-v1-workspaces-archive-client endpoint.
 */
export interface ClientV1WorkspacesArchiveClient {

  /**
   * Request input shape including headers, params, query, and body.
   */
  Input:
    | Input

  /**
   * Union of all possible responses for this request, one per declared status:
   * `CommandOutput` narrows it by `statusCode`, so each status keeps its body.
   */
  Output:
    | {
      statusCode: '200';
      headers: ResponseHeaders;
      body: OutputOk;
    }
    | {
      statusCode: '400';
      headers: ResponseHeaders;
      body: OutputBadRequest;
    }
    | {
      statusCode: '401';
      headers: ResponseHeaders;
      body: OutputUnauthorized;
    }
    | {
      statusCode: '403';
      headers: ResponseHeaders;
      body: OutputForbidden;
    }
    | {
      statusCode: '404';
      headers: ResponseHeaders;
      body: OutputNotFound;
    }
    | {
      statusCode: '500';
      headers: ResponseHeaders;
      body: OutputInternalServerError;
    }
}
