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
import { type ClientV1WorkspacesReadClientBookings } from '../types/request/client-v1-workspaces-read-client-bookings.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadClientBookingsCommand
 *
 * List a client&#39;s bookings
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceClientBookings
 */
export class ClientV1WorkspacesReadClientBookingsCommand extends Command<ClientV1WorkspacesReadClientBookings> {

  /**
   * Creates a new ClientV1WorkspacesReadClientBookingsCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadClientBookings>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients/{clientId}/bookings',
      method: 'get',
      input,
    });
  }
}
