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
import { type ClientV1WorkspacesMarkNoShow } from '../types/request/client-v1-workspaces-mark-no-show.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesMarkNoShowCommand
 *
 * Mark a booking as no-show
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.markNoShow
 */
export class ClientV1WorkspacesMarkNoShowCommand extends Command<ClientV1WorkspacesMarkNoShow> {

  /**
   * Creates a new ClientV1WorkspacesMarkNoShowCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesMarkNoShow>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings/{bookingId}/no-show',
      method: 'post',
      input,
    });
  }
}
