/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type Input } from './input/events-create-event-invite';
import { type OutputCreated } from './output/events-create-event-invite-created';
import { type OutputInternalServerError } from './output/events-create-event-invite-internal-server-error';
import { type OutputBadRequest } from './output/events-create-event-invite-bad-request';
import { type OutputForbidden } from './output/events-create-event-invite-forbidden';
import { type OutputNotFound } from './output/events-create-event-invite-not-found';
import { type OutputUnauthorized } from './output/events-create-event-invite-unauthorized';

/*
 * Module types
 */

/**
 * Request/response type definition for the events-create-event-invite endpoint.
 */
export interface EventsCreateEventInvite {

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
