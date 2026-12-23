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
import { type ClientV1WorkspacesCheckInBooking } from '../types/request/client-v1-workspaces-check-in-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesCheckInBookingCommand
 *
 * Check a booking in at the front desk
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.checkInBooking
 */
export class ClientV1WorkspacesCheckInBookingCommand extends Command<ClientV1WorkspacesCheckInBooking> {

  /**
   * Creates a new ClientV1WorkspacesCheckInBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesCheckInBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/check-in',
      method: 'post',
      input,
    });
  }
}
