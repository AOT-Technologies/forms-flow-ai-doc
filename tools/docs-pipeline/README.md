# User-guide docs pipeline

Generates formsflow.ai user-guide pages for new features from the product team's **action inventory**: one row per thing a user can do, with its permission, where it is in the UI, its prerequisites, limits and notes.

The pipeline drafts. People decide. Nothing it writes merges without review by Product (accuracy against intended behaviour, clarity, voice) and then a developer (technical correctness).

## Flow

```
action inventory (Google Sheet)
   │  read at the start of every extract (or export the Inventory tab as CSV and pass --inventory)
   ▼
1. extract   deterministic   filter by capability and release (this one or earlier), order by prerequisites,
                             strip private fields, write a brief per feature, and
                             generate each feature's reference page and sidebar category
                             (and its example requests page, for features with examples)
   ▼
2. writer    LLM             Diátaxis pages from the brief: one explanation page (index.md)
                             and task-based how-to pages; every action lands on exactly one page
   ▼
3. verifier  LLM             checks every claim against the brief and the code at the release ref;
                             fixes or removes what it can't support; writes verify-report.md
   ▼
4. editor    LLM             anti-slop style pass; no factual changes
   ▼
5. principles LLM            report-only review against the formsflow.ai design principles
                             and voice; page findings and product issues go to review-notes.md
   ▼
6. lint      deterministic   coverage, brand, banned words, internal leakage, beta notice,
                             links, page length
   ▼
7. publish   deterministic   copy into docs/<feature>/ (the v8 set), label each page
                             "Added in <release>", then `npm run build` and open a PR per feature
```

Only steps 2–5 use a model. The principles stage never edits pages: its page findings are fixed in the inventory or the skills and then regenerated, and its product issues go to Product. Everything a reader could check mechanically (who can do what, where it is, which editions) comes straight from the inventory in the generated reference page.

## Run it

Node 18+. From the site root:

```bash
# 1. extract (every feature added in --release or earlier, or --feature <key>)
#    reads the Google Sheet; add --inventory <file.csv> to use an exported copy instead
node tools/docs-pipeline/run.mjs extract --release 8.4

# 2–5. with the Claude Code CLI installed and signed in:
node tools/docs-pipeline/run.mjs draft --release 8.4 --feature offline-submissions

#      or produce the prompts and run them in any agent:
node tools/docs-pipeline/run.mjs prompt --release 8.4 --feature offline-submissions --stage writer   # then verifier, editor, principles

# 6. lint (exits non-zero on errors)
node tools/docs-pipeline/run.mjs lint --release 8.4

# 7. publish into docs/<feature>/, then build (broken links fail the build)
node tools/docs-pipeline/run.mjs publish --release 8.4 --feature offline-submissions
npm run build
```

Working files go to `tools/docs-pipeline/build/<release>/<feature>/` (git-ignored):

| File | What it is | Published? |
| --- | --- | --- |
| `actions.json` | The feature's inventory rows, ordered, with `source` and `owner` removed | No |
| `inventory.json` | Which inventory the run used: the sheet (with the fetch time) or a file (with its modified date), and the saved copy | No |
| `brief.md` | What the writer and verifier work from | No |
| `pages/` | The pages: `index.md`, how-to pages, generated `reference.md`, `example-requests.md` (features with examples) and `_category_.json` | Yes |
| `review-notes.md` | Held-back behaviour, open questions, inventory gaps, page map, design principles findings and product issues | No: goes in the PR description |
| `verify-report.md` | Every claim checked, with its verdict and basis (brief row or code path) | No: goes in the PR description |
| `lint-report.md` | Lint output | No |

## Choosing the model and keeping runs apart

`draft` accepts `--model <id>` and `--effort <low|medium|high|xhigh|max>`, passed to the Claude Code CLI; without them the CLI's session default applies. `--run <id>` (on any command) moves the working files to `build/<release>/runs/<id>/<feature>/`, so runs of the same release don't overwrite each other. Run `extract` with the same `--run`, because the brief names its own output folder.

```bash
node tools/docs-pipeline/run.mjs extract --release 8.4 --feature offline-submissions --run sonnet-medium
node tools/docs-pipeline/run.mjs draft --release 8.4 --feature offline-submissions --run sonnet-medium --model claude-sonnet-5-5 --effort medium
```

To use a different model (or effort) for each stage, give `--model` or `--effort` a list of `stage=value` pairs. The stages are `writer`, `verifier`, `editor` and `principles`, and `*` covers any stage you don't name. For example, Opus writes and Sonnet does everything else:

