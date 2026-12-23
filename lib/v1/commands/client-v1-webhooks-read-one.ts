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
import { type ClientV1WebhooksReadOne } from '../types/request/client-v1-webhooks-read-one.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksReadOneCommand
 *
 * Get a webhook subscription by ID
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.getWebhookSubscription
 */
export class ClientV1WebhooksReadOneCommand extends Command<ClientV1WebhooksReadOne> {

  /**
   * Creates a new ClientV1WebhooksReadOneCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksReadOne>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}',
      method: 'get',
      input,
    });
  }
}
