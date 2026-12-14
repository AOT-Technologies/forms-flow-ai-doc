---
title: Rename, delete or download context documents
sidebar_label: Rename, delete or download context documents
sidebar_position: 40
description: Give a form's context document a clearer name, remove a document the assistant shouldn't use, or download a copy.
actions: [ai-submissions.rename-document, ai-submissions.delete-document, ai-submissions.download-document]
---

# Rename, delete or download context documents

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Keep a form's context documents current so the formsflow.ai AI assistant answers from the right information. When you're done, people see clear document names under the assistant's answers, and outdated documents no longer shape what it says.

## Before you start

- Permission to rename or delete: **Design › Manage forms & flows you create and that are shared with you**
- Permission to download from the **Context** tab: **Design › View forms & flows**
- At least one uploaded document. See [Give the assistant information about your form](./add-context-for-the-assistant.md).
- The form must be unpublished, with AI assistance on. If it's published, unpublish it first.

## Rename a context document

People filling in the form see a document's name when the assistant lists it under an answer. Rename it when the file name isn't clear to them.

:::warning
The new name replaces the document's name as soon as you select **Update**, without the form's **Save**. The original file name isn't kept, and downloads from the **Context** tab use the new name. Keep the file extension, such as `.pdf`, at the end of the new name.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, on the document's row, select the edit icon. The **Edit Document** dialog opens.
3. In **Alternative Name**, enter the new name.
4. Select **Update**.

## Delete a context document

A deleted document leaves the list straight away, but it's removed only when you save the form. If you leave without saving, the document stays.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, on the document's row, select the delete icon. A dialog asks **Delete this document?**.
3. Select **Delete document**. The document leaves the list.

:::warning
Each uploaded document belongs to one form, so saving deletes it for good. To use it again, upload it again.
:::

4. Select the form's **Save** button.

## Download a context document

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, on the document's row, select the download icon.

The file downloads under the document's current name.

People filling in the form open documents from the assistant instead, when the form allows it. See [Let people download cited documents](./add-context-for-the-assistant.md#let-people-download-cited-documents).

## Check that it worked

- After a rename, the document's row shows the new name.
- After a delete and save, the document is no longer in the **Context Documents** list when you reopen the **Context** tab.
- After a download, the file is in your browser's downloads.

## Things to know

- You can't rename, delete or download documents from the **Context** tab while the form is published or while its AI assistance is off.

## Next step

[Get help from the AI assistant while you fill in a form](./get-help-from-the-ai-assistant.md).
