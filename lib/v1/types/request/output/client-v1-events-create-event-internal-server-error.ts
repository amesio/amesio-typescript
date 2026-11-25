/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the InternalServerError response status. */
export interface OutputInternalServerError {
  /**
   * A machine-readable string identifying the type of error. Use this value to handle
   * specific failure conditions programmatically in your integration.
   */
  code: "InternalServerError";
  /**
   * Optional, error-specific context as key/value pairs (for example, which fields failed
   * validation).
   */
  details?: { [key: string]: any };
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "error";
  /**
   * A human-readable description of what went wrong, suitable for logging and debugging.
   * Branch on `code`, not on this text — its wording may change without notice.
   */
  message?: string;
  [property: string]: any;
}

/**
 * A machine-readable string identifying the type of error. Use this value to handle
 * specific failure conditions programmatically in your integration.
 */

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

