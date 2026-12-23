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
import { type ClientV1WorkspacesReadServiceType } from '../types/request/client-v1-workspaces-read-service-type.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadServiceTypeCommand
 *
 * Read one service
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.readServiceType
 */
export class ClientV1WorkspacesReadServiceTypeCommand extends Command<ClientV1WorkspacesReadServiceType> {

  /**
   * Creates a new ClientV1WorkspacesReadServiceTypeCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadServiceType>) {
    super({
      path: '/v1/workspaces/{workspaceId}/service-types/{serviceTypeId}',
      method: 'get',
      input,
    });
  }
}
