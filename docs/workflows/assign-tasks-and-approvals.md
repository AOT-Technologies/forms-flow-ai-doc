---
title: Assign tasks and ask for approval
sidebar_label: Assign tasks and ask for approval
sidebar_position: 30
description: Make a formsflow.ai workflow create a task for the right roles, or wait for an approval and act on the decision.
actions: [workflows.action-create-task, workflows.action-approval]
---

# Assign tasks and ask for approval

When a submission needs a person, the formsflow.ai workflow can create a task for the people who should handle it. When you're done here, submissions reach the right reviewers in Tasks, and an approval decides what happens next.

## Choose a task or an approval

- **Create task:** a reviewer has work to do on the submission, and the workflow carries on along the same path afterwards.
- **Create approval flow:** a reviewer approves or declines the submission, and the workflow follows a different branch for each decision.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form that you created, created with AI or imported.
- The form unpublished.
- The workflow open in the no-code builder. See [Build a form's workflow](./build-a-workflow.md#open-the-workflow).
- The names of the roles that should get the task, if it isn't for everyone.

## Create a task

1. In **Flow › Layout**, select **+** where the task should be created.
2. Select **Action**, then **Next**.
3. Select **Create task**, then **Next**. The **Create Task** dialog opens.
4. In **Action Name**, enter a name for the task.
5. In **Create a task for**, select who gets it:
   - **All:** everyone who can view tasks.
   - **Specific Roles:** only people with the roles you choose. Select at least one role.
6. Select **Add**.
7. Select **Save** to save the form.

## Create an approval flow

1. In **Flow › Layout**, select **+** where the decision is needed.
2. Select **Action**, then **Next**.
3. Select **Create approval flow**, then **Next**. The **Create Approval Flow** dialog opens.
4. In **Action Name**, enter a name for the approval.
5. In **Create a task for**, select **All**, or select **Specific Roles** and at least one role.
6. Select **Save Changes**. The block appears with two branches, **Approved** and **Rejected**.
7. On each branch, select **+** and add what should happen after that decision. For example, send the submitter a different email on each branch.
8. Select **Save** to save the form.

If you add an approval between two existing blocks, the blocks after it move to the **Approved** branch.

## How reviewers give their decision

The approval arrives as a task in Tasks. The reviewer opens it and, if the task isn't assigned to them yet, selects **Assign to me** in the assignee list. They then change the status from **Pending** to **Approve** or **Decline** and select **Update**.

**Approve** follows the **Approved** branch. **Decline** follows the **Rejected** branch.

## Edit the block later

1. In **Flow › Layout**, select the block.
2. Change its name or who it's for.
3. Select **Add** for a task, or **Save Changes** for an approval.
4. Select **Save** to save the form.

## Check that it worked

- A task shows as one block with the name you gave it.
- An approval shows as a block with an **Approved** and a **Rejected** branch.

## Things to know

- The workflow waits at a task or an approval until someone completes it.
- The dialog lets you confirm **Specific Roles** without choosing a role. Check that at least one role is selected before you confirm.
- Deleting an approval also deletes everything on both of its branches. See [Delete a block](./delete-a-block.md).

## Next step

[Take different paths with a condition](./add-a-condition.md).
