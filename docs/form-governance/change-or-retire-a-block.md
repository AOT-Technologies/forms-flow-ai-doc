---
title: Change or retire a block
sidebar_label: Change or retire a block
sidebar_position: 40
description: Update a block's wording, owner or type, retire a block your organization no longer uses, and look up a retired block.
actions: [governed-content.edit-block, governed-content.retire-block, governed-content.view-retired-block]
---

# Change or retire a block

Approved wording changes when a policy changes. In formsflow.ai you update the block in the content library, or retire it when it's no longer in use. Either way, forms that already carry the block keep their copy until a designer acts, so plan how the change reaches your forms.

## Before you start

- Permission: **Manage › Governed content**
- Governed content turned on for your organization. See [Turn governed content on or off](turn-governed-content-on-or-off.md).
- The block exists. See [Create a block of approved wording](create-a-block.md).

## Change a block

1. Go to **Manage › Content**.
2. In the block's row, select **Edit**. The **Edit block** page opens.
3. Change the **Name**, **Heading**, **Body**, **Owner**, **Policy reference** or **Type**.

   :::warning
   Changing a block from optional to required keeps **Publish** disabled on every form that doesn't carry it, until a designer adds the block to that form.
   :::

4. Select **Save changes**.
5. In the **Save this change?** dialog, select **Save change**.

To leave without saving, select **Cancel**. If you've made changes, the **You have unsaved changes** dialog opens. Select **Keep editing** to go back, or **Discard changes** to leave. If you close the browser tab with unsaved changes, your browser asks you to confirm.

### How a change reaches your forms

A change never updates a form that already carries the block, even when the form is saved. The form keeps the copy it had. New wording reaches a form only when the block goes on the form again:

- on a form created after the change;
- through **Add it**, when a designer adds missing required content before publishing;
- for an optional block, when a designer switches it off on the form's **Content** tab, saves the form, then switches it on and saves again. Switching it off and on without saving in between keeps the old copy.

## Retire a block

Retire a block when your organization no longer uses its wording.

:::warning
Retiring can't be undone. A retired block can't be restored or edited.
:::

1. Go to **Manage › Content**.
2. In the block's row, open the menu next to **Edit** and select **Retire**. Or select **Edit**, then select **Retire block**.
3. In the **Retire this block?** dialog, select **Retire**.

The block stays on each form that carries it, including published forms, until that form is next changed and saved. A published form can't be saved, so the block stays on it until someone unpublishes it and saves it. See [Take retired content off a form](remove-retired-content-from-a-form.md).

## Look up a retired block

1. Go to **Manage › Content**.
2. In the retired block's row, select **View**.

The **View block** page shows the block's details with a **Retired** chip and a notice that gives the date it was retired. The page is read-only, and it doesn't list the forms that still carry the block.

## Check that it worked

- After a change: a toast says "Block updated successfully", and the library shows the new details.
- After retiring: a toast says "Block retired successfully". The block stays in the library with a **Retired** chip, listed after the active blocks.

## Things to know

- Retired blocks can't be edited.
- While governed content is off, **Edit** and **Retire** are disabled.
- A retired block's name is free to use for a new block.
- The library doesn't show which forms carry a block, so it can't tell you which forms a change or retirement affects.

## Next step

[Keep required content on your forms](keep-required-content-on-forms.md)
