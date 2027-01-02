const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const read = file => fs.readFileSync('dist/' + file, 'utf8')

// Exercise the public entry point and its scripts in their actual load order.
function boot() {
  const elements = {}
  const document = { querySelector: key => elements[key] ??= {} }
  const localStorage = new Proxy({}, {
    get(target, key) {
      assert.ok(['sfPublicV1', 'sfPublicLanguage'].includes(key), 'Unexpected storage key')
      return target[key]
    }
  })
  const ctx = vm.createContext({
    document, localStorage, window: { addEventListener() {} }, location: { hash: '' },
    MutationObserver: class { observe() {} }, scrollTo() {}
  })
  for (const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g)) {
    vm.runInContext(read(file), ctx, { filename: file })
  }
  return code => vm.runInContext(code, ctx)
}

test('Public app starts with a blank profile and stable practice IDs', () => {
  const run = boot()
  assert.equal(run('me.name + me.title + me.bio'), '')
  assert.equal(run('me.projects.length + seeds.length + db.notes.length + db.log.length'), 0)
  assert.equal(run('focusSet.length'), 336)
  assert.equal(run('new Set(focusSet.map(x=>x.id)).size'), 336)
  assert.equal(run('wordQuestions.flat().length'), 504)
  assert.equal(run('prompts.length'), 50)
  assert.equal(run('cards.length'), 8)
  assert.equal(run('stats(focusSet).seen'), 0)
  run('me.practice[focusSet[0].id]={mark:-1}')
  assert.equal(run('stats(focusSet).review'), 1)
  run('me.practice[focusSet[0].id].mark=1')
  assert.equal(run('stats(focusSet).ok'), 1)
  assert.equal(run('stats(focusSet).seen'), 1)
})

function importer() {
  const fields = {}
  let close
  const D = {
    open: true,
    querySelector: id => fields[id] ??= {
      isConnected: true, selectedIndex: 0, value: '', options: [],
      replaceChildren() { this.options = []; this.innerHTML = '' },
      add(option) { this.options.push(option) }
    },
    addEventListener(event, fn) { if (event === 'close') close = fn }
  }
  vm.runInNewContext(read('onboard.js') + ';readExperience()', {
    D, modal() {}, bi: (_, en) => en, tiny: () => '', Option: class {}
  })
  return {
    fields, close() { D.open = false; close() },
    select(name, data) {
      fields['#sfFile'].files = [{ name, size: 100, text: async () => data }]
      return fields['#sfFile'].onchange()
    }
  }
}

test('Invalid replacement and closing discard imported roles and text', async () => {
  const { fields, select, close } = importer()
  const csv = 'Title,Company,Description\nDesigner,Example,"Create, review"'
  await select('roles.csv', csv)
  assert.equal(fields['#sfText'].value, 'Designer\nCreate, review')
  await select('bad.csv', '"unfinished')
  assert.equal(fields['#sfText'].value, '')
  assert.equal(fields['#sfRoles'].options.length, 0)
  assert.equal(fields['#sfPick'].hidden, true)
  assert.match(fields['#sfIdeas'].innerHTML, /CSV/)
  await select('notes.txt', 'Example notes')
  assert.equal(fields['#sfText'].value, 'Example notes')
  close()
  assert.equal(fields['#sfText'].value, '')
})

test('A pending file read cannot replace later edits or refill a closed dialog', async () => {
  const { fields, select, close } = importer()
  const text = fields['#sfText']
  const pending = select('slow.txt', Promise.resolve('Earlier draft'))
  text.value = 'New draft'
  text.oninput()
  await pending
  assert.equal(text.value, 'New draft')
  const next = select('other.txt', 'Other draft')
  close()
  await next
  assert.equal(text.value, '')
})

test('A stale failure cannot clear a newer file and a bad file leaves manual notes alone', async () => {
  const { fields, select } = importer()
  const text = fields['#sfText']
  text.value = 'Typed example'
  text.oninput()
  await select('invalid.txtx', 'Not a text file')
  assert.equal(text.value, 'Typed example')
  let reject
  const old = select('earlier.csv', new Promise((_, fail) => { reject = fail }))
  await select('later.txt', 'Later draft')
  reject(new Error('Read failed'))
  await old
  assert.equal(text.value, 'Later draft')
  assert.equal(fields['#sfIdeas'].innerHTML, '')
})
