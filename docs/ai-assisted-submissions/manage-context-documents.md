---
title: Manage a form's context documents
sidebar_label: Manage context documents
sidebar_position: 50
description: Choose whether submitters can open the documents behind an answer, give documents clearer names, and download or delete them.
actions: [ai-submissions.form-download-toggle, ai-submissions.rename-document, ai-submissions.delete-document, ai-submissions.download-document]
---

# Manage a form's context documents

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, the documents you upload to a form are what the AI assistant cites under its answers. Managing them well lets submitters check an answer against its source, recognise each document by a clear name, and see only material that's still current.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**. To download documents from the **Context** tab only, **Design › View forms & flows** is enough.
- The form has documents. See [Give the assistant knowledge about your form](./add-knowledge-to-a-form.md).
- The form isn't published, and its AI assistance is on. On a published form, you can't rename, delete or download documents from the **Context** tab.
- Edition: Go, Professional or Enterprise

## Let submitters open cited documents

This option is on by default.

1. Go to **Build › Forms** and open your form.
2. Select the **Form** tab, then **Context**.
3. In **Context Documents**, select or clear **Allow Submitter to download documents**.
4. Select **Save**.

When it's on, submitters see a chip for each document under an answer, and can open the document from it. When it's off, they see no chips.

## Give a document a clearer name

Submitters see a document's name on the chips under an answer.

:::warning
The new name replaces the document's name, and the original file name isn't kept. Downloads from the **Context** tab use the new name, so keep the file extension, for example ".pdf".
:::

1. In **Context Documents**, select the edit icon next to the document.
2. In the **Edit Document** dialog, enter the new name in **Alternative Name**. You can use up to 100 characters.
3. Select **Update**.

The new name applies straight away. You don't need to save the form.

## Delete a document

:::warning
When you save the form, the document is deleted for good. Each uploaded document belongs to one form, so you can't get it back from another form. If you change your mind before saving, leave the form without saving, and the document stays.
:::

1. In **Context Documents**, select the delete icon next to the document.
2. In the **Delete this document?** dialog, select **Delete document**. The document leaves the list.
3. Select **Save**.

## Download a document

1. In **Context Documents**, select the download icon next to the document.

## Check that it worked

- Each document appears in the **Context Documents** list under the name you gave it.
- A document you deleted is gone from the list after you save and reopen the form.
- After you publish the form, open it under **Submit**, ask the assistant a question your documents answer, and check the chips under the answer.

## Things to know

- **Allow Submitter to download documents** is saved with the form and shared by every version of the form.
- When submitters select a chip, the document opens in a new browser tab. Files a browser can't show (DOCX, XLSX, PPTX and CSV) download instead, under a generated name rather than the document's name.

## Next step

Publish the form, then see what submitters see: [Get help from the AI assistant while filling in a form](./get-help-from-the-assistant.md).
