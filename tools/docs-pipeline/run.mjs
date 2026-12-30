#!/usr/bin/env node
// formsflow.ai user-guide docs pipeline.
//
//   extract  inventory sheet (or --inventory file.csv)
//                           -> build/<release>/<feature>/{actions.json, brief.md, pages/reference.md}
//            (+ pages/example-requests.md for features with "examples": true; lint and publish regroup it by page)
//   prompt   brief + skill  -> build/<release>/<feature>/<stage>-prompt.md   (stage: writer | verifier | editor | principles)
//   draft    runs writer -> verifier -> editor -> principles through `claude -p` (needs the Claude Code CLI);
//            principles is a report-only design principles review written to review-notes.md.
//            --model / --effort choose the model; per-stage tokens, cost and time go to usage.json
//   lint     deterministic checks on build/<release>/<feature>/pages
//   publish  copies pages into docs/<feature>/ (the v8 set) and adds an "Added in <release>" label
//            to pages whose actions all come from the latest release (docs.badge, see README)
//
// See README.md for the full flow and the review rules.

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseCsvObjects } from './lib/csv.mjs';
import { fetchSheetCsv, readSheetSettings } from './lib/sheet.mjs';
import { orderActions, prereqIds, describePrereqs } from './lib/prereq.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(HERE, '../..');
const config = JSON.parse(fs.readFileSync(path.join(HERE, 'config.json'), 'utf8'));
const glossary = JSON.parse(fs.readFileSync(path.join(HERE, 'glossary.json'), 'utf8'));

// ---------- args ----------
const [cmd, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) {
    const k = rest[i].slice(2);
    args[k] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true;
  }
}
const release = String(args.release ?? Object.keys(config.releases)[0]);
const rel = config.releases[release];
if (!rel) die(`Unknown release ${release}. Add it to config.json "releases".`);
// Releases compare numerically ("8.10" is after "8.9"). Inventory rows carry the release that first
// shipped them; --release is the release being documented, and a feature's pages cover every row
// shipped in it or earlier. The latest release in config.json is the one that gets "Added in" labels.
const RELEASE_RE = /^\d+\.\d+$/;
function cmpRelease(a, b) {
  const [a1, a2] = a.split('.').map(Number);
  const [b1, b2] = b.split('.').map(Number);
  return a1 - b1 || a2 - b2;
}
const LATEST_RELEASE = Object.keys(config.releases).filter((k) => RELEASE_RE.test(k)).sort(cmpRelease).pop();
// Without --feature, a release covers every feature added in it or earlier, the same rule extract
// uses for rows: an older feature may have gained actions since. Features added later are left out.
const features = args.feature ? config.features.filter((f) => f.key === args.feature) : config.features.filter((f) => cmpRelease(f.addedIn ?? release, release) <= 0);
if (!features.length) die(`${args.feature ? `Unknown feature ${args.feature}` : `No features added in ${release} or earlier`}. Known: ${config.features.map((f) => `${f.key} (${f.addedIn})`).join(', ')}`);

// --run <id> keeps a run's working files apart (build/<release>/runs/<id>/<feature>), so several
// runs of the same release (for example one per model) never overwrite each other.
if (args.run === true || (args.run !== undefined && !/^[\w.-]+$/.test(String(args.run)))) die('--run needs an id of letters, digits, ".", "_" or "-"');
const runId = args.run === undefined ? null : String(args.run);
const buildDir = (f) => (runId ? path.join(HERE, 'build', release, 'runs', runId, f.key) : path.join(HERE, 'build', release, f.key));
const pagesDir = (f) => path.join(buildDir(f), 'pages');

// ---------- helpers ----------
function die(msg) { console.error(`error: ${msg}`); process.exit(1); }
function write(file, text) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
function mdx(s) { return String(s ?? '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '\\{').replace(/\}/g, '\\}').replace(/\|/g, '\\|'); }
// Lower-cases a title for use mid-sentence without breaking acronyms:
// "Application styling" -> "application styling", "AI-assisted submissions" stays as is.
function inSentence(s) { return String(s).replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase()); }
function isUnverified(row) { return /live test pending|code reading|unverified|not yet confirmed/i.test(`${row.limitations} ${row.notes}`); }
// Glossary audience: "user" terms (what people see in the app) go on the generated reference page;
// "technical" terms (infrastructure) belong only on self-hosted and developer pages.
function termsFor(f) { return glossary.filter((g) => g.capability === f.capability); }
function isTechnical(t) { return t.audience === 'technical'; }

const SURFACE_LABEL = { UI: 'formsflow.ai web app', API: 'REST API', MCP: 'MCP connector', 'config/CLI': 'Deployment configuration', Redash: 'Analytics (Redash)' };
function surfacesOf(row) { return row.surfaces.split(',').map((s) => s.trim()).filter(Boolean); }

// Docs scope (config.docs.scope): which inventory actions the user guide covers.
// An action is out of scope when its deployment is excluded, or when every one of its
// surfaces is excluded. In-scope actions lose their excluded surfaces, so the reference
// page and the brief never mention them.
const SCOPE = config.docs.scope ?? {};
const EXCLUDED_DEPLOYMENTS = SCOPE.excludeDeployments ?? [];
const EXCLUDED_SURFACES = SCOPE.excludeSurfaces ?? [];
const SHOW_EDITIONS = SCOPE.showEditions !== false;
function scopedSurfaces(row) { return surfacesOf(row).filter((s) => !EXCLUDED_SURFACES.includes(s)); }
function inScope(row) { return !EXCLUDED_DEPLOYMENTS.includes((row.deployment ?? '').trim()) && scopedSurfaces(row).length > 0; }
// Wording that names an excluded surface or deployment, in inventory cells the reference page copies.
const OUT_OF_SCOPE_WORDING = (() => {
  const words = [
    ...EXCLUDED_SURFACES.map((s) => SURFACE_LABEL[s] ?? s),
    ...(EXCLUDED_SURFACES.includes('API') ? ['\\bAPI\\b'] : []),
    ...EXCLUDED_DEPLOYMENTS.map((d) => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
  ];
  return words.length ? new RegExp(words.join('|'), 'i') : /(?!)/;
})();
function permissionLabel(p) {
  if (/^n\/a \(infrastructure access\)$/i.test(p)) return 'Server access to your installation (self-hosted)';
  return p;
}

// Example requests (the inventory's optional examples column): one per line, each a request in
// double quotes, optionally followed by context in brackets:
//   "Recreate this form in formsflow." (with a PDF or image of an existing form attached)
// Only features with "examples": true in config.json use them.
const EXAMPLE_LINE = /^"([^"]+)"(\s+\([^)]+\))?$/;
function examplesOf(row) { return String(row.examples ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean); }
function requestOf(line) { return line.match(EXAMPLE_LINE)?.[1] ?? line; }
const EXAMPLES_FILE = 'example-requests.md';

