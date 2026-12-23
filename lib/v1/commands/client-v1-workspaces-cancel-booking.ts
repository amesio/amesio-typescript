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
import { type ClientV1WorkspacesCancelBooking } from '../types/request/client-v1-workspaces-cancel-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesCancelBookingCommand
 *
 * Cancel a booking of the workspace
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.cancelWorkspaceBooking
 */
export class ClientV1WorkspacesCancelBookingCommand extends Command<ClientV1WorkspacesCancelBooking> {

  /**
   * Creates a new ClientV1WorkspacesCancelBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesCancelBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/cancel',
      method: 'post',
      input,
    });
  }
}
