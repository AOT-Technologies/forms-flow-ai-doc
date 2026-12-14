---
title: Change a block's wording or type
sidebar_label: Change a block's wording or type
sidebar_position: 30
description: Update the wording, owner, policy reference or type of a governed content block in formsflow.ai, and see which forms the change reaches.
actions: [governed-content.edit-block]
---

# Change a block's wording or type

<span className="badge badge--secondary">Added in 8.4</span>

When approved wording changes, you update its block in the formsflow.ai content library. New forms get the new wording. Forms that already carry the block keep the wording they have until the block is added to them again, so plan how the change will reach them.

## Before you start

- Permission: **Manage › Governed content**
- You see the **Manage** menu in the sidebar only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Governed content is turned on for your organization. While it's off, the **Edit** button in the library is unavailable. See [Turn governed content on or off](./turn-governed-content-on-or-off.md).
- The block is active. Retired blocks can't be changed.

## Which forms get the change

Each form keeps its own copy of a block's wording. A change in the library never updates a form that already carries the block, even when that form is saved again.

New wording reaches a form only when the block is added to it again:

- New forms built in the form builder get the new wording.
- Forms missing a required block get the new wording when a designer selects **Add it** on the "Required content is missing" banner.
- Forms with an optional block switched on get the new wording only if a designer, on the form's **Content** tab, switches the block off, selects **Save**, then switches it on and selects **Save** again. Switching it off and on without saving in between keeps the old wording.

## Change a block

:::warning
If you change **Type** from optional to required, every form that doesn't carry the block is then missing required content. Designers can't publish those forms until they add the block from the "Required content is missing" banner. This includes forms where the block was never switched on.
:::

1. Go to **Manage › Content**.
2. Select **Edit** on the block's row.
3. Change the **Name**, **Heading**, **Body**, **Owner**, **Policy reference** or **Type**.
4. Select **Save changes**. A dialog, **Save this change?**, asks you to confirm.
5. Select **Save change**.

**Save changes** stays unavailable until you've changed something and every required field is filled in.

## Leave without saving

1. Select **Cancel**.
2. If you've changed something, a dialog, **You have unsaved changes**, opens. Select **Keep editing** to go back, or **Discard changes** to leave without saving.

If you close the browser tab with unsaved changes, your browser asks you to confirm.

## Check that it worked

A toast says "Block updated successfully", and the library shows the block's new details.

If a toast says "The block could not be saved. Please try again.", nothing was saved. Select **Save changes** again.

## Things to know

- If forms already carry the block, tell their designers how to pick up the new wording.

## Next step

[Retire a block you no longer need](./retire-a-block.md).
