const assert = require('node:assert/strict')
const { readFileSync, readdirSync } = require('node:fs')
const { test } = require('node:test')

test('Public artifact contains exactly the allowlisted files and resolves entry-point resources', async () => {
  const { dist, publicFiles } = await import('../scripts/files.mjs')
  const sources = publicFiles()
  const names = sources.map(({ name }) => name).sort()
  assert.deepEqual(readdirSync(dist).sort(), names)
  for (const { name, bytes } of sources) {
    assert.ok(readFileSync(dist + '/' + name).equals(bytes), name)
  }
  const html = readFileSync(dist + '/index.html', 'utf8')
  for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    assert.ok(names.includes(url), 'Missing relative asset: ' + url)
  }
})

test('Public scanner rejects synthetic credentials and contact information', async () => {
  const { assertPublic } = await import('../scripts/files.mjs')
  const syntheticCredential = 'api_key = "' + 'x'.repeat(24) + '"'
  const syntheticContact = ['person', 'example.invalid'].join('@')
  assert.throws(() => assertPublic('fixture.js', Buffer.from(syntheticCredential)), /credential assignment/)
  assert.throws(() => assertPublic('fixture.js', Buffer.from(syntheticContact)), /personal contact/)
})
