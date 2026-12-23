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
import { type ClientV1StaffRemoveTimeOff } from '../types/request/client-v1-staff-remove-time-off.ts';

/*
 * Module
 */

/**
 * ClientV1StaffRemoveTimeOffCommand
 *
 * Withdraw time off the app wrote
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.staff.removeStaffTimeOff
 */
export class ClientV1StaffRemoveTimeOffCommand extends Command<ClientV1StaffRemoveTimeOff> {

  /**
   * Creates a new ClientV1StaffRemoveTimeOffCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1StaffRemoveTimeOff>) {
    super({
      path: '/v1/workspaces/{workspaceId}/staff/{memberId}/time-off/{externalRef}',
      method: 'delete',
      input,
    });
  }
}
