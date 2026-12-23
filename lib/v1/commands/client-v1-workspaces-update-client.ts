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
import { type ClientV1WorkspacesUpdateClient } from '../types/request/client-v1-workspaces-update-client.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesUpdateClientCommand
 *
 * Change a client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.updateClient
 */
export class ClientV1WorkspacesUpdateClientCommand extends Command<ClientV1WorkspacesUpdateClient> {

  /**
   * Creates a new ClientV1WorkspacesUpdateClientCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesUpdateClient>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients/{clientId}',
      method: 'patch',
      input,
    });
  }
}
