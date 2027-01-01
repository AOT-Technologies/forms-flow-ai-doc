---
title: Send emails and update values
sidebar_label: Send emails and update values
sidebar_position: 20
description: Make a formsflow.ai workflow send an email or change a value, such as a submission's status, without anyone stepping in.
actions: [workflows.action-send-email, workflows.action-set-variable]
---

# Send emails and update values

Some steps in a process don't need a person: confirming that a request arrived, or recording that it moved to the next stage. In formsflow.ai, the form's workflow can do both for you. When you're done here, your workflow sends an email or changes a value at the point you chose.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form that you created, created with AI or imported.
- The form unpublished.
- The workflow open in the no-code builder. See [Build a form's workflow](./build-a-workflow.md#open-the-workflow).

## Send an email

1. In **Flow › Layout**, select **+** where the email should be sent.
2. Select **Action**, then **Next**.
3. Select **Send email**, then **Next**. The **Send Email** dialog opens.
4. In **Action Name**, enter a name for the block.
5. In **Recipient**, enter an email address, or [insert a variable](#insert-a-variable-in-a-field) that holds one. To write to the person who submitted the form, use **Submitter Email**.
6. In **Subject** and **Body**, write your message. You can insert variables here too.
7. Select **Add**.
8. Select **Save** to save the form.

**Add** is available once **Action Name** and **Recipient** are filled in. **Subject** and **Body** are optional.

## Set or update a variable

Use this to change a value for later steps, for example to set **Submission Status** to "In review".

1. In **Flow › Layout**, select **+** where the value should change.
2. Select **Action**, then **Next**.
3. Select **Set or update variables**, then **Next**. The **Update Variables** dialog opens.
4. In **Action Name**, enter a name for the block.
5. In **Variable to update**, select the variable. The list shows only the variables already saved on the form, such as **Submission Status**.
6. In **New value for the variable**, enter the value, or [insert a variable](#insert-a-variable-in-a-field) to copy its value.
7. Select **Add**.
8. Select **Save** to save the form.

**New value for the variable** appears after you select a variable. **Add** is available once all three fields are filled in.

## Insert a variable in a field

In **Recipient**, **Subject**, **Body** and **New value for the variable**, you can use an answer from the form. You don't need to create the variable first.

1. Click in the field where the value should go.
2. Select the curly brackets icon in the field. The **Select Variable** dialog shows your form.
3. Select a field in the form, or select from the lists **Form specific variables** and **System variables**.
4. Select **Select Variable**.

The variable's name appears in the field, in double curly brackets. When the workflow runs, the value from the submission takes its place.

## Edit the block later

1. In **Flow › Layout**, select the block.
2. Change its settings and select **Add**. This updates the block; it doesn't add a second one.
3. Select **Save** to save the form.

## Check that it worked

The block shows in **Flow › Layout** with the name you gave it. Select it to see its settings.

## Things to know

- The email is sent, or the value changes, each time a submission reaches the block.
- If the block is on a branch, it runs only for submissions that take that branch.

## Next step

[Assign tasks and ask for approval](./assign-tasks-and-approvals.md).
