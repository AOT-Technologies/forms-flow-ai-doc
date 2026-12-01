---
title: Give the assistant knowledge about your form
sidebar_label: Give the assistant knowledge
sidebar_position: 40
description: Add the context text and reference documents the AI assistant answers from, so submitters get the right answer before they submit.
actions: [ai-submissions.edit-context-text, ai-submissions.upload-document]
---

# Give the assistant knowledge about your form

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, the AI assistant answers from the form's own fields and from the knowledge you give it: the form's context text and the documents you upload. Good knowledge means submitters get the right answer before they submit, so fewer submissions come back through the workflow for correction.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- AI assistance is on for the form. See [Turn on the AI assistant for a form](./turn-on-ai-assistant-for-a-form.md).
- The form has been saved at least once.
- The form isn't published. On a published form, you can't change the context text or upload documents.
- Edition: Go, Professional or Enterprise

:::warning
The context text and the text of every document you upload are sent to an AI service, so the assistant can search them and answer from them. Don't add anything your organization wouldn't share with that service.
:::

## Add or edit context text

:::warning
On a form that has never been saved, text you enter here is lost. Save the form once before you add context text.
:::

1. Go to **Build › Forms** and open your form.
2. Select the **Form** tab, then **Context**.
3. In **Context Text**, enter guidance that helps someone complete the form: who it's for, what each section means, what to have ready.
4. Select **Save**.

You can enter up to 20,000 characters by default. The editor doesn't count them for you.

Web addresses in the context text stay plain text: the assistant doesn't open them. If submitters need what's on a web page, paste that content into the context text or upload it as a document.

## Upload context documents

1. On the **Context** tab, in **Context Documents**, select **Upload file(s)**.
2. Choose one or more files. You can upload PDF, DOCX, PPTX, XLSX, CSV and TXT files, up to 10 MB each by default.
3. Wait while each document is processed. Its status refreshes every 3 seconds.
4. When processing has finished, **Save** becomes available. Select **Save**.

A document belongs to the form as soon as it uploads.

File names are made safe for storage, so spaces and brackets change. For example, "My Policy (2024).pdf" becomes "My_Policy_2024.pdf", and that's the name submitters see. To show a clearer name, see [Manage a form's context documents](./manage-context-documents.md).

### If an upload fails

A failed upload shows "Upload error", without the reason. What to do depends on whether **Try again** appears.

If **Try again** appears, formsflow didn't accept the upload:

1. Check that the file is a PDF, DOCX, PPTX, XLSX, CSV or TXT file, isn't empty, and is no larger than the size limit (10 MB by default).
2. If the file breaks one of these rules, fix it and upload it again. **Try again** fails the same way for these files.
3. If the file meets all of them, select **Try again**. The upload may not have reached the server.

If there's no **Try again**, formsflow received the file but couldn't process it. These two common reasons also remove the file:

- The pages are scanned images with no text. Upload a version with selectable text.
- The document is too long: more than about 35,000 words by default. Split it into smaller files and upload each one.

## Check that it worked

- Each document appears in the **Context Documents** list, with no error.
- After you publish the form, open it under **Submit** and ask the assistant a question your context text or documents answer.

## Things to know

- Context text is saved with the form and shared by every version of the form.
- Scanned pages can't be read, because there's no text recognition (OCR).
- Only uploaded documents are cited as sources under answers, never the context text.
- To use the same document on another form, upload it to that form too.

## Next step

[Manage a form's context documents](./manage-context-documents.md)
