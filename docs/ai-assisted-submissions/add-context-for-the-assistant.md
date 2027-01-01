---
title: Give the assistant information about your form
sidebar_label: Give the assistant information about your form
sidebar_position: 30
description: Add context text and documents for the form's AI assistant to answer from, and choose whether people can download the documents.
actions: [ai-submissions.form-download-toggle, ai-submissions.edit-context-text, ai-submissions.upload-document]
---

# Give the assistant information about your form

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

The formsflow.ai AI assistant already knows your form's fields. Give it your guidance and documents too, and it can answer the questions people would otherwise bring to you, such as who's eligible or what to attach.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- [The AI assistant turned on for the form](./turn-on-the-ai-assistant-for-a-form.md)
- The form has been saved at least once, and it's unpublished. You can't change context text or upload documents while the form is published. Unpublish it first.

## Let people download the documents

Under an answer, the assistant can list the uploaded documents it found for the question, for people to open. This is on by default. Decide before you upload anything people shouldn't have a copy of.

1. Go to **Build › Forms ›** *your form* **› Form › Context › Context Documents**.
2. Select **Allow Submitter to download documents**, or clear it to turn downloads off.
3. Select the form's **Save** button.

With downloads off, the assistant still answers from the documents, but people don't see which ones.

## Add or edit context text

Use context text for short guidance, such as eligibility rules, definitions and answers to common questions.

:::warning
- When you save, the context text is sent to the AI model provider to be indexed.
- If the form has never been saved, the text you enter is lost. Save the form first.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context › Context Text**.
2. Enter or edit the text, up to 20,000 characters. The box doesn't count them for you.
3. Select the form's **Save** button.

The assistant doesn't open links, although the box's placeholder text suggests adding them. Put the information itself in the text, or upload it as a document.

### If the context text is too long

The form saves, but the context text doesn't. A toast tells you the text is too long and to upload it as a file instead. Your text stays in the box, unsaved. Shorten it and save again, or [upload it as a document](#upload-context-documents).

## Upload context documents

Use documents for longer material that already exists, such as a policy, a guide or a fee table.

:::warning
When you upload a document, its text is sent to the AI model provider to be indexed. The document is attached to the form as soon as it's uploaded, before you select **Save**.
:::

1. Go to **Build › Forms ›** *your form* **› Form › Context › Context Documents**.
2. Select **Upload file(s)**.
3. Choose one or more files that meet these limits:
   - PDF, DOCX, PPTX, XLSX, CSV or TXT
   - up to 10 MB each
   - up to about 35,000 words each
   - text you can select, not scanned pages
4. Wait until the progress bar disappears and the document's row shows its download, edit and delete icons.
5. Select the form's **Save** button.

formsflow.ai changes spaces and brackets in file names. For example, `My Policy (2024).pdf` becomes `My_Policy_2024.pdf`. People see this name under the assistant's answers, so you may want to [give the document a clearer name](./manage-context-documents.md#give-a-context-document-an-alternative-name).

### If a document doesn't upload

The document's row shows **Upload error**, without the reason. Check the file against the limits in step 3, and check that it isn't empty.

- If the file breaks a limit: upload a version that meets it. **Try again** may appear, but it fails the same way for a file that's too large, empty or an unsupported type. A scanned or overlong document is rejected and deleted, so there's nothing to try again.
- If the file meets every limit: the problem may not be the file. Select **Try again** if it's there. If it isn't, remove the row with its **Dismiss** (X) button, upload the document again, and save the form.

## Check that it worked

- Reopen the **Context** tab. Your text is in **Context Text**, and each document is listed under **Context Documents** without an error.
- If chat is on for the form, publish the form, open it from **Submit**, and ask the assistant something that only your text or documents answer.

## Things to know

- Context text and documents are shared by every version of the form.
- Only documents are listed under answers. Context text never is.

## Next step

[Rename, delete or download context documents](./manage-context-documents.md).
