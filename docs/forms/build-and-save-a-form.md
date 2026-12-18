---
title: Build and save a form
sidebar_label: Build and save a form
sidebar_position: 20
description: Add and arrange fields, edit with AI, make the form multi-page, style it, preview it, and save or discard your changes.
actions: [forms.build, forms.edit-with-ai, forms.set-multipage, forms.style, forms.preview, forms.save, forms.discard-changes]
---

# Build and save a form

<span className="badge badge--secondary">Added in 8.0</span>

A form only works for its process if it asks for the right information in a way people can follow. In the formsflow.ai form editor you lay out the fields, split long forms into pages, match the look to your organization, check it as a submitter would, and save it so it's ready to publish.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form to work on. See [Find or create a form](./find-or-create-a-form.md).
- The form must be unpublished. A published form can't be changed. See [Publish or unpublish a form](./publish-a-form.md).
- To edit with AI, your installation needs AI form generation set up by whoever runs it.

## Add and arrange components

1. Go to **Build › Forms** and select **Edit** on the form's row.
2. Select the **Form** tab, then **Builder**.
3. Drag the components you need, such as text fields, dates and checkboxes, from the component list onto the form.
4. Set each component's label and options in the dialog that opens, and confirm it.
5. Drag components up or down to change their order.

## Edit a form with AI

1. Open the form and select **Edit with AI**. If you have unsaved changes, formsflow asks you to save or discard them first.
2. In the box that reads "Type a prompt or a URL here...", describe the change you want, for example "Add a required phone number field after the email address".
3. Check the result. Select **Preview form** to see it as a submitter would.
4. Select **Open in form builder** to put the changes into the form.
5. Select **Save** to keep them.

Edit with AI counts toward your daily AI limit, the same limit used for creating forms with AI. When you reach it, select **Build a form manually** to close the AI window and keep editing yourself.

## Make a form multi-page

Use this for long forms, so people fill them in one page at a time.

1. Open the form and select **Form › Settings**.
2. Under **Form Basics**, select **Allow adding multiple pages in this form**.
3. Select **Save**.

The change takes effect when you save. After that, the builder lets you add pages to the form.

## Customize the form's style

1. Open the form and select **Form › Style**.
2. Change the style settings.
3. Select **Save**.

## Preview the form

1. Open the form.
2. Select **Preview**.

The preview shows the form as people will see it when they fill it in. **Preview** is available once the form has been saved for the first time.

## Save the form

1. Select **Save** at the top of the editor.
2. If the form was published before, formsflow asks how to save it, in a dialog called **Save a new version**. Select **Create a new version** or **Update current version**. The button shows the version number each choice will give the form.

**Save** is available only when there are unsaved changes.

## Discard unsaved changes

:::warning
Discarding is permanent and can't be undone. It removes the unsaved changes on the tab you're on: the builder, settings, style, variables or flow.
:::

1. Go to the tab with the changes you don't want.
2. Select **Discard Changes**.
3. In **Discard Changes?**, select **Discard Changes**.

If you leave the editor with unsaved changes, formsflow asks whether to save them or discard them.

## Check that it worked

After you save, **Save** is unavailable until you make another change, and the form's status still reads **Unpublished**. The new version appears on the form's **Form › History** tab.

## Things to know

- If you have only **Design › View forms & flows**, you can open the form and change components, style and settings on screen, but there's no **Save**, so those changes are lost.
- With only **Design › View forms & flows**, **Edit with AI** still shows. It changes the form on screen and uses your AI limit, but you can't save the result.
- **Save** and **Discard Changes** show only to users who can manage the form.

## Next step

[Set a form's details, link and permissions](./set-form-details-and-permissions.md)
