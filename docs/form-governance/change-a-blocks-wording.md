---
title: Change a block's wording or type
sidebar_label: Change a block's wording or type
sidebar_position: 30
description: Update a governed content block in the formsflow.ai library, and know which forms get the new wording and which keep the old.
actions: [governed-content.edit-block]
---

# Change a block's wording or type

<span className="badge badge--secondary">Added in 8.4</span>

When approved wording changes, update its block in the formsflow.ai content library so that new forms carry the new version. Forms that already have the block keep their old wording until the block is added to them again, so plan how the change will reach them.

## Before you start

- Permission: **Manage › Governed content**
- The **Manage** menu shows only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Governed content is on. While it's off, **Edit** is unavailable. See [Turn governed content on or off](./turn-governed-content-on-or-off.md).
- The block is active. Retired blocks can't be changed.

## Which forms get the new wording

| Form | What happens |
| --- | --- |
| A new form built in the form builder | Gets the new wording if the block is required |
| A form that's missing a required block | Gets the new wording when a designer selects **Add it** on the "Required content is missing" banner |
| A form where a designer switches on an optional block for the first time | Gets the new wording |
| A form that already carries the block | Keeps the old wording, even when it's saved again |

To update an optional block on a form that already carries it, a designer switches it off, saves the form, switches it on and saves again. See [Replace old wording with the current version](./add-or-remove-optional-content.md#replace-old-wording-with-the-current-version).

## Change a block

:::warning
Changing **Type** from optional to required leaves every form without the block missing required content. Unpublished forms can't be published until a designer adds the block. Published forms stay as they are until someone unpublishes them.
:::

1. Go to **Manage › Content**.
2. Select **Edit** on the block's row.
3. Change the name, heading, body, owner, policy reference or type.
4. Select **Save changes**. It's unavailable until you've changed something and the required fields are filled in.
5. A dialog asks "Save this change?" Select **Save change**.

## Leave without saving

1. Select **Cancel**.
2. If you've changed something, a dialog says "You have unsaved changes". Select **Discard changes** to leave, or **Keep editing** to go back.

If you close the browser tab with unsaved changes, your browser shows its own message first.

## Check that it worked

A toast says "Block updated successfully", and the library shows the new details.

If the change wasn't saved:

- **"Active governed content with this name already exists"** shows under **Name** when another active block has that name. Enter a different name and save again.
- An error toast means nothing was saved. Your changes are still on the page, so select **Save changes** again.

## Things to know

- The library doesn't show which forms carry a block. Tell your designers when the wording changes, so they can check their forms.
- No screen shows a block's version number.

## Next step

[Retire a block you no longer need](./retire-a-block.md)
