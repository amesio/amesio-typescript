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
import { type ClientV1WorkspacesListSlots } from '../types/request/client-v1-workspaces-list-slots.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesListSlotsCommand
 *
 * List the times a service can be booked
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceSlots
 */
export class ClientV1WorkspacesListSlotsCommand extends Command<ClientV1WorkspacesListSlots> {

  /**
   * Creates a new ClientV1WorkspacesListSlotsCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesListSlots>) {
    super({
      path: '/v1/workspaces/{workspaceId}/slots',
      method: 'get',
      input,
    });
  }
}
