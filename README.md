# @kabinet/api

The [kabinet](https://kabinethq.com) protocol's HTTP client and TypeScript types, without a UI framework. The
panel (`@kabinet/vue`) is built on it; use it directly for a custom page's own API calls, a headless app, or a
realtime transport.

## Install

```sh
npm install @kabinet/api
```

Ships ES modules and `.d.ts` in `dist/`, so Node and any bundler can import it. At runtime it needs `fetch`,
`FormData`, `XMLHttpRequest` (upload progress) and `document.cookie` (the CSRF token).

## Use

```ts
import { api, on, setBase, Stale, type Protocol } from '@kabinet/api'

setBase('/kabinet')                               // the panel does this in createKabinet({ base })
on('user', (me) => render(me))                    // after me, login, logout, or a 401 (null)
on('outdated', () => showReloadScreen())          // the server answered 426
on('changed', (resource) => reload(resource))     // a write through this client changed records

await api.me()
const page = await api.records('posts', new URLSearchParams({ sort: '-created_at' }))
const totals = await api.request<{ sum: number }>('GET', '/pages/reports/totals')  // a custom page's own API
```

- `api`: every request of the protocol, plus `api.request(method, path)` for any path under the base. Each
  sends `X-Kabinet-Protocol` and, on writes, the CSRF token. A 401 throws `Unauthenticated`, a 409 to a write
  that sent a `version` the record no longer has throws `Stale` (the server's `code: 'stale'`, whatever its language), a 422 throws the `Protocol.Invalid` body, a 426 throws `Outdated`.
- `on(event, listener)`: the client's state changes; returns a function that stops listening.
- `Protocol`: the protocol's types, generated from [`@kabinet/protocol`](https://www.npmjs.com/package/@kabinet/protocol).
  The most used (`Record`, `Key`, `Bootstrap`, `ResourceSchema`…) are also exported on their own.
- `RealtimeTransport`, `RealtimeConfig`: the interface a realtime client implements.

The base and the listeners are module state: the app and the panel must resolve one copy of this package.

## Learn more

- Talking to the backend from your own code: https://kabinethq.com/guide/frontend
- The protocol: https://kabinethq.com/guide/protocol

## License

MIT
