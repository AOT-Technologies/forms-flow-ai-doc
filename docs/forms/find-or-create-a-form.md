---
title: Find or create a form
sidebar_label: Find or create a form
sidebar_position: 10
description: Find an existing form, or start a new one from scratch, with AI, or from a form file you already have.
actions: [forms.find, forms.create, forms.create-with-ai, forms.import]
---

# Find or create a form

<span className="badge badge--secondary">Added in 8.0</span>

Every process in formsflow.ai starts with a form. This page shows how to find a form that already exists, and the three ways to start a new one: build it yourself, describe it to AI, or upload a form file.

## Before you start

- To find and open forms: **Design › View forms & flows**
- To create or import forms: **Design › Manage forms & flows you create and that are shared with you**
- To create a form with AI, your installation needs AI form generation set up by whoever runs it.

## Find a form

1. Go to **Build › Forms**.
2. Search for the form by name, or browse the list. The **Status** column shows whether each form is **Published** or **Unpublished**.
3. Select **Edit** on the form's row to open it.

If you have only **Design › View forms & flows**, the button still reads **Edit**, but the form opens read-only.

## Create a form from scratch

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a form or flow from scratch using Form Builder**.

The form builder opens with an empty form. Continue with [Build and save a form](./build-and-save-a-form.md).

## Create a form with AI

You can describe the form in words, paste a link to a form that's already published somewhere, or upload a picture or PDF of a paper form.

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a new form instantly with AI from a prompt, link or image**.
4. In **Create a new form with AI**, type a description or a link in the box that reads "Type a prompt or a URL here...". To use a picture or PDF instead, select **Upload an image or file**.
5. Wait while formsflow shows "Building your form...".
6. Check the result. Select **Preview form** to see it as a submitter would.
7. Select **Open in form builder**.

The form opens in the form builder, where you can change it and save it. Continue with [Build and save a form](./build-and-save-a-form.md).

### If AI can't build the form

- If you see "We couldn’t generate your form.", edit your prompt and try again.
- If you pasted a link and you see that the link "has restricted access", select **Upload screengrab** and upload a picture of the form instead.
- Uploads must be an image or a PDF. Other files show "Only image or PDF files are supported."
- AI generation has a daily limit for each user. When you reach it, you see "You've reached your limit for form generations." and the time until it resets, for example "Your limit resets in 05:30". Until then, select **Build a form manually** to build the form yourself.

## Import a form file

Use this when you have a form exported from formsflow, for example from another environment. The file must be a `.json` file.

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Under **Upload an existing form**, drop your `.json` file in the upload area, or select the area to choose the file.
4. When the upload finishes, select **Done**.

The imported form opens in the editor as a new form.

## Check that it worked

The new form is open in the editor and its status reads **Unpublished**. A form you build from scratch or with AI appears in the **Build › Forms** list once you save it. An imported form is created as soon as the import finishes, so it's already in the list.

## Things to know

- The **Create new form** link on an empty Forms list also shows to users with only **Design › View forms & flows**. They see Access Denied when they select it.
- Importing always creates a new form. To replace the layout or flow of a form you already have, see [Export, replace, duplicate or delete a form](./export-replace-duplicate-or-delete-a-form.md).

## Next step

[Build and save a form](./build-and-save-a-form.md)
