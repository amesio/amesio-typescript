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
import { type ClientV1WebhooksCreateOne } from '../types/request/client-v1-webhooks-create-one.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksCreateOneCommand
 *
 * Create a webhook subscription
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.createWebhookSubscription
 */
export class ClientV1WebhooksCreateOneCommand extends Command<ClientV1WebhooksCreateOne> {

  /**
   * Creates a new ClientV1WebhooksCreateOneCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksCreateOne>) {
    super({
      path: '/v1/integrations/webhooks',
      method: 'post',
      input,
    });
  }
}
