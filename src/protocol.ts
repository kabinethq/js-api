// Generated from protocol/*.schema.json by `pnpm protocol`. Do not edit.
/* eslint-disable */

/**
 * What the client does after an action: say something, open a record, download a file, tell custom components, show a component in a dialog, go to a URL, fill the record form that ran it, or leave a record that is gone.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Effect".
 */
export type Effect = MessageEffect | OpenEffect | DownloadEffect | EventEffect | ModalEffect | UrlEffect | FillEffect;
/**
 * A record key: an opaque string (an integer, a UUID…); only the backend knows what it means. It travels in URL paths, so it holds no `/` and isn't `create`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Key".
 */
export type Key = string;
/**
 * A record action: the record after it (with `effect` when the client has something to do), or `{ effect: deleted }` when the record is gone.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RecordActionResult".
 */
export type RecordActionResult = RecordAfterAction | RecordGone;
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RecordAfterAction".
 */
export type RecordAfterAction = RecordFields & RecordAfterAction1;
/**
 * A record's value: a Scalar, a CheckboxList's ticked values, a Repeater's Rows, a MorphToSelect's type and key, or a KeyValueInput's Pairs.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FieldValue".
 */
export type FieldValue = Scalar | Ticked | Rows | Morphed | Pairs;
/**
 * A single value: records are flat, a relation's column comes as its own `relation.column` key.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Scalar".
 */
export type Scalar = string | number | boolean | null;
/**
 * A CheckboxList's value: the ticked options' values. Empty when none is, never null.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Ticked".
 */
export type Ticked = string[];
/**
 * A Repeater's or a Builder's value: its rows in order, each a flat object of its fields' values (a Builder's row also has its block's `type`). Empty when it has none, never null.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Rows".
 */
export type Rows = {
  [k: string]: Scalar;
}[];
/**
 * A field of a record's or an action's form: one of the vocabulary, or an app's own component (`CustomField`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FormField".
 */
export type FormField =
  | TextInput
  | MarkdownEditor
  | RichEditor
  | CodeEditor
  | NumberInput
  | DatePicker
  | DateTimePicker
  | Select
  | RelationshipSelect
  | MorphToSelect
  | Toggle
  | CheckboxList
  | KeyValueInput
  | ColorInput
  | Password
  | FileInput
  | FileUpload
  | ImageUpload
  | Repeater
  | Builder
  | CustomField;
/**
 * A column of the model, or `relation.column`: a to-one related record's, in a table or an infolist; in a form (since 1.8), a has-one or morph-one related record's. `column->key`: a value inside a JSON column; its keys may hold a `/` (`images->image/jpeg`), in a URL too.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FieldKey".
 */
export type FieldKey = string;
/**
 * A bounded expression the client evaluates (not JS); the server repeats it on save.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Expr".
 */
export type Expr =
  | {
      field: string;
    }
  | {
      value: unknown;
    }
  | {
      op: "eq" | "in";
      /**
       * @minItems 2
       * @maxItems 2
       */
      args: [Expr, Expr];
    }
  | {
      op: "filled" | "not";
      /**
       * @minItems 1
       * @maxItems 1
       */
      args: [Expr];
    }
  | {
      op: "and" | "or";
      /**
       * @minItems 1
       */
      args: [Expr, ...Expr[]];
    };
/**
 * Since 1.21: a date field's first (`min_date`) or last (`max_date`) day, both included: a `Day`, `"today"`, or `{ "field": key }`, the day another field of the form holds (no limit while it holds none). Days are the user's as the picker shows them: a moment's in the field's `timezone`, else the panel's, else the user's own; so is today. The server rejects a value past it.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DateLimit".
 */
export type DateLimit =
  | Day
  | "today"
  | {
      field: FieldKey;
    };
/**
 * A day without a time: `YYYY-MM-DD`, shown as is, never shifted by a time zone.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Day".
 */
export type Day = string;
/**
 * An IANA time zone (`Europe/Kyiv`, `UTC`) moments are shown and entered in: a field's `props.timezone`, else the bootstrap's (the panel's), else the user's own. The wire value stays a `Moment` in UTC.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TimeZone".
 */
export type TimeZone = string;
/**
 * A field of a Repeater's row: a plain value, without options from the server, files, rows of its own, or form rules (`visible_when`, `depends_on`, `sync_on`). A RichEditor since 1.23.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RowField".
 */
export type RowField = (
  TextInput | MarkdownEditor | RichEditor | NumberInput | DatePicker | DateTimePicker | Select | Toggle | CustomField
) &
  RowField1;
/**
 * `POST /kabinet/resources/{r}/actions/{name}` answering 200: a bulk action's report, or a standalone action's effect.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ActionResult".
 */
export type ActionResult = BulkResult | StandaloneResult;
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Failure".
 */
export type Failure = RecordFailure | RowFailure;
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RunStatus".
 */
export type RunStatus = "queued" | "running" | "completed" | "failed";
/**
 * What `POST {realtime.auth_endpoint}` answers: the transport's own authorization.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RealtimeAuth".
 */
export type RealtimeAuth = ChannelAuth | ConnectionToken;
/**
 * `<major>.<minor>`: a minor version only adds; a major one breaks.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ProtocolVersion".
 */
export type ProtocolVersion = string;
/**
 * A menu link to a resource, a page or an address, or a group of entries.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MenuEntry".
 */
export type MenuEntry = MenuResourceLink | MenuPageLink | MenuUrlLink | MenuGroup;
/**
 * How the panel's buttons show by default, its own (New, Edit, Save…) and actions': `icon`, `label` or `both`; absent, `both`. A button without an icon shows its label. Since 1.6.
 */
export type ButtonShow = "icon" | "label" | "both";
/**
 * How a button shows: its icon, its label, or both.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ButtonShow".
 */
export type ButtonShow1 = "icon" | "label" | "both";
/**
 * A moment: ISO 8601 in UTC with `Z`, any fraction of a second or none (`2026-12-03T10:15:30Z`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Moment".
 */
export type Moment = string;
/**
 * 1.23: a value a form or an action sends: any FieldValue, or for a FileUpload or a FileInput the upload it made (`{ upload }`, `POST /kabinet/uploads`) or, for a FileUpload with `from_media`, a file picked on its disk (`{ url }`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "InputValue".
 */
export type InputValue =
  | FieldValue
  | {
      upload: string;
    }
  | {
      url: string;
    };
/**
 * A 204 has no body.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "NoContent".
 */
export type NoContent = null;
/**
 * A table column.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Column".
 */
export type Column = TextColumn | NumberColumn | DateColumn | BadgeColumn | BooleanColumn | ImageColumn | CustomColumn;
/**
 * A table filter: `filter[key]=…` in the list query.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Filter".
 */
export type Filter =
  BooleanFilter | SelectFilter | RangeFilter | DateRangeFilter | DateFilter | TextFilter | CustomFilter;
/**
 * A read-only value of the view page, visible by the same rules as its field or column.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Entry".
 */
export type Entry =
  | TextEntry
  | HtmlEntry
  | NumberEntry
  | DateEntry
  | BadgeEntry
  | BooleanEntry
  | FileEntry
  | ImageEntry
  | TableEntry
  | CustomEntry;
/**
 * An entry of a TableEntry's row: a plain value of the row, by its key.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RowEntry".
 */
export type RowEntry = TextEntry | NumberEntry | DateEntry | BadgeEntry | BooleanEntry;
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MetricData".
 */
export type MetricData = ValueData | ProgressData | PartitionData | TrendData;
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Block".
 */
export type Block =
  | SectionBlock
  | GridBlock
  | TabsBlock
  | TableBlock
  | FormBlock
  | InfolistBlock
  | ActionsBlock
  | MetricBlock
  | ComponentBlock;
/**
 * How the create / edit form opens; the resource decides, not the user.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FormMode".
 */
