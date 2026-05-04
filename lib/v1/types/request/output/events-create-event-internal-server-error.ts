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
  body: Body;
  headers: Headers;
  statusCode: '500';
  statusName: 'InternalServerError';
}

interface Body {
  code: 'InternalServerError';
  kind: 'error';
}

interface Headers {
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-User-Agent';
  'Access-Control-Allow-Methods': 'OPTIONS, GET, POST, PUT, PATCH, DELETE';
  'Access-Control-Allow-Origin': '*';
  'Cache-Control'?: string;
  'Content-Security-Policy': 'default-src \'none\'';
  'Content-Type': string;
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload';
  Vary: 'Accept-Encoding';
  'X-Content-Type-Options': 'nosniff';
  'X-Frame-Options': 'DENY';
  'X-Operation-Id': string;
  'X-Powered-By': 'amesio.com';
  'X-Request-Id': string;
  'X-XSS-Protection': '1; mode=block';
}

