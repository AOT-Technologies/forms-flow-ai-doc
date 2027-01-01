---
title: Delete a block from a workflow
sidebar_label: Delete a block
sidebar_position: 50
description: Remove a step from a formsflow.ai no-code workflow, and know which other steps go with it.
actions: [workflows.delete-block]
---

# Delete a block from a workflow

When your process no longer needs a step, delete its block from the form's workflow in formsflow.ai. When you're done here, submissions no longer go through that step.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A no-code workflow with at least one action or condition block. See [Build a form's workflow](./build-a-workflow.md).
- The form unpublished.

## Delete the block

:::warning
Deleting a **Condition** block also deletes its **True** and **False** branches, with every block on them. Deleting a **Create approval flow** block also deletes its **Approved** and **Rejected** branches, with every block on them. Check both branches for steps you want to keep.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Flow**, then **Layout**.
3. Select **×** on the block.
4. In the dialog, select **Yes, Delete the Node**. To keep the block, select **No, Keep This Node**.
5. Select **Save** to save the form.

## Check that it worked

The block is gone from the diagram.

- After you delete a **Send email**, **Create task** or **Set or update variables** block, the blocks that followed it stay and connect to the block before it.
- After you delete a **Condition** or **Create approval flow** block, the path ends with a **+** where the block was.

## Things to know

- You can't delete the **Form Submitted** block.
- The **×** is hidden while the form is published, and for people who can only view the workflow.

## Next step

[Add the steps you need instead](./build-a-workflow.md#add-blocks).
