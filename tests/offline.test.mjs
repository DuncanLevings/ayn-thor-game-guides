// Exercise the production worker under a Pages-style path, using only a disposable Chrome profile.
// Set GUIDE_TEST_URL (ending in /) to run the same checks against a deployed site instead of the local build.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

test('offline launch, reading position, write recovery and immediate closure', { timeout: 150000 }, async t => {
  const base = '/guide-test/';
  // Answer the first request for one precached file with 503, as GitHub Pages sometimes does, so the
  // offline install must retry. Only the worker fetches this image before the offline launch below.
  let throttled = false;
  const throttleOnce = { name: 'throttle-once', configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (throttled || !req.url.endsWith('/media/e19-desert-loot.svg')) return next();
      throttled = true;
      res.statusCode = 503;
      res.end();
    });
  } };
  const server = process.env.GUIDE_TEST_URL ? null : await preview({ configFile: false, base,
    plugins: [throttleOnce], build: { outDir: 'dist' }, preview: { host: '127.0.0.1', port: 0 } });
  const url = process.env.GUIDE_TEST_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port + base;
  const game = url + '#/g/thor-guides-demo';
  const profile = await mkdtemp(join(tmpdir(), 'guide-test-'));
  let context, installed = false;
  t.after(async () => {
    await context?.close();
    // Installing gives the app desktop and Start Menu shortcuts on Windows that outlive the profile.
    if (installed) {
      const page = await open(false);
      await (await context.newCDPSession(page)).send('PWA.uninstall', { manifestId: url });
      await context.close();
    }
    await server?.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 5 });
  });
  async function open(offline) {
    context = await chromium.launchPersistentContext(profile, { channel: 'chrome', headless: true,
      viewport: { width: 1280, height: 712 }, offline });
    context.setDefaultTimeout(8000);
    return context.pages()[0];
  }
  let page = await open(false);
  await page.goto(url + '#/settings');
  await page.getByRole('button', { name: 'Skip', exact: true }).click();
  await page.getByText(/Ready offline/).waitFor({ timeout: 90000 });
  assert.equal(throttled, !process.env.GUIDE_TEST_URL);
  const larger = page.getByLabel('Larger text');
  for (let i = 0; i < 12 && await larger.isEnabled(); i++) await larger.click();
  assert.equal(await page.getByLabel('Current font size').innerText(), '28px');
  await page.getByText('Switch diagnostics').click();
  for (const height of [800, 712]) {
    await page.setViewportSize({ width: 1280, height });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 1280);
    assert.equal(await page.locator('main').evaluate(el => el.scrollWidth <= el.clientWidth), true);
  }
  await page.goto(game);
  await page.getByText('Continue (vanilla)').click();
  await page.locator('#step-00-setup-options .check').click();
  await page.goto(game + '/p/01-first-steps');
  await page.locator('.area-head').nth(1).click();
  const step = '#step-01-first-steps-slime-grind .step-title-area';
  await page.locator(step).click();
  await page.evaluate(() => window.scrollTo(0, 320));
  await page.waitForFunction(() => window.scrollY > 0);
  const y = await page.evaluate(() => window.scrollY);
  await page.waitForTimeout(250); // let the scroll debounce finish
  const client = await context.newCDPSession(page);
  installed = true;
  await client.send('PWA.install', { manifestId: url });
  await context.close();

  page = await open(true);
  const launched = context.waitForEvent('page');
  await (await context.newCDPSession(page)).send('PWA.launch', { manifestId: url });
  page = await launched;
  await page.locator('.continue-card').waitFor();
  assert.equal(await page.evaluate(async () => {
    const media = await fetch('content/fire-emblem-sacred-stones/media/e19-desert-loot.svg');
    return media.ok && (await media.text()).includes('<svg');
  }), true);
  await page.locator('.continue-card').click();
  await page.locator(step).waitFor();
  assert.equal(await page.locator(step).getAttribute('aria-expanded'), 'true');
  assert.equal(await page.evaluate(() => window.scrollY), y);
  await page.goto(game + '/p/00-setup');
  const mark = page.locator('#step-00-setup-options .check');
  assert.equal(await mark.getAttribute('aria-pressed'), 'true');
  await mark.click();
  await page.goto(game + '/notes');
  const notes = page.locator('textarea');
  await notes.waitFor();
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      this.transaction.abort();
      IDBObjectStore.prototype.put = put;
      return put.apply(this, args);
    };
  });
  await notes.fill('retry me');
  await page.getByText('Retry save').click();
  await page.locator('.save-warning').waitFor({ state: 'detached' });
  await page.reload();
  assert.equal(await notes.inputValue(), 'retry me');
  await notes.fill('offline edit');
  await page.close();
  await context.close();

  page = await open(false);
  await page.goto(game + '/notes');
  assert.equal(await page.locator('textarea').inputValue(), 'offline edit');
  await page.goto(game + '/p/00-setup');
  assert.equal(await page.locator('#step-00-setup-options .check').getAttribute('aria-pressed'), 'false');
  await page.goto(url + '#/settings');
  await page.getByText(/Ready offline/).waitFor();
  await page.evaluate(async () => {
    const name = (await caches.keys()).find(name => name.includes('precache'));
    const cache = await caches.open(name);
    const entry = (await cache.keys()).find(request => request.url.includes('/content/library.json'));
    await cache.delete(entry);
  });
  await page.getByText('Check offline files', { exact: true }).click();
  await page.getByText(/1 of .* files missing/).waitFor();

  await page.addInitScript(() => {
    indexedDB.open = () => { throw new DOMException('Test storage blocked', 'SecurityError'); };
  });
  await page.reload();
  await page.getByText('Retry loading').waitFor();
  assert.equal(await page.locator('textarea').count(), 0);
  assert.equal(await page.locator('.continue-card').count(), 0);
});
