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
import { type ClientV1WorkspacesRejectBooking } from '../types/request/client-v1-workspaces-reject-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesRejectBookingCommand
 *
 * Reject a workspace booking
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.rejectBooking
 */
export class ClientV1WorkspacesRejectBookingCommand extends Command<ClientV1WorkspacesRejectBooking> {

  /**
   * Creates a new ClientV1WorkspacesRejectBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesRejectBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/reject',
      method: 'post',
      input,
    });
  }
}
