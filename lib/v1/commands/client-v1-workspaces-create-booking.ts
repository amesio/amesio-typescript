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
import { type ClientV1WorkspacesCreateBooking } from '../types/request/client-v1-workspaces-create-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesCreateBookingCommand
 *
 * Book a service for a client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.createWorkspaceBooking
 */
export class ClientV1WorkspacesCreateBookingCommand extends Command<ClientV1WorkspacesCreateBooking> {

  /**
   * Creates a new ClientV1WorkspacesCreateBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesCreateBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings',
      method: 'post',
      input,
    });
  }
}
