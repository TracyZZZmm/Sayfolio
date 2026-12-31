const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const read = path => fs.readFileSync(path, 'utf8')
const scripts = [...read('dist/index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1])

function app() {
  const context = vm.createContext({active: false, location: {hash: ""}, go() {}, me: {}, window: {addEventListener() {}}})
  for (const file of ['bank','drills','curriculum','more','lab','grammar','dashboard']) {
    vm.runInContext(read('dist/' + file + '.js'), context, {filename: file})
  }
  return expression => vm.runInContext(expression, context)
}

test('the entry point loads every local script once and all scripts parse', () => {
  assert.deepEqual([...scripts].sort(), fs.readdirSync('dist').filter(f => f.endsWith('.js')).sort())
  for (const file of scripts) new vm.Script(read('dist/' + file), {filename: file})
  for (const asset of ['mic.svg','studio.css','dashboard.css']) assert.ok(read('dist/' + asset).length)
})

test('guest projects start empty and bilingual interview hints align', () => {
  const run = app()
  assert.equal(run('seeds.length'), 0)
  assert.equal(run('prompts.length'), 50)
  assert.ok(run('prompts.every((p,i) => p[0] && zhQ[i] && cues[i])'))
})

test('practice IDs are unique and vocabulary has matching translations', () => {
  const run = app()
  assert.equal(run('focusSet.length'), 336)
  assert.equal(run('new Set(focusSet.map(x => String(x.id))).size'), 336)
  assert.ok(run('focusSet.every(x => x.q && x.model && x.z && x.e)'))
  assert.equal(run('wordQuestions.flat().length'), 504)
  assert.ok(run('wordQuestions.flat().every(x => x.z && x.model)'))
})

test('correct and retry marks both count as seen, only retries enter review', () => {
  const run = app()
  assert.equal(run('stats(focusSet).seen'), 0)
  run('me.practice["c0-0"] = {mark: 1}; me.drills[0] = -1')
  assert.equal(run('stats(focusSet).seen'), 2)
  assert.equal(run('stats(focusSet).ok'), 1)
  assert.equal(run('stats(focusSet).review'), 1)
  run('me.drills[0] = 1')
  assert.equal(run('stats(focusSet).review'), 0)
  assert.equal(run('stats(focusSet).seen'), 2)
})

test('grammar preserves literal code, email addresses and links', () => {
  const correct = app()('grammarOnly')
  assert.equal(correct('She have a meeting.'), 'She has a meeting.')
  assert.equal(correct('How about meet up tomorrow?'), 'How about meeting up tomorrow?')
  const literal = '`She have` team@example.org https://example.org/reports'
  assert.equal(correct(literal), literal)
})

test('Corporate Chaos scoring, history, escaping and notebook deduplication', () => {
  require('./validate.cjs')
})
