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
import { type ClientV1WorkspacesReadWorkspaceStaff } from '../types/request/client-v1-workspaces-read-workspace-staff.ts';

/*
 * Module
 */

/**
 * ClientV1WorkspacesReadWorkspaceStaffCommand
 *
 * List the members of a workspace
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceStaff
 */
export class ClientV1WorkspacesReadWorkspaceStaffCommand extends Command<ClientV1WorkspacesReadWorkspaceStaff> {

  /**
   * Creates a new ClientV1WorkspacesReadWorkspaceStaffCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WorkspacesReadWorkspaceStaff>) {
    super({
      path: '/v1/workspaces/{workspaceId}/staff',
      method: 'get',
      input,
    });
  }
}
