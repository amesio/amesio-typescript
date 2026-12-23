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
import { type ClientV1WorkspacesCreateClient } from '../types/request/client-v1-workspaces-create-client.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesCreateClientCommand
 *
 * Create a workspace client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.createWorkspaceClient
 */
export class ClientV1WorkspacesCreateClientCommand extends Command<ClientV1WorkspacesCreateClient> {

  /**
   * Creates a new ClientV1WorkspacesCreateClientCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesCreateClient>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients',
      method: 'post',
      input,
    });
  }
}
