---
title: Choose the form fields your flow can use
sidebar_label: Manage form variables
sidebar_position: 40
description: Make form fields available to the form's workflow as variables, or remove them.
actions: [forms.manage-variables]
---

# Choose the form fields your flow can use

<span className="badge badge--secondary">Added in 8.0</span>

A form's workflow often needs what people entered, for example to route a request by amount or department. In formsflow.ai you make a form field available to the flow by turning it into a form variable. You can give it a clearer label for the people who work with the flow.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form. See [Build and save a form](./build-and-save-a-form.md).
- The form must be unpublished. See [Publish or unpublish a form](./publish-a-form.md).

## Add a form variable

1. Go to **Build › Forms** and select **Edit** on the form's row.
2. Select **Flow › Variables › Form**.
3. If you see "Save your changes to access variables", save the form first. Variables can't be changed while the form has unsaved changes.
4. Select the form field you want to use. The panel reads "Choose a form field to create a variable" until you do.
5. Optionally, type a clearer name in **Add alternative label**.
6. Select **Add**.
7. Select **Save**.

To change the label of a variable later, select it, edit the label and select **Update**, then **Save**.

## Remove a form variable

1. Go to **Flow › Variables › Form**.
2. On the variable's card, select the close icon.
3. Select **Save**.

## Check that it worked

After you save, the variable is listed on **Flow › Variables › Form** under its label, and you can use it in the form's flow.

## Things to know

- Form variables belong to the form and its flow. They're different from the extra columns you add in **Analyze › Submissions** with **Add additional fields**: those are a personal column layout and don't create form variables.
- If you have only **Design › View forms & flows**, you can select variables on screen, but there's no **Save**.

## Next step

[Publish or unpublish a form](./publish-a-form.md)
