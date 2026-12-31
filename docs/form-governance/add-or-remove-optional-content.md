---
title: Add or remove optional content on a form
sidebar_label: Add or remove optional content
sidebar_position: 60
description: Switch your organization's optional approved wording on or off for a formsflow.ai form, and replace old wording with the current version.
actions: [governed-content.toggle-optional]
---

# Add or remove optional content on a form

<span className="badge badge--secondary">Added in 8.4</span>

Some approved wording belongs on only some forms, such as a research consent line. In formsflow.ai, you switch that wording on for the forms that need it, so you don't have to find the approved version and copy it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- You have a form to work on: create a new form, create a new form using AI, or import an existing form.
- An administrator has added optional content to the library. See [Add approved wording to the content library](./add-approved-wording-to-the-library.md).
- The form is unpublished. The switches are unavailable on a published form. Unpublishing a form makes it unavailable for new submissions until you publish it again.

## See what's available

1. Go to **Build › Forms** and open your form.
2. Go to **Form › Content**.
3. Expand a row to preview the wording.

The tab has two sections:

- **Required content** lists all of your organization's active required blocks, not only the ones on this form. You can't change anything here. The section is hidden if there are none.
- **Optional content** lists the active optional blocks, each with a switch, and counts them. For example: "4 available, 1 in use" or "4 available, none in use". The count includes changes you haven't saved.

The preview shows the library's current wording. If the block is already on your form, the form's copy can be older.

## Switch optional content on

1. In **Form › Content**, turn on the switch for the block.
2. Select **Save**.

The block goes below the form's **Submit** button, or on the last page of a wizard form. To move it, see [Move a governed block](./build-a-form-with-required-content.md#move-a-governed-block).

## Switch optional content off

1. In **Form › Content**, turn off the switch for the block.
2. Select **Save**.

## Replace old wording with the current version

A form keeps the wording a block had when you switched it on. To get the library's current wording:

1. In **Form › Content**, turn off the switch for the block.
2. Select **Save**. If you skip this save, the form keeps the old wording.
3. Turn the switch on again.
4. Select **Save**.

The block goes back below the **Submit** button, so move it again if you had moved it.

## Check that it worked

The count next to **Optional content** has changed. In **Form › Builder**, a block you switched on shows a strip with **Governed** and **Locked**, and a block you switched off is gone.

The switches change the form only in the editor until you select **Save**.

## Things to know

- **"Governed content could not be loaded."** means formsflow couldn't get the library, so the tab can't list your organization's blocks. Open the form again later.
- **"Nothing optional has been defined."**, without that error, means your organization has no active optional blocks. Ask an administrator who manages the content library to add one.
- If you have only **Design › View forms & flows**, you can see the tab but not use the switches.

## Next step

[Take retired content off a form](./take-retired-content-off-a-form.md)
