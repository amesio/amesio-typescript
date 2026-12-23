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
import { type ClientV1AppsUpdateAddedEvent } from '../types/request/client-v1-apps-update-added-event.ts';

/*
 * Module
 */

/**
 * ClientV1AppsUpdateAddedEventCommand
 *
 * Change an event the app added
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.apps.updateAddedEvent
 */
export class ClientV1AppsUpdateAddedEventCommand extends Command<ClientV1AppsUpdateAddedEvent> {

  /**
   * Creates a new ClientV1AppsUpdateAddedEventCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1AppsUpdateAddedEvent>) {
    super({
      path: '/v1/apps/added-events/{externalRef}',
      method: 'patch',
      input,
    });
  }
}
