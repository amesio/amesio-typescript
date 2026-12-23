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
import { type ClientV1AppsCancelAddedEvent } from '../types/request/client-v1-apps-cancel-added-event.ts';

/*
 * Module
 */

/**
 * ClientV1AppsCancelAddedEventCommand
 *
 * Cancel an event the app added
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.apps.cancelAddedEvent
 */
export class ClientV1AppsCancelAddedEventCommand extends Command<ClientV1AppsCancelAddedEvent> {

  /**
   * Creates a new ClientV1AppsCancelAddedEventCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1AppsCancelAddedEvent>) {
    super({
      path: '/v1/apps/added-events/{externalRef}',
      method: 'delete',
      input,
    });
  }
}
