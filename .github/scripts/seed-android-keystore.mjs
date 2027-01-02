#!/usr/bin/env node
/**
 * One-time seed of the legacy Android release signing keystore bundle from
 * reddb-io/red-skills into GCP Secret Manager (redskilled-android-release/versions/1)
 * via short-lived GCP Workload Identity Federation.
 */

import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const API_BASE = 'https://secretmanager.googleapis.com/v1/'
export const SECRET_NAME = 'projects/551212850730/secrets/redskilled-android-release'
export const EXPECTED_REPO = 'reddb-io/red-skills'
export const EXPECTED_REF = 'refs/heads/main'
export const EXPECTED_WORKFLOW_REF = `${EXPECTED_REPO}/.github/workflows/ci-secrets-contract.yml@${EXPECTED_REF}`

export class SeedError extends Error {
  constructor(message) {
    super(message)
    this.name = 'SeedError'
  }
}

function check(valid, message) {
  if (!valid) throw new SeedError(message)
}

function stripTrailingNewlines(value) {
  return String(value ?? '').replace(/(?:\r?\n)+$/, '')
}

function escapeMaskLine(line) {
  return line.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')
}

export async function emitMasks(values, env, writeLine = null) {
  if (env.GITHUB_ACTIONS !== 'true') return
  const seen = new Set()
  const lines = []
  for (const raw of values) {
    if (typeof raw !== 'string') continue
    for (const part of raw.split(/\r\n|\r|\n/)) {
      const trimmed = part.trim()
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed)
        lines.push(`::add-mask::${escapeMaskLine(trimmed)}`)
      }
    }
  }
  if (lines.length === 0) return
  if (writeLine) {
    for (const line of lines) await writeLine(line)
    return
  }
  const chunk = `${lines.join('\n')}\n`
  await new Promise((resolve, reject) => {
    process.stdout.write(chunk, 'utf8', (err) => (err ? reject(err) : resolve()))
  })
}

export function isValidJks(decoded) {
  if (decoded.length < 8) return false
  const magic = decoded.readUInt32BE(0)
  const version = decoded.readUInt32BE(4)
  return magic === 0xfeedfeed && (version === 1 || version === 2)
}

export function isValidPkcs12(decoded) {
  // RFC 7292 PFX ::= SEQUENCE { version INTEGER { v3(3) }, authSafe ContentInfo (SEQUENCE), ... }
  if (decoded.length < 16 || decoded[0] !== 0x30) return false
  let offset = 1
  const lenByte = decoded[offset++]
  if (lenByte === 0x80) {
    // Indefinite BER length; require terminating EOC bytes 0x00 0x00.
    if (decoded[decoded.length - 2] !== 0x00 || decoded[decoded.length - 1] !== 0x00) return false
  } else if ((lenByte & 0x80) === 0) {
    if (offset + lenByte !== decoded.length) return false
  } else {
    const numOctets = lenByte & 0x7f
    if (numOctets < 1 || numOctets > 4 || offset + numOctets > decoded.length) return false
    let contentLen = 0
    for (let i = 0; i < numOctets; i += 1) {
      contentLen = contentLen * 256 + decoded[offset++]
    }
    if (offset + contentLen !== decoded.length) return false
  }
  if (offset + 4 > decoded.length) return false
  // version INTEGER 3 -> 0x02 0x01 0x03, followed by authSafe SEQUENCE (0x30)
  return (
    decoded[offset] === 0x02 &&
    decoded[offset + 1] === 0x01 &&
    decoded[offset + 2] === 0x03 &&
    decoded[offset + 3] === 0x30
  )
}

export function validateBundle({ keystoreBase64, keyAlias, keyPassword, storePassword }) {
  const cleanB64 = String(keystoreBase64 ?? '').replace(/[\r\n\s]+/g, '')
  check(
    cleanB64.length >= 64 &&
      cleanB64.length % 4 === 0 &&
      /^[A-Za-z0-9+/]+={0,2}$/.test(cleanB64),
    'Invalid Android keystore base64',
  )
  const decoded = Buffer.from(cleanB64, 'base64')
  check(decoded.length >= 64 && decoded.toString('base64') === cleanB64, 'Non-canonical Android keystore base64')
  check(isValidJks(decoded) || isValidPkcs12(decoded), 'Android keystore is neither JKS nor PKCS12')

  const alias = stripTrailingNewlines(keyAlias)
  const keyPass = stripTrailingNewlines(keyPassword)
  const storePass = stripTrailingNewlines(storePassword)

  for (const [val, msg] of [
    [alias, 'Invalid Android release key alias'],
    [keyPass, 'Invalid Android release key password'],
    [storePass, 'Invalid Android release store password'],
  ]) {
    check(val.length >= 1 && val.length <= 256 && !/[\r\n\0]/.test(val), msg)
  }

  return {
    keystore_base64: cleanB64,
    key_alias: alias,
    key_password: keyPass,
    store_password: storePass,
  }
}

