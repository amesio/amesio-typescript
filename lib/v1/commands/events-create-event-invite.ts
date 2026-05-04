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
import { type EventsCreateEventInvite } from '../types/request/events-create-event-invite';

/*
 * Module
 */

/**
 * EventsCreateEventInviteCommand
 *
 * Invite a user to an event
 *
 * @see https://amesio.com/documentation/api/operation/v1-events-create-event-invite
 */
export class EventsCreateEventInviteCommand extends Command<EventsCreateEventInvite> {

  /**
   * Creates a new EventsCreateEventInviteCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<EventsCreateEventInvite>) {
    super({
      path: '/v1/events/{eventId}/invites',
      method: 'post',
      input,
    });
  }
}
