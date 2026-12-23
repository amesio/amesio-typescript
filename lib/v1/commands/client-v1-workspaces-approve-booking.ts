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
import { type ClientV1WorkspacesApproveBooking } from '../types/request/client-v1-workspaces-approve-booking.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesApproveBookingCommand
 *
 * Approve a workspace booking
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.approveBooking
 */
export class ClientV1WorkspacesApproveBookingCommand extends Command<ClientV1WorkspacesApproveBooking> {

  /**
   * Creates a new ClientV1WorkspacesApproveBookingCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesApproveBooking>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/approve',
      method: 'post',
      input,
    });
  }
}
