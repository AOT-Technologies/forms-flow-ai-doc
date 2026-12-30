// Reads one tab of a Google Sheet with a service account, using only Node's standard library,
// and returns it as CSV text, so extract parses a fetched sheet and an exported file the same way.
//
// Settings come from a git-ignored JSON file (input/sheet.json), because this repo is public:
//   { "spreadsheetId": "<id or URL>", "tab": "Inventory", "keyFile": "<service account key .json>" }

import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { createSign } from 'node:crypto';

const SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const TIMEOUT_MS = 30_000;

function readJson(file, what) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) { throw new Error(`can't read ${what} (${file}): ${e.code}`); }
  // The parser's own message can quote the file, which may be a private key: leave it out.
  try { return JSON.parse(text); } catch { throw new Error(`${what} (${file}) isn't valid JSON`); }
}

export function readSheetSettings(file) {
  const s = readJson(file, 'the sheet settings');
  for (const k of ['spreadsheetId', 'keyFile']) if (!s[k]) throw new Error(`the sheet settings (${file}) have no "${k}"`);
  return {
    spreadsheetId: String(s.spreadsheetId).match(/\/d\/([\w-]+)/)?.[1] ?? String(s.spreadsheetId),
    tab: s.tab ?? 'Inventory',
    keyFile: path.resolve(path.dirname(file), s.keyFile),
  };
}

// node:https rather than fetch: on Windows, process.exit() soon after a fetch can crash Node.
function send(url, { method = 'GET', headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, { method, headers, agent: false, signal: AbortSignal.timeout(TIMEOUT_MS) }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('error', reject);
      res.on('end', () => resolve({ status: res.statusCode, text: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('error', reject);
    req.end(body);
  });
}

async function request(what, url, options) {
  let res;
  try { res = await send(url, options); } catch (e) { throw new Error(`${what}: ${e.name === 'AbortError' ? 'timed out' : e.code ?? e.message}`); }
  let body = null;
  try { body = JSON.parse(res.text); } catch { /* reported below */ }
  if (res.status !== 200 || !body) throw new Error(`${what}: HTTP ${res.status} ${body?.error_description ?? body?.error?.message ?? ''}`.trim());
  return body;
}

async function accessToken(key) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: key.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 600 })}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }).toString();
  return (await request('Google sign-in failed', TOKEN_URL, { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' } })).access_token;
}

export function toCsv(rows) {
  const cell = (v) => { const s = String(v ?? ''); return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n';
}

export async function fetchSheetCsv({ spreadsheetId, tab, keyFile }) {
  const key = readJson(keyFile, 'the service account key');
  if (key.type !== 'service_account' || !key.client_email || !key.private_key) throw new Error(`${keyFile} isn't a service account key`);
  const token = await accessToken(key);
  // Values come back as the sheet displays them, the same as a CSV export ("8.0", not 8).
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(tab)}`;
  const { values } = await request(`Reading the "${tab}" tab failed (is the sheet shared with ${key.client_email}?)`, url, { headers: { authorization: `Bearer ${token}` } });
  if (!values?.length) throw new Error(`the "${tab}" tab is empty`);
  return toCsv(values);
}
