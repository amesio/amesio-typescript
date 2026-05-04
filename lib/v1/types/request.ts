/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type EventsCreateEvent } from './request/events-create-event';
import { type EventsCreateEventInvite } from './request/events-create-event-invite';
import { type UsersWhoami } from './request/users-whoami';

/*
 * Module types
 */

/**
 * Union of all API request types supported by the SDK.
 */
export type Request =
  | EventsCreateEvent
  | EventsCreateEventInvite
  | UsersWhoami
