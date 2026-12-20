// The protocol's types are generated from protocol/*.schema.json (`pnpm protocol` → ./protocol.ts); below are
// the names the client uses for them and its own types.
import type {
  Abilities, Accepted, Action, ActionForm, Attachment, AuditEvent, Block, Bootstrap, BulkResult, CentrifugoRealtime, CheckboxOption, DeletedEffect,
  Effect as ActionEffect, Entry, Errors, Failure, FieldState, FormMode, Invalid, Key, ListPage, Me, MenuEntry, MenuGroup, MenuItem,
  MenuPageLink, MenuResourceLink, MenuUrlLink, MetricBlock, MetricData, Notification, NotificationsConfig, Option, OtherRealtime, PageSchema, PusherRealtime, Record,
  ResourceAbilities, ResourceSchema, Run, RunStatus, SearchGroup, Summaries, TableBlock, TableSchema, Theme, TrashedAbilities,
} from './protocol.js'

export type {
  Abilities, Accepted, Attachment, AuditEvent, Block, Bootstrap, BulkResult, CentrifugoRealtime, CheckboxOption, Entry, Errors, Failure,
  FieldState, FormMode, Invalid, Key, ListPage, Me, MenuEntry, MenuGroup, MenuItem, MenuPageLink, MenuResourceLink, MenuUrlLink, MetricBlock, MetricData, Notification,
  NotificationsConfig, Option, OtherRealtime, PageSchema, PusherRealtime, Record, ResourceAbilities, ResourceSchema, Run, RunStatus, SearchGroup,
  Summaries, TableBlock, TableSchema, Theme, TrashedAbilities,
}
export type PanelSchema = ResourceSchema
export type ActionSchema = Action
/** What the client does after an action; `deleted` comes only after a record action that removed its record. */
export type Effect = ActionEffect | DeletedEffect
/**
 * Realtime as the bootstrap names it (`null` when the backend pushes nothing). `transport` is a name: the frontend
 * uses the client registered under it, so a transport the protocol doesn't describe (Ably, Mercure…) is `OtherRealtime`.
 */
export type Realtime = PusherRealtime | CentrifugoRealtime | OtherRealtime

export type Values = { [field: string]: unknown }
/** A record's relation: a relation manager's list and the records made in it. */
export type Via = { resource: string; record: Key; relation: string }
export const viaQuery = (via: Via) =>
  new URLSearchParams({ 'via[resource]': via.resource, 'via[record]': via.record, 'via[relation]': via.relation })
/** The current values of the fields (or filters) an option list depends on. */
export type Depends = { [field: string]: unknown }

/** What the client tells whoever shows its state (the panel's `user`, reload screen and table reloads). */
type Events = {
  /** Who is signed in now: after `me`, `login`, `logout`, or a 401 (`null`). */
  user: (me: Me | null) => void
  /** The server answered 426: it speaks another major version of the protocol. */
  outdated: () => void
  /** A resource's records changed through this client (or `api.touch`). */
  changed: (resource: string) => void
}
const listeners: { [E in keyof Events]: Set<Events[E]> } = { user: new Set(), outdated: new Set(), changed: new Set() }
/** Listens to the client; returns what stops listening. */
export function on<E extends keyof Events>(event: E, listener: Events[E]): () => void {
  listeners[event].add(listener)
  return () => listeners[event].delete(listener)
}
const emit = <E extends keyof Events>(event: E, ...args: Parameters<Events[E]>) =>
  listeners[event].forEach((listener) => (listener as (...args: Parameters<Events[E]>) => void)(...args))

/** Schemas are per user: a page may hold several blocks of one resource, so each is fetched once until the user changes. */
const schemas = new Map<string, Promise<ResourceSchema>>()
function signedIn(me: Me | null) {
  schemas.clear()
  emit('user', me)
  return me
}

/** The protocol version this client speaks, sent as `X-Kabinet-Protocol` with every request to the backend. */
export const PROTOCOL = '1.0'

/** Where the backend's API is mounted: `setBase` (the panel: `createKabinet({ base })`) before the first request. The bootstrap
 * can't say it, since the client needs it to ask for the bootstrap. */
let prefix = '/kabinet'
export function setBase(base: string) {
  prefix = base.replace(/\/+$/, '')
}

/** The server answered 426: it speaks another major version of the protocol. Nothing retries; the panel gives way
 * to a reload screen. */
export class Outdated extends Error {}
function checkProtocol(status: number) {
  if (status !== 426) return
  emit('outdated')
  throw new Outdated('The panel was updated.')
}

