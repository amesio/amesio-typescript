# @amesio/typescript

[![npm](https://img.shields.io/npm/v/@amesio/typescript)](https://www.npmjs.com/package/@amesio/typescript)

Official Amesio TypeScript SDK for the `public` API.

📖 **[Documentation](https://amesio.com/business/docs/sdks/typescript)** · 📦 **[NPM](https://www.npmjs.com/package/@amesio/typescript)**

## Install

- **npm**: [@amesio/typescript](https://www.npmjs.com/package/@amesio/typescript)

  ```bash
  npm install @amesio/typescript
  ```

- **JSR**: [@amesio/typescript](https://jsr.io/@amesio/typescript)

  ```bash
  npx jsr add @amesio/typescript
  deno add jsr:@amesio/typescript
  ```

## Supported runtimes

- Node.js `>=22.0.0` (the package's `engines`), from npm or JSR.
- Deno 2.x, tested on Deno 2.9.8, from JSR.
- Bun `>=1.3.0`, tested on Bun 1.3.4, from npm.
- Cloudflare Workers, tested on workerd 1.20261216.1, from npm, bundled by Wrangler with no `nodejs_compat` flag.
- Browsers, through your bundler, with an access token: an API key stays on a server.

## Quick start

In server-side code, a workspace API key lists a workspace's bookings.

### Node.js

```typescript node
import {
  Client,
  ClientV1WorkspacesReadWorkspaceBookingsCommand,
} from '@amesio/typescript';

const client = new Client({
  apiKey: process.env.AMESIO_API_KEY,
});

const result = await client.send(new ClientV1WorkspacesReadWorkspaceBookingsCommand({
  params: {
    workspaceId: '<workspace-id>',
  },
  query: {
    limit: 25,
  },
}));

if (result.success) {
  for (const booking of result.body.items) {
    console.log(booking.id, booking.startAt);
  }
} else {
  console.error(result.statusCode, result.body);
}
```

Save it as `main.ts` and run `node main.ts` (Node.js 22.18 or later runs
TypeScript directly), or compile it with your build.

### Deno

```typescript deno
import {
  Client,
  ClientV1WorkspacesReadWorkspaceBookingsCommand,
} from '@amesio/typescript';

const client = new Client({
  apiKey: Deno.env.get('AMESIO_API_KEY'),
});

const result = await client.send(new ClientV1WorkspacesReadWorkspaceBookingsCommand({
  params: {
    workspaceId: '<workspace-id>',
  },
  query: {
    limit: 25,
  },
}));

if (result.success) {
  for (const booking of result.body.items) {
    console.log(booking.id, booking.startAt);
  }
} else {
  console.error(result.statusCode, result.body);
}
```

```bash
deno run --allow-net=api.amesio.com --allow-env main.ts
```

`--allow-env` is not narrowed to `AMESIO_API_KEY`: axios, which the SDK sends
requests with, reads the whole environment when it loads.

### Bun

The Node.js example runs unchanged: Bun reads `process.env` too, and runs
TypeScript directly.

```bash
bun add @amesio/typescript
bun main.ts
```

### Cloudflare Workers

The key is a secret of the worker, which reaches the handler in `env`.

```typescript workerd
import {
  Client,
  ClientV1WorkspacesReadWorkspaceBookingsCommand,
} from '@amesio/typescript';

type Env = {
  AMESIO_API_KEY: string;
};

export default {
  async fetch(_request: Request, env: Env): Promise<Response> {
    const client = new Client({
      apiKey: env.AMESIO_API_KEY,
    });

    const result = await client.send(new ClientV1WorkspacesReadWorkspaceBookingsCommand({
      params: {
        workspaceId: '<workspace-id>',
      },
      query: {
        limit: 25,
      },
    }));

    if (!result.success) {
      return Response.json(result.body, {
        status: Number(result.statusCode),
      });
    }

    return Response.json(result.body.items.map((booking) => ({
      id: booking.id,
      startAt: booking.startAt,
    })));
  },
};
```

```bash
npm install @amesio/typescript
npx wrangler secret put AMESIO_API_KEY
npx wrangler deploy
```

Wrangler bundles the package from npm with no `nodejs_compat` flag: the SDK
uses no Node.js built-in.

`@amesio/typescript` gives the latest API version, the same as `@amesio/typescript/v1`
today. Import `@amesio/typescript/v1` to stay on that version when a later one ships.

The client sends every request to `https://api.amesio.com`; pass `endpoint` to
point it elsewhere.

## Authentication

| Option | Sent as | For |
| --- | --- | --- |
| `apiKey` | `X-API-Key: <key>` | Server-side code acting for your own workspace. Never ship a key to a browser or an app. |
| `accessToken` | `Authorization: Bearer <token>` | An app's OAuth access token, for workspaces and people who installed it. |

Pass one or the other, not both. An API key cannot book, move or cancel a
booking, charge, or add a client: those take an app's access token.

```typescript
import { Client, ClientV1UsersWhoamiCommand } from '@amesio/typescript';

const client = new Client({
  accessToken: '<access-token>',
});

const me = await client.send(new ClientV1UsersWhoamiCommand({}));
```

A credential for one request goes in `send`'s second argument, `{ apiKey }` or
`{ accessToken }`: a credential given to `send` replaces the client's for that
request only. The client keeps
its own for the next request; both at once throw, and nothing is sent.

```typescript
const theirs = await client.send(command, {
  accessToken: '<user-access-token>',
});
```

## Responses and errors

`client.send()` resolves with `{ success, statusCode, headers, body }` for every
HTTP answer, typed per status: check `success` (or `statusCode`) and the body
narrows to that status's shape. It rejects only when no answer came back (a
network failure or the `timeout`, 60 seconds by default).

Besides the statuses an operation declares, every failure may be an error any
route can give, such as a 429 from the rate limiter or a 503 while a
dependency is down: its body is `ApiErrorBody`, `{ kind: 'error', code,
message?, details? }`. Retry a 429 or a 503 after its `Retry-After` header.

## Pagination

List operations answer `{ items, nextCursor }`. Pass `nextCursor` back as
`cursor` until it is `null`:

```typescript
let cursor: string | undefined;

do {
  const page = await client.send(new ClientV1WorkspacesReadWorkspaceBookingsCommand({
    params: {
      workspaceId: '<workspace-id>',
    },
    query: {
      cursor,
      limit: 100,
    },
  }));

  if (!page.success) {
    throw new Error(`Amesio answered ${page.statusCode}`);
  }

  console.log(page.body.items.length);
  cursor = page.body.nextCursor ?? undefined;
} while (cursor);
```

For every operation, its parameters and its answers, see the
[documentation](https://amesio.com/business/docs/sdks/typescript).

## Telemetry

Every request this SDK sends carries an `X-User-Agent` header naming the SDK and its version, for example `amesio-typescript/1.0.0`. Nothing else about the machine it runs on is collected: never host names, internal IP addresses, directory paths, environment variables, installed package lists, the language or runtime version, the operating system or the user.

Amesio uses this header only for maintaining API compatibility, debugging, and planning SDK deprecations. It keeps only aggregate counts per software name and version, never stored with your account, API key or IP address. See the [Privacy Policy](https://amesio.com/legal/privacy).

To turn it off, pass `telemetryDisabled: true` when you create the client, or set the environment variable `AMESIO_TELEMETRY_DISABLED=1`. A browser has no environment variables, so there only `telemetryDisabled` turns it off.

For example:

```typescript
import { Client } from '@amesio/typescript';

const client = new Client({
  accessToken: '<access-token>',
  telemetryDisabled: true,
});
```

## License

[Apache 2.0](https://github.com/amesio/amesio-typescript/blob/main/LICENSE)
