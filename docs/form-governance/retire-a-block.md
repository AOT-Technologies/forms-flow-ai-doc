---
title: Retire a block you no longer need
sidebar_label: Retire a block
sidebar_position: 40
description: Retire a governed content block in formsflow.ai so new forms no longer get it and existing forms drop it when they're saved.
actions: [governed-content.retire-block, governed-content.view-retired-block]
---

# Retire a block you no longer need

<span className="badge badge--secondary">Added in 8.4</span>

When approved wording is withdrawn, retire its block in the formsflow.ai content library. New forms no longer get it, designers can't switch it on, and it comes off each existing form the next time that form is saved. The block stays in the library so you can still look up its wording.

## Before you start

- Permission: **Manage › Governed content**
- The **Manage** menu shows only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- To retire a block, you need governed content turned on. See [Turn governed content on or off](./turn-governed-content-on-or-off.md).

## Retire a block

:::warning
You can't undo this or restore a retired block. To use the wording again, you create a new block.

Retiring doesn't take the wording off live forms. A published form keeps showing the block until someone unpublishes the form and saves it with a change.
:::

1. Go to **Manage › Content**.
2. On the block's row, open the menu next to **Edit** (**▾**).
3. Select **Retire**.
4. A dialog asks "Retire this block?" Select **Retire**.

You can also retire a block from its own page: select **Edit** on its row, then **Retire block**, then **Retire** in the dialog.

## View a retired block

1. Go to **Manage › Content**. Retired blocks are at the end of the list.
2. Select **View** on the block's row.

The **View block** page shows the block's details, a **Retired** chip and the date it was retired. The page is read-only.

## Check that it worked

A toast says "Block retired successfully". In the library, the block has a **Retired** chip and a **View** button instead of **Edit**.

If an error toast appears instead, the block wasn't retired. Try again.

## Things to know

- Neither the library nor the **View block** page lists the forms that still carry the block. If the wording has to come off live forms, tell the designers of those forms.
- Designers don't see that a block is retired. Until the form is saved, the block looks the same as any other governed block.
- The retired block's name can be used again for a new block.

## Next step

[Take retired content off a form](./take-retired-content-off-a-form.md)
