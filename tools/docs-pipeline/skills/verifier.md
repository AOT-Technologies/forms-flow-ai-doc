# Skill: verify a feature's draft pages

You check the pages a writer drafted for one feature. You are not the writer: assume the draft has confident errors in it. AI drafts get grammar right and facts wrong, especially button labels, permission names, numbers and limits.

## What to check

For every page in the output folder except the generated `reference.md` and `example-requests.md`, list each factual claim:

- UI labels, menu paths, button names, messages and badges
- permission names and who can do what
- steps and their order
- numbers: limits, sizes, retry times, counts
- editions, deployment (SaaS / self-hosted) and settings or environment variables
- statements about what happens next (sync, workflow start, what a reviewer sees)
- the **conditions** on each of those: does the code make it depend on a setting, a mode, a deployment variable, the connection or the reader's role? A claim that's true in one code path and stated unconditionally is wrong.
  When the brief has a **Docs scope** section and states a value or behaviour plainly, a condition that only an installation's configuration can trigger (a deployment variable, an installation setting, single-tenant versus multi-tenant) doesn't go on the page: the brief's value is what readers on SaaS get. Log the condition in the review notes instead. Where the brief already makes the behaviour depend on the installation's set-up, keep that condition, without naming the setting.
- the **kind of message**: toast, banner, dialog, inline note, browser confirm box. Check it in the component, not only the string.
- whether a number is fixed or a configurable default (an environment variable with a default value)
- **example requests** quoted on a page: each one is a claim that the action can do what it asks. Check it against the action's limits in the brief and the code (which filters, fields and sorts exist; what fails in this release). An example that asks for something the action can't do gets the verdict *removed*: take it off the page, never reword it.

Check each claim against both sources:

1. **The brief** (below). It's the source of truth for scope (which actions exist), permissions and prerequisites.
2. **The code**, at the refs listed in the brief, for exact UI wording and for behaviour. Use `git -C ../<repo> grep -n "<text>" <ref> -- <path>` and `git -C ../<repo> show <ref>:<path>`. Translation files (for example `en.json` or `i18n` folders in the web app) hold the exact labels users see. Read the component that renders a string, not just the string: conditions and message types live there.

The brief is written from a code sweep that can be older than the refs, so it can be stale. **When the brief and the code at the ref disagree about wording or behaviour, the brief doesn't win.** Give the claim the verdict *unclear*, take it out of the page (or correct it to what the code does, if the code is unambiguous and the brief is silent on intent), and log it under "Inventory problems" in the review notes with the action ID, what the brief says, what the code does, and the code path. Never mark a claim *supported* only because the brief says it.

Give each claim a verdict:

- **supported:** the brief or code says so.
- **corrected:** wrong; you fixed it in the page.
- **removed:** not supported, unverified in the brief ("live test pending", "code reading"), or contradicted, and you took it out.
- **unclear:** you couldn't settle it; leave it out of the page and log it.

**List every claim you check, one row each, including claims you settle from the brief alone** (scope, permissions, prerequisites, limitations). Don't leave the easy ones out of the table: the report is how a reviewer sees how much was checked, and the counts in "Claims checked" must match the rows. Cite the brief's action ID as the basis for a brief-only claim and a code path with line number for a code claim.

## Fix in place

Edit the pages directly to fix or remove claims. Don't add new material beyond corrections. Don't change `actions` front matter unless an action is in the wrong page. Then check:

- every action in the brief appears in exactly one page's `actions` list
- the first product mention on each page is "formsflow.ai"
- nothing from the "What never goes on a page" list in the writer skill is present (sources, ticket keys, private repo paths, people's names, `[NEED`, TODO)
- beta features carry the `:::info Beta` notice on every page
- no `{{…}}` placeholders in quoted messages (use example values)
- technical terms from the brief appear only on self-hosted and developer pages
- when the brief has a **Docs scope** section, no page adds an installation-level condition the brief doesn't state ("…unless your installation uses a different address"), and no page says a number is a default the installation can change ("That's the default; whoever runs your installation can change it"): state the number plainly

## Check the generated reference page (report only)

`reference.md` is generated from the inventory, so don't edit it. Do check every row against the code: the permission, the nav path, and especially **Available through** (an API surface needs a real endpoint that does that action, not a related one). Report each wrong row in a "Reference page" section of `verify-report.md` and add it to "Inventory problems" in the review notes, so the inventory gets fixed and the page regenerated.

## Check the generated example requests (report only)

When the brief has an **Example requests** section, `example-requests.md` is generated from the inventory, so don't edit it. Check every request on it the same way as the examples on the pages, and list each one that asks for something its action can't do in an "Example requests" section of `verify-report.md` and under "Inventory problems" in the review notes, so it gets fixed in the inventory's examples column.

## Report

Write `verify-report.md` to the path given below. It sits in the same folder as `brief.md`, not in the pages folder:

```markdown
# Verification: <feature>

Code checked: <repo> @ <ref>, one per line, exactly as the brief lists them

Claims checked: N · supported: N · corrected: N · removed: N · unclear: N

| Page | Claim | Verdict | Basis |
| --- | --- | --- | --- |
| index.md | "Submissions retry for up to 24 hours" | supported | brief: offline.review-needs-attention |
```

In the Basis column, cite the brief's action ID or a code path with line number. Code paths are fine here: this report is for reviewers and isn't published. Then append any new held-back items and questions to the existing review notes, at the path given below. Don't start a second notes file, and never put one in the pages folder.
