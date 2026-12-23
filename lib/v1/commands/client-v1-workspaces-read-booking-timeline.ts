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
import { type ClientV1WorkspacesReadBookingTimeline } from '../types/request/client-v1-workspaces-read-booking-timeline.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadBookingTimelineCommand
 *
 * Read the history of a booking
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readBookingTimeline
 */
export class ClientV1WorkspacesReadBookingTimelineCommand extends Command<ClientV1WorkspacesReadBookingTimeline> {

  /**
   * Creates a new ClientV1WorkspacesReadBookingTimelineCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadBookingTimeline>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/timeline',
      method: 'get',
      input,
    });
  }
}
