---
title: Build a form with required content
sidebar_label: Build a form with required content
sidebar_position: 50
description: Create a formsflow.ai form that already carries your organization's required wording, and move that wording to where people should read it.
actions: [governed-content.required-on-form, governed-content.reposition-block]
---

# Build a form with required content

<span className="badge badge--secondary">Added in 8.4</span>

A form you create in the formsflow.ai form builder already carries the wording your organization requires, such as a privacy notice. You don't have to find the approved version and copy it. You decide where on the form people read it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- An administrator has added at least one required block to the library. See [Add approved wording to the content library](./add-approved-wording-to-the-library.md).

## Create a form that carries required content

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a form or flow from scratch using Form Builder**. The form opens in the **Builder** with every required block on it, below the **Submit** button.
4. Build the rest of your form.
5. Select **Save**.

A form you create with AI also gets the required blocks. On a wizard form, they're on the last page.

A form you import with **Upload an existing form** doesn't get them. See [Add missing required content and publish](./add-missing-required-content.md).

## Read the notice in the builder

On a form that carries a required block, a notice in the builder says "This form includes content your organization requires."

- Select **Learn more** to open the form's **Content** tab, which lists your organization's required and optional content.
- Select **×** to dismiss the notice for this form in this browser. formsflow doesn't remember this until the form has been saved once.

## Recognize a governed block

A strip on each governed block shows **Governed**, its owner and policy reference, and **Locked**. For example: "Owned by Privacy Office · Privacy Policy 4.2".

You can drag a governed block, but no one can edit, copy or remove it in the builder. To request a change to the wording, contact the owner shown on the strip.

## Move a governed block

Blocks start below the **Submit** button. If people should read the wording before they submit, drag it higher.

:::warning
Deleting a panel, columns or wizard page also deletes any governed block inside it. Drag the block out before you delete the container.
:::

1. Go to **Build › Forms** and open your form. It must be unpublished, because you can't save a published form.
2. Go to **Form › Builder**.
3. Drag the block to its new position.
4. Select **Save**.

## Put back a required block you deleted

If you delete a container with a required block inside it, the "Required content is missing" banner appears and **Publish** is unavailable. If the form was already saved with the block and you select **Save**, the save is refused. To put the block back:

1. Select **Add it** on the banner. The block goes back below the **Submit** button, or on the last page of a wizard form, and formsflow starts the publish steps.
2. If you're not ready to publish, select **Cancel** in the dialog that opens.
3. Drag the block to where you want it.
4. Select **Save**.

If the form was already saved with the block, you can also leave without saving. The last saved version still has it.

If your roles grant **Manage › Governed content** or you have the admin role, the save isn't refused: the form is saved without the block. **Publish** stays unavailable until you select **Add it**.

## Check that it worked

Open the form again. The governed block is where you left it, with **Governed** and **Locked** on its strip.

## Things to know

- A form created before a required block existed doesn't get that block automatically. See [Add missing required content and publish](./add-missing-required-content.md).
- Your form keeps the wording it was given. Later changes in the library don't update it.

## Next step

[Add or remove optional content on a form](./add-or-remove-optional-content.md)
