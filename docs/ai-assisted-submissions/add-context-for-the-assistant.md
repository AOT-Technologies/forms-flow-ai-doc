---
title: Give the assistant information about your form
sidebar_label: Give the assistant information about your form
sidebar_position: 30
description: Add context text and upload documents so the form's AI assistant can answer questions, and choose whether people can open the documents it cites.
actions: [ai-submissions.edit-context-text, ai-submissions.upload-document, ai-submissions.form-download-toggle]
---

# Give the assistant information about your form

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

The formsflow.ai AI assistant answers from what you give it: written guidance and uploaded documents, together with the form's own fields. When you're done, the assistant can answer the questions people ask most, such as who's eligible, which documents to attach and what a term means. It can also point them to the source.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- AI assistance must be on for the form. See [Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md).
- The form must have been saved at least once.
- The form must be unpublished. On a published form, you can't change context text or upload documents. Unpublish the form first.

## Add or edit context text

Context text is written guidance for the assistant: eligibility rules, definitions, common mistakes and the answers to questions people often ask.

:::warning
On a form that has never been saved, text you enter in **Context Text** is lost. Save the form once before you start.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. In **Context Text**, enter or edit your guidance. You can use up to 20,000 characters. The box doesn't count characters, so keep track of the length yourself.
3. Select the form's **Save** button.

The box's placeholder suggests adding web addresses. The assistant doesn't open them: a web address stays as plain text. Put the information itself in the context text, or upload the document it points to.

## Upload context documents

Upload the documents people would otherwise have to look up, such as a policy, a guide or a fee schedule.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select **Upload file(s)**.
3. Choose one or more files. Each must be PDF, DOCX, PPTX, XLSX, CSV or TXT, up to 10 MB.
4. Wait while each document is processed. Its status updates every few seconds.
5. When processing has finished, select the form's **Save** button.

Each document is attached to the form as soon as it's uploaded, before you save.

### Check that the upload worked

The document appears in the **Context Documents** list with its name and no error, and the form's **Save** button is available.

### How uploaded file names change

formsflow changes characters such as spaces and brackets in file names. For example, `My Policy (2024).pdf` becomes `My_Policy_2024.pdf`. People filling in the form see this name when the assistant cites the document. To show a clearer name, [rename the document](./manage-context-documents.md).

### If an upload fails

A failed upload shows **Upload error** on the document's row. The usual reasons are:

- The file is larger than 10 MB.
- The file is empty.
- The file type isn't PDF, DOCX, PPTX, XLSX, CSV or TXT.
- The file is scanned pages. The assistant can't read text in images.
- The document has more than about 35,000 words of text.

Some failed rows show **Try again**. Retrying helps only when the upload didn't reach formsflow, for example because of a connection problem. A file that's too large, empty or the wrong type fails the same way each time. A document that was rejected after processing, because it's scanned or too long, is deleted and can't be retried.

To fix it, upload a file that meets these limits: a smaller file, a supported type, a version with selectable text, or a shorter document.

## Let people download cited documents

When the assistant answers, it can list the documents it found for the question, and people can open them. This is on by default.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **Context Documents**, select or clear **Allow Submitter to download documents**.
3. Select the form's **Save** button.

With this option cleared, people see no sources under the assistant's answers.

## Things to know

- Context text and the AI settings are shared by every version of the form.
- The assistant cites only uploaded documents. It never lists context text as a source.

## Next step

[Rename, delete or download context documents](./manage-context-documents.md).