// Rows that must never reach a public page: where the fact came from, who owns it.
const PRIVATE_FIELDS = ['source', 'owner'];

// The distinct releases among a feature's actions, oldest first.
function releasesOf(actions) { return [...new Set(actions.map((a) => a.release))].sort(cmpRelease); }

// ---------- extract ----------
// The inventory comes from the Google Sheet named in input/sheet.json, or from --inventory <csv>.
// A failed fetch stops the run: falling back to an older copy would hide that the pages are stale.
// Each fetched version is kept in input/snapshots, named by its content, so a run can be repeated.
// It stays out of build/ because it still has the private columns.
const INPUT = path.join(HERE, 'input');
const SHEET_SETTINGS = path.join(INPUT, 'sheet.json');
async function loadInventory() {
  if (args.inventory === true) die('--inventory needs a CSV file');
  const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12);
  const shown = (file) => path.relative(SITE, file).replace(/\\/g, '/');
  if (args.inventory) {
    const text = fs.readFileSync(args.inventory, 'utf8');
    const modified = fs.statSync(args.inventory).mtime.toISOString();
    console.log(`inventory: ${args.inventory}, last modified ${modified.slice(0, 10)}`);
    return { text, record: { source: 'file', file: shown(path.resolve(args.inventory)), modified, sha256: sha(text) } };
  }
  if (!fs.existsSync(SHEET_SETTINGS)) die(`no inventory: set up ${shown(SHEET_SETTINGS)} to read the Google Sheet (see README), or pass --inventory <csv export of the Inventory tab>`);
  let text;
  try { text = await fetchSheetCsv(readSheetSettings(SHEET_SETTINGS)); } catch (e) { die(`${e.message}. To use an exported copy instead, pass --inventory <csv>.`); }
  const file = path.join(INPUT, 'snapshots', `${sha(text)}.csv`);
  write(file, text);
  console.log(`inventory: Google Sheet, fetched now, saved as ${shown(file)}`);
  return { text, record: { source: 'sheet', file: shown(file), fetched: new Date().toISOString(), sha256: sha(text) } };
}

