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
import { type ClientV1WorkspacesReadClient } from '../types/request/client-v1-workspaces-read-client.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadClientCommand
 *
 * Read a workspace client by ID
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readWorkspaceClient
 */
export class ClientV1WorkspacesReadClientCommand extends Command<ClientV1WorkspacesReadClient> {

  /**
   * Creates a new ClientV1WorkspacesReadClientCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadClient>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients/{clientId}',
      method: 'get',
      input,
    });
  }
}
