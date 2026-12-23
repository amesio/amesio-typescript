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
import { type ClientV1WorkspacesReadOne } from '../types/request/client-v1-workspaces-read-one.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadOneCommand
 *
 * Read a single workspace
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.getWorkspace
 */
export class ClientV1WorkspacesReadOneCommand extends Command<ClientV1WorkspacesReadOne> {

  /**
   * Creates a new ClientV1WorkspacesReadOneCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadOne>) {
    super({
      path: '/v1/workspaces/{workspaceId}',
      method: 'get',
      input,
    });
  }
}
