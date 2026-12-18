---
title: Create a form
sidebar_label: Create a form
sidebar_position: 10
description: Find a form in formsflow.ai, or start a new one from scratch, from a file or as a copy of an existing form.
actions: [forms.find, forms.create, forms.import, forms.duplicate]
---

# Create a form

<span className="badge badge--secondary">Added in 8.0</span>

In formsflow.ai, every process starts from a form. When you're done here, you have a form open in the editor, ready to build, along with its own flow for the workflow that runs on each submission. You can start from scratch, from a form file someone exported, or from a copy of a form you already have.

## Before you start

- To find and open forms: **Design › View forms & flows**
- To create, import or duplicate forms: **Design › Manage forms & flows you create and that are shared with you**
- To import, a form file in .json format, for example one exported from formsflow.

## Find a form

1. Go to **Build › Forms**.
2. To narrow the list, type part of the form's name or description in the search box.
3. On the form's row, select **Edit** to open it.

You see only the forms you created and the forms shared with one of your roles. If you have only **Design › View forms & flows**, the button still reads **Edit**, but the form opens read-only.

## Create a new form from scratch

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a form or flow from scratch using Form Builder**.

The new form opens in the editor with an empty layout. If you save it before you give it a name, a **Name form** dialog asks for one.

## Import a form from a file

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Upload an existing form**.
4. Choose your .json file. formsflow checks it.
5. When the check finishes, select **Done**.

formsflow creates a new form from the file and opens it in the editor. If the file isn't a .json file, you see "Please upload a valid .json file". Choose a different file.

To replace the layout or flow of a form you already have, rather than create a new one, see [Go back to an earlier version of a form](./go-back-to-an-earlier-version.md#replace-a-form-with-a-file).

## Duplicate a form

Duplicating copies a form and its flow, so you can start a similar form without rebuilding it.

1. Go to **Build › Forms**.
2. On the form's row, open the **Edit** dropdown.
3. Select **Duplicate form**.

formsflow creates the copy and opens it in the editor. The copy's title is the original title followed by a number and `-copy`. Rename it in **Form › Settings**.

You can duplicate a form only from the Forms list, not from inside the editor.

## Check that it worked

- The form opens in the editor, with the **Form** and **Flow** tabs.
- Once the form is saved, it's listed in **Build › Forms**.

## Things to know

- If you have only **Design › View forms & flows**, you may still see the **Create new form** link on an empty Forms list, and **Duplicate form** on a row's menu. Neither works for you: creating shows Access Denied and duplicating fails. Ask someone with **Design › Manage forms & flows you create and that are shared with you** to create the form, or ask an administrator for that permission.
- Nobody can fill in a new form until you publish it.

## Next step

[Build, style and save the form](./build-style-and-save-a-form.md).
