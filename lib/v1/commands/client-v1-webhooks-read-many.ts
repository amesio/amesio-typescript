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
import { type ClientV1WebhooksReadMany } from '../types/request/client-v1-webhooks-read-many.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksReadManyCommand
 *
 * List all webhook subscriptions
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.listWebhookSubscriptions
 */
export class ClientV1WebhooksReadManyCommand extends Command<ClientV1WebhooksReadMany> {

  /**
   * Creates a new ClientV1WebhooksReadManyCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksReadMany>) {
    super({
      path: '/v1/integrations/webhooks',
      method: 'get',
      input,
    });
  }
}