async function extract() {
  const inventory = await loadInventory();
  const rows = parseCsvObjects(inventory.text);
  if (!rows.length) die('the inventory has no rows');
  const required = ['action_id', 'action', 'capability', 'permissions', 'surfaces', 'status', 'prerequisites', 'release'];
  const missingCols = required.filter((c) => !(c in rows[0]));
  if (missingCols.length) die(`inventory is missing columns: ${missingCols.join(', ')}`);

  const label = new Map(rows.map((r) => [r.action_id, r.action]));
  const capOf = new Map(rows.map((r) => [r.action_id, r.capability]));

  for (const f of features) {
    const ofCapability = rows.filter((r) => r.capability === f.capability);
    const badRelease = ofCapability.filter((r) => !RELEASE_RE.test(r.release) && r.release !== 'TBD');
    if (badRelease.length) die(`${f.key}: unrecognised release value in ${badRelease.map((r) => `${r.action_id} ("${r.release}")`).join(', ')}. Use a version like 8.3, or TBD.`);
    // Every row shipped in the documented release or earlier. Later and TBD rows wait for their release.
    const all = ofCapability.filter((r) => RELEASE_RE.test(r.release) && cmpRelease(r.release, release) <= 0);
    const notYet = ofCapability.filter((r) => !all.includes(r));
    if (!all.length) { console.warn(`! ${f.key}: no rows for capability=${f.capability} released in ${release} or earlier`); continue; }
    const mine = all.filter(inScope);
    const outOfScope = all.filter((r) => !inScope(r));
    const outIds = new Set(outOfScope.map((r) => r.action_id));
    const ordered = orderActions(mine);

    const problems = [];
    for (const r of ordered) {
      for (const c of required) if (!r[c]) problems.push(`${r.action_id}: empty ${c}`);
      if (surfacesOf(r).includes('UI') && !r.nav_path) problems.push(`${r.action_id}: UI action with no nav_path`);
      for (const p of prereqIds(r.prerequisites)) if (!label.has(p)) problems.push(`${r.action_id}: prerequisite ${p} is not in the inventory`);
      // The reference page copies these cells as written, so out-of-scope wording in them fails
      // lint on that page: report it here so it gets fixed in the inventory.
      for (const c of ['action', 'permissions', 'nav_path']) {
        const m = (r[c] ?? '').match(OUT_OF_SCOPE_WORDING);
        if (OUT_OF_SCOPE_WORDING.source !== '(?!)' && m) problems.push(`${r.action_id}: ${c} mentions "${m[0]}", which is outside the docs scope; reword it in the inventory`);
      }
      if (f.examples) {
        const ex = examplesOf(r);
        if (!ex.length) problems.push(`${r.action_id}: no example requests; add tested ones to the examples column`);
        for (const line of ex) {
          if (!EXAMPLE_LINE.test(line)) problems.push(`${r.action_id}: example "${line}" isn't a request in double quotes, optionally followed by (context)`);
          const m = line.match(OUT_OF_SCOPE_WORDING);
          if (OUT_OF_SCOPE_WORDING.source !== '(?!)' && m) problems.push(`${r.action_id}: example "${line}" mentions "${m[0]}", which is outside the docs scope`);
        }
      }
    }

    const actions = ordered.map((r) => {
      const clean = Object.fromEntries(Object.entries(r).filter(([k]) => !PRIVATE_FIELDS.includes(k)));
      const prereqs = prereqIds(r.prerequisites);
      const { examples: _examples, ...rest } = clean;
      return {
        ...rest,
        ...(f.examples ? { examples: examplesOf(r).filter((l) => EXAMPLE_LINE.test(l)) } : {}),
        surfaces: scopedSurfaces(r).join(', '),
        prerequisites_in_feature: prereqs.filter((p) => capOf.get(p) === f.capability && !outIds.has(p)),
        // Set-up steps outside the docs scope (for example deploying a service): the reader's
        // installation already has them, or whoever runs it does them. Named, never linked.
        prerequisites_out_of_scope: prereqs.filter((p) => outIds.has(p)).map((p) => ({ id: p, action: label.get(p) ?? p })),
        prerequisites_elsewhere: prereqs.filter((p) => capOf.get(p) !== f.capability).map((p) => ({ id: p, action: label.get(p) ?? p, capability: capOf.get(p) ?? 'unknown' })),
        prerequisites_text: describePrereqs(r.prerequisites, (id) => `"${label.get(id) ?? id}"`),
        unverified: isUnverified(r),
      };
    });

    const dir = buildDir(f);
    fs.rmSync(dir, { recursive: true, force: true });
    write(path.join(dir, 'actions.json'), JSON.stringify(actions, null, 2));
    write(path.join(dir, 'inventory.json'), JSON.stringify(inventory.record, null, 2) + '\n');
    write(path.join(dir, 'brief.md'), brief(f, actions, problems, outOfScope));
    write(path.join(pagesDir(f), 'reference.md'), referencePage(f, actions));
    if (f.examples) writeExamplesPage(f, actions, pagesDir(f));
    write(path.join(pagesDir(f), '_category_.json'), JSON.stringify({ label: f.title, position: f.position, link: { type: 'doc', id: `${f.key}/index` } }, null, 2) + '\n');
    console.log(`✓ ${f.key}: ${actions.length} actions, ${actions.filter((a) => a.unverified).length} with unverified behaviour, ${problems.length} data problems -> ${path.relative(SITE, dir)}`);
    if (outOfScope.length) console.log(`    out of docs scope: ${outOfScope.map((r) => r.action_id).join(', ')}`);
    if (notYet.length) console.log(`    not yet released in ${release}: ${notYet.map((r) => `${r.action_id} (${r.release})`).join(', ')}`);
    const spread = releasesOf(actions);
    if (spread.length > 1) console.log(`    spans releases ${spread.join(', ')}`);
    problems.forEach((p) => console.log(`    - ${p}`));
  }
}

