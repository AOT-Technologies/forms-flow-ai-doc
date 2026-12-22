---
title: Publish or unpublish a form
sidebar_label: Publish or unpublish a form
sidebar_position: 50
description: Publish a formsflow.ai form so people can fill it in and start its workflow, or unpublish it to stop new submissions and make changes.
actions: [forms.publish, forms.unpublish]
---

# Publish or unpublish a form

<span className="badge badge--secondary">Added in 8.0</span>

In formsflow.ai, a form goes live when you publish it. From then on, the people you allowed can fill it in, and each submission starts the form's workflow. When you need to change the form or stop taking submissions, you unpublish it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form. See [Build, style and save a form](./build-style-and-save-a-form.md#save-the-form).

## Publish a form

:::warning
Publishing locks the whole form, including the layout and the flow. To change anything afterwards, you have to unpublish the form first.
:::

1. Go to **Build › Forms** and open your form.
2. Save any changes you want to keep. See [Save the form](./build-style-and-save-a-form.md#save-the-form).
3. Select **Publish**.
4. In the **Confirm Publish** dialog, select **Publish this form**.

## Unpublish a form

:::warning
Unpublishing makes the form unavailable for new submissions straight away. Submissions and tasks that already exist are kept, and you can publish the form again later.
:::

### From the form editor

1. Go to **Build › Forms** and open your form.
2. Select **Unpublish**.
3. In the **Unpublish** dialog, select **Unpublish This Form & Flow**.

To keep the form live, select **Cancel, Keep This Form & Flow Published** instead.

### From the Forms list

1. Go to **Build › Forms**.
2. On the form's row, open the **Edit** dropdown.
3. Select **Unpublish**.
4. In the dialog, for example **Unpublish Site inspection?**, select **Unpublish Form**.

A message reads "Form unpublished successfully."

## Check that it worked

- After you publish, the **Publish** button reads **Unpublish**, and the form shows as published in **Build › Forms**.
- After you unpublish, the button reads **Publish** again.

## Things to know

- A published form can't be changed. Unpublish it, save your changes, then publish it again.
- If you have only **Design › View forms & flows**, you may see **Unpublish** in a row's **Edit** dropdown, but it fails with "Form unpublish failed." Ask the form's owner, or someone it's shared with who has **Design › Manage forms & flows you create and that are shared with you**, to unpublish it.

## Next step

[See a form's earlier versions and go back to one](./go-back-to-an-earlier-version.md).
