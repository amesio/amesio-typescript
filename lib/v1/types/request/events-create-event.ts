/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type Input } from './input/events-create-event';
import { type OutputCreated } from './output/events-create-event-created';
import { type OutputInternalServerError } from './output/events-create-event-internal-server-error';
import { type OutputBadRequest } from './output/events-create-event-bad-request';
import { type OutputForbidden } from './output/events-create-event-forbidden';
import { type OutputNotFound } from './output/events-create-event-not-found';
import { type OutputUnauthorized } from './output/events-create-event-unauthorized';

/*
 * Module types
 */

/**
 * Request/response type definition for the events-create-event endpoint.
 */
export interface EventsCreateEvent {

  /**
   * Request input shape including headers, params, query, and body.
   */
  Input:
    | Input

  /**
   * Union of all possible response shapes for this request.
   */
  Output:
    | OutputCreated
    | OutputInternalServerError
    | OutputBadRequest
    | OutputForbidden
    | OutputNotFound
    | OutputUnauthorized
};
