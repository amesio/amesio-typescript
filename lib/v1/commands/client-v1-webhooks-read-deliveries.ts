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
import { type ClientV1WebhooksReadDeliveries } from '../types/request/client-v1-webhooks-read-deliveries.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksReadDeliveriesCommand
 *
 * List the delivery history of a webhook subscription (paginated)
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.listWebhookDeliveries
 */
export class ClientV1WebhooksReadDeliveriesCommand extends Command<ClientV1WebhooksReadDeliveries> {

  /**
   * Creates a new ClientV1WebhooksReadDeliveriesCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksReadDeliveries>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}/deliveries',
      method: 'get',
      input,
    });
  }
}
