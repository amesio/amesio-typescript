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
import { type ClientV1StaffUpsertTimeOff } from '../types/request/client-v1-staff-upsert-time-off.ts';

/*
 * Module
 */

/**
 * ClientV1StaffUpsertTimeOffCommand
 *
 * Write a staff member&#39;s time off under the app&#39;s own reference
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.staff.upsertStaffTimeOff
 */
export class ClientV1StaffUpsertTimeOffCommand extends Command<ClientV1StaffUpsertTimeOff> {

  /**
   * Creates a new ClientV1StaffUpsertTimeOffCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1StaffUpsertTimeOff>) {
    super({
      path: '/v1/workspaces/{workspaceId}/staff/{memberId}/time-off/{externalRef}',
      method: 'put',
      input,
    });
  }
}