async function fetchJson(url, options, fetchImpl = fetch) {
  let resp
  try {
    resp = await fetchImpl(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(15_000) })
  } catch {
    throw new SeedError('Secret Manager request failed')
  }
  const text = await resp.text()
  let body = null
  try {
    body = text ? JSON.parse(text) : null
  } catch {
    body = null
  }
  return { status: resp.status, body }
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export async function seedAndroidKeystore(env = process.env, { fetchImpl = fetch, writeLine = null } = {}) {
  check(env.GITHUB_REPOSITORY === EXPECTED_REPO, 'Unexpected repository')
  check(env.GITHUB_REF === EXPECTED_REF, 'Unexpected ref')
  check(env.GITHUB_EVENT_NAME === 'workflow_dispatch', 'Seed requires manual dispatch')
  check(env.GITHUB_RUN_ATTEMPT === '1', 'Seed requires first workflow attempt')
  check(env.GITHUB_WORKFLOW_REF === EXPECTED_WORKFLOW_REF, 'Seed requires ci-secrets-contract workflow on main')

  const rawToken = String(env.GOOGLE_AUTH_TOKEN ?? '')
  const rawKeystore = String(env.ANDROID_RELEASE_KEYSTORE_BASE64 ?? '')
  const rawKeyAlias = String(env.ANDROID_RELEASE_KEY_ALIAS ?? '')
  const rawKeyPassword = String(env.ANDROID_RELEASE_KEY_PASSWORD ?? '')
  const rawStorePassword = String(env.ANDROID_RELEASE_STORE_PASSWORD ?? '')

  // Scrub secret env vars immediately from process.env when running against live env.
  if (env === process.env) {
    for (const key of [
      'GOOGLE_AUTH_TOKEN',
      'ANDROID_RELEASE_KEYSTORE_BASE64',
      'ANDROID_RELEASE_KEY_ALIAS',
      'ANDROID_RELEASE_KEY_PASSWORD',
      'ANDROID_RELEASE_STORE_PASSWORD',
    ]) {
      delete process.env[key]
    }
    for (const key of Object.keys(process.env)) {
      if (key.startsWith('ACTIONS_ID_TOKEN_REQUEST_')) delete process.env[key]
    }
  }

  await emitMasks([rawToken, rawKeystore, rawKeyAlias, rawKeyPassword, rawStorePassword], env, writeLine)

  check(/^[!-~]{16,4096}$/.test(rawToken), 'Missing or invalid federated Google identity')
  const bundle = validateBundle({
    keystoreBase64: rawKeystore,
    keyAlias: rawKeyAlias,
    keyPassword: rawKeyPassword,
    storePassword: rawStorePassword,
  })

  const payloadJson = JSON.stringify(bundle)
  const payloadBase64 = Buffer.from(payloadJson, 'utf8').toString('base64')
  await emitMasks([bundle.keystore_base64, payloadJson, payloadBase64], env, writeLine)

  const headers = {
    Authorization: `Bearer ${rawToken}`,
    'Content-Type': 'application/json',
  }

  const listed = await fetchJson(`${API_BASE}${SECRET_NAME}/versions?pageSize=2`, { method: 'GET', headers }, fetchImpl)
  check(listed.status >= 200 && listed.status < 300 && isPlainObject(listed.body), 'Unable to list Secret Manager versions')
  const versions = listed.body.versions
  const hasNoVersions =
    (versions === undefined || (Array.isArray(versions) && versions.length === 0)) &&
    !listed.body.nextPageToken &&
    !listed.body.totalSize
  check(hasNoVersions, 'Secret already has versions; refusing duplicate seed')

  const added = await fetchJson(
    `${API_BASE}${SECRET_NAME}:addVersion`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({ payload: { data: payloadBase64 } }),
    },
    fetchImpl,
  )
  check(
    added.status >= 200 &&
      added.status < 300 &&
      isPlainObject(added.body) &&
      added.body.name === `${SECRET_NAME}/versions/1`,
    'Initial seed did not create version 1',
  )
}

function isMainEntrypoint() {
  if (!process.argv[1]) return false
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])
  } catch {
    return false
  }
}

if (isMainEntrypoint()) {
  seedAndroidKeystore(process.env)
    .then(() => {
      process.stdout.write('redskilled-android-release seed succeeded (versions/1 created).\n')
    })
    .catch((err) => {
      const msg = err instanceof SeedError ? err.message : 'Android keystore seed failed. Check version metadata before retrying.'
      process.stderr.write(`${msg}\n`)
      process.exitCode = 1
    })
}
