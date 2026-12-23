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
import { type ClientV1WebhooksTestOne } from '../types/request/client-v1-webhooks-test-one.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksTestOneCommand
 *
 * Send a test delivery to a webhook subscription
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.testWebhookSubscription
 */
export class ClientV1WebhooksTestOneCommand extends Command<ClientV1WebhooksTestOne> {

  /**
   * Creates a new ClientV1WebhooksTestOneCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksTestOne>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}/test',
      method: 'post',
      input,
    });
  }
}
