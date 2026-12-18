---
title: Export, replace, duplicate or delete a form
sidebar_label: Export, replace, duplicate or delete
sidebar_position: 70
description: Save a form to a file, replace a form's layout or flow from a file, copy a form, or delete a form you no longer need.
actions: [forms.export, forms.replace-via-import, forms.duplicate, forms.delete]
---

# Export, replace, duplicate or delete a form

<span className="badge badge--secondary">Added in 8.0</span>

Forms often move between environments, get reused as a starting point, or stop being needed. In formsflow.ai you can save a form to a file, load a file into an existing form, copy a form with its flow, and delete forms that were never used.

## Before you start

- To export: **Design › View forms & flows**
- To replace, duplicate or delete: **Design › Manage forms & flows you create and that are shared with you**
- A form to work on. See [Find or create a form](./find-or-create-a-form.md).

## Export a form

1. Go to **Build › Forms** and select **Edit** on the form's row.
2. Select **Actions**.
3. Under **Export Form**, leave the format set to **JSON**.
4. Select **Export**.

formsflow shows "Exporting JSON" with a progress bar, and your browser downloads the file. You can import it into another formsflow environment. See [Find or create a form](./find-or-create-a-form.md#import-a-form-file).

## Replace a form's layout or flow from a file

Use this to load a `.json` form file or a `.bpmn` workflow file into a form you already have.

:::warning
This replaces the open form's current layout or flow with the contents of the file. A `.bpmn` file is copied into the form's own flow as a new version.
:::

1. Open the form and select **Actions**.
2. Under **Import Form**, drop your `.json` or `.bpmn` file in the upload area, or select the area to choose the file.
3. Select **Replace existing form**.

If the import fails, select **Try Again** and choose the file again.

## Duplicate a form

1. Go to **Build › Forms**.
2. On the form's row, open the **Edit** menu and select **Duplicate form**.

formsflow copies the form and its flow and opens the copy in the editor. The copy is named after the original with a number and "copy" added, for example "Leave request-482-copy". Rename it on **Form › Settings**. See [Set a form's details, link and permissions](./set-form-details-and-permissions.md).

## Delete a form

You can delete a form only when it's unpublished and has no submissions.

:::warning
Deleting a form is permanent and can't be undone. The form and its data become inaccessible to everyone.
:::

1. Open the form and select **Actions**.
2. Under **Delete Form**, select **Delete Form**.
3. In **Delete this form?**, select **Delete Form**.

### If you can't delete the form

- If the form is published, **Delete Form** is unavailable. Unpublish it first. See [Publish or unpublish a form](./publish-a-form.md).
- If the form has submissions, you see "This form cannot be deleted as it has submissions associated with it". You can't delete it. To stop new submissions instead, unpublish it.

## Check that it worked

- Export: the `.json` file is in your browser's downloads.
- Replace: the form shows the imported layout or flow.
- Duplicate: the copy is open in the editor and listed in **Build › Forms**.
- Delete: the form is no longer listed in **Build › Forms**.

## Things to know

- **Duplicate form** is only in the **Edit** menu on a form's row in the Forms list.
- The **Import Form** panel and **Duplicate form** also show to users with only **Design › View forms & flows**, but the import or copy fails for them.

## Next step

[Work with forms from an AI assistant](./work-with-forms-from-an-ai-assistant.md)
