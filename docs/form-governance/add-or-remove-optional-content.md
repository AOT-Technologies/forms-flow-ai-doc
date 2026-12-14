---
title: Add or remove optional content on a form
sidebar_label: Add or remove optional content
sidebar_position: 60
description: Switch your organization's optional approved wording on or off for a formsflow.ai form from its Content tab, and save the form to keep the change.
actions: [governed-content.toggle-optional]
---

# Add or remove optional content on a form

<span className="badge badge--secondary">Added in 8.4</span>

Some approved wording applies only to some forms, such as a notice about recorded calls or a research consent line. In formsflow.ai, your organization keeps it as optional content. You switch it on for the forms that need it, and people filling in the form see it exactly as it was approved.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form to work on. You can create a new form, create a new form using AI, or import an existing form.
- Your organization has optional content in its content library. An administrator adds it: see [Add approved wording to the content library](./add-approved-wording-to-the-library.md).
- The form is unpublished. The switches are unavailable on published forms.

## Open the form's Content tab

1. Go to **Build › Forms** and open your form.
2. On the **Form** tab, select **Content**.

The tab has two sections:

- **Required content** lists all of your organization's active required blocks, not only the ones on this form. It's read-only. It's hidden when your organization has no required content.
- **Optional content** lists your organization's active optional blocks, each with a switch. Its summary counts them, for example "4 available, 1 in use" or "4 available, none in use". The count includes switches you've changed but haven't saved.

Expand a row to preview the block as people filling in the form will see it. The preview uses the library's current wording. A block already on your form can have older wording.

## Switch optional content on

1. Turn on the switch next to the block.
2. Select **Save**.

formsflow places the block below the form's **Submit** button. On a wizard form, it goes on the last page. You can drag it somewhere else in the **Builder**: see [Build a form with required content](./build-a-form-with-required-content.md#move-a-governed-block).

## Switch optional content off

1. Turn off the switch next to the block.
2. Select **Save**.

The block comes off the form.

## Get the latest wording for an optional block

A block on your form keeps the wording it had when you switched it on. To replace it with the library's current wording:

1. Turn off the switch next to the block.
2. Select **Save**.
3. Turn on the switch again.
4. Select **Save**.

If you switch the block off and on again without saving in between, the form keeps the old wording.

## Check that it worked

The **Optional content** summary shows the new count of blocks in use. In the **Builder**, the block shows a strip with **Governed** and **Locked**, below the **Submit** button.

The switches change the form in the editor only. Until you select **Save**, the change isn't kept.

## Things to know

- If the tab says "Nothing optional has been defined." and "Your organization has not made any optional content available yet.", your library has no optional blocks. Ask whoever manages your organization's content library to add one.
- If the tab says "Governed content could not be loaded.", the library couldn't be reached and no blocks are listed.
- Retired blocks aren't listed.
- People with only **Design › View forms & flows** can see the tab, but the switches are unavailable to them.
- To change an optional block on a published form, unpublish the form first.

## Next step

[Take retired content off a form](./take-retired-content-off-a-form.md).
