/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  Command,
  type CommandInput,
} from '../command.ts';
import { type ClientV1UsersWhoami } from '../types/request/client-v1-users-whoami.ts';

/*
 * Module
 */

/**
 * ClientV1UsersWhoamiCommand
 *
 * Get the authenticated user identity
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.users.whoAmI
 */
export class ClientV1UsersWhoamiCommand extends Command<ClientV1UsersWhoami> {

  /**
   * Creates a new ClientV1UsersWhoamiCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1UsersWhoami>) {
    super({
      path: '/v1/auth/whoami',
      method: 'get',
      input,
    });
  }
}
