---
title: Send form answers to the workflow
sidebar_label: Send form answers to the workflow
sidebar_position: 40
description: Turn formsflow.ai form fields into form variables so the form's workflow can use their answers, and remove variables you no longer need.
actions: [forms.manage-variables]
---

# Send form answers to the workflow

In formsflow.ai, you choose which answers a form's workflow can use by turning their fields into form variables. For example, a variable for the requested amount lets the workflow use that amount to decide what happens next. When you're done here, the fields your workflow needs are form variables.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md), with its fields built and saved. If the form's layout has unsaved changes, the tab shows "Save your changes to access variables".
- The form unpublished. See [Unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).

## Create a form variable

1. Go to **Build › Forms** and open your form.
2. Select **Flow**, then **Variables**, then **Form**.
3. In the form shown on the left, select the field you want.
4. Under **Add alternative label**, enter a clear name for the variable.
5. Select **Add**.
6. Repeat steps 3 to 5 for each field the workflow needs.
7. Select **Save**.

Each variable shows as a card under **Form Variables**.

## Delete a form variable

:::warning
If the workflow uses the variable, it no longer gets that answer. Check the flow before you delete the variable.
:::

1. In **Flow › Variables › Form**, find the variable's card under **Form Variables**.
2. Select the close icon on the card.
3. Select **Save**.

## Check that it worked

When you reopen **Flow › Variables › Form**, the cards under **Form Variables** match the variables you saved. If there are none, the panel reads "Choose a form field to create a variable".

## Things to know

- formsflow keeps an added or deleted variable only when you select **Save**.
- If the form's workflow was switched to BPMN, the **Flow** tab is unavailable. Use **BPMN › Variables › Form** instead.
- Form variables aren't the same as the fields you add in **Analyze › Submissions › Manage fields**. Those change only your own view of the submissions list and don't create form variables.
- If you have only **Design › View forms & flows**, there's no **Save**, so any change you make on screen is lost.

## Next step

[Publish the form](./publish-or-unpublish-a-form.md).
