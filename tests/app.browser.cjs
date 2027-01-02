const assert = require('node:assert/strict')
const { after, before, test } = require('node:test')
const { chromium } = require('playwright')

let browser, server, url
before(async () => {
  const { serve } = await import('../scripts/serve.mjs')
  server = await serve(0)
  url = 'http://127.0.0.1:' + server.address().port
  browser = await chromium.launch()
})
after(async () => {
  try {
    await browser?.close()
  } finally {
    await new Promise(resolve => server ? server.close(resolve) : resolve())
  }
})

async function withPage(options, run) {
  const page = await browser.newPage(options)
  page.setDefaultTimeout(7500)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
  })
  try {
    await page.goto(url)
    await run(page)
    assert.deepEqual(errors, [])
  } finally {
    await page.close()
  }
}

function file(name, contents) {
  return { name, mimeType: 'text/plain', buffer: Buffer.from(contents) }
}

test('Public profile and native file import clear invalid replacements and closed dialogs', async () => {
  await withPage({}, async page => {
    assert.equal(await page.evaluate(() => me.projects.length), 0)
    await page.locator("main .sfWelcome").click()
    await page.locator('main [onclick="readExperience()"]').first().click()
    const input = page.locator('#sfFile')
    const notes = page.locator('#sfText')
    await input.setInputFiles(file('positions.csv', 'Title,Company,Description\nDesigner,Example,"Create, review"'))
    await page.waitForFunction(() => document.querySelector('#sfText').value === 'Designer\nCreate, review')
    await input.setInputFiles(file('invalid.csv', '"unfinished'))
    await page.waitForFunction(() => document.querySelector('#sfIdeas').textContent.includes('CSV'))
    assert.equal(await notes.inputValue(), '')
    assert.equal(await page.locator('#sfPick').isVisible(), false)
    await input.setInputFiles(file('notes.txt', 'Built a fictional reporting tool'))
    await page.waitForFunction(() => document.querySelector('#sfText').value.startsWith('Built'))
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => !D.open && document.querySelector('#sfText').value === '')
    assert.equal(await input.inputValue(), '')
    assert.equal(await page.evaluate(() => me.projects.length), 0)
  })
})

test('Mobile typing, language switch and progress survive reload', async () => {
  await withPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, async page => {
    await page.locator('main .courseLine').first().click()
    await page.locator('[onclick="setAnswerMode(1)"]').click()
    const answer = page.locator('#labText textarea')
    const sample = await page.evaluate(() => labNow().model)
    await answer.fill(sample)
    await page.locator('[data-language="en"]:visible').first().click()
    assert.equal(await answer.inputValue(), sample)
    await page.locator('[onclick="revealLab()"]').click()
    await page.locator('[onclick="markLab(1)"]').click()
    await page.reload()
    assert.equal(await page.evaluate(() => stats(focusSet).seen), 1)
    assert.equal(await page.evaluate(() => localStorage.sfPublicLanguage), 'en')
    assert.match(await page.locator('main .summary').innerText(), /1 \/ 336/)
  })
})

test('Corporate Chaos loads all five challenges and writes results to speaking history', async () => {
  await withPage({}, async page => {
    await page.locator('main [onclick="openChaos()"]').first().click()
    const frame = page.frameLocator('#chaos')
    await frame.locator('nav button').last().waitFor()
    assert.equal(await frame.locator('nav button').count(), 5)
    assert.equal(await frame.locator('aside progress').count(), 7)
    await frame.locator('nav button').last().click()
    await frame.locator('textarea').fill('I can discuss this with the team.')
    for (const box of (await frame.getByRole('checkbox').all()).slice(0, 3)) await box.check()
    await frame.locator('[onclick="submitReply()"]').click()
    await frame.locator('#result').waitFor()
    await page.reload()
    assert.equal(await page.evaluate(() => db.log[0].chaos), 4)
    assert.equal(await page.evaluate(() => db.chaos.history.length), 1)
  })
})
