---
title: Send form answers to the workflow
sidebar_label: Send form answers to the workflow
sidebar_position: 40
description: Turn formsflow.ai form fields into form variables so the form's workflow can use their answers, and remove variables you no longer need.
actions: [forms.manage-variables]
---

# Send form answers to the workflow

<span className="badge badge--secondary">Added in 8.0</span>

In formsflow.ai, a form's workflow can act on what people enter only for the fields you make into form variables. For example, a variable for the requested amount lets the workflow use that amount to decide what happens next. When you're done here, the fields your workflow needs are form variables.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md), with its fields built and saved. The **Variables** tab asks you to save your changes before you can use it.
- The form unpublished. A published form can't be changed.

## Create a form variable

1. Go to **Build › Forms** and open your form.
2. Select **Flow**, then **Variables**, then **Form**.
3. In the form shown on the left, select the field you want.
4. Optionally, under **Add alternative label**, enter a clearer name for the variable.
5. Select **Add**.
6. Repeat for each field the workflow needs.
7. Select **Save**.

Each variable shows as a card under **Form Variables**.

## Delete a form variable

1. In **Flow › Variables › Form**, find the variable's card under **Form Variables**.
2. Select the close icon on the card.
3. Select **Save**.

## Check that it worked

When you reopen **Flow › Variables › Form**, the cards under **Form Variables** match the variables you saved. If you haven't created any, the panel reads "Choose a form field to create a variable".

## Things to know

- Changes to variables are kept only when you select **Save**.
- **System variables** are provided by formsflow and aren't fields in the form. You don't need to create them.
- Form variables aren't the same as the extra columns you choose in **Analyze › Submissions › Manage fields** (the menu reads **Add additional fields**). Those columns are a personal view of the submissions list and don't create form variables. They aren't available for **All Forms** or for bundles.
- If you have only **Design › View forms & flows**, you can select variables on screen, but there's no **Save**, so the changes are lost.

## Next step

[Publish the form](./publish-or-unpublish-a-form.md).