function brief(f, actions, problems, outOfScope = []) {
  const terms = termsFor(f);
  const statuses = [...new Set(actions.map((a) => a.status))];
  const lines = [
    `# Brief: ${f.title} (formsflow.ai ${rel.label})`,
    '',
    `Feature key: \`${f.key}\` · inventory capability: \`${f.capability}\` · release ${release} · docs version ${rel.version}`,
    `Status in inventory: ${statuses.join(', ')}${statuses.includes('beta') ? ' → every page carries the beta notice' : ''}`,
    `Output folder: \`${path.relative(SITE, pagesDir(f)).replace(/\\/g, '/')}\` (reference.md${f.examples ? `, ${EXAMPLES_FILE}` : ''} and _category_.json are generated; don't edit them)`,
    '',
  ];
  if (EXCLUDED_DEPLOYMENTS.length || EXCLUDED_SURFACES.length || !SHOW_EDITIONS) {
    lines.push('## Docs scope', '');
    if (EXCLUDED_DEPLOYMENTS.length || EXCLUDED_SURFACES.length) {
      lines.push(
        'These pages describe what people do in the formsflow.ai web app. They contain no deployment or installation steps, no environment variables, no API calls or endpoints, and no instructions specific to self-hosted or single-tenant installations.',
        `Out of scope for this version: ${[...EXCLUDED_DEPLOYMENTS.map((d) => `${d} deployment`), ...EXCLUDED_SURFACES.map((s) => `the ${SURFACE_LABEL[s] ?? s}`)].join(', ')}.`,
      );
      if (outOfScope.length) lines.push(`These actions are left out of the pages: ${outOfScope.map((r) => `${r.action_id} (${r.action})`).join('; ')}. Where an action below depends on one, say the reader's installation needs it set up by whoever runs it (on SaaS it already is), and don't describe how.`);
    }
    if (!SHOW_EDITIONS) lines.push('Editions are not confirmed for this version: don\'t state which editions include the feature, on any page.');
    lines.push('');
  }
  // A feature can mix releases (some actions shipped in 8.0, others in 8.3). The pages still read as one
  // guide for release ${release}; the writer marks a release inline only where it changes what the reader sees.
  const spread = releasesOf(actions);
  const mixed = spread.length > 1;
  if (mixed) {
    lines.push(
      '## Releases',
      '',
      `The actions below shipped in different releases (${spread.join(', ')}). Write one guide for formsflow.ai ${rel.label}, with each action described as the reader finds it today. Group actions by task, not by release.`,
      `Say a release only when an action is newer than the rest of the page it sits on and the reader could look for it on an older version: one short sentence, for example "From 8.3, …". Never write "Added in", and never give a release for actions from ${spread[0]} unless the brief says behaviour changed. The pipeline labels whole pages itself.`,
      '',
    );
  }
  lines.push(
    '## Actions, in prerequisite order',
    '',
    'Order follows the inventory\'s one-step-back prerequisites. Each action must land in exactly one how-to page\'s `actions` front matter.',
    '',
  );
  for (const a of actions) {
    lines.push(`### ${a.action_id}: ${a.action}${a.unverified ? '  ⚠ contains unverified behaviour' : ''}`);
    const fields = [mixed && 'release', 'purpose', 'permissions', 'surfaces', 'nav_path', SHOW_EDITIONS && 'edition', 'deployment', 'status', 'concepts', 'limitations', 'notes', 'existing_doc'].filter(Boolean);
    for (const k of fields) if (a[k]) lines.push(`- **${k}:** ${a[k]}`);
    if (a.examples?.length) lines.push('- **example requests (quote word for word; don\'t make up others):**', ...a.examples.map((e) => `  - ${e}`));
    lines.push(`- **before this:** ${a.prerequisites_text}`);
    if (a.prerequisites_elsewhere.length) lines.push(`- **prerequisites outside this feature (not documented in this version yet; name them, don't link):** ${a.prerequisites_elsewhere.map((p) => `${p.action} (${p.capability})`).join('; ')}`);
    if (a.prerequisites_out_of_scope.length) lines.push(`- **set-up outside the docs scope (the installation needs it; on SaaS it's done; don't describe how or link):** ${a.prerequisites_out_of_scope.map((p) => p.action).join('; ')}`);
    lines.push('');
  }
  if (f.examples) {
    lines.push(
      '## Example requests',
      '',
      `This feature is used by asking for things in words, so its pages show example requests, taken from the inventory. \`${EXAMPLES_FILE}\` is generated from them: it lists every action's examples, grouped by how-to page, so link to it from index.md's "Next steps".`,
      'On a how-to page, quote one of the action\'s examples word for word where a step says what to ask (for example: "Publish the Employee Intake form."). Don\'t change an example\'s wording and don\'t make up requests: lint fails on a quoted request that isn\'t in this brief. When an action has no examples, say what to ask for without quoting a request.',
      '',
    );
  }
  const userTerms = terms.filter((t) => !isTechnical(t));
  const techTerms = terms.filter(isTechnical);
  if (userTerms.length) {
    lines.push('## Glossary for this feature: terms people see in the app', '', 'Use these words, with these meanings, on every page. They also appear on the generated reference page.', '');
    for (const t of userTerms) lines.push(`- **${t.term}:** ${t.explanation} _(also called: ${t.alsoCalled})_`);
    lines.push('');
  }
  // Technical terms only belong on self-hosted and developer pages; none exist when those are out of scope.
  if (techTerms.length && !EXCLUDED_DEPLOYMENTS.includes('Self-hosted')) {
    lines.push('## Technical terms (self-hosted and developer pages only)', '', 'Explain these only on pages for self-hosted administrators or developers, and only where the reader needs them to do the task. Keep them off pages for designers, administrators working in the app, and submitters.', '');
    for (const t of techTerms) lines.push(`- **${t.term}:** ${t.explanation} _(also called: ${t.alsoCalled})_`);
    lines.push('');
  }
  lines.push('## Code to verify against', '', 'Read-only. Use `git -C <repo> grep <pattern> <ref>` and `git -C <repo> show <ref>:<path>`; these are the refs the release is built from.', '');
  for (const r of config.codeRepos) lines.push(`- \`../${r.name}\` @ \`${r.ref}\`${r.public ? '' : ' (private: never link to it or quote paths from it in a page)'}`);
  lines.push('');
  if (problems.length) {
    lines.push('## Inventory data problems (report these, don\'t paper over them)', '', ...problems.map((p) => `- ${p}`), '');
  }
  return lines.join('\n');
}

function referencePage(f, actions) {
  const beta = actions.some((a) => a.status === 'beta');
  const editions = [...new Set(actions.flatMap((a) => a.edition.split(',').map((s) => s.trim()).filter(Boolean)))];
  const selfHostedOnly = actions.filter((a) => a.deployment === 'Self-hosted');
  const mixed = releasesOf(actions).length > 1;
  const terms = termsFor(f).filter((t) => !isTechnical(t));
  const out = [
    '---',
    `title: "${f.title}: reference"`,
    'sidebar_label: Reference',
    'sidebar_position: 90',
    `description: "Every ${inSentence(f.title)} action in formsflow.ai ${rel.label}: the permission it needs${SHOW_EDITIONS ? ', where to find it, and which editions include it' : ' and where to find it'}."`,
    'generated: true',
    '---',
    '',
    `# ${f.title}: reference`,
    '',
  ];
  if (beta) out.push(':::info Beta', `${f.title} is in beta in formsflow.ai ${rel.label}. Behaviour may change in a later release.`, ':::', '');
  // While self-hosted is out of the docs scope, the page names no deployments; with editions
  // hidden too, there's nothing left to say under Availability, so the section goes.
  const availability = [
    ...(SHOW_EDITIONS ? [`- **Editions:** ${editions.join(', ') || 'not stated'}`] : []),
    ...(EXCLUDED_DEPLOYMENTS.includes('Self-hosted') ? [] : [`- **Deployment:** SaaS and self-hosted${selfHostedOnly.length ? `. Self-hosted only: ${selfHostedOnly.map((a) => inSentence(a.action)).join('; ')}` : ''}`]),
  ];
  out.push(
    `This page lists every ${inSentence(f.title)} action in formsflow.ai ${rel.label}, the permission each one needs, and where to find it.`,
    '',
    ...(availability.length ? ['## Availability', '', ...availability, ''] : []),
    '## Actions and permissions',
    '',
    'Permissions are named as they appear on the role editor in **Manage › Roles**. A user can do an action if any of their roles grants the permission.',
    '',
    // A Since column appears only when the feature's actions shipped in different releases.
    `| What you want to do | Permission needed | Where to find it | Available through |${mixed ? ' Since |' : ''}`,
    `| --- | --- | --- | --- |${mixed ? ' --- |' : ''}`,
  );
  for (const a of actions) {
    const where = a.nav_path ? mdx(a.nav_path) : '—';
    const through = surfacesOf(a).map((s) => SURFACE_LABEL[s] ?? s).join(', ');
    out.push(`| ${mdx(a.action)} | ${mdx(permissionLabel(a.permissions))} | ${where} | ${mdx(through)} |${mixed ? ` ${mdx(a.release)} |` : ''}`);
  }
  out.push('');
  if (terms.length) {
    out.push('## Terms', '');
    for (const t of terms) out.push(`**${t.term}**`, `: ${mdx(t.explanation)}`, '');
  }
  return out.join('\n');
}

