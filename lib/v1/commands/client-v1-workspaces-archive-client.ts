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
import { type ClientV1WorkspacesArchiveClient } from '../types/request/client-v1-workspaces-archive-client.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesArchiveClientCommand
 *
 * Archive a client
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.archiveClient
 */
export class ClientV1WorkspacesArchiveClientCommand extends Command<ClientV1WorkspacesArchiveClient> {

  /**
   * Creates a new ClientV1WorkspacesArchiveClientCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesArchiveClient>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients/{clientId}',
      method: 'delete',
      input,
    });
  }
}
