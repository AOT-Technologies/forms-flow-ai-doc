---
title: Retire a block you no longer need
sidebar_label: Retire a block
sidebar_position: 40
description: Retire a governed content block in formsflow.ai so it comes off forms as they're saved, and view a retired block's details afterwards.
actions: [governed-content.retire-block, governed-content.view-retired-block]
---

# Retire a block you no longer need

<span className="badge badge--secondary">Added in 8.4</span>

When approved wording is withdrawn, retire its block in the formsflow.ai content library. Designers can no longer switch it on, and it comes off each form that carries it as designers save their changes.

## Before you start

- Permission: **Manage › Governed content**
- You see the **Manage** menu in the sidebar only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Governed content is turned on for your organization. While it's off, blocks can't be retired. See [Turn governed content on or off](./turn-governed-content-on-or-off.md).

## What retiring does

- The block stays in the library with a **Retired** chip, sorted after the active blocks.
- It can't be changed, and it can't be restored.
- Its name becomes free for a new block.
- It stays on each form that carries it, including published forms, until that form is next saved with a change. A published form can't be saved, so the block stays on it until someone unpublishes the form and saves it.

## Retire a block from the library

:::warning
Retiring can't be undone. A retired block can't be restored. To use the same wording again, create a new block.
:::

1. Go to **Manage › Content**.
2. On the block's row, open the menu on the **Edit** button (**▾**).
3. Select **Retire**. A dialog, **Retire this block?**, asks you to confirm.
4. Select **Retire** in the dialog.

## Retire a block while you're editing it

:::warning
Retiring can't be undone. A retired block can't be restored.
:::

1. Go to **Manage › Content**.
2. Select **Edit** on the block's row.
3. Select **Retire block**. A dialog, **Retire this block?**, asks you to confirm.
4. Select **Retire** in the dialog.

## View a retired block

1. Go to **Manage › Content**.
2. Select **View** on the retired block's row.

The **View block** page shows the block's name, heading, body, owner, policy reference and type, with a **Retired** chip. A notice gives the date it was retired. The page is read-only and has no actions.

## Check that it worked

A toast says "Block retired successfully". In the library, the block has a **Retired** chip and is listed after the active blocks. Its row has a **View** button instead of **Edit**.

If a toast says "The block could not be retired. Please try again.", the block is still active. Retire it again.

## Things to know

- Neither the library nor the **View block** page lists the forms that still carry the block.
- Designers aren't shown that a block is retired. On a form, a retired block looks like any other governed block until the form is saved.
- A form's **Save** button is available only when the form has an unsaved change, so the block comes off with the form's next real change.

## Next step

[Take retired content off a form](./take-retired-content-off-a-form.md).
