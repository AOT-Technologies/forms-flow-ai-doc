// node --test tools/docs-pipeline/lib/sheet.test.mjs   (no network: Google's replies are stubbed)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import https from 'node:https';
import { EventEmitter } from 'node:events';
import { generateKeyPairSync, createVerify } from 'node:crypto';
import { fetchSheetCsv, readSheetSettings, toCsv } from './sheet.mjs';
import { parseCsv } from './csv.mjs';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-test-'));
test.after(() => fs.rmSync(dir, { recursive: true, force: true }));
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const keyFile = path.join(dir, 'key.json');
fs.writeFileSync(keyFile, JSON.stringify({ type: 'service_account', client_email: 'docs@example.test', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) }));
const settings = { spreadsheetId: 'abc', tab: 'Inventory', keyFile };
const reply = (status, body) => ({ status, body });
// Stands in for https.request: answer(url, options) gets the request, with its body as URLSearchParams.
const stubGoogle = (t, answer) => t.mock.method(https, 'request', (url, opts, cb) => Object.assign(new EventEmitter(), {
  async end(sent) {
    let status, body;
    try { ({ status, body } = await answer(url, { ...opts, body: new URLSearchParams(sent) })); } catch (e) { this.emit('error', e); return; }
    const res = Object.assign(new EventEmitter(), { statusCode: status });
    cb(res);
    res.emit('data', Buffer.from(JSON.stringify(body)));
    res.emit('end');
  },
}));

test('signs in with a valid, read-only token request and reads the tab', async (t) => {
  stubGoogle(t, async (url, opts) => {
    if (url.includes('oauth2')) {
      const [h, p, sig] = opts.body.get('assertion').split('.');
      assert.ok(createVerify('RSA-SHA256').update(`${h}.${p}`).verify(publicKey, sig, 'base64url'));
      const claims = JSON.parse(Buffer.from(p, 'base64url'));
      assert.equal(claims.iss, 'docs@example.test');
      assert.match(claims.scope, /spreadsheets\.readonly$/);
      return reply(200, { access_token: 'tok' });
    }
    assert.equal(url, 'https://sheets.googleapis.com/v4/spreadsheets/abc/values/Inventory');
    assert.equal(opts.headers.authorization, 'Bearer tok');
    return reply(200, { values: [['action_id', 'release'], ['a.b', '8.0']] });
  });
  assert.equal(await fetchSheetCsv(settings), 'action_id,release\na.b,8.0\n');
});

test('names the account to share with when access is refused', async (t) => {
  stubGoogle(t, async (url) => (url.includes('oauth2') ? reply(200, { access_token: 'tok' }) : reply(403, { error: { message: 'The caller does not have permission' } })));
  await assert.rejects(fetchSheetCsv(settings), /shared with docs@example\.test\?.*HTTP 403 The caller does not have permission/);
});

test('stops on an empty tab and on a bad key, without printing the key', async (t) => {
  stubGoogle(t, async (url) => reply(200, url.includes('oauth2') ? { access_token: 'tok' } : {}));
  await assert.rejects(fetchSheetCsv(settings), /tab is empty/);
  const bad = path.join(dir, 'bad.json');
  fs.writeFileSync(bad, 'SECRET not json');
  await assert.rejects(fetchSheetCsv({ ...settings, keyFile: bad }), (e) => /isn't valid JSON/.test(e.message) && !e.message.includes('SECRET'));
});

test('CSV survives quotes, commas, line breaks and short rows', () => {
  const rows = [['a', 'b', 'c'], ['say "hi"', 'x, y', 'one\ntwo'], ['short']];
  assert.deepEqual(parseCsv(toCsv(rows)), rows);
});

test('settings accept a sheet URL and resolve the key next to the file', () => {
  const file = path.join(dir, 'sheet.json');
  fs.writeFileSync(file, JSON.stringify({ spreadsheetId: 'https://docs.google.com/spreadsheets/d/abc_1-2/edit?gid=0', keyFile: 'key.json' }));
  assert.deepEqual(readSheetSettings(file), { spreadsheetId: 'abc_1-2', tab: 'Inventory', keyFile });
});
