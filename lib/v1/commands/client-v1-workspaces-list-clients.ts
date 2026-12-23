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
import { type ClientV1WorkspacesListClients } from '../types/request/client-v1-workspaces-list-clients.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesListClientsCommand
 *
 * List workspace clients
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceClients
 */
export class ClientV1WorkspacesListClientsCommand extends Command<ClientV1WorkspacesListClients> {

  /**
   * Creates a new ClientV1WorkspacesListClientsCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesListClients>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients',
      method: 'get',
      input,
    });
  }
}
