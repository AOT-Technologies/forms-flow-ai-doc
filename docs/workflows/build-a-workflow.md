---
title: Build a form's workflow
sidebar_label: Build a form's workflow
sidebar_position: 10
description: Add blocks in the formsflow.ai no-code builder so that submitting a form starts the steps your process needs.
actions: [workflows.create-no-code]
---

# Build a form's workflow

In formsflow.ai, a form's workflow decides what happens after someone submits the form. When you're done here, the workflow has the steps your process needs, in the right order, without any code.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form that you created, created with AI or imported.
- The form unpublished. While it's published, the workflow is read-only.

## Open the workflow

1. Go to **Build › Forms** and open your form.
2. Select **Flow**, then **Layout**.

The diagram starts with the **Form Submitted** block. A new form's workflow also has a block that sets the submission's status to "New".

If **Flow** is unavailable and **BPMN** is available instead, the workflow already uses BPMN. See [Use BPMN for a workflow](./use-bpmn.md).

## Add blocks

1. Select **+** where you want the new step. Use the **+** at the end of a path to add a last step, or the **+** between two blocks to add a step there.
2. In the **Add Blocks** dialog, select **Action** or **Condition**.
3. Select **Next**.
4. If you selected **Action**, select one of these, then select **Next**:
   - **Send email**
   - **Create task**
   - **Set or update variables**
   - **Create approval flow**
5. Fill in the block's settings and confirm them. The page for each block covers its settings:
   - [Send emails and update values](./send-emails-and-update-values.md)
   - [Assign tasks and ask for approval](./assign-tasks-and-approvals.md)
   - [Take different paths with a condition](./add-a-condition.md)
6. Repeat for each step in your process.
7. Select **Save** to save the form with its workflow.

## Change a block

1. In **Flow › Layout**, select the block. Its settings open.
2. Change the settings and confirm them.
3. Select **Save** to save the form.

## Check that it worked

Reopen the form and go to **Flow › Layout**. The diagram shows your blocks, with the names you gave them, in the order they run.

## Things to know

- The workflow runs for submissions only after you publish the form.
- Confirming a block's settings adds the block to the diagram. It's kept only when you save the form.
- Without **Design › Manage forms & flows you create and that are shared with you**, the layout is read-only: the **+** and **×** buttons are hidden, and block settings don't open.

## Next step

[Send emails and update values](./send-emails-and-update-values.md).
