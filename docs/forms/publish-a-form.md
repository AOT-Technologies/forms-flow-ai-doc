---
title: Publish or unpublish a form
sidebar_label: Publish or unpublish a form
sidebar_position: 50
description: Make a saved form available for submissions, or take it out of use so you can change it.
actions: [forms.publish, forms.unpublish]
---

# Publish or unpublish a form

<span className="badge badge--secondary">Added in 8.0</span>

A form does its job only once it's published: that's when people with permission can fill it in, and each submission starts the form's flow. In formsflow.ai you publish a form when it's ready, and unpublish it when you need to change it or stop taking submissions.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form. See [Build and save a form](./build-and-save-a-form.md).
- Permissions set for who can submit the form. See [Set a form's details, link and permissions](./set-form-details-and-permissions.md).

## Publish a form

:::warning
Publishing locks the whole form, including its layout and flow. To change anything after that, you need to unpublish the form.
:::

**Publish** is unavailable while the form has unsaved changes. Save the form first.

1. Go to **Build › Forms** and select **Edit** on the form's row.
2. Select **Publish**.
3. In **Confirm Publish**, select **Publish This Form**.

## Unpublish a form from the editor

:::warning
Unpublishing makes the form unavailable for new submissions straight away. Existing submissions and their tasks are kept.
:::

1. Open the form. On a published form, the **Publish** button reads **Unpublish**.
2. Select **Unpublish**.
3. In **Unpublish**, select **Unpublish This Form & Flow**.

## Unpublish a form from the Forms list

1. Go to **Build › Forms**.
2. On the form's row, open the **Edit** menu and select **Unpublish**.
3. Select **Unpublish Form** to confirm.

## Unpublish while saving a change

If you try to save a change to a published form, formsflow shows **Unpublish Before Saving**. Select **Unpublish and Save Layout** (or **Unpublish and Save Flow** on the flow) to unpublish the form and save your change in one step, or select **Cancel, Keep This Form Published**.

## Check that it worked

The form's status, next to its name in the editor and in the **Status** column of **Build › Forms**, reads **Published** or **Unpublished**.

## Things to know

- A published form can't be edited. Unpublish it before saving any change, then publish it again.
- You can republish an unpublished form at any time. Its submissions and tasks are still there.
- The **Unpublish** option on a form's row also shows to users with only **Design › View forms & flows**. For them it fails with "Form unpublish failed."
- Forms can also be published and unpublished from an AI assistant. See [Work with forms from an AI assistant](./work-with-forms-from-an-ai-assistant.md).

## Next step

[View or revert to an earlier version](./view-or-revert-form-versions.md)