/** A write carried a `version` that is no longer the record's: someone else changed it meanwhile (29); the server
 * says so with `code: 'stale'` (1.23), so the message may be in any language. */
export class Stale extends Error {}

/** The session ended or never began. The `user` event (`null`) has already gone out when this is thrown. */
export class Unauthenticated extends Error {}

/** Laravel's CSRF convention: the session's token in the `XSRF-TOKEN` cookie, read on every write
 * because sign-in and sign-out replace it. */
function xsrfToken(): string | undefined {
  const cookie = document.cookie.split('; ').find((pair) => pair.startsWith('XSRF-TOKEN='))
  return cookie === undefined ? undefined : decodeURIComponent(cookie.slice('XSRF-TOKEN='.length))
}

/** Asks for a fresh `XSRF-TOKEN` cookie; any response of the backend sets it. */
const csrfCookie = async () =>
  checkProtocol((await fetch(`${prefix}/csrf-cookie`, { credentials: 'same-origin', headers: { 'x-kabinet-protocol': PROTOCOL } })).status)

/** What a realtime transport sends to the backend's auth endpoint, as any other write: the protocol version and
 * the session's CSRF token. */
export function authHeaders(): { [name: string]: string } {
  const token = xsrfToken()
  return { accept: 'application/json', 'x-kabinet-protocol': PROTOCOL, ...(token === undefined ? {} : { 'x-xsrf-token': token }) }
}

/** `body`: JSON, or `FormData` sent as is (multipart; the browser sets its content type with the boundary). */
async function request<T>(method: string, url: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const multipart = body instanceof FormData
  const headers: { [name: string]: string } = { accept: 'application/json', 'x-kabinet-protocol': PROTOCOL }
  if (body !== undefined && !multipart) headers['content-type'] = 'application/json'
  if (method !== 'GET') {
    if (xsrfToken() === undefined) await csrfCookie()
    headers['x-xsrf-token'] = xsrfToken() ?? ''
  }
  const response = await fetch(url, {
    method,
    headers,
    credentials: 'same-origin',
    body: body === undefined || multipart ? (body as FormData | undefined) : JSON.stringify(body),
    signal,
  })
  checkProtocol(response.status)
  if (response.status === 401) {
    signedIn(null)
    throw new Unauthenticated('Signed out')
  }
  const text = await response.text()
  const json = text ? JSON.parse(text) : null
  if (response.status === 422) throw json as Invalid
  if (json?.code === 'stale') throw new Stale(json.message)
  if (!response.ok) throw new Error(json?.message ?? `${method} ${url}: ${response.status}`)
  return json as T
}

const base = (resource: string) => `${prefix}/resources/${resource}`

/** A file waiting to be saved into its field as `{ upload }` (32); `name` is the file's, as the server cleaned it. */
export type Upload = { upload: string; name: string }

/** A field's key in a URL: one inside a JSON column may hold a `/` (`images->image/jpeg`), and a web server may refuse `%2F`. */
const fieldPath = (field: string) => field.split('/').map(encodeURIComponent).join('/')

/** `GET …/records/{id}/files/{field}`; `version` busts the browser's cache once the file changes. */
export const fileUrl = (resource: string, id: Key, field: string, version?: string) =>
  `${base(resource)}/records/${encodeURIComponent(id)}/files/${fieldPath(field)}${version ? `?v=${encodeURIComponent(version)}` : ''}`

/** Uploads one file for a field of record `id` (`null`: the create form's). XHR, not fetch: only it reports
 * upload progress. `progress` gets 0…1. Errors as `request`'s: 401 signs out, 422 is `Invalid` on `file`. */
const upload = (resource: string, id: Key | null, field: string, file: File, progress: (done: number) => void) =>
  send<Upload>('uploads', resource, id, field, file, progress)

/** Puts a picture into rich editor `field` of record `id` (`null`: the create form's), as `upload` does; the
 * server keeps it at once and answers where anyone reaches it, for the text. */
const attachPicture = (resource: string, id: Key | null, field: string, file: Blob, progress: (done: number) => void = () => {}) =>
  send<Attachment>('attachments', resource, id, field, file, progress)

