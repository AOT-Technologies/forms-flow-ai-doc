---
title: Rename, delete or download context documents
sidebar_label: Rename, delete or download context documents
sidebar_position: 40
description: Give a form's context document a clearer name, remove a document the assistant shouldn't use, or download a copy.
actions: [ai-submissions.rename-document, ai-submissions.delete-document, ai-submissions.download-document]
---

# Rename, delete or download context documents

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Keep a form's context documents current so that the formsflow.ai AI assistant answers from the right information. When you're done, people see clear document names in the assistant's sources, and outdated documents no longer shape its answers.

## Before you start

- Permission to rename or delete: **Design › Manage forms & flows you create and that are shared with you**
- Permission to download: **Design › View forms & flows**
- At least one uploaded document. See [Give the assistant information about your form](./add-context-for-the-assistant.md).
- The form must be unpublished, and AI assistance must be on for the form. Unpublish the form first if it's published.

## Rename a context document

People filling in the form see a document's name when the assistant cites it. Rename it when the file name isn't clear to them.

:::warning
The new name replaces the document's name straight away, without the form's **Save**. The original file name isn't kept, and downloads from the **Context** tab use the new name. Keep the file extension, such as `.pdf`, at the end of the new name.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select the edit icon on the document's row. The **Edit Document** dialog opens.
3. In **Alternative Name**, enter the new name.
4. Select **Update**.

The document's row shows the new name.

## Delete a context document

When you delete a document, the document leaves the list straight away. The deletion is applied when you save the form.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select the delete icon on the document's row. A dialog asks **Delete this document?**.
3. Select **Delete document**. The document leaves the list.

:::warning
Each uploaded document belongs to one form. Saving the form deletes the document for good. To use it again, upload it again.
:::

4. Select the form's **Save** button.

## Download a context document

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select the download icon on the document's row.

The file downloads under the document's current name.

## Things to know

- You can't rename, delete or download documents from the **Context** tab while the form is published.
- To download documents from the **Context** tab, AI assistance must be on for the form.
- People filling in the form can open cited documents from the assistant only when the form allows it. See [Let people download cited documents](./add-context-for-the-assistant.md#let-people-download-cited-documents).

## Next step

[Get help from the AI assistant while you fill in a form](./get-help-from-the-ai-assistant.md).
