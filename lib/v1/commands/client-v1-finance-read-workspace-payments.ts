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
import { type ClientV1FinanceReadWorkspacePayments } from '../types/request/client-v1-finance-read-workspace-payments.ts';

/*
 * Module
 */

/**
 * ClientV1FinanceReadWorkspacePaymentsCommand
 *
 * List a workspace&#39;s payments (paginated)
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.finance.listWorkspacePayments
 */
export class ClientV1FinanceReadWorkspacePaymentsCommand extends Command<ClientV1FinanceReadWorkspacePayments> {

  /**
   * Creates a new ClientV1FinanceReadWorkspacePaymentsCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1FinanceReadWorkspacePayments>) {
    super({
      path: '/v1/workspaces/{workspaceId}/payments',
      method: 'get',
      input,
    });
  }
}