```bash
node tools/docs-pipeline/run.mjs draft --release 8.4 --feature offline-submissions --run opus-writer --model 'writer=claude-opus-5-5,*=claude-sonnet-5-5' --effort medium
```

Quote the list, because `*` is a shell wildcard. A stage with no model or effort set uses the session default. `usage.json` records the model and effort asked for and the model that answered, for each stage, and the run warns if they differ. A `--stage` rerun applies the same rules, so rerunning one stage with the same flags keeps the assignment.

Each feature folder gets a `usage.json`: the run's settings (model, effort, code repo refs, CLI version) and, per stage, input, output, thinking, cache-read and cache-creation tokens, cost, time and turns. By default `draft` loads only the project's settings (`--setting-sources project,local`), so user-level hooks and plugins don't add context to every call; pass `--user-settings` to load yours.

`draft` also gives the session access to the four code repos in `config.json` (`--add-dir`), which must sit next to this repo (`../forms-flow-ai-ee` and the others); it stops if one is missing. Without that access a session can refuse `git grep` on the repos, and the verifier then "verifies" from the brief alone. If the verifier's report is missing, or says it couldn't read the code, `draft` stops before the editor and principles stages. Pass `--allow-unverified` to carry on anyway, and only when you accept pages that were not checked against code.

## Inputs

- **Inventory.** The *Inventory* tab of "formsflow.ai V8.3+ Docs — Action Inventory", read from Google Sheets (set-up below) or from a CSV export passed with `--inventory`. Columns used: `action_id, action, purpose, capability, permissions, surfaces, nav_path, edition, deployment, status, prerequisites, concepts, limitations, notes, existing_doc, release`, and `examples` (optional, see below). `source` and `owner` are dropped at extract. Everything in `input/` is git-ignored because the inventory names internal sources; never commit it here.
- **`config.json`.** Releases (inventory release → docs version), features (folder key → inventory capability), the code repos the verifier reads, and lint lists. Pin each code repo's `ref` to a full commit SHA from the AOT-Technologies repo before a run, not a branch name: a branch ref resolves to whatever your local clone last fetched, and a fork's `origin` can be far behind.
- **`glossary.json`.** Plain-language terms from the inventory's *Glossary* tab, keyed by capability. `audience` is `user` for words people see in the app (they go on the generated reference page) or `technical` for infrastructure (the writer uses them only on self-hosted and developer pages).
- **`skills/`.** The writer, verifier and editor instructions. Change these to change the output; don't hand-edit generated pages to work around a skill.

### Reading the inventory from Google Sheets

`extract` reads the sheet once, at the start, and every later stage works from that copy. Each version it reads is saved as `input/snapshots/<hash>.csv`; to repeat a run on the same data, pass that file with `--inventory`. If the sheet can't be read, `extract` stops instead of using an older copy.

Set it up once per machine:

1. Get a key file for a Google Cloud service account, in a project with the Google Sheets API turned on. The account needs no project roles.
2. Share the sheet with the service account's email address as a **Viewer**.
3. Create `tools/docs-pipeline/input/sheet.json`:

   ```json
   { "spreadsheetId": "<the sheet's URL or ID>", "tab": "Inventory", "keyFile": "<path to the key file>" }
   ```

   Keep the key file outside this repo, because the `draft` stages can read files in it. This repo is public, so never commit the sheet's address either.

`glossary.json` is still copied by hand: the *Glossary* tab has no `capability` or `audience` columns to build it from.

### Docs scope

`docs.scope` in `config.json` sets what the user guide covers:

- **`excludeDeployments`, `excludeSurfaces`:** for 8.4, `Self-hosted` deployments and the `API` and `config/CLI` surfaces.
  - `extract` drops any action whose deployment is excluded, or whose surfaces are all excluded, and lists the dropped ones in its output.
  - The rest lose their excluded surfaces, so the reference page and the brief never mention them.
  - When an in-scope action depends on a dropped one (for example, uploading a logo needs logo storage), the brief names it as set-up the installation needs, without saying how.
- **`showEditions: false`:** hides the Editions line on reference pages, and tells the writer not to state editions.

The writer skill follows the brief's "Docs scope" section, and lint enforces it (below).

### Example requests

For features people use by asking an assistant (the MCP server), set `"examples": true` on the feature in `config.json` and fill the inventory's `examples` column: one request per line, in double quotes, optionally followed by context in brackets.

