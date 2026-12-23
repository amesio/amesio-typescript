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
import { type ClientV1WebhooksReplayDelivery } from '../types/request/client-v1-webhooks-replay-delivery.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksReplayDeliveryCommand
 *
 * Send a past delivery to the subscription again
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.replayWebhookDelivery
 */
export class ClientV1WebhooksReplayDeliveryCommand extends Command<ClientV1WebhooksReplayDelivery> {

  /**
   * Creates a new ClientV1WebhooksReplayDeliveryCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksReplayDelivery>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}/deliveries/{deliveryId}/replay',
      method: 'post',
      input,
    });
  }
}
