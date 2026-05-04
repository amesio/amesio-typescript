/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  Command,
  type CommandInput,
} from '../command';
import { type UsersWhoami } from '../types/request/users-whoami';

/*
 * Module
 */

/**
 * UsersWhoamiCommand
 *
 * Get the authenticated user identity
 *
 * @see https://amesio.com/documentation/api/operation/v1-users-whoami
 */
export class UsersWhoamiCommand extends Command<UsersWhoami> {

  /**
   * Creates a new UsersWhoamiCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<UsersWhoami>) {
    super({
      path: '/v1/whoami',
      method: 'get',
      input,
    });
  }
}