```
"Publish the Employee Intake form."
"Recreate this form in formsflow." (with a PDF or image of an existing form attached)
```

- Add requests someone has tried, and leave out any that hit a known limit (for 8.4, date filters on submissions).
- `extract` puts each action's examples in the brief and generates `example-requests.md`. `lint` and `publish` regenerate it grouped by how-to page, with a link to each, so the writer never rewords them.
- The writer quotes examples word for word in steps and makes none up. The verifier removes any on a page that the action can't do, and reports any on the generated page.
- Extract reports actions with no examples, and lines that aren't in the format above.

### Prerequisites rule

The inventory lists prerequisites **one step back**: only what you do immediately before an action, not the whole chain. `,` means all of these, `|` means any one, parentheses group, `—` means none. Extract uses this to order actions within a feature; prerequisites in other features are named in the text but not linked until those features are documented.

## Versioning

`docs/` is the **v8 documentation set**: the default version, labelled **8.x**, served at the site root. It contains only pages written for v8. The v7 and v6 docs stay frozen in `versioned_docs/version-7.0.0/` and `version-6.0.2/`, and their old root links redirect to `/7.0.0/...`.

v8 is **not** copied per minor release. Don't run `docs:version` for 8.x minor releases.

### Releases and the "Added in" label

Each inventory row has a `release`: the version in which the action first shipped (`8.0`, `8.3`, …, or `TBD` for planned work). `--release` is the release you are documenting, and a feature's pages cover **every row shipped in that release or earlier**, so one feature can mix releases (for example, Forms rows from 8.0, 8.1 and 8.3). Rows from a later release, and `TBD` rows, are left out and listed in the extract output. A release value that isn't `8.x` or `TBD` stops the run.

- **Features.** Without `--feature`, every command covers the features whose `addedIn` is `--release` or earlier, so an older feature that gained actions is included. Features added in a later release are left out.
- **Brief and writer.** When a feature spans releases, the brief gets a "Releases" section and a `release` line on each action. The writer groups actions by task, not by release, and says a release inline only where an action is newer than the rest of its page ("From 8.3, …").
- **Reference page.** A **Since** column appears when the feature's actions shipped in different releases.
- **Label.** `docs.badge` in `config.json` sets who gets the "Added in" label. With `latest-only` (the default), `publish` labels a page only when every action on it shipped in the latest release in `config.json`: a new page, not an old one. Pages with no actions of their own (the overview and the reference page) count all of the feature's actions. Older and mixed pages get no label. `feature` keeps the old rule: every page of a feature gets the feature's `addedIn`.
- **Latest release.** It is the highest version under `releases` in `config.json`. Adding a release there stops labelling the previous release's pages the next time they are published.

To document a new release's features:

1. Add the release to `config.json` (`"8.5": { "version": "8.5.0", "label": "8.5" }`) and each new feature with `"addedIn": "8.5"` and a `position` after the existing categories.
2. Run the pipeline for each feature, review, and merge each feature PR.
3. When a feature changes in a later release, regenerate it with the new release. Its older rows stay on the page; the new rows carry their own `release`, and the page loses its "Added in" label once it's no longer entirely new.

Freeze v8 with `npm run docusaurus docs:version 8.x` only when v9 documentation starts, or if a specific 8.x release needs its own frozen docs.

## What lint enforces

- Every inventory action for the feature released in the documented release or earlier appears in exactly one page's `actions` front matter.
- First product mention on a page is `formsflow.ai`; no `FormsFlow` / `Formsflow`.
- No banned words, and no internal markers: Confluence, Figma, Jira keys, "code sweep", "live test pending", private repo paths, `[NEED`, TODO, TBD.
- Beta features carry the `:::info Beta` notice on every page.
- No tabs or collapsibles (agents can't read them reliably); how-to pages have "Before you start" and numbered steps; pages stay under the word limit.
- Relative links resolve.
- **Example requests** (features with `"examples": true`): `example-requests.md` exists, and every request a page quotes after "for example" or "ask the assistant" is one of the inventory's examples, word for word.
- **Docs scope.** Pages, the generated reference page included, contain nothing from `lint.outOfScopePatterns`: "self-hosted", "single-tenant", "API", HTTP methods with paths, environment-variable names, Docker, Helm, nginx, Kubernetes or pgvector. While `showEditions` is false, no page states editions.

## Not in scope yet

- Running on pull requests in the code repos (the end goal: a docs PR per merged feature). This version runs per release, by hand.
- Screenshots.
- Developer, API and installation docs. Those stay with engineering.
