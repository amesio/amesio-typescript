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
import { type ClientV1WebhooksDeleteOne } from '../types/request/client-v1-webhooks-delete-one.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksDeleteOneCommand
 *
 * Delete a webhook subscription
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.deleteWebhookSubscription
 */
export class ClientV1WebhooksDeleteOneCommand extends Command<ClientV1WebhooksDeleteOne> {

  /**
   * Creates a new ClientV1WebhooksDeleteOneCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksDeleteOne>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}',
      method: 'delete',
      input,
    });
  }
}
