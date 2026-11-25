/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type ClientV1EventsCreateEvent } from './request/client-v1-events-create-event';
import { type ClientV1EventsCreateEventInvite } from './request/client-v1-events-create-event-invite';
import { type ClientV1UsersWhoami } from './request/client-v1-users-whoami';

/*
 * Module types
 */

/**
 * Union of all API request types supported by the SDK.
 */
export type Request =
  | ClientV1EventsCreateEvent
  | ClientV1EventsCreateEventInvite
  | ClientV1UsersWhoami