async function send<T>(kind: string, resource: string, id: Key | null, field: string, file: Blob, progress: (done: number) => void) {
  if (xsrfToken() === undefined) await csrfCookie()
  const record = id === null ? '' : `/records/${encodeURIComponent(id)}`
  const url = `${base(resource)}${record}/fields/${fieldPath(field)}/${kind}`
  const body = new FormData()
  body.append('file', file)
  const xhr = new XMLHttpRequest()
  await new Promise<void>((resolve, reject) => {
    xhr.open('POST', url)
    xhr.setRequestHeader('accept', 'application/json')
    xhr.setRequestHeader('x-kabinet-protocol', PROTOCOL)
    xhr.setRequestHeader('x-xsrf-token', xsrfToken() ?? '')
    xhr.upload.onprogress = (event) => event.lengthComputable && progress(event.loaded / event.total)
    xhr.onload = () => resolve()
    xhr.onerror = () => reject(new Error(`POST ${url}: network error`))
    xhr.send(body)
  })
  checkProtocol(xhr.status)
  if (xhr.status === 401) {
    signedIn(null)
    throw new Unauthenticated('Signed out')
  }
  const json = xhr.responseText ? JSON.parse(xhr.responseText) : null
  if (xhr.status === 422) throw json as Invalid
  if (xhr.status < 200 || xhr.status >= 300) throw new Error(json?.message ?? `POST ${url}: ${xhr.status}`)
  return json as T
}

/** An action's body. A file can't go in JSON, so a form holding one goes as multipart, a part per field
 * (README §3: the import's file is the part `file`); an empty field is left out, as an absent one. A list or an
 * object (key-value pairs, rows, ticked options) goes as JSON text, which the server reads back. */
function actionBody(values: Values, rest: { query?: string }) {
  if (!Object.values(values).some((value) => value instanceof File)) return { values, ...rest }
  const body = new FormData()
  for (const [key, value] of Object.entries<unknown>({ ...values, ...rest })) {
    if (value instanceof File) body.append(key, value)
    else if (typeof value === 'object' && value !== null) body.append(key, JSON.stringify(value))
    else if (value != null) body.append(key, String(value))
  }
  return body
}

const touch = (resource: string) => <T>(answer: T): T => {
  emit('changed', resource)
  return answer
}

function schema(resource: string) {
  if (!schemas.has(resource)) schemas.set(resource, request<ResourceSchema>('GET', `${base(resource)}/schema`).catch((error) => {
    schemas.delete(resource) // a failure isn't remembered: the next try asks again
    throw error
  }))
  return schemas.get(resource)!
}