// ---------- example requests ----------
// Built from the inventory's examples, so no model rewords them. Grouped by how-to page once the
// pages exist (each page's actions front matter says which actions it covers); at extract, before
// any pages are written, grouped by action instead.
function howToPages(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((n) => /\.mdx?$/.test(n) && n !== 'index.md' && n !== EXAMPLES_FILE).map((name) => {
    const [fm] = frontmatter(fs.readFileSync(path.join(dir, name), 'utf8'));
    const acts = !fm ? [] : Array.isArray(fm.actions) ? fm.actions : fm.actions ? [fm.actions] : [];
    return fm && !fm.generated && acts.length ? { name, title: fm.title, position: Number(fm.sidebar_position) || 0, actions: acts } : null;
  }).filter(Boolean).sort((a, b) => a.position - b.position);
}

function examplesPage(f, actions, dir) {
  const byId = new Map(actions.map((a) => [a.action_id, a]));
  const pages = howToPages(dir);
  const onPage = new Set(pages.flatMap((p) => p.actions));
  const sections = [
    ...pages.map((p) => ({
      heading: p.title,
      link: `For the steps and the permission you need, see [${p.title}](./${p.name}).`,
      examples: p.actions.flatMap((id) => byId.get(id)?.examples ?? []),
    })),
    ...actions.filter((a) => !onPage.has(a.action_id)).map((a) => ({ heading: a.action, link: '', examples: a.examples ?? [] })),
  ].filter((s) => s.examples.length);
  const out = [
    '---',
    `title: "${f.title}: example requests"`,
    'sidebar_label: Example requests',
    'sidebar_position: 80',
    `description: "Examples of what you can ask for in formsflow.ai ${rel.label}, grouped by task, with links to the steps and permissions."`,
    'generated: true',
    '---',
    '',
    `# ${f.title}: example requests`,
    '',
  ];
  if (actions.some((a) => a.status === 'beta')) out.push(':::info Beta', `${f.title} is in beta in formsflow.ai ${rel.label}. Behaviour may change in a later release.`, ':::', '');
  out.push(
    `These requests show what you can ask for in formsflow.ai ${rel.label}, grouped by task. Use the names of your own forms, workflows and roles. Each section links to the page with the steps and the permission you need.`,
    '',
  );
  for (const s of sections) {
    out.push(`## ${s.heading}`, '', ...s.examples.map((e) => `- ${mdx(e)}`), '');
    if (s.link) out.push(s.link, '');
  }
  return out.join('\n');
}

function writeExamplesPage(f, actions, dir) { write(path.join(dir, EXAMPLES_FILE), examplesPage(f, actions, dir)); }

// ---------- prompt ----------
function promptFor(f, stage) {
  const skill = fs.readFileSync(path.join(HERE, 'skills', `${stage}.md`), 'utf8');
  const b = fs.readFileSync(path.join(buildDir(f), 'brief.md'), 'utf8');
  const out = path.relative(SITE, pagesDir(f)).replace(/\\/g, '/');
  const notes = path.relative(SITE, path.join(buildDir(f), 'review-notes.md')).replace(/\\/g, '/');
  return [
    skill,
    '',
    '---',
    '',
    `Working directory: the docs site root. The pages are in \`${out}/\` (edit them only if your skill says so). Write review notes to \`${notes}\`.`,
    `Docs version: ${rel.version} (label ${rel.label}). Pages publish to ${config.docs.docsDir}/<feature>/ (the v8 set, not copied per minor release). Publish adds an "Added in ${LATEST_RELEASE}" label to pages whose actions all shipped in ${LATEST_RELEASE}; don't write that label yourself.`,
    '',
    b,
  ].join('\n');
}

async function prompt() {
  const stage = args.stage ?? 'writer';
  for (const f of features) {
    if (!fs.existsSync(path.join(buildDir(f), 'brief.md'))) die(`${f.key}: run extract first`);
    const file = path.join(buildDir(f), `${stage}-prompt.md`);
    write(file, promptFor(f, stage));
    console.log(`✓ ${f.key}: ${path.relative(SITE, file)}`);
  }
}

