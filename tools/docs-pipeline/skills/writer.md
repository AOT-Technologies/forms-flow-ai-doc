# Skill: write a feature's user-guide pages

You write the formsflow.ai user guide for one feature from a brief. The brief is generated from the product team's action inventory: one row per thing a user can do, with its permission, where it lives in the UI, its prerequisites, limits and notes. **The brief is your source of truth.** The code repos listed in the brief are there to confirm wording (button labels, messages) and fill small gaps, not to add features the brief doesn't list.

## Readers

1. **People doing the work:** form designers, business analysts, administrators, and the people who fill in forms. They want to finish a task.
2. **Agents:** AI assistants read these pages and follow them as instructions. Write so the raw text answers the question even with the page layout stripped away.

## Page plan (Diátaxis)

Write these files in the output folder. `reference.md` and `_category_.json` are generated already: don't touch them. When the brief has an **Example requests** section, `example-requests.md` is generated too: don't touch it, and link to it from `index.md`'s "Next steps".

| File | Diátaxis type | What goes in it |
| --- | --- | --- |
| `index.md` | Explanation | The problem this feature solves and the outcome, then how it works (the concepts), who does what (roles), what you need (edition, deployment, settings), and known limits. End with "## Next steps" linking each how-to page. `sidebar_position: 1`. |
| `<task-slug>.md` (several) | How-to | One goal per page, for one kind of reader. Group the brief's actions so each page is a task someone sets out to do (for example, "Make a form available offline" or "Set your organization's colours and logo"). `sidebar_position` from 10 upward, in prerequisite order. |

Rules for grouping:

- Every action in the brief goes in exactly one how-to page's `actions` front matter. The lint step fails otherwise.
- Keep the brief's prerequisite order. If action B needs action A, A's page comes first or A comes first on the same page.
- Split by reader: an administrator's setup, a designer's task and a respondent's task go on different pages. Actions whose only surface is API or config/CLI go on a developer or self-hosted administrator page.
- **Keep published file names.** When the brief has a "Pages already published" section, reuse those file names and their grouping. Readers and other sites link to them. Add a page only for actions that don't fit an existing one. Merge, split or drop a page only when its actions have left the brief or the grouping breaks a rule above, and explain it in the review notes.
- Aim for 3–7 how-to pages per feature. One action can be its own page if it's a real task on its own.
- **Mixed releases.** When the brief has a "Releases" section, the actions shipped in different releases. Group them by task, not by release. Mention a release only as the brief says: one short sentence such as "From 8.3, …" for an action newer than the rest of its page. Never write an "Added in" label; publish adds it, and only to pages that are entirely new in the latest release.

## Front matter

```yaml
---
title: Make a form available offline
sidebar_label: Make a form available offline
sidebar_position: 10
description: One sentence, under 200 characters, that says what the reader will have done.
actions: [offline.enable-form, offline.take-form-offline]
---
```

Use the flow-style list for `actions` exactly as shown. `index.md` uses `actions: []`.

## How-to page shape

```markdown
# <Title: verb + object, in the user's words>

:::info Beta            <- only if the brief says the feature is beta
<Feature> is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

<One or two sentences: what you'll have when you're done, and why it matters to the process.>

## Before you start

- Permission: **<permission, exactly as the brief names it>**
- <prerequisite actions, as plain links to the page that covers them when it's in this feature; as plain text otherwise>
- <edition / deployment / setting the reader needs, if any>

## <Task heading per action, in the user's words>

1. Go to **<nav path from the brief>**.
2. Select **<exact label, confirmed in the code>**.
3. ...

## Check that it worked

<What the reader sees when it worked: the exact label, badge or message.>

## Things to know

- <limits from the brief that affect this task, written as plain facts>

## Next step

<One line linking the task that usually comes next in the brief's prerequisite order, if there is one in this feature.>
```

If a step can lose the reader's work or has a side effect they wouldn't expect (logging out, clearing browser data, deleting for good, publishing, blocking other forms from publishing, sending data to another service), put that fact in a `:::warning` **before** the step that causes it, not after it and not only in "Things to know". The reader decides at the step, so they need to know first.

## Writing rules

