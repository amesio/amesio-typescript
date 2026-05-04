# @amesio/typescript

Official Amesio TypeScript SDK for the `public` API.

📖 **[Documentation](https://amesio.com/documentation/sdk/typescript)** · 📦 **[NPM](https://www.npmjs.com/package/@amesio/typescript)**

## Quick Start

```typescript
import { Client, UsersWhoamiCommand } from '@amesio/typescript/v1';

const client = new Client({
  endpoint: 'https://api.amesio.com',
});

const result = await client.send(
  new UsersWhoamiCommand({
    headers: { authorization: 'Bearer <token>' },
  }),
);
```

For full usage, configuration options, and API reference, see the [documentation](https://amesio.com/documentation/sdk/typescript).

## License

[Apache 2.0](./LICENSE)
