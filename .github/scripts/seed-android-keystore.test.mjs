import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  API_BASE,
  EXPECTED_REF,
  EXPECTED_REPO,
  EXPECTED_WORKFLOW_REF,
  SECRET_NAME,
  SeedError,
  emitMasks,
  isValidJks,
  isValidPkcs12,
  seedAndroidKeystore,
  validateBundle,
} from './seed-android-keystore.mjs'

function makeJksBase64(version = 2) {
  const buf = Buffer.alloc(96, 0x41)
  buf.writeUInt32BE(0xfeedfeed, 0)
  buf.writeUInt32BE(version, 4)
  return buf.toString('base64')
}

function makePkcs12Base64() {
  const body = Buffer.alloc(90, 0x22)
  body[0] = 0x02
  body[1] = 0x01
  body[2] = 0x03
  body[3] = 0x30
  const header = Buffer.from([0x30, body.length])
  return Buffer.concat([header, body]).toString('base64')
}

function baseEnv(overrides = {}) {
  return {
    GITHUB_ACTIONS: 'true',
    GITHUB_REPOSITORY: EXPECTED_REPO,
    GITHUB_REF: EXPECTED_REF,
    GITHUB_EVENT_NAME: 'workflow_dispatch',
    GITHUB_RUN_ATTEMPT: '1',
    GITHUB_WORKFLOW_REF: EXPECTED_WORKFLOW_REF,
    GOOGLE_AUTH_TOKEN: 'ya29.fixture-google-auth-token-123456',
    ANDROID_RELEASE_KEYSTORE_BASE64: makeJksBase64(2),
    ANDROID_RELEASE_KEY_ALIAS: 'release-key\n',
    ANDROID_RELEASE_KEY_PASSWORD: '  leading-and-trailing-spaces  \r\n',
    ANDROID_RELEASE_STORE_PASSWORD: 'store%password!123',
    ...overrides,
  }
}

test('header validators accept valid JKS/PKCS12 and reject bogus blobs', () => {
  assert.equal(isValidJks(Buffer.from(makeJksBase64(1), 'base64')), true)
  assert.equal(isValidJks(Buffer.from(makeJksBase64(2), 'base64')), true)
  assert.equal(isValidJks(Buffer.from(makeJksBase64(99), 'base64')), false)
  assert.equal(isValidPkcs12(Buffer.from(makePkcs12Base64(), 'base64')), true)

  // Single 0x30 byte with invalid DER length or non-v3 version must be rejected.
  const fakeAsn1 = Buffer.alloc(96, 0x41)
  fakeAsn1[0] = 0x30
  assert.equal(isValidPkcs12(fakeAsn1), false)

  // Truncated DER PKCS#12 must be rejected.
  const truncated = Buffer.from(makePkcs12Base64(), 'base64').subarray(0, 80)
  assert.equal(isValidPkcs12(truncated), false)
})

test('validateBundle enforces canonical RFC 4648 base64 and preserves intentional spaces in passwords', () => {
  const b64 = makePkcs12Base64()
  const bundle = validateBundle({
    keystoreBase64: `${b64.slice(0, 32)}\n${b64.slice(32)}\r\n`,
    keyAlias: 'my-alias\n',
    keyPassword: ' pass with spaces \n',
    storePassword: ' store-pass ',
  })
  assert.equal(bundle.keystore_base64, b64)
  assert.equal(bundle.key_alias, 'my-alias')
  assert.equal(bundle.key_password, ' pass with spaces ')
  assert.equal(bundle.store_password, ' store-pass ')

  for (const badB64 of [
    'MA' + '!@#invalid-chars!@#'.repeat(10),
    'MA' + 'A'.repeat(100) + '===',
    'MA' + 'A'.repeat(99),
    'MII-_' + 'A'.repeat(100),
    Buffer.alloc(96, 0x41).toString('base64'),
  ]) {
    assert.throws(
      () =>
        validateBundle({
          keystoreBase64: badB64,
          keyAlias: 'alias',
          keyPassword: 'pass',
          storePassword: 'pass',
        }),
      SeedError,
    )
  }

  for (const badField of ['bad\nline', 'bad\rline', 'bad\0null', '']) {
    assert.throws(
      () =>
        validateBundle({
          keystoreBase64: makeJksBase64(),
          keyAlias: 'alias',
          keyPassword: badField,
          storePassword: 'store',
        }),
      SeedError,
    )
  }
})

