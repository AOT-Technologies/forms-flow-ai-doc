---
title: Get help from the AI assistant while you fill in a form
sidebar_label: Get help from the AI assistant
sidebar_position: 50
description: Open a form's AI assistant, ask it questions about the form, open the documents it cites, and pick up the conversation after a reload.
actions: [ai-submissions.open-assistant, ai-submissions.ask-question, ai-submissions.view-sources, ai-submissions.resume-conversation]
---

# Get help from the AI assistant while you fill in a form

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Some forms in formsflow.ai have an AI assistant that answers questions about the form while you fill it in. You can ask what a field means or which rule applies to you, without leaving the form. The assistant explains. It doesn't fill in the form for you.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You must be signed in. If you open a public form link without signing in, the assistant doesn't appear.
- The form must be published, with its AI assistant turned on by the form designer.

## Open the assistant

1. Go to **Submit** and open the form, or open a draft of a form to keep editing it.
2. The assistant opens in the bottom-right corner of the page. It shows the form's welcome message and a reminder such as "Form Assistant is AI and can make mistakes."
3. To read how your information is used, select **Privacy Policy**.
4. Select **I understand**.

The assistant opens each time the page loads. When you minimize it, only its title bar stays on screen. When you close it, it becomes a **Need help?** button. Select **Need help?** to open it again. On a narrow screen, such as a phone, the assistant opens as a panel at the bottom of the screen.

If the form doesn't allow chat, **I understand** closes the assistant, and there's no question box.

## Ask a question

You can ask questions when the form allows chat.

1. In the **Ask a question...** box, type your question. To ask about a field, name it, for example "What counts as proof of address?"
2. Send the question.
3. The assistant shows **Thinking...** while it works. The answer appears all at once.

Ask follow-up questions in the same way. The assistant remembers up to your last 5 questions and answers.

A question can be up to 4,000 characters. There's no counter. If a question is too long, a message gives the limit. Shorten the question and send it again.

## See which documents an answer drew on

Under an answer, the assistant may show **The answers I give are based on these documents.** followed by the names of documents.

1. Select a document name.
2. The document opens in a new browser tab. DOCX, XLSX, PPTX and CSV files download instead, under a generated file name rather than the document's name.

The list shows the documents the assistant found for your question. The answer may not rely on all of them. Written guidance that the form designer added isn't listed. If the form doesn't allow downloads, no documents are listed.

## Pick up a conversation after reloading the page

You don't need to do anything. If you reload the page in the same browser, your conversation comes back. If you'd already had at least one question answered, the assistant skips **I understand**.

A draft of the same version of the form shows the same conversation.

## Things to know

- The assistant can make mistakes. Check important answers against the form and its documents.
- Your conversation starts again if you use another browser, sign out, or clear your browser's site data. The earlier conversation isn't deleted: formsflow keeps it, but you can't get back to it.
- You can't clear your conversation history.
- The assistant isn't available on bundled forms.
