/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type Input } from './input/users-whoami';
import { type OutputOk } from './output/users-whoami-ok';
import { type OutputInternalServerError } from './output/users-whoami-internal-server-error';
import { type OutputBadRequest } from './output/users-whoami-bad-request';
import { type OutputForbidden } from './output/users-whoami-forbidden';
import { type OutputNotFound } from './output/users-whoami-not-found';
import { type OutputUnauthorized } from './output/users-whoami-unauthorized';

/*
 * Module types
 */

/**
 * Request/response type definition for the users-whoami endpoint.
 */
export interface UsersWhoami {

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
    | OutputInternalServerError
    | OutputBadRequest
    | OutputForbidden
    | OutputNotFound
    | OutputUnauthorized
};
