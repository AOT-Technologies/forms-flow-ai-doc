---
title: Give the assistant information about your form
sidebar_label: Give the assistant information about your form
sidebar_position: 30
description: Add context text and upload documents so the form's AI assistant can answer questions, and choose whether people can open the documents it lists.
actions: [ai-submissions.form-download-toggle, ai-submissions.edit-context-text, ai-submissions.upload-document]
---

# Give the assistant information about your form

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

The formsflow.ai AI assistant answers from the form's fields and from what you give it: written guidance and uploaded documents. When you're done, it can answer the questions people ask most, such as who's eligible, what to attach and what a term means, and it can point them to the document.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- AI assistance turned on for the form. See [Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md).
- The form must have been saved at least once.
- The form must be unpublished. On a published form, you can't change context text or upload documents. Unpublish the form first.

## Let people download cited documents

Under an answer, the assistant can list the uploaded documents that relate to the question, and people can open them. This is on by default.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select or clear **Allow Submitter to download documents**.
3. Select the form's **Save** button.

With this option cleared, people see no document list under the assistant's answers.

## Add or edit context text

Context text is written guidance for the assistant: eligibility rules, definitions, common mistakes and answers to questions people often ask.

:::warning
On a form that has never been saved, text you enter in **Context Text** is lost. Save the form once before you start.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. In **Context Text**, enter or edit your guidance. You can use up to 20,000 characters. The box doesn't count characters, so keep track of the length yourself.

:::warning
When you save, the context text is sent to the AI model provider to be indexed.
:::

3. Select the form's **Save** button.

The assistant doesn't open web addresses, even though the box's placeholder mentions them. A link stays as plain text. Put the information itself in the context text, or upload the document the link points to.

### If the context text is too long

If the text is longer than 20,000 characters, the form saves but the context text doesn't. A toast says the text is too long and suggests uploading it as a file instead. Your text stays in the box, unsaved. Shorten it and save again, or move it into a TXT or PDF file and [upload it as a document](#upload-context-documents).

## Upload context documents

Upload the documents people would otherwise have to look up, such as a policy, a guide or a fee schedule.

:::warning
When you upload a document, its text is sent to the AI model provider to be indexed. The document is attached to the form as soon as it's uploaded, before you save.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select **Upload file(s)**.
3. Choose one or more files. Each must be PDF, DOCX, PPTX, XLSX, CSV or TXT, and up to 10 MB.
4. Wait while each document is processed. Its status updates every 3 seconds.
5. When processing has finished, select the form's **Save** button.

### How uploaded file names change

formsflow changes characters such as spaces and brackets in file names. For example, `My Policy (2024).pdf` becomes `My_Policy_2024.pdf`. People filling in the form see this name when the assistant lists the document. To show a clearer name, [rename the document](./manage-context-documents.md#rename-a-context-document).

### If a document upload fails

A failed upload shows **Upload error** on the document's row, without the reason. The usual reasons are:

- The file is larger than 10 MB.
- The file is empty.
- The file type isn't PDF, DOCX, PPTX, XLSX, CSV or TXT.
- The file is scanned pages. The assistant can't read text in images.
- The document has more than about 35,000 words of text.

Some failed rows show **Try again**. It helps only when the upload didn't reach formsflow, for example because of a connection problem. A file that's too large, empty or the wrong type fails the same way each time. A document rejected after processing, because it's scanned or too long, is deleted and has no **Try again**.

To fix it, upload a file that meets the limits: a smaller file, a supported type, a version with selectable text, or a shorter document. If none of these reasons applies, the problem may be on the service's side. Select the close button (X) on the failed row, save the form, and upload the document again.

## Check that it worked

After you save, the **Context Text** box still shows your text when you reopen the **Context** tab. Each uploaded document appears in the **Context Documents** list with no error.

## Things to know

- Context text and documents are shared by every version of the form.
- The assistant lists only uploaded documents under its answers, never the context text.

## Next step

[Rename, delete or download context documents](./manage-context-documents.md).
