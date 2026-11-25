/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type Input } from './input/client-v1-events-create-event';
import { type OutputOk } from './output/client-v1-events-create-event-ok';
import { type OutputBadRequest } from './output/client-v1-events-create-event-bad-request';
import { type OutputUnauthorized } from './output/client-v1-events-create-event-unauthorized';
import { type OutputForbidden } from './output/client-v1-events-create-event-forbidden';
import { type OutputNotFound } from './output/client-v1-events-create-event-not-found';
import { type OutputInternalServerError } from './output/client-v1-events-create-event-internal-server-error';

/*
 * Module types
 */

/**
 * Request/response type definition for the client-v1-events-create-event endpoint.
 */
export interface ClientV1EventsCreateEvent {

  /**
   * Request input shape including headers, params, query, and body.
   */
  Input:
    | Input

  /**
   * Union of all possible response shapes for this request.
   */
  Output:
    | OutputOk
    | OutputBadRequest
    | OutputUnauthorized
    | OutputForbidden
    | OutputNotFound
    | OutputInternalServerError
};
