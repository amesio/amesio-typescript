/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  Command,
  type CommandInput,
} from '../command';
import { type EventsCreateEvent } from '../types/request/events-create-event';

/*
 * Module
 */

/**
 * EventsCreateEventCommand
 *
 * Create a new calendar event
 *
 * @see https://amesio.com/documentation/api/operation/v1-events-create-event
 */
export class EventsCreateEventCommand extends Command<EventsCreateEvent> {

  /**
   * Creates a new EventsCreateEventCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<EventsCreateEvent>) {
    super({
      path: '/v1/events',
      method: 'post',
      input,
    });
  }
}
