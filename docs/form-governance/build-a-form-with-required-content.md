---
title: Build a form with required content
sidebar_label: Build a form with required content
sidebar_position: 50
description: Create a formsflow.ai form that carries your organization's required wording, and move the locked governed blocks to where they belong on the form.
actions: [governed-content.required-on-form, governed-content.reposition-block]
---

# Build a form with required content

<span className="badge badge--secondary">Added in 8.4</span>

When you create a form in the formsflow.ai form builder, it already carries the wording your organization requires on every form, such as a privacy notice. You don't copy or type it. You can move it to where it fits, and people filling in the form see it exactly as it was approved.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- Your organization has at least one required block in its content library. An administrator adds it in **Manage › Content**: see [Add approved wording to the content library](./add-approved-wording-to-the-library.md).

## Create a form that carries required content

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a form or flow from scratch using Form Builder**.

The form opens in the **Builder** with every required block already on it, below the **Submit** button. On a wizard form, they're on the last page.

Forms you create with AI get required content in the same way. Forms you import with **Upload an existing form** don't. See [Add missing required content and publish](./add-missing-required-content.md) for how to add it to them.

A notice above the builder reads "This form includes content your organization requires." Select **Learn more** to open the form's **Content** tab, which lists your organization's required and optional content. Select **×** to dismiss the notice for this form in this browser. formsflow remembers this only once the form has been saved.

## Recognize a governed block

Each governed block on the form has a strip that shows:

- **Governed**
- who owns it and its policy reference, for example "Owned by Privacy Office · Privacy Policy 4.2"
- **Locked**

You can't edit, copy or remove a governed block in the builder. To ask for a change to the wording, contact the owner shown on the block.

## Move a governed block

1. Go to **Build › Forms** and open your form.
2. On the **Form** tab, select **Builder**.
3. Drag the governed block to where you want it on the form.
4. Select **Save**.

Saving keeps the block in its new position.

## If you delete a container that holds a governed block

:::warning
Deleting a panel, columns or wizard page that contains a governed block deletes the block too. Move the block out first if you want to keep it.

If your roles include **Manage › Governed content** or the admin role, formsflow saves the form without a required block you deleted. The form is then missing required content, and **Publish** stays unavailable while it is.
:::

If you delete a container that holds a required block, the "Required content is missing" banner appears straight away, and **Publish** is unavailable. If you select **Save**, formsflow shows an error and doesn't save the form. To put the block back:

1. Select **Add it** on the banner. formsflow puts the block back below the **Submit** button and starts publishing the form.
2. In the publish dialog that opens, select **Cancel** if you're not ready to publish. To save and publish now, select **Publish This Form** instead. See [Add missing required content and publish](./add-missing-required-content.md).
3. If you selected **Cancel**, select **Save**. The form saves this time.

Or leave the form without saving. Your earlier saved version, with the block, stays as it was.

## Check that it worked

After you select **Save**, the governed block, with its **Governed** and **Locked** strip, stays where you dragged it when you reopen the form.

## Things to know

- Required content is added only when a form is created in the form builder. Forms created before a required block existed don't get it automatically.
- Each form keeps the wording it was created with. Changes to the block in the content library don't update this form.

## Next step

[Add or remove optional content on a form](./add-or-remove-optional-content.md).
