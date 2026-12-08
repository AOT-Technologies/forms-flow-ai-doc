---
title: Change or retire a block
sidebar_label: Change or retire a block
sidebar_position: 40
description: Update a governed content block's wording, owner or type, or retire a block your organization no longer uses.
actions: [governed-content.edit-block, governed-content.retire-block, governed-content.view-retired-block]
---

# Change or retire a block

Approved wording changes when a policy changes. In formsflow.ai you update the block in the content library, or retire it when it's no longer in use. A changed block goes on forms from then on. A retired block comes off each form the next time that form is changed and saved.

## Before you start

- Permission: **Manage › Governed content**
- The block exists. See [Create a block of governed content](create-a-block.md).
- Governed content is turned on for your organization. While it's off, blocks can't be edited or retired. See [Turn governed content on or off](turn-governed-content-on-or-off.md).

## Change a block

Your change doesn't reach forms that already carry the block. Each of those forms keeps the copy it has, even when the form is saved again. The new wording reaches a form only when the block goes on it again:

- on a form created after your change;
- when a designer adds missing required content with **Add it**;
- for an optional block, when a designer switches it off on the form's **Content** tab, saves the form, then switches it on and saves again. Switching it off and on without saving in between keeps the old copy.

1. Go to **Manage › Content**.
2. In the block's row, select **Edit**.
3. Change the **Name**, **Heading**, **Body**, **Owner**, **Policy reference** or **Type**.

   :::warning
   Changing an optional block to required stops every form that doesn't carry it from being published in the web app until a designer adds it.
   :::

4. Select **Save changes**.
5. The **Save this change?** dialog asks you to confirm. Select **Save change**.

To leave without saving, select **Cancel**. If you've made changes, the **You have unsaved changes** dialog opens:

- **Keep editing** takes you back to the block.
- **Discard changes** throws your changes away.

If you close the browser tab with unsaved changes, your browser asks whether you want to leave.

## Retire a block

:::warning
Retiring a block can't be undone. A retired block can't be restored or edited. To use the wording again, create a new block.
:::

1. Go to **Manage › Content**.
2. In the block's row, open the menu next to **Edit** and select **Retire**. Or select **Edit**, then select **Retire block**.
3. The **Retire this block?** dialog asks you to confirm. Select **Retire**.

The block stays in the library with a **Retired** chip, sorted after the active blocks. Its name is free to use for a new block.

The block stays on each form that carries it, including published forms, until that form is next changed and saved. A published form can't be saved, so the block stays on it until someone unpublishes the form and saves it. See [Take retired content off a form](remove-retired-content-from-a-form.md).

## View a retired block

1. Go to **Manage › Content**.
2. In the retired block's row, select **View**.

The **View block** page shows the block read-only, with a **Retired** chip. A notice gives the date it was retired and says it comes off each form the next time the form is opened and saved. There's nothing to change on this page.

## Check that it worked

- After a change, the library shows the block's new name, type, owner or policy reference.
- After retiring, the block has a **Retired** chip and is listed after the active blocks.

## Things to know

- Retired blocks can't be edited.
- While governed content is off, the **Edit** button in the library is disabled. An active block opens in the same read-only view as a retired block if you go to its address.
- The library and the **View block** page don't show which forms still carry a block.

## Next step

[Keep required content on your forms](keep-required-content-on-forms.md)