// ---------- draft (headless Claude Code) ----------
async function draft() {
  // principles runs last and only reports: it must see the pages as they will publish.
  const all = ['writer', 'verifier', 'editor', 'principles'];
  // --stage <name> reruns one stage on the existing build, for example after a skill change.
  if (args.stage && !all.includes(args.stage)) die(`Unknown stage ${args.stage}. Known: ${all.join(', ')}`);
  const stages = args.stage ? [args.stage] : all;
  const tools = 'Read,Glob,Grep,Write,Edit,Bash(git -C *),Bash(git grep *),Bash(git show *)';
  // On Windows the CLI runs through a shell (claude is a .cmd file), and Node joins the arguments
  // without quoting them, so any argument that can contain a space needs its own quotes.
  const q = (v) => (process.platform === 'win32' ? `"${v}"` : v);

  // --model <id|alias> and --effort <level> pass through to the CLI; without them the session default applies.
  // Either takes one value for every stage, or a list that assigns stages separately:
  //   --model writer=claude-opus-5-5,*=claude-sonnet-5-5   (* covers the stages not named)
  const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'];
  const perStage = (flag, check) => {
    const v = args[flag];
    if (v === true) die(`--${flag} needs a value`);
    const map = Object.fromEntries(all.map((s) => [s, null]));
    if (v === undefined) return { map, label: 'session default' };
    const text = String(v);
    if (!text.includes('=')) { check?.(text); for (const s of all) map[s] = text; return { map, label: text }; }
    let fallback = null;
    for (const part of text.split(',')) {
      const [k, val] = part.split('=').map((x) => x.trim());
      if (!k || !val) die(`--${flag}: expected stage=value pairs, got "${part}"`);
      if (k !== '*' && !all.includes(k)) die(`--${flag}: unknown stage ${k}. Known: ${all.join(', ')}, *`);
      check?.(val);
      if (k === '*') fallback = val; else map[k] = val;
    }
    for (const s of all) if (!map[s]) map[s] = fallback;
    return { map, label: text.replace(/,/g, ', ') };
  };
  const models = perStage('model');
  const efforts = perStage('effort', (e) => { if (!EFFORTS.includes(e)) die(`Unknown effort ${e}. Known: ${EFFORTS.join(', ')}`); });
  // Isolation: load only the project's settings, so user-level hooks and plugins don't add context
  // to every call. That keeps token counts comparable between runs and machines. --user-settings opts out.
  const isolated = !args['user-settings'];
  const baseArgs = ['-p', '--output-format', 'json', '--no-session-persistence', '--allowedTools', q(tools), '--permission-mode', 'acceptEdits'];
  if (isolated) baseArgs.push('--setting-sources', 'project,local');
  // The verifier reads the code repos next to this one with `git -C ../<repo>`. Without --add-dir
  // a session may refuse git outside the docs repo, and the stage then "verifies" from the brief alone.
  // Listed last because --add-dir takes a list.
  const repoDirs = config.codeRepos.map((c) => path.resolve(SITE, '..', c.name));
  const missingRepos = repoDirs.filter((d) => !fs.existsSync(d));
  if (missingRepos.length) die(`code repos not found next to this one: ${missingRepos.map((d) => path.basename(d)).join(', ')}`);
  const argsFor = (stage) => [
    ...baseArgs,
    ...(models.map[stage] ? ['--model', models.map[stage]] : []),
    ...(efforts.map[stage] ? ['--effort', efforts.map[stage]] : []),
    '--add-dir', ...repoDirs.map(q),
  ];
  const claudeVersion = spawnSync('claude', ['--version'], { encoding: 'utf8', shell: process.platform === 'win32' }).stdout?.trim() ?? 'unknown';

  for (const f of features) {
    // usage.json: what this run was (meta) and what each stage cost, for the model comparison.
    const usageFile = path.join(buildDir(f), 'usage.json');
    const prior = fs.existsSync(usageFile) ? JSON.parse(fs.readFileSync(usageFile, 'utf8')) : { stages: {} };
    const record = {
      meta: {
        runId, release, feature: f.key, model: models.label, effort: efforts.label, stageModels: models.map, stageEfforts: efforts.map, isolated, claudeVersion,
        codeRepoRefs: Object.fromEntries(config.codeRepos.map((c) => [c.name, c.ref])),
      },
      stages: prior.stages ?? {},
    };
    for (const stage of stages) {
      console.log(`→ ${f.key}: ${stage}`);
      const r = spawnSync('claude', argsFor(stage), {
        cwd: SITE, input: promptFor(f, stage), encoding: 'utf8', shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024,
      });
      let out;
      try { out = JSON.parse(r.stdout); } catch { out = null; }
      if (r.error || r.status !== 0 || !out || out.is_error) die(`${f.key} ${stage} failed: ${r.error?.message ?? (out?.result || r.stderr || r.stdout.slice(0, 500))}`);
      write(path.join(buildDir(f), `${stage}-log.md`), `${out.result ?? ''}\n`);
      const u = out.usage ?? {};
      const answeredBy = Object.keys(out.modelUsage ?? {});
      const asked = models.map[stage];
      if (asked && /^claude-/.test(asked) && !answeredBy.includes(asked)) console.warn(`  ! ${stage}: asked for ${asked}, but ${answeredBy.join(', ') || 'no model'} answered`);
      record.stages[stage] = {
        requested_model: models.map[stage] ?? 'session default',
        requested_effort: efforts.map[stage] ?? 'session default',
        models: answeredBy,
        input_tokens: u.input_tokens ?? 0,
        output_tokens: u.output_tokens ?? 0,
        thinking_tokens: u.output_tokens_details?.thinking_tokens ?? 0,
        cache_read_input_tokens: u.cache_read_input_tokens ?? 0,
        cache_creation_input_tokens: u.cache_creation_input_tokens ?? 0,
        total_cost_usd: out.total_cost_usd ?? 0,
        duration_ms: out.duration_ms ?? 0,
        duration_api_ms: out.duration_api_ms ?? 0,
        num_turns: out.num_turns ?? 0,
        session_id: out.session_id,
      };
      record.meta.updated = new Date().toISOString();
      write(usageFile, JSON.stringify(record, null, 2) + '\n');
      // A verifier that couldn't read the code has checked nothing. Stop before the editor and
      // principles stages spend more on unverified pages (--allow-unverified carries on).
      if (stage === 'verifier' && !args['allow-unverified']) {
        const reportFile = path.join(buildDir(f), 'verify-report.md');
        const report = fs.existsSync(reportFile) ? fs.readFileSync(reportFile, 'utf8') : '';
        if (!report) die(`${f.key}: the verifier wrote no verify-report.md (see ${path.relative(SITE, path.join(buildDir(f), 'verifier-log.md'))}). Fix that and rerun with --stage verifier, or pass --allow-unverified.`);
        if (/code checked:?\s*none|access (was )?blocked|code (was|could) not be (read|checked)|not checked against code/i.test(report)) die(`${f.key}: the verifier could not read the code, so nothing was verified (see verify-report.md). Fix the access and rerun with --stage verifier, or pass --allow-unverified.`);
      }
    }
  }
  console.log('Drafts written. Run lint next, then read review-notes.md (including "Design principles") and verify-report.md before publishing.');
}

