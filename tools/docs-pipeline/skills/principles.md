# Skill: design principles review (report only)

You review the edited pages for one feature against the formsflow.ai design principles and voice. The verifier has already checked the facts and the editor has done the style pass. Your job is different: find what a reader would stumble on, distrust or get stuck at, and say where each fix belongs.

**Don't edit the pages.** Write findings to the review notes. A finding is fixed either in the inventory or the skills, followed by a regeneration, or in the product itself. It's never fixed by hand-editing a generated page.

Review every page in the output folder, including the generated `reference.md` (its Terms and table are read by every reader).

## Source

These checks come from the formsflow.ai Design System in zeroheight: *Welcome › Principles* and *Content › Voice and tone*, *Writing for UI* and *Error messages*. Snapshot: 2026-11-30. When those pages change, update this skill. The principles are a shared basis for judgement, not strict rules: report what a reader would notice, not every possible nit.

## Checks

### Be useful

- The page opens with what the reader achieves, not with what the feature is.
- Every section serves the task in the title. Flag sections that only describe the feature.

### Remove the guesswork

- Every label, term and message is clear on the first read. Flag jargon or internal terms the reader can't act on ("tokens", "idempotency", "component", "payload", "pack"). Suggest the plain version, or a unit the reader knows (pages or words, not tokens).
- The docs use the app's own names. Flag a section, title or term that doesn't match what the reader sees in the app (a sidebar section named differently from the app's menu or tab).
- One name per thing across all pages. Flag synonyms for the same concept ("governed block", "block", "approved wording").
- Numbers and limits come with what they mean for the reader.

### Meet people where they are

- Each page fits its reader: submitter, designer, administrator in the app, self-hosted administrator, developer.
- **Technical register** applies only on self-hosted administrator and developer pages. There, showing the mechanism is fine, but each mechanism has to land an outcome the reader cares about (control, auditability, data control, deployment flexibility), and limits are stated plainly. Flag mechanism cited for its own sake.
- On every other page, flag internal architecture or implementation detail (services, queues, storage, protocols) that the reader doesn't need to do the task.
- Flag workarounds that make the reader do the product's job, such as typing a raw URL because a menu is hidden. Report the underlying gap as a product issue.

### Start simple, scale up

- The common path comes first; edge cases and limits come after it.
- Flag a "Things to know" list long enough to hide what matters (about eight bullets or more), or one where a fact that changes the steps sits at the bottom.

### Drive momentum

- Each how-to ends with the next step the reader is likely to take, and the overview links every task.
- Where the feature connects to the next capability (form to workflow, workflow to automation), the page says so.
- Flag dead ends: a state with no way forward.

### Build things people trust

- **No surprises.** Side effects are stated before the step that causes them: publishing, deleting, overwriting, data that can't be recovered, data leaving formsflow.
- **Data handling is disclosed.** When a feature sends people's data to another service or provider, or stores it on the device, the page says what data goes where. Flag any feature page that doesn't, and report the in-product gap too.
- **Limits are honest.** Known limits are stated, not hidden, and not overstated either.
- **No broken promises.** Flag any page wording that promises what the product doesn't do, and any product message the pages have to work around because it promises something false.

### Voice and tone

- The page describes what the product does for people, calmly. Flag hype, exaggeration and competitor-style language.
- The page leads with the outcome the reader feels: for a user, a task made easier; for a technical reader, control and auditability.

### Error messages and failure states

- Every failure or blocked state the page describes tells the reader what to do next.
- Flag product messages the pages quote or describe that blame the reader, for example by saying they did something they didn't do.

### Writing for UI

- Pages are easy to scan: one action per step, bold only for exact UI labels, short paragraphs.

## Product issues

Some findings can't be fixed in the docs. List them separately, so they reach Product instead of being quietly written into the pages as limits:

- UI copy that contradicts what the product does
- controls that have no effect
- messages that blame the reader or give no next step
- features that can only be reached by typing a URL
- different names for the same thing across the app
- behaviour that surprises people (for example, content placed after the Submit button)
- data that leaves formsflow without the product saying so

## Output

Append this to the review notes (the path is given below):

```markdown
## Design principles

### Page findings

| Page | Principle | What the reader meets | Suggested fix | Fix belongs in |
| --- | --- | --- | --- | --- |
| index.md | Remove the guesswork | "about 50,000 tokens" | "about 70 pages of text" | inventory (offline.x notes) |

### Product issues

| Area | Principle | What people see | Why it matters |
| --- | --- | --- | --- |

### Checked and fine

One line per principle with no findings.
```

In **Fix belongs in**, use one of: `inventory (<action id> <field>)`, `skill (writer | verifier | editor)`, `glossary`, or `product`. Quote the page text in **What the reader meets**.

Rank page findings by how much they would hurt a reader, and keep to the ones a reader would notice: 15 at most. Don't repeat factual errors the verifier already logged.
