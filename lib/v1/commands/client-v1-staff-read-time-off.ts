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
import { type ClientV1StaffReadTimeOff } from '../types/request/client-v1-staff-read-time-off.ts';

/*
 * Module
 */

/**
 * ClientV1StaffReadTimeOffCommand
 *
 * List the time off the calling app wrote
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.staff.listStaffTimeOff
 */
export class ClientV1StaffReadTimeOffCommand extends Command<ClientV1StaffReadTimeOff> {

  /**
   * Creates a new ClientV1StaffReadTimeOffCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1StaffReadTimeOff>) {
    super({
      path: '/v1/workspaces/{workspaceId}/staff/time-off',
      method: 'get',
      input,
    });
  }
}
