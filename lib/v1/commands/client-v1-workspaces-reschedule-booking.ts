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
import { type ClientV1WorkspacesRescheduleBooking } from '../types/request/client-v1-workspaces-reschedule-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesRescheduleBookingCommand
 *
 * Move a booking to a new range
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.rescheduleBooking
 */
export class ClientV1WorkspacesRescheduleBookingCommand extends Command<ClientV1WorkspacesRescheduleBooking> {

  /**
   * Creates a new ClientV1WorkspacesRescheduleBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesRescheduleBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/reschedule',
      method: 'post',
      input,
    });
  }
}
