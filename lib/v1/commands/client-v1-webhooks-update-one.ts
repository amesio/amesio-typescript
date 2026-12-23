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
import { type ClientV1WebhooksUpdateOne } from '../types/request/client-v1-webhooks-update-one.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksUpdateOneCommand
 *
 * Partial update of a webhook subscription
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.updateWebhookSubscription
 */
export class ClientV1WebhooksUpdateOneCommand extends Command<ClientV1WebhooksUpdateOne> {

  /**
   * Creates a new ClientV1WebhooksUpdateOneCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksUpdateOne>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}',
      method: 'patch',
      input,
    });
  }
}
