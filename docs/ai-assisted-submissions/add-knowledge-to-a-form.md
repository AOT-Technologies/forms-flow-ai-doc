---
title: Give the assistant knowledge about your form
sidebar_label: Give the assistant knowledge
sidebar_position: 40
description: Add context text and reference documents the AI assistant answers from, name them clearly, and choose whether submitters can download them.
actions: [ai-submissions.edit-context-text, ai-submissions.upload-document, ai-submissions.form-download-toggle, ai-submissions.rename-document, ai-submissions.delete-document, ai-submissions.download-document]
---

# Give the assistant knowledge about your form

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, the AI assistant answers from the form's own fields and from the knowledge you give it: the form's context text and the documents you upload. Good knowledge means submitters get the right answer before they submit, so fewer submissions come back through the workflow for correction.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**. To download documents from the **Context** tab only, **Design › View forms & flows** is enough.
- AI assistance is on for the form. See [Turn on the AI assistant for a form](./turn-on-ai-assistant-for-a-form.md).
- The form has been saved at least once.
- The form isn't published. On a published form, you can't change the context text or documents.
- Edition: Go, Professional or Enterprise

## Add or edit context text

1. Go to **Build › Forms** and open your form.
2. Select the **Form** tab, then **Context**.
3. In **Context Text**, enter guidance that helps someone complete the form: who it's for, what each section means, what to have ready.
4. Select **Save**.

:::warning
On a form that has never been saved, text you enter here is lost. Save the form once before you add context text.
:::

You can enter up to 20,000 characters by default. The editor doesn't count them for you.

Web addresses in the context text stay plain text: the assistant doesn't open them. If submitters need what's on a web page, paste that content into the context text or upload it as a document.

## Upload context documents

1. On the **Context** tab, in **Context Documents**, select **Upload file(s)**.
2. Choose one or more files. You can upload PDF, DOCX, PPTX, XLSX, CSV and TXT files, up to 10 MB each by default.
3. Wait while each document is processed. Its status refreshes every 3 seconds.

A document belongs to the form as soon as it uploads. **Save** becomes available when processing has finished.

File names are made safe for storage, so spaces and brackets change. For example, "My Policy (2024).pdf" becomes "My_Policy_2024.pdf", and that's the name submitters see. To show a clearer name, see [Give a document a clearer name](#give-a-document-a-clearer-name).

### If an upload fails

A failed upload shows "Upload error", without the reason.

- If **Try again** appears, the upload itself didn't go through. Select **Try again**.
- If there's no **Try again**, formsflow received the file but couldn't use it. Common reasons: the pages are scanned images with no text, or the document is too long (by default, more than about 35,000 words). Upload a version with real text, or split a long document into smaller files, and upload again.

## Let submitters download cited documents

This option is on by default.

1. On the **Context** tab, in **Context Documents**, select or clear **Allow Submitter to download documents**.
2. Select **Save**.

When it's off, submitters don't see the source chips that list the documents behind an answer.

## Give a document a clearer name

Submitters see a document's name on the source chips under an answer, and downloads use that name.

1. In **Context Documents**, select the edit icon next to the document.
2. In **Alternative Name**, enter the name submitters should see, up to 100 characters. Keep the file extension, for example ".pdf", so downloads still open correctly.
3. Select **Update**.

The new name applies straight away. You don't need to save the form. It replaces the document's name: the original file name isn't kept.

## Delete a document

1. In **Context Documents**, select the delete icon next to the document.
2. In the **Delete this document?** dialog, select **Delete document**. The document leaves the list.
3. Select **Save**.

:::warning
When you save, the document is deleted for good. Each uploaded document belongs to one form, so it can't be recovered from another form. To keep it, leave the form without saving.
:::

## Download a document

In **Context Documents**, select the download icon next to the document.

You can download from the **Context** tab only while the form is unpublished and its AI assistance is on.

## Check that it worked

- Each document appears in the **Context Documents** list under its current name, with no error.
- After you publish the form, open it under **Submit**, ask the assistant a question your documents answer, and check the source chips under the answer.

## Things to know

- Context text and the **Allow Submitter to download documents** setting are saved with the form and shared by every version of the form.
- Scanned pages can't be read, because there's no text recognition (OCR).
- Only uploaded documents are cited as sources, never the context text.
- To use the same document on another form, upload it to that form too.
- Any signed-in user in your formsflow organization can download a context document directly, without opening the form. Don't upload anything those users shouldn't read.
- The context text and document text are processed by an AI service to answer submitters' questions.

## Next step

Publish the form, then see what submitters see: [Get help from the AI assistant while filling in a form](./get-help-from-the-assistant.md).
