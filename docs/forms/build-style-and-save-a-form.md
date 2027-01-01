---
title: Build, style and save a form
sidebar_label: Build, style and save a form
sidebar_position: 20
description: Add fields to a formsflow.ai form by hand or with AI, split it into pages, set its look, save your changes and preview it.
actions: [forms.build, forms.edit-with-ai, forms.set-multipage, forms.style, forms.save, forms.preview, forms.discard-changes]
---

# Build, style and save a form

In formsflow.ai, the form's layout decides what people are asked and what reaches the workflow when they submit. When you're done here, your form has its fields, its look and, if it's long, its pages, and you've checked it in a preview.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md).
- The form unpublished. A published form can't be changed; see [Unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).
- To edit with AI, your installation needs the AI service set up by whoever runs it. On SaaS, it's already set up.

## Add and arrange fields

1. Go to **Build › Forms** and open your form.
2. Select **Form**, then **Builder**.
3. Drag the components you need from the list onto the form.
4. In each component's settings, set its label and options.
5. Drag components up or down to change their order.
6. Select **Save**.

## Change the form with AI

From 8.1, you can describe a change and let AI make it. AI changes the form's fields. It doesn't change the form's workflow.

:::warning
Your prompt, the form's layout and any image or PDF you attach are sent to the AI service. Leave out personal or sensitive information.
:::

1. Open your form and select **Form**.
2. Select **Edit with AI**. A window opens with your current form in it. Its title is **Create a new form with AI**, but you're editing the form you have open.
3. Type the change you want. To work from a picture or PDF, select **Upload an image or file** and choose it.
4. Select **Preview form**. The changed form shows in the window.
5. Repeat steps 3 and 4 until the form is right.
6. Select **Open in form builder**. The changed layout replaces the one in the **Builder**, as an unsaved change.
7. Check the fields, then select **Save** to keep them. To go back to the last saved layout, [discard the changes](#discard-changes-you-dont-want) instead.

Editing with AI counts towards the same daily limit as creating a form with AI. When you reach it, the window shows "You've reached your limit for form generations." and the time until it resets. Until then, make the change in the **Builder**.

## Split the form into pages

For a long form, you can show one page at a time, so people move through it step by step.

1. Select **Form**, then **Settings**.
2. Under **Form Basics**, select **Allow adding multiple pages in this form**.
3. Select **Save**. The change takes effect when you save.

## Set the form's look

From 8.3, you can give a form its own style.

1. Select **Form**, then **Style**.
2. Change the style controls on the left. The preview on the right shows the result as you go.
3. To go back to the default theme, select **Default**. It's available once the form has been saved.
4. Select **Save**.

Until you save, a note reads "Unsaved style changes — click Save to apply them with the form."

## Save the form

1. Select **Save**.
2. If the form has no name yet, enter one in the **Name form** dialog and select **Save**.
3. If the form was published before and you save from the **Form** tab, a **Save a new version** dialog can open. Select one:
   - **Create a new version**, to start a new main version, for example 2.0.
   - **Update current version**, to add to the version you have, for example 1.1.

**Save** keeps your changes in every tab, not only the one you're in. If you try to leave with unsaved changes, formsflow asks you to save or discard them first.

## Preview the form

The preview shows the form the way people will fill it in. Use it to check fields, page order and style before you publish.

1. Save the form. **Preview** is unavailable until a new form has been saved once.
2. Select **Preview**. The preview opens in a new browser tab.

From 8.4, if the form allows offline submissions (beta), the preview has an **Online** and an **Offline** tab, so you can check both.

## Discard changes you don't want

**Discard Changes** is at the right of the row of tabs. It discards the unsaved changes in the area you're in: the builder, settings, style, variables or flow. If you also changed the form's name at the top of the page, that change is discarded too.

:::warning
Discarding changes is permanent and can't be undone.
:::

1. Go to the tab whose changes you want to discard.
2. Select **Discard Changes**.
3. In the **Discard Changes?** dialog, select **Discard Changes**.

## Check that it worked

- After you save, **Save** is unavailable until you make another change.
- The preview shows the form as you built it, one page at a time if you allowed multiple pages.

## Things to know

- If you have only **Design › View forms & flows**, you can change style controls and use **Edit with AI** on screen, but there's no **Save**, so the result is lost. Using AI still counts towards your daily limit.
- From 8.4, the button shape set in **Manage › Appearance** doesn't change the buttons in your form. Set them in the form's **Style** tab.
- From 8.4, the form's style also applies to governed content, the wording your organization controls. Check in the preview that it's still easy to read.

## Next step

[Name the form, share its link and set who can use it](./set-form-name-link-and-permissions.md).
