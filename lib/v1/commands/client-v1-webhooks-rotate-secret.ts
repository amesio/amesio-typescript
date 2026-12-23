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
import { type ClientV1WebhooksRotateSecret } from '../types/request/client-v1-webhooks-rotate-secret.ts';

/*
 * Module
 */

/**
 * ClientV1WebhooksRotateSecretCommand
 *
 * Rotate the signing secret of a webhook subscription
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.webhooks.rotateWebhookSecret
 */
export class ClientV1WebhooksRotateSecretCommand extends Command<ClientV1WebhooksRotateSecret> {

  /**
   * Creates a new ClientV1WebhooksRotateSecretCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1WebhooksRotateSecret>) {
    super({
      path: '/v1/integrations/webhooks/{webhookId}/rotate-secret',
      method: 'post',
      input,
    });
  }
}
