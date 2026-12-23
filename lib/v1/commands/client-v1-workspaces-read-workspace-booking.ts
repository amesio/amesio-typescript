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
import { type ClientV1WorkspacesReadWorkspaceBooking } from '../types/request/client-v1-workspaces-read-workspace-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadWorkspaceBookingCommand
 *
 * Read one booking of a workspace by ID
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readWorkspaceBooking
 */
export class ClientV1WorkspacesReadWorkspaceBookingCommand extends Command<ClientV1WorkspacesReadWorkspaceBooking> {

  /**
   * Creates a new ClientV1WorkspacesReadWorkspaceBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadWorkspaceBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}',
      method: 'get',
      input,
    });
  }
}
