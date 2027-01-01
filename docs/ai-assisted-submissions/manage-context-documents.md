---
title: Rename, delete or download context documents
sidebar_label: Rename, delete or download context documents
sidebar_position: 40
description: Give a form's context document a clearer name, delete one the assistant shouldn't use, or download a copy.
actions: [ai-submissions.rename-document, ai-submissions.delete-document, ai-submissions.download-document]
---

# Rename, delete or download context documents

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

The formsflow.ai AI assistant answers from the documents attached to a form, so an outdated document can lead to an outdated answer. Keep the list current, and give documents names that people filling in the form will recognize.

## Before you start

- Permission to rename or delete: **Design › Manage forms & flows you create and that are shared with you**
- Permission to download: **Design › View forms & flows**
- [At least one uploaded context document](./add-context-for-the-assistant.md#upload-context-documents)
- The form is unpublished and its AI assistance is on. Otherwise, you can't rename, delete or download documents from the **Context** tab.

## Give a context document an alternative name

People see this name when the assistant lists the document under an answer.

:::warning
The alternative name replaces the document's name, and the original file name is lost. The change applies as soon as you select **Update**, without the form's **Save**. Keep the file extension, such as `.pdf`, because downloads from the **Context** tab use the new name.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context › Context Documents**.
2. On the document's row, select the edit icon. The **Edit Document** dialog opens.
3. In **Alternative Name**, enter the new name with its file extension.
4. Select **Update**.

## Delete a context document

:::warning
When you save the form, the document is deleted for good. To use it again, you have to upload it again.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context › Context Documents**.
2. On the document's row, select the delete icon. A dialog asks **Delete this document?**
3. Select **Delete document**. The document leaves the list, but it isn't deleted yet.
4. Select the form's **Save** button.

If you change your mind before step 4, leave the form without saving. The document stays, but you also lose your other unsaved changes.

## Download a context document

1. Go to **Build › Forms ›** *your form* **› Form › Context › Context Documents**.
2. On the document's row, select the download icon. The file downloads with the name shown in the list.

People filling in the form don't use this tab. They [open documents from the assistant](./get-help-from-the-ai-assistant.md#see-which-documents-an-answer-drew-on), if the form lets them download documents.

## Check that it worked

- Renamed: the row shows the new name.
- Deleted: after you save the form and reopen the **Context** tab, the document isn't in the list.
- Downloaded: the file is in your browser's downloads.

## Things to know

- Documents are shared by every version of the form, so a rename or deletion applies to all of them.

## Next step

Publish the form, then see how people [get help from the AI assistant while they fill it in](./get-help-from-the-ai-assistant.md).
