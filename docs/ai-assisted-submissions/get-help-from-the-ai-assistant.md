---
title: Get help from the AI assistant while you fill in a form
sidebar_label: Get help from the AI assistant
sidebar_position: 50
description: Open a form's AI assistant, ask it about the form, open the documents it lists, and pick up the conversation after a reload.
actions: [ai-submissions.open-assistant, ai-submissions.ask-question, ai-submissions.view-sources, ai-submissions.resume-conversation]
---

# Get help from the AI assistant while you fill in a form

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Some forms in formsflow.ai have an AI assistant that answers questions about the form while you fill it in. You can ask what a field means or which rule applies to you without leaving the form. The assistant explains. It doesn't fill in the form for you.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You must be signed in. If you open a public form link without signing in, the assistant doesn't appear.
- The form must be published, with its AI assistant turned on by the form designer ("Publish a form" and [Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md)).

## Open the assistant

1. Go to **Submit** and open the form, or open a draft of a form to keep editing it. The assistant opens by itself. It shows the form's welcome message and a reminder such as "Form Assistant is AI and can make mistakes."
2. To read how your information is used, open the **Privacy Policy** toggle.
3. Select **I understand**.

If the form allows chat, you can now ask questions. If it doesn't, **I understand** closes the assistant, and there's no question box.

The assistant opens each time the page loads. When you close it, it becomes a **Need help?** button: select it to open the assistant again. On a narrow screen, such as a phone, the assistant opens as a panel at the bottom of the screen.

If the assistant doesn't appear on a form that should have it, reload the page.

## Ask a question

You can ask questions when the form allows chat.

1. In the **Ask a question...** box, type your question. To ask about a field, name it, for example "What counts as proof of address?"
2. Select the send button. The assistant shows **Thinking...** while it works. The answer appears all at once.

Ask follow-up questions the same way. The assistant uses up to your last 5 questions and answers to understand them.

A question can be up to 4,000 characters, and there's no counter. If a question is too long, a message gives the limit. Shorten it and send it again.

### What the assistant knows about the form

The assistant knows each field's label, type, description and validation rules, and the fixed options in drop-down lists, radio buttons and checkbox groups. It doesn't know options that the form loads from elsewhere, so it can't list them for you. It also knows the guidance and documents the form designer added.

## See which documents an answer drew on

Under an answer, the assistant may show **The answers I give are based on these documents.** followed by document names.

1. Select a document name. The document opens in a new browser tab. DOCX, XLSX, PPTX and CSV files download instead, under a generated file name rather than the document's name.

The list shows the documents that relate to your question. The answer may not rely on all of them. Written guidance the form designer added is never listed. If the form doesn't allow downloads, no documents are listed.

## Pick up a conversation after reloading the page

You don't need to do anything. If you reload the page in the same browser, your conversation comes back. If at least one of your questions was answered, the assistant skips **I understand**.

A draft of the same version of the form shows the same conversation.

## Check that it worked

After you send a question, **Thinking...** appears and is replaced by the assistant's answer. After a reload, your earlier questions and answers are still there.

## Things to know

- The assistant can make mistakes. Check important answers against the form and its documents.
- Your conversation is stored on the server. It starts again if you use another browser, sign out or clear your browser's site data. The earlier conversation isn't deleted, but you can't get back to it.
- You can't clear your conversation history.
- The assistant isn't available on bundled forms.
