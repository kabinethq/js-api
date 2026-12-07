// Generates src/protocol.ts from @kabinet/protocol's *.schema.json: every `$defs` entry of every schema becomes a named type.
// One output file, because json-schema-to-typescript 16 declares a type again in each file that reaches it.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { compile } from 'json-schema-to-typescript'

// The schemas come from the @kabinet/protocol package: the workspace's own, or the published one in api's repository.
const dir = new URL('./', import.meta.resolve('@kabinet/protocol/package.json'))
const $defs = {}
for (const file of readdirSync(dir).filter((name) => name.endsWith('.schema.json')).sort()) {
  for (const name of Object.keys(JSON.parse(readFileSync(new URL(file, dir), 'utf8')).$defs)) {
    if (name in $defs) throw new Error(`${name} is defined twice: type names must be unique across the protocol`)
    $defs[name] = { $ref: `${file}#/$defs/${name}` }
  }
}

const ts = await compile({ title: 'Protocol', type: 'object', $defs }, 'Protocol', {
  cwd: fileURLToPath(dir),
  unreachableDefinitions: true,
  // Unlike JSON Schema's default, an object the schema leaves open is closed: the protocol's open objects say so.
  additionalProperties: false,
  bannerComment: '// Generated from protocol/*.schema.json by `pnpm protocol`. Do not edit.\n/* eslint-disable */',
})
writeFileSync(new URL('../src/protocol.ts', import.meta.url), ts)
