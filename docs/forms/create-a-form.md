---
title: Create a form
sidebar_label: Create a form
sidebar_position: 10
description: Find a form in formsflow.ai, or start a new one from scratch, with AI, from a file or as a copy of an existing form.
actions: [forms.find, forms.create, forms.create-with-ai, forms.import, forms.duplicate]
---

# Create a form

In formsflow.ai, a process starts when someone submits a form. When you're done here, you have a form open in the editor, ready to build, along with the flow that runs on each submission. You can start from scratch, from a description you give to AI, from a form file, or from a copy of a form you already have.

## Before you start

- To find and open forms: **Design › View forms & flows**
- To create, import or duplicate forms: **Design › Manage forms & flows you create and that are shared with you**
- To create a form with AI, your installation needs the AI service set up by whoever runs it. On SaaS, it's already set up.
- To import, a form file in .json format, for example one exported from formsflow.

## Find a form

1. Go to **Build › Forms**.
2. To narrow the list, type part of the form's name or description in the search box and press Enter.
3. On the form's row, select **Edit** to open it.

If you have only **Design › View forms & flows**, the button still reads **Edit**, but the form opens read-only.

## Create a new form from scratch

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a form or flow from scratch using Form Builder**.

The new form opens in the editor. It isn't saved yet. If you save it before you give it a name, a **Name form** dialog asks for one.

## Create a new form with AI

From 8.1, you can describe the form you want, or give AI a link, an image or a PDF of an existing form, and get a first draft to work from.

:::warning
Your prompt and any image or PDF you attach are sent to the AI service. Leave out personal or sensitive information.
:::

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a new form instantly with AI from a prompt, link or image**. The **Create a new form with AI** window opens.
4. Describe the form, or paste a link to a published form. The more detail you give, the closer the draft.
5. To use a picture or PDF of a form, select **Upload an image or file** and choose it.
6. Select **Preview form**. The draft shows in the window.
7. To change the draft, type what you want changed and select **Preview form** again.

:::warning
The form isn't saved when it opens in the form builder. If you leave without saving, you lose it.
:::

8. Select **Open in form builder**.

9. Select **Save**. If the form has no name yet, enter one in the **Name form** dialog.

### If AI can't create the form

| What you see | What to do |
| --- | --- |
| "We couldn’t generate your form." | The prompt box is cleared, so type a new prompt and select **Preview form** again. |
| A message that the link has restricted access | Take a screenshot of the form, select **Upload screengrab** and choose the picture. |
| "You've reached your limit for form generations." | Each person has a daily limit. Wait until it resets, or create the form from scratch. The window shows the time left in hours and minutes, for example "Your limit resets in 05:30". |

## Import a form from a file

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Under **Upload an existing form**, choose your .json file. formsflow checks it.
4. When the check finishes, select **Done**. The form isn't created until you do.

formsflow creates a new form from the file and opens it in the editor. If you see "Please upload a valid .json file", choose a file in .json format.

To replace the layout or flow of a form you already have, see [Replace a form with a file](./go-back-to-an-earlier-version.md#replace-a-form-with-a-file).

## Duplicate a form

Duplicating copies a form and its flow, so you can start a similar form without rebuilding it.

1. Go to **Build › Forms**.
2. On the form's row, open the **Edit** dropdown.
3. Select **Duplicate form**.

formsflow creates the copy and opens it in the editor. The copy's name is the original name followed by a number and `-copy`, for example "Site inspection-482-copy". To rename it, see [Change the name and description](./set-form-name-link-and-permissions.md#change-the-name-and-description).

You can duplicate a form only from the Forms list.

## Check that it worked

- The form opens in the editor, with the **Form** and **Flow** tabs.
- Once the form is saved, it's listed in **Build › Forms**.

## Things to know

- Nobody can fill in a new form until you publish it.
- If you have only **Design › View forms & flows**, you may still see **Create new form** on an empty Forms list and **Duplicate form** in a row's menu. Creating shows Access Denied and duplicating fails. Ask an administrator for the permission to manage forms.
- From 8.4, importing doesn't check governed content, the wording your organization controls. If the file has a changed governed block, a later save can fail with a message such as "'Privacy notice' cannot be modified". Import a file where the governed content is unchanged.
- From 8.4, a copy keeps the governed content of the original, except blocks that have been retired.
- From 8.4, if the form has a **Context** tab for AI-assisted submissions (beta), save the form before you fill in that tab. What you enter before the first save is lost. A copy of a form doesn't include it either.

## Next step

[Build, style and save the form](./build-style-and-save-a-form.md).
