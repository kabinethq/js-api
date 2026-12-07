# @kabinet/api

The kabinet protocol's client and types, without a UI framework: what `@kabinet/vue` uses to talk to the backend,
and what a custom page, a headless app or a realtime transport uses on its own.

```ts
import { api, on, setBase, Stale, type Protocol } from '@kabinet/api'

setBase('/kabinet')                               // the panel does this in createKabinet({ base })
on('user', (me) => render(me))                    // me, login, logout, or a 401 (null)
on('outdated', () => showReloadScreen())          // the server answered 426
on('changed', (resource) => reload(resource))     // a write through this client changed records

await api.me()
const page = await api.records('posts', new URLSearchParams({ sort: '-created_at' }))
const totals = await api.request<{ sum: number }>('GET', '/pages/reports/totals')  // a custom page's own API
```

- `api` — every request of the protocol, plus `api.request(method, path)` for a path under the base. Each sends
  `X-Kabinet-Protocol` and, on writes, the CSRF token. A 401 throws `Unauthenticated`, a 409 for a stale
  `version` throws `Stale`, a 422 throws the `Protocol.Invalid` body, a 426 throws `Outdated`.
- `on(event, listener)` — the client's state changes, for whoever shows them; returns what stops listening.
- `Protocol` — the protocol's types, generated from `protocol/*.schema.json` into `src/protocol.ts`
  (`pnpm protocol`; `pnpm build` regenerates them first). Do not edit that file. The names the client uses most
  (`Record`, `Key`, `Bootstrap`, `ResourceSchema`…) are also exported on their own.
- `RealtimeTransport`, `RealtimeConfig` — the interface a realtime client implements
  (`@kabinet/realtime-pusher`, `@kabinet/realtime-centrifugo`).

One client per page: the base and the listeners are module state, so the app and the panel must resolve one copy
of the package (a pnpm workspace does).

Ships a build (`dist/`: ES modules and `.d.ts`), so plain Node and any bundler can import it; the types are
generated from [`@kabinet/protocol`](https://www.npmjs.com/package/@kabinet/protocol). At runtime it needs only
`fetch`, `FormData`, `XMLHttpRequest` (upload progress) and `document.cookie` (CSRF).