export type FormMode = "page" | "modal" | "drawer";
/**
 * A tree of blocks; the server has dropped what this user may not see, and the containers left empty.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Layout".
 */
export type Layout = Block[];
/**
 * How a button shows: its icon, its label, or both.
 */
export type ButtonShow2 = "icon" | "label" | "both";
/**
 * A record (show, create, update, restore), a list row, or a record as its view page shows it.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Record".
 */
export type Record = RecordFields;

export interface Protocol {}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MessageEffect".
 */
export interface MessageEffect {
  type: "message";
  message: string;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "OpenEffect".
 */
export interface OpenEffect {
  type: "open";
  resource: string;
  record: Key;
  /**
   * Since 1.10: the record page (`pages.record`) to open instead of its view page or form.
   */
  page?: string;
}
/**
 * A file the action made, for the user who ran it: `GET /kabinet/downloads/{id}`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DownloadEffect".
 */
export interface DownloadEffect {
  type: "download";
  url: string;
  name: string;
}
/**
 * Handed to custom components on the frontend's event bus; the standard UI does nothing with it.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "EventEffect".
 */
export interface EventEffect {
  type: "event";
  name: string;
  payload?: {};
}
/**
 * A dialog showing a component from the frontend's registry with these props.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ModalEffect".
 */
export interface ModalEffect {
  type: "modal";
  title: string;
  component: string;
  props: {};
}
/**
 * Since 1.7: the browser goes to `url`, an http(s) or same-site address, in a new tab when `new_tab`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "UrlEffect".
 */
export interface UrlEffect {
  type: "url";
  url: string;
  new_tab?: true;
}
/**
 * Since 1.23: the answer of a form action (`fills`): the client puts `values` into the record form that ran it, saving nothing.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FillEffect".
 */
export interface FillEffect {
  type: "fill";
  values: {};
}
/**
 * What every record has: its key, its field values, `version`, `can`, and, when soft-deleted, `trashed`; `title` when the resource has a title attribute; a list row and the view page also `display` when the server formats a value.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RecordFields".
 */
export interface RecordFields {
  id: Key;
  /**
   * The record's title, as global search shows it (the resource's title attribute). Written when the resource has one.
   */
  title?: string;
  values: Values;
  display?: Display;
  urls?: Urls;
  links?: Links;
  pivot?: Values1;
  /**
   * Since 1.17: this record's form, when its fields depend on the record: shown and edited by it instead of the resource's `form`. Written by the answers that carry the record's form values (show, create, update), and only for a resource with such fields.
   */
  form?: FormField[];
  can: Abilities | TrashedAbilities;
  /**
   * Opaque; the same while the stored row is the same, different after any change to it. Sent back on update and record actions to catch a concurrent change (409).
   */
  version: string;
  trashed?: true;
}
/**
 * A record's field, column and entry values by key (`category.name` for a related record's, computed ones too).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Values".
 */
export interface Values {
  [k: string]: FieldValue;
}
/**
 * A MorphToSelect's value: the record's type (a resource's name) and its key. Null when it names none.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Morphed".
 */
export interface Morphed {
  type: string;
  key: Key;
}
/**
 * 1.23: a KeyValueInput's value: text by key. Empty when it has none.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Pairs".
 */
export interface Pairs {
  [k: string]: string;
}
/**
 * Text the server made for a column or entry (`display`), by its key: shown instead of the value. The value itself stays, for sorting, summaries and custom components. Absent when there is none.
 */
export interface Display {
  [k: string]: string;
}
/**
 * Since 1.10: a column's or entry's value as a link, by its key: an `http(s)`, `mailto:`, `tel:` or (since 1.21) `viber:` address or one on this site (`/…`), in a new tab with `new_tab`. Since 1.21 `links` are links shown after the value, each with its label, opened as `new_tab` says; `url` is then optional. Absent when there is none.
 */
export interface Urls {
  [k: string]: {
    [k: string]: unknown;
  } & {
    url?: string;
    new_tab: boolean;
    /**
     * @minItems 1
     */
    links?: [
      {
        label: string;
        url: string;
      },
      ...{
        label: string;
        url: string;
      }[]
    ];
  };
}
/**
 * Since 1.16: a column's or entry's value as a link to a record the user may view, by its key: `record` of `resource`, opened as that resource opens its own at `opens`: its `view` page, its form (`edit`) or one of its `pages.record`. Absent when there is none.
 */
export interface Links {
  [k: string]: {
    resource: string;
    record: string;
    opens: string;
  };
}
/**
 * A record's field, column and entry values by key (`category.name` for a related record's, computed ones too).
 */
export interface Values1 {
  [k: string]: FieldValue;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TextInput".
 */
export interface TextInput {
  key: FieldKey;
  component: "TextInput";
  props: FormProps & {
    /**
     * Since 1.23: the editor shows how many characters the value has (with `maxLength`: of how many).
     */
    show_count?: true;
    minLength?: number;
    maxLength?: number;
    /**
     * Edited in a textarea of this many lines, its line breaks kept. Since 1.18.
     */
    rows?: number;
  };
}
/**
 * What every form field (of a record or an action) may say. A flag is written only when true. `default`: what create stores for a field the user can't write.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FormProps".
 */
export interface FormProps {
  label: string;
  /**
   * A hint shown under the field. Since 1.4.
   */
  helper_text?: string;
  /**
   * Since 1.21: a "?" by the field that opens `title` with `html`, a whole HTML document shown apart from the panel (a sandbox that runs no script).
   */
  hint?: {
    title: string;
    html: string;
  };
  required?: true;
  /**
   * The field takes the form's whole width, not the narrower column the others share (a rich text editor). Since 1.6.
   */
  full_width?: true;
  /**
   * Absent: writable. `false`: read-only for this user, who sees it; their input is ignored. `"create"`: writable on create, read-only on a saved record, whose update ignores its input. Since 1.2.
   */
  editable?: false | "create";
  default?: Scalar;
  visible_when?: Expr;
  /**
   * @minItems 1
   */
  depends_on?: [string, ...string[]];
  /**
   * Since 1.23: the tab of the form it shows on. Fields with a tab show in tabs, in the order their tabs first come; a field without one shows above the tabs. A save that fails switches to the first tab with an error and marks every tab that has one.
   */
  tab?: string;
  /**
   * Record forms (33): fields whose change makes the client ask the server for this field's state (`…/form/sync`). Shown whole to whoever sees the field, even if it names a field hidden from them.
   *
   * @minItems 1
   */
  sync_on?: [string, ...string[]];
}
/**
 * A text field written in Markdown; the value is the Markdown source.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MarkdownEditor".
 */
export interface MarkdownEditor {
  key: FieldKey;
  component: "MarkdownEditor";
  props: FormProps & {
    /**
     * Since 1.23: the editor shows how many characters the value has (with `maxLength`: of how many).
     */
    show_count?: true;
    maxLength?: number;
  };
}
/**
 * Formatted text; the value is HTML. The server keeps only the basic markup (protocol docs: BASIC): p, br, strong, em, u, s, code, pre, blockquote, h2, h3, ul, ol, li, hr, a with an http, https, mailto or relative href, and tables (table, caption, colgroup, col, thead, tbody, tfoot, tr, th, td, with colspan and rowspan on cells and span on columns); or the `markup` it names instead. Anything else is removed on save and when sent, unless `raw`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RichEditor".
 */
export interface RichEditor {
  key: FieldKey;
  component: "RichEditor";
  props: FormProps & {
    /**
     * Since 1.23: the editor shows how many characters the value has (with `maxLength`: of how many).
     */
    show_count?: true;
    maxLength?: number;
    markup?: Markup;
    /**
     * The server keeps the HTML as given, unsanitized: the app's choice, for trusted authors. Never with `markup`. Since 1.4.
     */
    raw?: true;
    /**
     * The editor takes pictures: each is uploaded at once (`POST /kabinet/uploads`, as for a FileUpload; before 1.23 `POST …/fields/{field}/attachments`) and the text holds the URL it answers with (`Attachment`). Checked as an ImageUpload's: `accept`, `max_size` in bytes. The markup keeps `img` with `src`, `alt`, `width` and `height`. Since 1.18.
     */
    attachments?: {
      accept: string[];
      max_size: number;
    };
  };
}
/**
 * The HTML the server keeps for a rich text field when it differs from the basic set: all of it, lowercase and sorted, as `elements` and the `attributes` kept on them. Never an element that runs, embeds or takes input (`script`, `style`, `iframe`, `object`, `embed`, `form`, `input`, `textarea`, `button`, `link`, `meta`, `base`), an event handler (`on…`), `srcdoc`, `formaction` or `xlink:href`; URL attributes (`href`, `src`, `cite`) keep only http, https, mailto and relative URLs. Since 1.4.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Markup".
 */
export interface Markup {
  elements: string[];
  attributes: string[];
}
/**
 * Source code or other plain text kept exactly as typed, shown in a monospace font.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CodeEditor".
 */
export interface CodeEditor {
  key: FieldKey;
  component: "CodeEditor";
  props: FormProps & {
    maxLength?: number;
    /**
     * What the code is written in, such as json, sql or html: a hint for highlighting only.
     */
    language?: string;
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "NumberInput".
 */
export interface NumberInput {
  key: FieldKey;
  component: "NumberInput";
  props: FormProps & {
    min?: number;
    /**
     * Since 1.18.
     */
    max?: number;
  };
}
/**
 * A day: the value is a `Day` (`2026-12-07`), never shifted by a time zone.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DatePicker".
 */
export interface DatePicker {
  key: FieldKey;
  component: "DatePicker";
  props: FormProps & {
    min_date?: DateLimit;
    max_date?: DateLimit;
    /**
     * Since 1.21: the days of the week it takes no day on, 0 (Sunday) to 6 (Saturday), as JavaScript's `getDay`.
     *
     * @minItems 1
     */
    disabled_weekdays?: [number, ...number[]];
  };
}
/**
 * A moment: the value is a `Moment` in UTC; the client shows and takes it in the field's `timezone`, else the panel's, else the user's own.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DateTimePicker".
 */
export interface DateTimePicker {
  key: FieldKey;
  component: "DateTimePicker";
  props: FormProps & {
    timezone?: TimeZone;
    min_date?: DateLimit;
    max_date?: DateLimit;
    /**
     * Since 1.21: the days of the week it takes no day on, 0 (Sunday) to 6 (Saturday), as JavaScript's `getDay`.
     *
     * @minItems 1
     */
    disabled_weekdays?: [number, ...number[]];
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Select".
 */
export interface Select {
  key: FieldKey;
  component: "Select";
  props: FormProps & {
    options: Option[];
  };
}
/**
 * A static option of a Select or a SelectFilter; with `depends`, shown only while each named field has one of the listed values.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Option".
 */
export interface Option {
  value: string;
  label: string;
  depends?: {
    /**
     * @minItems 1
     */
    [k: string]: [string, ...string[]];
  };
}
/**
 * Options come from `optionsUrl` (`?search`, `?value`, `?depends[...]`). The value is one key, or with `multiple` a list of keys: the records a many-to-many relationship links, saved by linking.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RelationshipSelect".
 */
export interface RelationshipSelect {
  key: FieldKey;
  component: "RelationshipSelect";
  props: FormProps & {
    optionsUrl: string;
    multiple?: true;
  };
}
/**
 * A record of one of several resources (a morph-to relationship): a type from `types`, then that type's record, whose options come from the type's `optionsUrl` as a RelationshipSelect's do. The value is `Morphed`, or null.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MorphToSelect".
 */
export interface MorphToSelect {
  key: FieldKey;
  component: "MorphToSelect";
  props: FormProps & {
    /**
     * @minItems 1
     */
    types: [
      {
        value: string;
        label: string;
        optionsUrl: string;
      },
      ...{
        value: string;
        label: string;
        optionsUrl: string;
      }[]
    ];
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Toggle".
 */
export interface Toggle {
  key: FieldKey;
  component: "Toggle";
  props: FormProps;
}
/**
 * Several of fixed options, ticked: the value is a JSON list of the ticked options' values, in the options' order. Options with the same `group` sit together under its name.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CheckboxList".
 */
export interface CheckboxList {
  key: FieldKey;
  component: "CheckboxList";
  props: FormProps & {
    options: CheckboxOption[];
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CheckboxOption".
 */
export interface CheckboxOption {
  value: string;
  label: string;
  /**
   * The heading it sits under; consecutive options of one group form it.
   */
  group?: string;
}
/**
 * Pairs of a key and its text: the value is a JSON object of strings, in the order entered. Keys are distinct and not blank. Since 1.18.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "KeyValueInput".
 */
export interface KeyValueInput {
  key: FieldKey;
  component: "KeyValueInput";
  props?: FormProps & {
    /**
     * The keys' heading, when not "Key".
     */
    key_label?: string;
    /**
     * The values' heading, when not "Value".
     */
    value_label?: string;
  };
}
/**
 * A colour, `#rrggbb` in lower case, picked in the browser's own picker. Since 1.19.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ColorInput".
 */
export interface ColorInput {
  key: FieldKey;
  component: "ColorInput";
  props?: FormProps;
}
/**
 * A new password or another secret: the record's value is always null, so the stored one never leaves the server; null or blank keeps it.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Password".
 */
export interface Password {
  key: FieldKey;
  component: "Password";
  props: FormProps & {
    /**
     * The shortest it takes, when not 8. Since 1.5.
     */
    minLength?: number;
    /**
     * Edited in a textarea, its line breaks kept. Since 1.5.
     */
    multiline?: true;
  };
}
/**
 * An action's file: uploaded first (`POST /kabinet/uploads` with `resource` or `page`, `action` and `field`), then sent as `{ upload }`; the handler gets its path. Since 1.23; before, a multipart part named after the field.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FileInput".
 */
export interface FileInput {
  key: FieldKey;
  component: "FileInput";
  props: FormProps & {
    /**
     * @minItems 1
     */
    accept?: [string, ...string[]];
  };
}
/**
 * A record's file: uploaded first (`POST /kabinet/uploads` with `resource`, `record` for an existing one, and `field`), then saved as `{ upload }`; `null` removes it. The record's value is the file name.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FileUpload".
 */
export interface FileUpload {
  key: FieldKey;
  component: "FileUpload";
  props: FormProps & {
    /**
     * Since 1.23: the field also takes a file the panel's file picker (a plugin's) gives, saved as `{ url }`: the picked file's URL, which must be on the field's disk. Such a file is shared: the field never deletes it.
     */
    from_media?: true;
    /**
     * @minItems 1
     */
    accept: [string, ...string[]];
    /**
     * Bytes.
     */
    max_size: number;
  };
}
/**
 * FileUpload for an image: the server accepts only PNG, JPEG, GIF, WebP or (since 1.17) AVIF bytes, of a type `accept` names, and serves it inline.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ImageUpload".
 */
export interface ImageUpload {
  key: FieldKey;
  component: "ImageUpload";
  props: FormProps & {
    /**
     * Since 1.23: the field also takes a file the panel's file picker (a plugin's) gives, saved as `{ url }`: the picked file's URL, which must be on the field's disk. Such a file is shared: the field never deletes it.
     */
    from_media?: true;
    /**
     * @minItems 1
     */
    accept: [string, ...string[]];
    /**
     * Bytes.
     */
    max_size: number;
  };
}
/**
 * A list of rows, each a small form of its own `fields`. Its value is `Rows`; a row's error is keyed `key.index.field` (`contacts.0.name`), the list's own as `key`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Repeater".
 */
export interface Repeater {
  key: FieldKey;
  component: "Repeater";
  props: FormProps & {
    /**
     * @minItems 1
     */
    fields: [RowField, ...RowField[]];
    minItems?: number;
    maxItems?: number;
    /**
     * Since 1.11. A row's fields on one line, their labels once above the rows.
     */
    inline?: true;
  };
}
/**
 * A field rendered by a component of the app's frontend, named `vendor/Component`, so it never clashes with the vocabulary. The server checks its value by the rules of the field it was built from; `props` carry the common ones and whatever the component needs.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CustomField".
 */
export interface CustomField {
  key: FieldKey;
  component: string;
  props: FormProps;
}
export interface RowField1 {
  props?: {};
}
/**
 * A list of rows of several kinds (`blocks`): a row's `type` names its block, its other keys are that block's `fields`. Its value is `Rows`; errors are keyed as a Repeater's (`content.0.text`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Builder".
 */
export interface Builder {
  key: FieldKey;
  component: "Builder";
  props: FormProps & {
    /**
     * @minItems 1
     */
    blocks: [BuilderBlock, ...BuilderBlock[]];
    minItems?: number;
    maxItems?: number;
  };
}
/**
 * One kind of a Builder's rows: `name` is the row's `type`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BuilderBlock".
 */
export interface BuilderBlock {
  name: string;
  label: string;
  /**
   * @minItems 1
   */
  fields: [RowField, ...RowField[]];
}
/**
 * What the server says this user may do to a live record.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Abilities".
 */
export interface Abilities {
  update: boolean;
  delete: boolean;
  /**
   * The record actions (`target: record`) this user may run on this record now, by name. Written when the resource has record actions; the client hides the others, and running one not listed is refused (403).
   */
  actions?: string[];
  /**
   * Since 1.22. Labels of record actions in `actions` that word themselves by this record, by name, such as `Resume` for a paused letter's `send`: the client shows them instead of the action's `label`.
   */
  labels?: {
    [k: string]: string;
  };
}
/**
 * A deleted record changes only by being restored or deleted for good.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TrashedAbilities".
 */
export interface TrashedAbilities {
  update: false;
  delete: false;
  restore: boolean;
  force_delete: boolean;
}
export interface RecordAfterAction1 {
  effect?: Effect;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RecordGone".
 */
export interface RecordGone {
  effect: DeletedEffect;
}
/**
 * The record action removed its record: close it, refresh lists.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DeletedEffect".
 */
export interface DeletedEffect {
  type: "deleted";
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BulkResult".
 */
export interface BulkResult {
  total: number;
  succeeded: number;
  failed: number;
  failures: Failure[];
}
/**
 * A record the action skipped. `id` echoes the request, so it may not be a key the resource has. `reason`: `not_found`, `forbidden`, `in_use`, `deleted`, `not_deleted`, `error`, or a handler's own 4xx text.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RecordFailure".
 */
export interface RecordFailure {
  id: string;
  reason: string;
}
/**
 * An import's skipped row: its number in the file (the header is row 1) and the errors a form would show.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RowFailure".
 */
export interface RowFailure {
  row: number;
  errors: Errors;
}
/**
 * Validation errors by field (`filter.status` for a filter): one message per field, in the order of the form.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Errors".
 */
export interface Errors {
  /**
   * @minItems 1
   * @maxItems 1
   */
  [k: string]: [string];
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "StandaloneResult".
 */
export interface StandaloneResult {
  effect?: Effect;
}
/**
 * A queued action's 202: the run to poll, just queued.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Accepted".
 */
export interface Accepted {
  run: Key;
  status: "queued";
}
/**
 * A queued action's run: its bulk report so far. `file`: what it produced (an export), once completed. `values`: a form action's values for the form (since 1.23), once completed.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Run".
 */
export interface Run {
  id: Key;
  action: string;
  status: RunStatus;
  total: number;
  succeeded: number;
  failed: number;
  failures: Failure[];
  file?: {
    name: string;
    url: string;
  };
  values?: {};
}
/**
 * Since 1.22. `GET /kabinet/resources/{r}/records/{id}/actions/{action}`: the form of a record action with `for_record`, for that record, checked as running it is (`403` when the user may not run it on the record, `404` when it isn't found or the action isn't a record action). No `form`: the action has no fields for this record.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ActionForm".
 */
export interface ActionForm {
  /**
   * @minItems 1
   */
  form?: [FormField, ...FormField[]];
}
/**
 * The signed-in user (`GET /kabinet/me`, `POST /kabinet/login`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Me".
 */
export interface Me {
  id: Key;
  name: string;
  email: string;
}
/**
 * The Pusher protocol's signature for a private channel (`POST {realtime.auth_endpoint}`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ChannelAuth".
 */
export interface ChannelAuth {
  auth: string;
}
/**
 * A Centrifugo connection token for the signed-in user (`POST {realtime.auth_endpoint}`): a JWT (HS256) whose `sub` is the user's key and `exp` its expiry.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ConnectionToken".
 */
export interface ConnectionToken {
  token: string;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Bootstrap".
 */
export interface Bootstrap {
  protocol: ProtocolVersion;
  resources: MenuItem[];
  pages: MenuItem[];
  /**
   * The menu as the user sees it, in order: links to resources and pages, and groups of them. Entries the user may not open are already left out, and so are groups left empty.
   */
  menu: MenuEntry[];
  notifications: NotificationsConfig;
  theme?: Theme;
  /**
   * Since 1.13: frontend plugins' options by package name, such as `{ "@kabinethq/tabs": { "new": "start" } }`; each plugin says what its own mean. Absent: none.
   */
  plugins?: {
    [k: string]: {};
  };
  /**
   * Since 1.12: what the header shows. `name`: absent, the page's own title (the app's name); `logo`: an image's URL, shown instead of the name, which becomes its text. Absent: the page's title.
   */
  brand?: {
    name?: string;
    logo?: string;
  };
  buttons?: ButtonShow;
  /**
   * How cards show their heading: `plain`, a title over the card's toolbar; `bar`, a strip across its top with the card's actions at its right. Absent: the theme's default, else `plain`. Since 1.14; `plain` since 1.15.
   */
  headings?: "plain" | "bar";
  timezone?: TimeZone;
  /**
   * The language the backend writes its text in (labels, messages), as a BCP 47 tag (`uk`, `en-US`). The panel shows its own text in it, from a language pack when it has one, English otherwise. Absent: the browser's language.
   */
  locale?: string;
}
/**
 * A resource or page the user may open, in registration order. The menu itself is `menu`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MenuItem".
 */
export interface MenuItem {
  name: string;
  label: string;
  /**
   * An icon's name in the frontend's registry (Lucide's names for the built-in set). An unknown name shows no icon.
   */
  icon?: string;
}
/**
 * Opens the resource it names: its list; with `filters`, the list with those filters set (the user may change them); with `record`, that record (its view page, or its form without one); with `create`, the create form. At most one of the three.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MenuResourceLink".
 */
export interface MenuResourceLink {
  label: string;
  /**
   * An icon's name in the frontend's registry. An unknown name shows no icon.
   */
  icon?: string;
  resource: string;
  /**
   * Filter values by filter key, as the list's `filter[…]` query takes them: `{ "status": "paid", "price": { "min": "5" } }`.
   */
  filters?: {
    [k: string]: unknown;
  };
  record?: Key;
  create?: true;
}
/**
 * Opens the page it names.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MenuPageLink".
 */
export interface MenuPageLink {
  label: string;
  /**
   * An icon's name in the frontend's registry. An unknown name shows no icon.
   */
  icon?: string;
  page: string;
}
/**
 * Goes to an address outside the panel's screens: a path on the same site, or another site's absolute URL, which opens in a new tab.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MenuUrlLink".
 */
export interface MenuUrlLink {
  label: string;
  /**
   * An icon's name in the frontend's registry. An unknown name shows no icon.
   */
  icon?: string;
  /**
   * A path (`/…`) or an `http`/`https` URL: never a script.
   */
  url: string;
}
/**
 * A group of entries, never empty.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MenuGroup".
 */
export interface MenuGroup {
  label: string;
  /**
   * An icon's name in the frontend's registry. An unknown name shows no icon.
   */
  icon?: string;
  /**
   * @minItems 1
   */
  items: [MenuEntry, ...MenuEntry[]];
}
/**
 * `poll`: seconds between polls; `realtime`: how new notifications are pushed, `null` when the backend has no realtime transport the protocol knows (the client then only polls).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "NotificationsConfig".
 */
export interface NotificationsConfig {
  poll: number;
  realtime: PusherRealtime | CentrifugoRealtime | OtherRealtime | null;
}
/**
 * A Pusher-protocol server (Reverb, Soketi, Pusher). `channel` is the user's private channel `private-kabinet.users.{id}`; `auth_endpoint` signs a subscription to it, or to another private channel the backend allows (since 1.20).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "PusherRealtime".
 */
export interface PusherRealtime {
  transport: "pusher";
  key: string;
  host: string;
  port: number;
  scheme: "http" | "https";
  channel: string;
  event: string;
  /**
   * Where the signed-in user gets the transport's authorization (same origin, session and CSRF).
   */
  auth_endpoint: string;
}
/**
 * A Centrifugo server. `url`: its WebSocket endpoint; `auth_endpoint` gives a connection token, and with `{"channel": …}` in the body a token to join another channel (since 1.20); `channel` is the user-limited channel `kabinet.users#{id}`, which Centrifugo lets only that user join.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CentrifugoRealtime".
 */
export interface CentrifugoRealtime {
  transport: "centrifugo";
  url: string;
  channel: string;
  event: string;
  /**
   * Where the signed-in user gets the transport's authorization (same origin, session and CSRF).
   */
  auth_endpoint: string;
}
/**
 * Any other transport (since 1.20): the frontend connects through the client registered under `transport`, and the other fields are that client's. A frontend with no such client only polls.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "OtherRealtime".
 */
export interface OtherRealtime {
  transport: string;
  channel: string;
  event: string;
  /**
   * Where the signed-in user gets the transport's authorization (same origin, session and CSRF).
   */
  auth_endpoint: string;
  [k: string]: unknown;
}
/**
 * The look the panel starts in: `light`, `dark`, or `system` (the device's). With `switcher`, the user may change it; their choice stays on their device. Without `theme`, the device's, no switcher. `name`: the visual theme the panel starts in, a frontend theme plugin's name such as `slate`; without it, the panel's default theme. With `picker`, the user may choose among the themes the frontend has; their choice stays on their device. Without `picker`, `name` is the only theme.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Theme".
 */
export interface Theme {
  default: "system" | "light" | "dark";
  switcher?: true;
  name?: string;
  picker?: true;
}
/**
 * A value with its label: a related record's key, an enum's value, a metric's range.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Choice".
 */
export interface Choice {
  value: string;
  label: string;
}
/**
 * A 422: `message` is the first error (Laravel adds `(and N more errors)`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Invalid".
 */
export interface Invalid {
  message: string;
  errors: Errors;
}
/**
 * Any other error (401, 403, 404, 409, 419, 429): what went wrong, for a person; a policy's refusal carries its own text.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Message".
 */
export interface Message {
  message: string;
  /**
   * A reason the client acts on, whatever language `message` is in (since 1.23): `stale`, a 409 for a command whose `version` is no longer the record's.
   */
  code?: "stale";
}
/**
 * 426: the client sent an `X-Kabinet-Protocol` of another major version, or not `<major>.<minor>`. `protocol`: the version the server speaks.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ProtocolMismatch".
 */
export interface ProtocolMismatch {
  message: "Unsupported protocol version.";
  protocol: ProtocolVersion;
}
/**
 * `filter`: the filter shown in this column's header. `edit`: the form field a cell changes, with the fields that depend on it (`depends_on`, `visible_when`, `sync_on`); shown to a user who may update the record and change that field.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ColumnProps".
 */
export interface ColumnProps {
  label: string;
  sortable?: true;
  searchable?: true;
  filter?: string;
  edit?: string;
  /**
   * The column's width as a CSS length; columns without one share what is left.
   */
  width?: string;
  /**
   * Since 1.14: a button next to the value copies it as shown.
   */
  copyable?: true;
  /**
   * Since 1.14: the user may hide or show the column; `hidden`: it starts hidden.
   */
  toggleable?: "shown" | "hidden";
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TextColumn".
 */
export interface TextColumn {
  key: FieldKey;
  component: "TextColumn";
  props: ColumnProps;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "NumberColumn".
 */
export interface NumberColumn {
  key: FieldKey;
  component: "NumberColumn";
  props: ColumnProps & {
    /**
     * @minItems 1
     */
    summaries?: ["sum" | "avg", ...("sum" | "avg")[]];
    /**
     * The footer's names for the summaries, by summary, instead of the client's own: a text, or false for the number alone (`33 695`, not `Sum 33 695`).
     */
    summary_labels?: {
      [k: string]: string | false;
    };
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DateColumn".
 */
export interface DateColumn {
  key: FieldKey;
  component: "DateColumn";
  props: ColumnProps & {
    /**
     * The value is a moment (`Moment`), shown in the user's time zone; without it, a day (`Day`).
     */
    time?: true;
    timezone?: TimeZone;
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BadgeColumn".
 */
export interface BadgeColumn {
  key: FieldKey;
  component: "BadgeColumn";
  props: ColumnProps & {
    options: Choice[];
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BooleanColumn".
 */
export interface BooleanColumn {
  key: FieldKey;
  component: "BooleanColumn";
  props: ColumnProps;
}
/**
 * Since 1.17: the record's image, from `GET …/records/{id}/files/{key}`; the value is the file's name, null without one.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ImageColumn".
 */
export interface ImageColumn {
  key: FieldKey;
  component: "ImageColumn";
  props: ColumnProps;
}
/**
 * A column rendered by a component of the app's frontend, named `vendor/Component`. It gets the value the column it was built from would show, and sorts, searches and sums as that column; `props` carry the common ones and whatever the component needs.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CustomColumn".
 */
export interface CustomColumn {
  key: FieldKey;
  component: string;
  props: ColumnProps;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FilterProps".
 */
export interface FilterProps {
  label: string;
  /**
   * Since 1.6. The value the filter starts with, as the client sends it: `filter[key]=default`, or a range's parts (`{ "min": "5" }`). The user may clear it, unless `required`.
   */
  default?:
    | string
    | {
        [k: string]: string;
      };
  /**
   * Since 1.6. The filter can't be cleared: without a value the server takes `default`, which it always has.
   */
  required?: true;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BooleanFilter".
 */
export interface BooleanFilter {
  key: FieldKey;
  component: "BooleanFilter";
  props: FilterProps;
}
/**
 * Static `options` or `optionsUrl`, never both; `depends_on` names other filters.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "SelectFilter".
 */
export interface SelectFilter {
  key: FieldKey;
  component: "SelectFilter";
  props: FilterProps & {
    options?: Option[];
    optionsUrl?: string;
    /**
     * @minItems 1
     */
    depends_on?: [string, ...string[]];
  };
}
/**
 * `filter[key][min]` / `filter[key][max]`: whole numbers, or with `decimal` numbers such as `9.99` too.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RangeFilter".
 */
export interface RangeFilter {
  key: FieldKey;
  component: "RangeFilter";
  props: FilterProps & {
    decimal?: true;
  };
}
/**
 * `filter[key][from]` (inclusive) / `filter[key][before]` (exclusive), either may be left out: days (`Day`), or with `time` moments (`Moment`). The client turns the days a user picks into the moments they begin in the user's time zone, so `from=2026-12-01&before=2026-12-08` is the first week of December.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DateRangeFilter".
 */
export interface DateRangeFilter {
  key: FieldKey;
  component: "DateRangeFilter";
  props: FilterProps & {
    /**
     * The value is a moment (`Moment`), shown in the user's time zone; without it, a day (`Day`).
     */
    time?: true;
    timezone?: TimeZone;
  };
}
/**
 * `filter[key]=YYYY-MM-DD`: one day, picked in a calendar. With `week` the day stands for its week, Monday to Sunday: the client sends that Monday, and the server takes any day as its week's Monday. Since 1.19.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DateFilter".
 */
export interface DateFilter {
  key: FieldKey;
  component: "DateFilter";
  props: FilterProps & {
    /**
     * The day picks its week; the value is the week's Monday.
     */
    week?: true;
  };
}
/**
 * Since 1.8. `filter[key]=text`: free text the server matches its own way (an exact column by default).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TextFilter".
 */
export interface TextFilter {
  key: FieldKey;
  component: "TextFilter";
  props: FilterProps;
}
/**
 * Since 1.22. A filter edited by a component of the app's frontend, named `vendor/Component`: `filter[key]=text`, one string the component sets. A client without it shows a text box.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CustomFilter".
 */
export interface CustomFilter {
  key: FieldKey;
  component: string;
  props?: FilterProps;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TextEntry".
 */
export interface TextEntry {
  key: FieldKey;
  component: "TextEntry";
  props: EntryProps;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "EntryProps".
 */
export interface EntryProps {
  label: string;
  /**
   * Since 1.14: a button next to the value copies it as shown.
   */
  copyable?: true;
}
/**
 * Formatted text from HTML, such as a RichEditor's. The server sends only the markup its RichEditor keeps (`markup`, else the basic set; as stored when `raw`); the client renders it apart from the page's styles.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "HtmlEntry".
 */
export interface HtmlEntry {
  key: FieldKey;
  component: "HtmlEntry";
  props: EntryProps & {
    markup?: Markup;
    /**
     * The HTML is sent as stored, unsanitized. Never with `markup`. Since 1.4.
     */
    raw?: true;
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "NumberEntry".
 */
export interface NumberEntry {
  key: FieldKey;
  component: "NumberEntry";
  props: EntryProps;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "DateEntry".
 */
export interface DateEntry {
  key: FieldKey;
  component: "DateEntry";
  props: EntryProps & {
    /**
     * The value is a moment (`Moment`), shown in the user's time zone; without it, a day (`Day`).
     */
    time?: true;
    timezone?: TimeZone;
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BadgeEntry".
 */
export interface BadgeEntry {
  key: FieldKey;
  component: "BadgeEntry";
  props: EntryProps & {
    options: Choice[];
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "BooleanEntry".
 */
export interface BooleanEntry {
  key: FieldKey;
  component: "BooleanEntry";
  props: EntryProps;
}
/**
 * A link to the record's file: `GET …/records/{id}/files/{key}`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FileEntry".
 */
export interface FileEntry {
  key: FieldKey;
  component: "FileEntry";
  props: EntryProps;
}
/**
 * The record's image, shown from `GET …/records/{id}/files/{key}`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ImageEntry".
 */
export interface ImageEntry {
  key: FieldKey;
  component: "ImageEntry";
  props: EntryProps;
}
/**
 * A Repeater's rows on the view page, as a small table: one column per `entries` item, keyed by the row's keys. Its value is `Rows`, `[]` when empty.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TableEntry".
 */
export interface TableEntry {
  key: FieldKey;
  component: "TableEntry";
  props: EntryProps & {
    /**
     * @minItems 1
     */
    entries: [RowEntry, ...RowEntry[]];
  };
}
/**
 * An entry rendered by a component of the app's frontend, named `vendor/Component`. It gets the value the entry it was built from would show; `props` carry the common ones and whatever the component needs. Not built from a file or image entry.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "CustomEntry".
 */
export interface CustomEntry {
  key: FieldKey;
  component: string;
  props: EntryProps;
}
/**
 * A ValueMetric; with ranges also `previous`, the period before of the same length.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ValueData".
 */
export interface ValueData {
  value: number;
  previous?: number;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ProgressData".
 */
export interface ProgressData {
  value: number;
  target: number;
}
/**
 * One slice per option, in the options' order, empty ones too.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "PartitionData".
 */
export interface PartitionData {
  slices: {
    key: string;
    label: string;
    value: number;
  }[];
}
/**
 * One point per day, oldest first, today last, empty days 0.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TrendData".
 */
export interface TrendData {
  /**
   * @minItems 1
   */
  points: [
    {
      label: Day;
      value: number;
    },
    ...{
      label: Day;
      value: number;
    }[]
  ];
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "NotificationList".
 */
export interface NotificationList {
  data: Notification[];
  meta: {
    unread: number;
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Notification".
 */
export interface Notification {
  id: Key;
  title: string;
  body: string;
  status: "success" | "warning" | "danger";
  read_at: Moment | null;
  created_at: Moment;
}
/**
 * `GET /kabinet/pages/{page}/schema`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "PageSchema".
 */
export interface PageSchema {
  version: 1;
  page: string;
  label: string;
  /**
   * The screen's heading and the browser tab's name, when it differs from the menu's `label`. Absent: `label`.
   */
  title?: string;
  layout: Layout;
  /**
   * Since 1.12: the page's own actions, on no records (`standalone`), run by `POST /kabinet/pages/{page}/actions/{name}`, answering a `StandaloneResult`. Absent: none.
   */
  actions?: Action[];
}
/**
 * Panels one after another.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "SectionBlock".
 */
export interface SectionBlock {
  type: "section";
  label?: string;
  description?: string;
  /**
   * @minItems 1
   */
  children: [Block, ...Block[]];
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "GridBlock".
 */
export interface GridBlock {
  type: "grid";
  /**
   * Omitted: one row, a column per child. A number: that many equal columns, children wrap. Weights: one row, a weight per child (`[2, 10]` is 2/12 and 10/12); the core drops a child's weight with the child.
   */
  columns?:
    | number
    | [number]
    | [number, number]
    | [number, number, number]
    | [number, number, number, number]
    | [number, number, number, number, number]
    | [number, number, number, number, number, number]
    | [number, number, number, number, number, number, number]
    | [number, number, number, number, number, number, number, number]
    | [number, number, number, number, number, number, number, number, number]
    | [number, number, number, number, number, number, number, number, number, number]
    | [number, number, number, number, number, number, number, number, number, number, number]
    | [number, number, number, number, number, number, number, number, number, number, number, number];
  /**
   * @minItems 1
   */
  children: [Block, ...Block[]];
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TabsBlock".
 */
export interface TabsBlock {
  type: "tabs";
  /**
   * @minItems 1
   */
  tabs: [
    {
      label: string;
      /**
       * @minItems 1
       */
      children: [Block, ...Block[]];
    },
    ...{
      label: string;
      /**
       * @minItems 1
       */
      children: [Block, ...Block[]];
    }[]
  ];
}
/**
 * A resource's list. `id`: the block's name, for a detail's `master` (a named table's rows select instead of opening). `master`: the key of the row selected in table `block` goes into `filter[filter]`. `filters`: fixed `filter[...]` values, never shown. `actions`: the actions it offers (all of the resource's when absent). `record_filter`: a relation manager's filter, which gets the page record's key. `relation`: a relation manager by the page record's relation: its rows are the record's related records (`via`), and "+ New" makes one of them. `open`: how a record opened from it shows (its view, its form, + New), over the resource's own: a list opening pages, its relation manager drawers.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TableBlock".
 */
export interface TableBlock {
  type: "table";
  resource: string;
  id?: string;
  master?: {
    block: string;
    filter: string;
  };
  filters?: {
    [k: string]: unknown;
  };
  actions?: string[];
  record_filter?: string;
  /**
   * The page record's relation the table lists. `kind`: `has_many` (morph-many too) owns its records, and a new one gets the record's key in `foreign_key` (absent for a morph); `many_to_many` links existing records: attach and detach, for a user who may update the page record.
   */
  relation?: {
    name: string;
    kind: "has_many" | "many_to_many";
    foreign_key?: string;
    /**
     * Since 1.21: a `many_to_many` relation's link fields, the links' own values (a pivot table's columns), those this user sees. Asked when attaching (`LinkInput.values`), shown after the table's columns from each row's `pivot`, and edited per row (`PATCH …/relations/{relation}/links/{related}`, `LinkValuesInput`) by a user who may update the page record. Absent when the links have none.
     *
     * @minItems 1
     */
    pivot?: [FormField, ...FormField[]];
  };
  /**
   * Since 1.11. The table's columns this block shows, in this order; all of them when absent. A relation manager without it leaves out the columns that only name the page record (its foreign key, a morph's type and id).
   *
   * @minItems 1
   */
  columns?: [string, ...string[]];
  /**
   * Since 1.14. This block's page size, over its resource table's; it joins the sizes the user may pick.
   */
  per_page?: number;
  /**
   * Since 1.14. The card's heading: this text, or `false` for none. Absent: a relation manager's is its resource's label, unless a labelled section around it already names it; other tables have none.
   */
  heading?: string | false;
  /**
   * How this table's records open, when not as the resource's `open`. Since 1.14 (was `form_mode`, `view_mode`).
   */
  open?: {
    form?: FormMode;
    view?: FormMode;
  };
}
/**
 * The record's form: only on a resource's create / edit page.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FormBlock".
 */
export interface FormBlock {
  type: "form";
  resource: string;
}
/**
 * The record's entries: only on a resource's view page.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "InfolistBlock".
 */
export interface InfolistBlock {
  type: "infolist";
  resource: string;
}
/**
 * Record actions of the page's record; a block left with no names is dropped.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ActionsBlock".
 */
export interface ActionsBlock {
  type: "actions";
  resource: string;
  /**
   * @minItems 1
   */
  names: [string, ...string[]];
}
/**
 * A card whose numbers come from `GET /kabinet/metrics/{name}`. The first range is the default; `refresh`: seconds between refetches. With `table`, the request also carries that table's filters and search.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "MetricBlock".
 */
export interface MetricBlock {
  type: "metric";
  name: string;
  component: "ValueMetric" | "TrendMetric" | "PartitionMetric" | "ProgressMetric";
  label: string;
  /**
   * Shown before each number of the card (`€`), with no space added.
   */
  prefix?: string;
  /**
   * Shown after each number of the card (` pcs`, `%`), with no space added.
   */
  suffix?: string;
  /**
   * @minItems 1
   */
  ranges?: [Choice, ...Choice[]];
  refresh?: number;
  /**
   * The `id` of a table block on the same page, of the metric's resource: the metric counts what that table's filters and search select.
   */
  table?: string;
}
/**
 * Since 1.18. A frontend component the app or a plugin registers, by `vendor/Component`, given `props`; without it registered the panel shows nothing there. It talks to the page's own endpoints: `GET` and `POST /kabinet/pages/{page}/endpoints/{name}`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ComponentBlock".
 */
export interface ComponentBlock {
  type: "component";
  component: string;
  props?: {};
}
/**
 * `standalone` runs without records; actions of one `group` share a dropdown; `destructive` gets a red button.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Action".
 */
export interface Action {
  name: string;
  label: string;
  target: "record" | "bulk" | "standalone";
  confirm?: string;
  destructive?: true;
  /**
   * An icon's name in the frontend's registry (Lucide's names for the built-in set), shown on its button. An unknown name shows no icon. Since 1.6.
   */
  icon?: string;
  queued?: true;
  /**
   * Since 1.23. A standalone action shown in the record form (new or edited), not the table: the client sends the form's unsaved values as `values`, and in an edit form the record's id as `record` (found in the user's scope, live, allowed `update`: else 404 / 403), and puts the answer's `fill` effect, or a queued run's `values` once completed, into the form.
   */
  fills?: true;
  /**
   * Since 1.22. A record action whose form depends on the record: before opening it the client reads the record's form (`GET /kabinet/resources/{r}/records/{id}/actions/{action}`, `ActionForm`), which replaces `form`. `form` is the fields every record has, if any.
   */
  for_record?: true;
  /**
   * @minItems 1
   */
  form?: [FormField, ...FormField[]];
  /**
   * Where and how its button shows. Absent: the place's defaults. Since 1.14 (was `button`, `group`, `show_on`).
   */
  display?: {
    show?: ButtonShow2;
    /**
     * The UI shows the actions of one group together, in a dropdown with this label.
     */
    group?: string;
    /**
     * Its button goes in the `⋯` menu where it shows (a card's header, a bulk bar), not out on its own.
     */
    menu?: true;
    /**
     * Where a record action's button shows: a table's rows, the view page, the edit form. Absent: `table` and `view`. An `actions` block shows what it names wherever it is.
     *
     * @minItems 1
     */
    on?: ["table" | "view" | "edit", ...("table" | "view" | "edit")[]];
  };
}
/**
 * A list row of a table without keys (`TableSchema.keyed: false`): only its values, and their text where the server formats them. Not a record: it has no `id`, `version` or `can`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Row".
 */
export interface Row {
  values: Values;
  display?: Display;
  urls?: Urls;
  links?: Links;
}
/**
 * The body of a create (`POST …/records`) and an update (`PATCH …/records/{id}`): the form's values, and on an update the `version` the form was loaded at. Keys a form doesn't have are ignored; errors are keyed by field (`name`, `contacts.0.name`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "RecordInput".
 */
export interface RecordInput {
  values: {
    [k: string]: InputValue;
  };
  version?: string;
}
/**
 * `GET /kabinet/resources/{r}/records?page&per_page&sort&search&filter[...]`.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ListPage".
 */
export interface ListPage {
  /**
   * Items: Records; for a table without keys, rows.
   */
  data: (Record | Row)[];
  meta: {
    page: number;
    per_page: number;
    /**
     * The records the list matches, with its filters and search: what `last_page` counts. Since 1.14 (was `total`).
     */
    filtered: number;
    /**
     * Every record, without the filters and search; only while some narrow the list, and only when the backend counts it. Since 1.14.
     */
    total?: number;
    last_page: number;
  };
  summaries: Summaries;
  /**
   * Since 1.22. The server's words for active filters' chips, by filter key (a saved query's name for its key); a filter without them is worded by the client.
   */
  chips?: {
    [k: string]: string;
  };
}
/**
 * Per column, over the whole filtered list (not the page); `null` over no rows.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Summaries".
 */
export interface Summaries {
  [k: string]: {
    sum?: number | null;
    avg?: number | null;
  };
}
/**
 * `GET /kabinet/resources/{r}/fields/{field}/options?search&value&page&depends[...]`, or a many-to-many relation's records to attach, `GET /kabinet/resources/{r}/records/{id}/relations/{relation}/options?search&value&page`: related records' keys and titles, 50 a page. `page` counts from 1; one that isn't a page number is 1, one past the last has no options.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "OptionList".
 */
export interface OptionList {
  data: Choice[];
  /**
   * A next page has more options. Absent on the last page and for `value`.
   */
  more?: true;
}
/**
 * `POST /kabinet/resources/{r}/records/{id}/relations/{relation}/attach` and `…/detach`: the related records to link or unlink, by key. `204`; a key the user may not see is a 422 on `ids.N`. A record already linked stays linked once; detaching leaves the record itself.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "LinkInput".
 */
export interface LinkInput {
  /**
   * @minItems 1
   */
  ids: [Key, ...Key[]];
  values?: Values2;
}
/**
 * A record's field, column and entry values by key (`category.name` for a related record's, computed ones too).
 */
export interface Values2 {
  [k: string]: FieldValue;
}
/**
 * Since 1.21. `PATCH /kabinet/resources/{r}/records/{id}/relations/{relation}/links/{related}`: the values of the record's link to `related` in a relation whose links have fields (`relation.pivot`), every field's, checked as an action form's values. `204`; errors are keyed by field; `404` when `related` isn't linked or the links have no fields.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "LinkValuesInput".
 */
export interface LinkValuesInput {
  values: Values;
}
/**
 * `GET /kabinet/search?q`: up to 5 records per resource the user may list, found by that resource's own search; groups in menu order, empty ones left out.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "GlobalSearch".
 */
export interface GlobalSearch {
  data: SearchGroup[];
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "SearchGroup".
 */
export interface SearchGroup {
  resource: string;
  label: string;
  /**
   * @minItems 1
   * @maxItems 5
   */
  records:
    | [SearchHit]
    | [SearchHit, SearchHit]
    | [SearchHit, SearchHit, SearchHit]
    | [SearchHit, SearchHit, SearchHit, SearchHit]
    | [SearchHit, SearchHit, SearchHit, SearchHit, SearchHit];
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "SearchHit".
 */
export interface SearchHit {
  id: Key;
  title: string;
  subtitle?: string;
}
/**
 * Since 1.23, `POST /kabinet/uploads`, multipart: `file` and what it is for: `resource` and `field` (a form's FileUpload; `record` too for an existing record), `resource`, `action` and `field` (a resource action's FileInput) or `page`, `action` and `field` (a page action's). Checked as the save or run would be (who may create, update or run it; the field's `accept` and size: 422 on `file`). The upload is bound to that user and intent: another form or action, or another user, can't take it. It waits for that save or run as `{ upload }`, a day at most. A RichEditor's field answers `Attachment` instead.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Upload".
 */
export interface Upload {
  upload: string;
  name: string;
}
/**
 * `POST /kabinet/uploads` for a rich editor with `attachments` (before 1.23 `POST …/fields/{field}/attachments`): a picture, kept at once; `url` is where anyone reaches it. 422 on `file` when refused. Since 1.18.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Attachment".
 */
export interface Attachment {
  url: string;
}
/**
 * `POST …/form/sync` (new record) or `POST …/records/{id}/form/sync`: the state of every field with `sync_on` the user sees, from the form's values. The same rules apply on save.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FormSync".
 */
export interface FormSync {
  fields: {
    [k: string]: FieldState;
  };
}
/**
 * `readonly` and `required` as they now are (static props included). `value`, only with `readonly`: what save will store.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "FieldState".
 */
export interface FieldState {
  readonly: boolean;
  required: boolean;
  value?: Scalar;
}
/**
 * `GET …/records/{id}/audit`: a record's events, newest first, at most the resource's limit (demo: 20).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "AuditLog".
 */
export interface AuditLog {
  data: AuditEvent[];
}
/**
 * One change. `changes` — the record form's fields the reader may see, `from` → `to`, as the record shows them; empty for `deleted` / `restored`. `action` — the action that made the change.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "AuditEvent".
 */
export interface AuditEvent {
  id: string;
  type: "created" | "updated" | "deleted" | "restored" | "action";
  action?: string;
  user: null | {
    id: Key;
    name: string;
  };
  at: Moment;
  changes: {
    [k: string]: {
      from: FieldValue;
      to: FieldValue;
    };
  };
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ResourceSchema".
 */
export interface ResourceSchema {
  version: 1;
  resource: string;
  label: string;
  /**
   * The screen's heading and the browser tab's name, when it differs from the menu's `label`. Absent: `label`.
   */
  title?: string;
  can: ResourceAbilities;
  form: FormField[];
  table: TableSchema;
  actions: Action[];
  infolist?: Entry[];
  pages: ResourcePages;
  /**
   * 1.23: what plugins add (`extendSchema`), by key, apart from the panel's own keys; written only when there is any. `audit: true` (34): the resource is audited — `GET …/records/{id}/audit` gives a record's history.
   */
  extensions?: {
    audit?: true;
  };
  open: Open;
}
/**
 * What the user may do to the resource as a whole.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ResourceAbilities".
 */
export interface ResourceAbilities {
  create: boolean;
}
/**
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TableSchema".
 */
export interface TableSchema {
  columns: Column[];
  filters: Filter[];
  per_page: number;
  /**
   * The order the server lists in when the query has no `sort`, in `sort` notation (`-id`: by `id`, descending). The UI shows it as the current sort. Since 1.3.
   */
  default_sort?: string;
  /**
   * Where a click on a row goes, or on its key when rows open by buttons (`ui.actions`): `view`, the form (`edit`) or one of `pages.record`. Absent: `view`. Without an infolist `view` is the form, and who may not update the record gets `view` for `edit`. Since 1.16.
   */
  opens?: string;
  /**
   * A column that already shows the record's key, so the UI drops its own key column. Since 1.3.
   */
  key_column?: string;
  /**
   * Seconds between refetches of the list while it is on screen.
   */
  refresh?: number;
  /**
   * Rows without keys (a source that only lists, such as a report): each row is only `values` (`Row`), with nothing to select, open or act on. Written only when false.
   */
  keyed?: false;
  /**
   * One list of every row, no pages: `meta` is page 1 of 1, and the client shows no pager. Written only when false.
   */
  paginated?: false;
  ui: TableUi;
}
/**
 * How the table looks. Only `search` is always there; a look the backend leaves out is the theme's or the frontend's default (`density` normal, `sticky` off, `filters` in the bar, the Filters button with its label and count, chips on). Since 1.14 (was `searchable`, `filters_dropdown`, `actions_column`, `actions_menu`, `per_page_options`); since 1.15 the look's fields are optional.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "TableUi".
 */
export interface TableUi {
  /**
   * The table has a search box.
   */
  search: boolean;
  filters?: {
    /**
     * The toolbar's filters sit in a dropdown behind a Filters button, next to the search, instead of in the bar.
     */
    menu?: boolean;
    /**
     * The Filters button shows its label; with neither this nor `count`, its icon alone.
     */
    label?: boolean;
    /**
     * The Filters button shows how many filters are set.
     */
    count?: boolean;
    /**
     * The filters set show as removable chips under the toolbar.
     */
    chips?: boolean;
  };
  /**
   * Rows open only by their buttons, not a click. Absent: a click opens the row.
   */
  actions?: {
    /**
     * Each row has these of View, Edit and Delete as icons (as its `can` allows too), and its actions in one menu.
     */
    column: ("view" | "edit" | "delete")[];
    /**
     * View, Edit and Delete go in the row's menu, above its actions, instead of showing as icons.
     */
    menu: boolean;
  };
  /**
   * Page sizes the list offers; includes `per_page`. Only for the UI: the server's `per_page` rules are unchanged. Absent on a table without pages.
   *
   * @minItems 1
   */
  per_page_options?: [number, ...number[]];
  /**
   * How tall its rows are, until the user picks in the table's settings.
   */
  density?: "normal" | "compact";
  sticky?: {
    /**
     * The header row stays on screen as the rows scroll.
     */
    header?: boolean;
    /**
     * The first column stays on screen as the table scrolls sideways.
     */
    column?: boolean;
  };
}
/**
 * The resource's default block trees, filtered for this user like any page.
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "ResourcePages".
 */
export interface ResourcePages {
  index: Layout;
  create: Layout;
  edit: Layout;
  view?: Layout;
  /**
   * Since 1.14 (was `record_pages`): the record's pages besides view and edit, at `/resources/{r}/{id}/{name}`. An `open` effect with `page` goes there; nothing else links to them.
   *
   * @minItems 1
   */
  record?: [
    {
      name: string;
      label: string;
      layout: Layout;
    },
    ...{
      name: string;
      label: string;
      layout: Layout;
    }[]
  ];
}
/**
 * How a record opens: `form` the create and edit form, `view` the view page (absent: as `form`). Since 1.14 (was `form_mode`, `view_mode`).
 *
 * This interface was referenced by `Protocol`'s JSON-Schema
 * via the `definition` "Open".
 */
export interface Open {
  form: FormMode;
  view?: FormMode;
}
