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
import { type ClientV1WorkspacesUpsertClient } from '../types/request/client-v1-workspaces-upsert-client.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesUpsertClientCommand
 *
 * Find a client by email, phone or external reference, and fill it or create it
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.upsertWorkspaceClient
 */
export class ClientV1WorkspacesUpsertClientCommand extends Command<ClientV1WorkspacesUpsertClient> {

  /**
   * Creates a new ClientV1WorkspacesUpsertClientCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesUpsertClient>) {
    super({
      path: '/v1/workspaces/{workspaceId}/clients/upsert',
      method: 'post',
      input,
    });
  }
}
