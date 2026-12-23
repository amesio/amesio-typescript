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
import { type ClientV1WorkspacesListServiceTypes } from '../types/request/client-v1-workspaces-list-service-types.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesListServiceTypesCommand
 *
 * List workspace service types
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listServiceTypes
 */
export class ClientV1WorkspacesListServiceTypesCommand extends Command<ClientV1WorkspacesListServiceTypes> {

  /**
   * Creates a new ClientV1WorkspacesListServiceTypesCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesListServiceTypes>) {
    super({
      path: '/v1/workspaces/{workspaceId}/service-types',
      method: 'get',
      input,
    });
  }
}
