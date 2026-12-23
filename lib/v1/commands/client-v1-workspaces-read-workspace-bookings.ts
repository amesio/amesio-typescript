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
import { type ClientV1WorkspacesReadWorkspaceBookings } from '../types/request/client-v1-workspaces-read-workspace-bookings.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadWorkspaceBookingsCommand
 *
 * List bookings for a workspace (paginated)
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceBookings
 */
export class ClientV1WorkspacesReadWorkspaceBookingsCommand extends Command<ClientV1WorkspacesReadWorkspaceBookings> {

  /**
   * Creates a new ClientV1WorkspacesReadWorkspaceBookingsCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadWorkspaceBookings>) {
    super({
      path: '/v1/workspaces/{workspaceId}/bookings',
      method: 'get',
      input,
    });
  }
}
