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
import { type ClientV1FinanceReadInvoiceSummary } from '../types/request/client-v1-finance-read-invoice-summary.ts';

/*
 * Module
 */

/**
 * ClientV1FinanceReadInvoiceSummaryCommand
 *
 * Get one workspace invoice without the payer
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.finance.getWorkspaceInvoiceSummary
 */
export class ClientV1FinanceReadInvoiceSummaryCommand extends Command<ClientV1FinanceReadInvoiceSummary> {

  /**
   * Creates a new ClientV1FinanceReadInvoiceSummaryCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1FinanceReadInvoiceSummary>) {
    super({
      path: '/v1/workspaces/{workspaceId}/invoice-summaries/{invoiceId}',
      method: 'get',
      input,
    });
  }
}