test('emitMasks escapes percent and splits standalone CR', async () => {
  const lines = []
  await emitMasks(['tok%25a\rtok2\ntok3'], { GITHUB_ACTIONS: 'true' }, (l) => lines.push(l))
  assert.deepEqual(lines, ['::add-mask::tok%2525a', '::add-mask::tok2', '::add-mask::tok3'])
})

test('seedAndroidKeystore seeds versions/1, masks all derived payloads, and rejects duplicates', async () => {
  const calls = []
  const masks = []
  const fetchImpl = async (url, opts) => {
    calls.push({ url, method: opts.method, redirect: opts.redirect, body: opts.body })
    if (opts.method === 'GET' && url === `${API_BASE}${SECRET_NAME}/versions?pageSize=2`) {
      return { status: 200, text: async () => '{}' }
    }
    if (opts.method === 'POST' && url === `${API_BASE}${SECRET_NAME}:addVersion`) {
      return { status: 200, text: async () => JSON.stringify({ name: `${SECRET_NAME}/versions/1` }) }
    }
    throw new Error(`unexpected request: ${opts.method} ${url}`)
  }

  await seedAndroidKeystore(baseEnv(), { fetchImpl, writeLine: (l) => masks.push(l) })
  assert.equal(calls.length, 2)
  assert.equal(calls[0].redirect, 'error')
  assert.equal(calls[1].redirect, 'error')
  const posted = JSON.parse(calls[1].body)
  const decodedPayload = JSON.parse(Buffer.from(posted.payload.data, 'base64').toString('utf8'))
  assert.equal(decodedPayload.key_alias, 'release-key')
  assert.equal(decodedPayload.key_password, '  leading-and-trailing-spaces  ')
  assert.equal(decodedPayload.store_password, 'store%password!123')
  assert.ok(masks.includes('::add-mask::store%25password!123'))
  assert.ok(masks.includes(`::add-mask::${posted.payload.data}`))

  // Duplicate versions or nextPageToken/totalSize must be refused.
  for (const listBody of [
    { versions: [{ name: `${SECRET_NAME}/versions/1` }] },
    { versions: [], totalSize: 1 },
    { versions: [], nextPageToken: 'abc' },
    { versions: 'unexpected' },
  ]) {
    await assert.rejects(
      () =>
        seedAndroidKeystore(baseEnv(), {
          fetchImpl: async () => ({ status: 200, text: async () => JSON.stringify(listBody) }),
          writeLine: () => {},
        }),
      /refusing duplicate seed/,
    )
  }
})

test('seedAndroidKeystore enforces context guards and never leaks token on CLI error', async () => {
  for (const bad of [
    { GITHUB_RUN_ATTEMPT: '2' },
    { GITHUB_WORKFLOW_REF: 'reddb-io/red-skills/.github/workflows/other.yml@refs/heads/main' },
    { GOOGLE_AUTH_TOKEN: 'bad\x00token-value-must-not-leak' },
  ]) {
    await assert.rejects(
      () =>
        seedAndroidKeystore(baseEnv(bad), {
          fetchImpl: async () => {
            throw new Error('must not call network')
          },
          writeLine: () => {},
        }),
      SeedError,
    )
  }

  const scriptPath = fileURLToPath(new URL('./seed-android-keystore.mjs', import.meta.url))
  const res = spawnSync(process.execPath, [scriptPath], {
    env: {
      PATH: process.env.PATH,
      ...baseEnv({ GOOGLE_AUTH_TOKEN: 'bad\x07secret-token-never-echo' }),
    },
    encoding: 'utf8',
  })
  assert.equal(res.status, 1)
  assert.ok(res.stderr.includes('Missing or invalid federated Google identity'))
  assert.equal(res.stderr.includes('secret-token-never-echo'), false)
})
