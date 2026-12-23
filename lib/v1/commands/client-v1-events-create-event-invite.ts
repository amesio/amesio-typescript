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
import { type ClientV1EventsCreateEventInvite } from '../types/request/client-v1-events-create-event-invite.ts';

/*
 * Module
 */

/**
 * ClientV1EventsCreateEventInviteCommand
 *
 * Invite a user to an event
 *
 * @see https://amesio.com/business/docs/api/operation/client.v1.events.createEventInvite
 */
export class ClientV1EventsCreateEventInviteCommand extends Command<ClientV1EventsCreateEventInvite> {

  /**
   * Creates a new ClientV1EventsCreateEventInviteCommand with the given input.
   *
   * @param input - The request input containing headers, params, query, and body
   */
  constructor(input: CommandInput<ClientV1EventsCreateEventInvite>) {
    super({
      path: '/v1/events/{eventId}/invites',
      method: 'post',
      input,
    });
  }
}