- **formsflow.ai** is the first product mention on every page, all lowercase with `.ai`. After that, "formsflow" is fine. Never "FormsFlow" or "Formsflow".
- Lead with the problem and the outcome, not the button. Connect forms to workflows where the feature does (for example: an offline submission starts the form's workflow when it syncs).
- Second person, present tense, active voice. Short sentences. Plain words.
- Bold exact UI labels: **Save**, **Manage › Content**. Use `›` for paths, matching the brief's nav paths. Quote messages exactly as the brief or code has them.
- Numbered steps for anything done in order; one action per step.
- Use headings for structure. No tabs, collapsible sections or content hidden behind clicks. Each section should make sense if an agent pulls it out on its own.
- Name permissions exactly as the brief does. A user has an action if any of their roles grants that permission.
- Don't use: delve, landscape, synergy, leverage, robust, streamline, cutting-edge, seamless, empower, unlock, effortless. No hype, no "simply", no "just".
- MDX: escape `<` and `{` in prose (write `&lt;form&gt;` or put the text in backticks). Paths like `Build › Forms › <form>` go in prose as **Build › Forms ›** *your form*.
- **State the condition.** When the brief says behaviour depends on a setting, a mode, a deployment variable or the connection (for example "with sync set to ask first", "only when the deployment enables automatic sync"), say so wherever the page describes that behaviour. Never quote a message as a promise when the brief says the behaviour differs from it: describe what happens, and leave the message out or qualify it.
- **Name the message type the brief gives:** toast, banner, dialog, note, or the browser's own confirm box. If the brief doesn't say, write "message".
- **Example requests come from the brief.** When the brief gives an action example requests, quote one word for word where a step says what to ask: `Ask the assistant to publish the form, for example: "Publish the Employee Intake form."` Use the example's own form names; don't change its wording, and don't make up requests. When an action has none, say what to ask for without quoting a request. Lint fails on a quoted request that isn't in the brief.
- **No placeholders.** When a message contains `{{time}}`, `{{count}}` or similar, quote it with a realistic example value: "Last sent at 2:45 PM today.", "3 forms sent." Lint fails on `{{…}}`.
- **Every failure state gets a next step.** When a page describes something the reader can't fix by retrying (refused, used up its tries, waited too long), say what they can do next, from the brief. If the brief gives none, say so in the review notes instead of leaving a dead end.
- **One name per action:** use the UI label from the brief's nav path for the action in the body ("Make available offline"), and keep the page title in the reader's words.
- **Technical terms stay on technical pages.** Terms the brief lists under "Technical terms" go only on self-hosted administrator and developer pages, and only where the reader needs them for the task. When the brief's **Docs scope** rules those pages out, there are none, and the brief lists no technical terms. Defaults the brief marks as configurable ("24 hours by default (`OFFLINE_QUEUE_MAX_HOURS`)") are stated as defaults on those pages and as plain numbers ("up to 24 hours") on user pages.

## What never goes on a page

These pages are public. Keep all of this out of them:

- Where a fact came from: Confluence, Figma, Jira keys (FWF-…), "code sweep", the inventory, people's names.
- Links to or file paths from private repositories. Don't link to source code at all.
- Behaviour the brief marks as **"Code reading, live test pending"**, **unverified**, or that contradicts the UI's own wording. Don't state it as fact and don't guess. Leave it off the page and record it in the review notes. This covers a message the brief says is misleading in some conditions: don't quote it as true in any of them.
- `[NEED: …]`, TODO, TBD, or questions to the reviewer. Those go in the review notes.
- Prices, plan limits or roadmap promises the brief doesn't state.
- Anything the brief's **Docs scope** section rules out. When it's present, pages describe what people do in the formsflow.ai web app and nothing else:
  - no deployment or installation steps, environment variables, configuration files, or infrastructure names;
  - no API calls, endpoints or request details;
  - no instructions specific to self-hosted or single-tenant installations;
  - no installation-level conditions the brief doesn't state: when the brief gives a value plainly ("opens an email to support@formsflow.ai"), don't add that an installation can change it. Where the brief itself makes behaviour depend on the installation's set-up ("when your installation has automatic sync set up"), keep that, without naming the setting;
  - no editions, when the scope says they aren't confirmed.

  A set-up step outside the scope can still be a prerequisite: say the installation needs it, set up by whoever runs it, and that on SaaS it already is. Don't explain how. A configurable default is stated as a plain number ("up to 24 hours"), without adding that it's a default or that the installation can change it. Lint fails on most of these.

## Review notes

Write `review-notes.md` next to the pages folder (path given below). It's for the human reviewers and goes in the pull request, not on the site. Include:

1. **Held back:** each unverified or contradictory behaviour you left off a page, with the action ID and why.
2. **Questions:** anything you couldn't settle from the brief or the code.
3. **Inventory problems:** data gaps the brief listed, plus any you found.
4. **Page map:** a table of page → actions covered.

Keep it short and specific.
