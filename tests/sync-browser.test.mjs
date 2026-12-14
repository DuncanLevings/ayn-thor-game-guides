// Run via the local Firestore emulator. The transform only runs in this test server.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

test('two Chrome profiles merge after disconnection, reload and reset', { timeout: 90000 }, async t => {
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:8188');
  const server = await createServer({ configFile: 'app/vite.config.ts',
    server: { host: '127.0.0.1', port: 0, hmr: false },
    plugins: [{ name: 'isolated-firebase', enforce: 'pre', transform(source, id) {
      if (!id.endsWith('/lib/firebase.ts')) return;
      const begin = source.indexOf('const app =');
      const end = source.indexOf('const headRef');
      assert.ok(begin > 0 && end > begin);
      return source.slice(0, begin) + `
        import { connectFirestoreEmulator } from 'firebase/firestore';
        const app = initializeApp({ projectId: 'demo-guides', apiKey: 'fake' });
        const auth = { currentUser: { uid: 'owner' } };
        connectFirestoreEmulator(getFirestore(app), '127.0.0.1', 8188, { mockUserToken: { sub: 'owner' } });
        export const observe = fn => fn('owner');
        export const login = () => {};
        export const logout = () => {};
      ` + source.slice(end);
    }}] });
  await server.listen();
  t.after(() => server.close());
  const { initializeApp, deleteApp } = await import('firebase/app');
  const { connectFirestoreEmulator, getFirestore, doc, getDoc, setDoc } = await import('firebase/firestore');
  for (const sub of ['stranger', '']) {
    const app = initializeApp({ projectId: 'demo-guides', apiKey: 'fake' }, 'deny-' + sub);
    const db = getFirestore(app);
    connectFirestoreEmulator(db, '127.0.0.1', 8188, sub ? { mockUserToken: { sub } } : {});
    try {
      await assert.rejects(getDoc(doc(db, 'users/owner')), { code: 'permission-denied' });
      await assert.rejects(setDoc(doc(db, 'users/owner/games/demo'), { revision: 10 }), { code: 'permission-denied' });
      await assert.rejects(setDoc(doc(db, 'users/stranger'), { revision: 10 }), { code: 'permission-denied' });
    } finally { await deleteApp(app); }
  }
  const url = server.resolvedUrls.local[0];
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  t.after(() => browser.close());
  async function open() {
    const page = await browser.newPage();
    page.setDefaultTimeout(15000);
    page.on('pageerror', e => console.error(e.message));
    page.on('console', e => { if (e.type() === 'error') console.error(e.text()); });
    await page.goto(url + '#/settings');
    await page.getByRole('button', { name: 'Skip', exact: true }).click();
    await page.getByText('Enable sync', { exact: true }).click();
    await page.getByText(/Synced · 0 pending/).waitFor();
    await page.evaluate(async () => { window.testStore = await import('/src/lib/store.ts'); });
    return page;
  }
  const deck = await open(), pc = await open();
  const position = (page, path) => page.evaluate(async path => {
    const store = await import('/src/lib/store.ts');
    store.updateProgress('demo', p => ({ ...p, lastRoute: '/g/demo/p/' + path }));
  }, path);
  const edit = (page, id) => page.evaluate(async id => {
    const store = await import('/src/lib/store.ts');
    store.setStepStatus('demo', id, 'done');
  }, id);
  const sees = (page, id) => page.waitForFunction(id => !!window.testStore.getProgress('demo').steps[id], id);
  await position(deck, '20');
  await edit(deck, '20');
  await sees(pc, '20');
  await deck.getByText(/Synced · 0 pending/).waitFor();
  await deck.context().setOffline(true);
  await position(deck, '40');
  await edit(deck, '40');
  await deck.getByText(/Offline · 1 pending/).waitFor();
  await position(pc, '60');
  await edit(pc, '60');
  await pc.getByText(/Synced · 0 pending/).waitFor();
  await deck.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await deck.context().setOffline(false);
  await sees(deck, '60');
  await sees(pc, '40');
  assert.equal(await deck.evaluate(async () => (await import('/src/lib/store.ts')).getProgress('demo').lastRoute), '/g/demo/p/60');
  await deck.reload();
  await deck.evaluate(async () => { window.testStore = await import('/src/lib/store.ts'); });
  await deck.getByText(/Synced · 0 pending/).waitFor();
  await sees(deck, '40');
  await deck.context().setOffline(true);
  await edit(deck, '80');
  await pc.evaluate(async () => (await import('/src/lib/store.ts')).resetGame('demo'));
  await pc.getByText(/Synced · 0 pending/).waitFor();
  await deck.context().setOffline(false);
  await deck.waitForFunction(() => {
    const store = window.testStore;
    return Object.keys(store.getProgress('demo').steps).length === 0 && store.history.value.length > 0;
  });
});