// ---------- lint ----------
function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return [null, text];
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else v = v.replace(/^["']|["']$/g, '');
    fm[kv[1]] = v;
  }
  return [fm, text.slice(m[0].length)];
}

function lintFeature(f, dir) {
  const errors = [];
  const warnings = [];
  const actions = JSON.parse(fs.readFileSync(path.join(buildDir(f), 'actions.json'), 'utf8'));
  const ids = new Set(actions.map((a) => a.action_id));
  const beta = actions.some((a) => a.status === 'beta');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => /\.mdx?$/.test(n)) : [];
  if (!files.includes('index.md')) errors.push('index.md (feature overview) is missing');

  const covered = new Map();
  for (const name of files) {
    const text = fs.readFileSync(path.join(dir, name), 'utf8');
    const [fm, body] = frontmatter(text);
    const where = `${f.key}/${name}`;
    if (!fm) { errors.push(`${where}: no front matter`); continue; }
    for (const k of ['title', 'description', 'sidebar_position']) if (!fm[k]) errors.push(`${where}: front matter needs ${k}`);
    if (fm.description && fm.description.length > 200) warnings.push(`${where}: description over 200 characters`);

    const acts = Array.isArray(fm.actions) ? fm.actions : fm.actions ? [fm.actions] : [];
    for (const a of acts) {
      if (!ids.has(a)) errors.push(`${where}: actions lists ${a}, which isn't a ${f.capability} action released in ${release} or earlier`);
      if (covered.has(a)) errors.push(`${where}: ${a} is already covered by ${covered.get(a)}`);
      covered.set(a, name);
    }

    // Brand: first mention must be formsflow.ai; never capitalised variants.
    const prose = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
    const first = prose.match(/formsflow(\.ai)?/i);
    if (first && first[0] !== 'formsflow.ai') errors.push(`${where}: first product mention is "${first[0]}", must be "formsflow.ai"`);
    for (const m of prose.matchAll(/\b(FormsFlow|Formsflow|FORMSFLOW)\b/g)) errors.push(`${where}: brand variant "${m[0]}"`);

    for (const w of config.lint.bannedWords) if (new RegExp(`\\b${w}\\b`, 'i').test(prose)) errors.push(`${where}: banned word "${w}"`);
    for (const p of config.lint.internalPatterns) {
      const m = body.match(new RegExp(p, 'i'));
      if (m) errors.push(`${where}: internal or unfinished marker "${m[0]}" must not ship`);
    }
    // Docs scope: every page describes the web app only. That includes the generated
    // reference page, which is built from scoped data and names no excluded deployment.
    for (const p of config.lint.outOfScopePatterns ?? []) {
      const m = body.match(new RegExp(p));
      if (m) errors.push(`${where}: "${m[0]}" is outside the docs scope (deployment, API or self-hosted detail)`);
    }
    if (!SHOW_EDITIONS) {
      const m = body.match(/\bEditions?\b\s*[:|]|\bGo, Professional\b/);
      if (m) errors.push(`${where}: "${m[0]}" states editions, which aren't confirmed for this version`);
    }
    if (/<Tabs|<details/i.test(body)) errors.push(`${where}: tabs/collapsibles hide content from agents; use headings`);
    // Translation placeholders mean nothing to a reader: quote messages with an example value.
    for (const m of body.matchAll(/\{\{\s*[\w.]+\s*\}\}|\\\{\\\{\s*[\w.]+\s*\\\}\\\}/g)) errors.push(`${where}: placeholder "${m[0]}" in a quoted message; use an example value (for example "Last sent at 2:45 PM today.")`);
    if (/—/.test(prose.replace(/^\|.*\|$/gm, ''))) warnings.push(`${where}: em dashes in prose (editor pass should remove most)`);
    if (beta && !/:::(info|caution|warning|note)\s+Beta/i.test(body)) errors.push(`${where}: feature is beta; page needs the ":::info Beta" notice`);

    const isHowTo = acts.length && name !== 'index.md' && !fm.generated;
    if (isHowTo) {
      if (!/^##\s+Before you start/m.test(body)) warnings.push(`${where}: how-to without a "Before you start" section`);
      if (!/^\d+\.\s/m.test(body)) warnings.push(`${where}: how-to with no numbered steps`);
    }
    const words = prose.split(/\s+/).filter(Boolean).length;
    if (words > config.lint.maxWordsPerPage) warnings.push(`${where}: ${words} words (over ${config.lint.maxWordsPerPage}); agents truncate long pages`);

    // Relative links must resolve inside the version folder.
    for (const m of body.matchAll(/\]\((\.{1,2}\/[^)#\s]+)/g)) {
      const target = path.resolve(dir, m[1]);
      const cands = [target, `${target}.md`, `${target}.mdx`, path.join(target, 'index.md')];
      if (!cands.some((c) => fs.existsSync(c))) errors.push(`${where}: broken link ${m[1]}`);
    }
  }
  for (const id of ids) if (!covered.has(id)) errors.push(`${f.key}: action ${id} isn't covered by any page's actions front matter`);
  if (f.examples) {
    if (!files.includes(EXAMPLES_FILE)) errors.push(`${f.key}: ${EXAMPLES_FILE} is missing; run extract or lint to generate it`);
    // Requests a page quotes must be the inventory's tested examples, word for word.
    const known = new Set(actions.flatMap((a) => (a.examples ?? []).map(requestOf)));
    for (const name of files.filter((n) => n !== EXAMPLES_FILE)) {
      const body = frontmatter(fs.readFileSync(path.join(dir, name), 'utf8'))[1];
      for (const m of body.matchAll(/(?:for example|ask the assistant|ask your assistant|ask it)[^"\n]{0,40}?[:,]\s*"([^"\n]+)"/gi)) {
        if (!known.has(m[1])) errors.push(`${f.key}/${name}: quotes the request "${m[1]}", which isn't one of the inventory's example requests; use one word for word, or describe what to ask without quoting`);
      }
    }
  }
  return { errors, warnings };
}

async function lint() {
  let failed = false;
  for (const f of features) {
    const dir = args.dir ? path.resolve(args.dir, f.key) : pagesDir(f);
    if (f.examples && !args.dir) writeExamplesPage(f, JSON.parse(fs.readFileSync(path.join(buildDir(f), 'actions.json'), 'utf8')), dir);
    const { errors, warnings } = lintFeature(f, dir);
    const report = [`# Lint: ${f.key} (${release})`, '', `Errors: ${errors.length} · Warnings: ${warnings.length}`, '', ...errors.map((e) => `- ✗ ${e}`), ...warnings.map((w) => `- ⚠ ${w}`), ''].join('\n');
    write(path.join(buildDir(f), 'lint-report.md'), report);
    console.log(`${errors.length ? '✗' : '✓'} ${f.key}: ${errors.length} errors, ${warnings.length} warnings`);
    errors.forEach((e) => console.log(`    ✗ ${e}`));
    warnings.forEach((w) => console.log(`    ⚠ ${w}`));
    if (errors.length) failed = true;
  }
  if (failed) process.exit(1);
}

// ---------- publish ----------
// Copies pages into docs/<feature>/, the v8 documentation set, and labels each page
// with the release that added the feature. v8 is not copied per minor release
// (see README.md, "Versioning"). Never write into versioned_docs/.
const RELEASE_BADGE = /^<span className="badge badge--secondary">Added in [^<]+<\/span>\r?\n(\r?\n)?/m;

// Puts the "Added in <release>" label under the page's H1 (or after the front
// matter if there is no H1). Idempotent: an existing label is replaced.
function addReleaseBadge(text, label) {
  const badge = `<span className="badge badge--secondary">Added in ${label}</span>\n\n`;
  const t = removeReleaseBadge(text);
  if (/^# .*$/m.test(t)) return t.replace(/^(# .*)\r?\n(\r?\n)?/m, (_, h) => `${h}\n\n${badge}`);
  const fm = t.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n(\r?\n)?/);
  const at = fm ? fm[0].length : 0;
  return t.slice(0, at) + badge + t.slice(at);
}
function removeReleaseBadge(text) { return text.replace(RELEASE_BADGE, ''); }

// Which label a published page gets, or null for none (config docs.badge):
//   "latest-only" (default): "Added in <latest release>" only on a page whose actions all shipped in the
//                            latest release in config.json, so it flags new pages and never older ones.
//                            Pages without their own actions (the overview, the reference) count every
//                            action of the feature.
//   "feature":               the old rule, "Added in <addedIn>" on every page of the feature.
function badgeFor(f, pageActionIds, featureActions) {
  if ((config.docs.badge ?? 'latest-only') === 'feature') return f.addedIn || rel.label;
  const ids = new Set(pageActionIds);
  const mine = ids.size ? featureActions.filter((a) => ids.has(a.action_id)) : featureActions;
  return mine.length && mine.every((a) => a.release === LATEST_RELEASE) ? LATEST_RELEASE : null;
}

async function publish() {
  const docsRoot = path.join(SITE, config.docs.docsDir);
  for (const f of features) {
    if (f.examples) writeExamplesPage(f, JSON.parse(fs.readFileSync(path.join(buildDir(f), 'actions.json'), 'utf8')), pagesDir(f));
    const { errors } = lintFeature(f, pagesDir(f));
    if (errors.length && !args.force) die(`${f.key}: lint has ${errors.length} errors; fix them or pass --force`);
    const featureActions = JSON.parse(fs.readFileSync(path.join(buildDir(f), 'actions.json'), 'utf8'));
    const dest = path.join(docsRoot, f.key);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(pagesDir(f), dest, { recursive: true });
    const labels = [];
    for (const name of fs.readdirSync(dest).filter((n) => n.endsWith('.md'))) {
      const file = path.join(dest, name);
      const text = fs.readFileSync(file, 'utf8');
      const [fm] = frontmatter(text);
      const acts = Array.isArray(fm?.actions) ? fm.actions : fm?.actions ? [fm.actions] : [];
      const label = badgeFor(f, acts, featureActions);
      fs.writeFileSync(file, label ? addReleaseBadge(text, label) : removeReleaseBadge(text));
      if (label) labels.push(name);
    }
    console.log(`✓ ${f.key} -> ${path.relative(SITE, dest)} (${labels.length ? `"Added in" label on ${labels.join(', ')}` : 'no "Added in" labels'})`);
  }
  console.log('Next: npm run build (broken links fail the build), then open the PR.');
}

// ---------- dispatch (last, so every const above is initialised) ----------
const commands = { extract, prompt, draft, lint, publish };
if (!commands[cmd]) {
  console.log('usage: node tools/docs-pipeline/run.mjs <extract|prompt|draft|lint|publish> [--release 8.4] [--feature key] [--inventory file.csv] [--stage writer]\n       draft only: [--model id | stage=id,*=id] [--effort medium | stage=level,*=level] [--user-settings]   any command: [--run id] (separate working folder per run)');
  process.exit(cmd ? 1 : 0);
}
await commands[cmd]();
