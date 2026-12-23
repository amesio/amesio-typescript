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
import { type ClientV1FinanceReadInvoiceSummaries } from '../types/request/client-v1-finance-read-invoice-summaries.ts';

/*
 * Module
 */

/**
 * ClientV1FinanceReadInvoiceSummariesCommand
 *
 * List a workspace&#39;s invoices without the payer (paginated)
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.finance.listWorkspaceInvoiceSummaries
 */
export class ClientV1FinanceReadInvoiceSummariesCommand extends Command<ClientV1FinanceReadInvoiceSummaries> {

  /**
   * Creates a new ClientV1FinanceReadInvoiceSummariesCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1FinanceReadInvoiceSummaries>) {
    super({
      path: '/v1/workspaces/{workspaceId}/invoice-summaries',
      method: 'get',
      input,
    });
  }
}