export const api = {
  /** A request of the client's own kind to a path under its base (`/pages/reports/totals` → `/kabinet/pages/reports/totals`):
   * for a custom page's API. Sends the protocol version and the CSRF token; a 401 signs out, a 422 throws `Invalid`,
   * a 426 shows the reload screen. */
  request: <T>(method: string, path: string, body?: unknown, signal?: AbortSignal) => request<T>(method, `${prefix}${path}`, body, signal),
  /** Who is signed in; for a guest, `Unauthenticated` (and the `user` event with `null`). */
  me: async () => signedIn(await request<Me>('GET', `${prefix}/me`)),
  /** Signs in; a wrong email or password is `Invalid` on `email`. */
  login: async (email: string, password: string) => {
    // A token from before a server restart no longer decrypts: always start from a fresh one.
    await csrfCookie()
    return signedIn(await request<Me>('POST', `${prefix}/login`, { email, password }))
  },
  logout: async () => {
    await request<null>('POST', `${prefix}/logout`)
    signedIn(null)
  },
  bootstrap: () => request<Bootstrap>('GET', `${prefix}/bootstrap`),
  schema,
  page: (page: string) => request<PageSchema>('GET', `${prefix}/pages/${encodeURIComponent(page)}/schema`),
  /** One page; `query` is the list query string, e.g. `page=2&sort=-price&filter[active]=true`. */
  records: (resource: string, query: URLSearchParams) => request<ListPage>('GET', `${base(resource)}/records?${query}`),
  record: (resource: string, id: Key) => request<Record>('GET', `${base(resource)}/records/${encodeURIComponent(id)}`),
  /** A record as its view page shows it: the infolist's entries, related records by name. */
  /** `page`: one of the resource's record pages (`pages.record`), instead of its view page. */
  view: (resource: string, id: Key, page?: string) =>
    request<Record>('GET', `${base(resource)}/records/${encodeURIComponent(id)}/view${page ? `?page=${encodeURIComponent(page)}` : ''}`),
  /** `via`: made in a relation manager, under that record; the server sets the relation's keys (a morph's too). */
  create: (resource: string, values: Values, via?: Via) =>
    request<Record>('POST', `${base(resource)}/records${via ? `?${viaQuery(via)}` : ''}`, { values }).then(touch(resource)),
  /** `version`: the record's as the form loaded it; another one since is a 409 (`Stale`). */
  update: (resource: string, id: Key, values: Values, version: string) =>
    request<Record>('PATCH', `${base(resource)}/records/${encodeURIComponent(id)}`, { values, version })
      .then(touch(resource)),
  /** Deletes a record: a soft-deleted resource's goes to the trash, unless `force`. */
  delete: (resource: string, id: Key, force = false) =>
    request<null>('DELETE', `${base(resource)}/records/${encodeURIComponent(id)}${force ? '?force=true' : ''}`).then(touch(resource)),
  upload,
  attachPicture,
  restore: (resource: string, id: Key) =>
    request<Record>('POST', `${base(resource)}/records/${encodeURIComponent(id)}/restore`).then(touch(resource)),
  /** A field's options from the server (`optionsUrl` in its schema): matching `search`, or the one with `value`,
   * narrowed by the values of the fields it depends on (`depends[category_id]=1`; a blank one isn't sent). */
  options: async (url: string, query: { search?: string; value?: Key; depends?: Depends }) =>
    (await api.optionPage(url, query)).data,
  /** Page `page` (from 1, 50 a page) of a field's options; `more` says a next page has more. */
  optionPage: (url: string, query: { search?: string; value?: Key; depends?: Depends; page?: number }) => {
    const params = new URLSearchParams()
    if (query.search) params.set('search', query.search)
    if (query.value != null) params.set('value', query.value)
    if (query.page != null && query.page > 1) params.set('page', String(query.page))
    for (const [key, value] of Object.entries(query.depends ?? {})) if (value != null && value !== '') params.set(`depends[${key}]`, String(value))
    return request<{ data: Option[]; more?: true }>('GET', `${url}${url.includes('?') ? '&' : '?'}${params}`)
  },
  /** Where a record's many-to-many `relation` offers records to link (`api.options` reads it). */
  relationOptionsUrl: (resource: string, id: Key, relation: string) =>
    `${base(resource)}/records/${encodeURIComponent(id)}/relations/${relation}/options`,
  /** Links records of resource `related` to the record in its many-to-many `relation`; one linked already stays so.
   * `values`: the new links' own, when the relation's links have fields (`relation.pivot`). */
  attach: (resource: string, id: Key, relation: string, related: string, ids: Key[], values?: Values) =>
    request<null>('POST', `${base(resource)}/records/${encodeURIComponent(id)}/relations/${relation}/attach`, values ? { ids, values } : { ids }).then(touch(related)),
  /** Sets the values of the record's link to `linked` (of resource `related`), every field's of `relation.pivot`. */
  updateLink: (resource: string, id: Key, relation: string, related: string, linked: Key, values: Values) =>
    request<null>('PATCH', `${base(resource)}/records/${encodeURIComponent(id)}/relations/${relation}/links/${encodeURIComponent(linked)}`, { values }).then(touch(related)),
  /** Unlinks them; the records themselves stay. */
  detach: (resource: string, id: Key, relation: string, related: string, ids: Key[]) =>
    request<null>('POST', `${base(resource)}/records/${encodeURIComponent(id)}/relations/${relation}/detach`, { ids }).then(touch(related)),
  /** A `for_record` action's form for the record, which replaces the action's `form`; none when it has no fields for it. */
  recordActionForm: (resource: string, id: Key, action: string) =>
    request<ActionForm>('GET', `${base(resource)}/records/${encodeURIComponent(id)}/actions/${action}`).then((answer) => answer.form),
  /** Runs a record action on the record at its `version`; resolves to what to do next, if anything. The answer is
   * the changed record (with `effect`), or `{ effect: deleted }` when the action removed it. */
  recordAction: (resource: string, record: Record, action: string, values: Values) =>
    request<(Record & { effect?: Effect }) | { effect: Effect }>('POST',
      `${base(resource)}/records/${encodeURIComponent(record.id)}/actions/${action}`, { values, version: record.version })
      .then(touch(resource)).then((answer) => answer.effect),
  /** Runs a bulk action on these records, or on every record the list query matches (`{ query }`, as export gets it):
   * the result, or for a queued action the run to poll. */
  bulkAction: (resource: string, action: string, records: Key[] | { query: string }, values: Values) =>
    request<BulkResult | Accepted>('POST', `${base(resource)}/actions/${action}`,
      Array.isArray(records) ? { ids: records, values } : { values, all: true, query: records.query }).then(touch(resource)),
  /** Runs an action without records: it picks its own, in the user's scope. `query` is the table's list query
   * (filters, sort, search), for an action that works on what the table shows, such as export. A queued action
   * answers with its run. */
  standaloneAction: (resource: string, action: string, values: Values, query?: string) =>
    request<{ effect?: Effect } | Accepted>('POST', `${base(resource)}/actions/${action}`, actionBody(values, { query })).then(touch(resource)),
  /** Runs a custom page's action (protocol 1.12): no records, it answers what to do next, if anything. */
  pageAction: (page: string, action: string, values: Values) =>
    request<{ effect?: Effect }>('POST', `${prefix}/pages/${encodeURIComponent(page)}/actions/${action}`, actionBody(values, {})),
  /** A queued run changed records after its request answered: tell the resource's tables and forms. */
  touch: (resource: string) => touch(resource)(undefined),
  /** `filters`: a table's `filter[…]` and `search` params, for a metric linked to it. */
  metric: (name: string, range: string | null, filters = '') => {
    const params = new URLSearchParams(filters)
    if (range !== null) params.set('range', range)
    return request<MetricData>('GET', `${prefix}/metrics/${encodeURIComponent(name)}${params.size ? `?${params}` : ''}`)
  },
  run: (id: string) => request<Run>('GET', `${prefix}/runs/${id}`),
  notifications: () => request<{ data: Notification[]; meta: { unread: number } }>('GET', `${prefix}/notifications`),
  readNotification: (id: Key) => request<null>('POST', `${prefix}/notifications/${encodeURIComponent(id)}/read`),
  readAllNotifications: () => request<null>('POST', `${prefix}/notifications/read-all`),
  /** The state of the form's fields with `sync_on` (33), from its values; `id` `null`: a new record's form.
   * `signal` drops it once the values change again. */
  formSync: async (resource: string, id: Key | null, values: Values, signal: AbortSignal) => {
    const record = id === null ? '' : `/records/${encodeURIComponent(id)}`
    return (await request<{ fields: { [field: string]: FieldState } }>('POST', `${base(resource)}${record}/form/sync`, { values }, signal)).fields
  },
  /** A record's history, newest first (34). */
  audit: async (resource: string, id: Key) =>
    (await request<{ data: AuditEvent[] }>('GET', `${base(resource)}/records/${encodeURIComponent(id)}/audit`)).data,
  /** Global search; `signal` cancels it when a newer term supersedes it. */
  search: async (q: string, signal: AbortSignal) =>
    (await request<{ data: SearchGroup[] }>('GET', `${prefix}/search?${new URLSearchParams({ q })}`, undefined, signal)).data,
}

