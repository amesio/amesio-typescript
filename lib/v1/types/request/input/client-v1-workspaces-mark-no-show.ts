/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface Input {
  body:   Body;
  params: Params;
}

interface Body {
  /**
   * Identifier of the participant being marked as a no-show.
   */
  participantUserId: string;
}

interface Params {
  /**
   * Booking identifier.
   */
  bookingId: string;
  /**
   * Workspace identifier.
   */
  workspaceId: string;
}

