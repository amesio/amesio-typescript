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
import { type ClientV1EventsCreateEvent } from '../types/request/client-v1-events-create-event.ts';

/*
 * Module
 */

/**
 * ClientV1EventsCreateEventCommand
 *
 * Create a new calendar event
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.events.createEvent
 */
export class ClientV1EventsCreateEventCommand extends Command<ClientV1EventsCreateEvent> {

  /**
   * Creates a new ClientV1EventsCreateEventCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1EventsCreateEvent>) {
    super({
      path: '/v1/events',
      method: 'post',
      input,
    });
  }
}