/** The bootstrap's `realtime` and the headers the backend's auth endpoint wants (protocol version, CSRF). */
export type RealtimeConfig<T extends Realtime = Realtime> = T & { headers: { [name: string]: string } }

/** What one subscription hears. */
export interface RealtimeSubscriber {
  /** Only this event, as the backend broadcasts it (Laravel: the event's `broadcastAs`); every event when absent. */
  event?: string
  message(data: unknown, event: string): void
  /** Whether the subscription is up; whoever needs the data polls while it isn't. */
  live?(live: boolean): void
}

/** One connection to the realtime server, shared by every subscription on the page. */
export interface RealtimeConnection {
  /**
   * A private channel by the name the backend gives it (Laravel: `Broadcast::channel('orders')`, broadcast on
   * `new PrivateChannel('orders')`). The transport adds its own prefix (`private-` for Pusher, `private:` for Ably) and
   * gets the channel authorized at `auth_endpoint`. Returns what unsubscribes; the channel is left with its last
   * subscriber.
   */
  subscribe(channel: string, subscriber: RealtimeSubscriber): () => void
  disconnect(): void
}

/**
 * A client of one realtime protocol, registered by the app (`createKabinet({ realtime: [pusher()] })`) or a runtime
 * plugin. `name` is the bootstrap's `transport` it serves; `connect` opens the connection its subscriptions share.
 */
export interface RealtimeTransport<T extends Realtime = Realtime> {
  name: T['transport']
  // A method, not a function property: a transport of one config type still fits the list of all of them.
  connect(config: RealtimeConfig<T>): RealtimeConnection
}

// All of the protocol's types, e.g. `Protocol.Record` (a namespace: some names, like `Select`, are also components').
export type * as Protocol from './protocol.js'
