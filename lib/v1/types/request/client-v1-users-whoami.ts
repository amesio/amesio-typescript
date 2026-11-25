/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type Input } from './input/client-v1-users-whoami';
import { type OutputOk } from './output/client-v1-users-whoami-ok';
import { type OutputBadRequest } from './output/client-v1-users-whoami-bad-request';
import { type OutputUnauthorized } from './output/client-v1-users-whoami-unauthorized';
import { type OutputForbidden } from './output/client-v1-users-whoami-forbidden';
import { type OutputNotFound } from './output/client-v1-users-whoami-not-found';
import { type OutputInternalServerError } from './output/client-v1-users-whoami-internal-server-error';

/*
 * Module types
 */

/**
 * Request/response type definition for the client-v1-users-whoami endpoint.
 */
export interface ClientV1UsersWhoami {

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
