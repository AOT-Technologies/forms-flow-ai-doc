---
title: Get help from the AI assistant while filling in a form
sidebar_label: Get help from the assistant
sidebar_position: 60
description: Open the AI assistant on a form, ask it questions, see which documents its answers drew on, and pick up where you left off.
actions: [ai-submissions.open-assistant, ai-submissions.ask-question, ai-submissions.view-sources, ai-submissions.resume-conversation]
---

# Get help from the AI assistant while filling in a form

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

When a formsflow.ai form has an AI assistant, you can ask it what a question means or which rules apply to you, and get an answer from the material the form's owner provided. You submit with fewer doubts, and your submission is less likely to come back for corrections.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You're signed in. The assistant isn't available to anonymous users on a public form link.
- The form's designer has turned the assistant on and used **Publish** to make the form available.
- Edition: Go, Professional or Enterprise

## Open the assistant

1. Go to **Submit** and open the form. You can also open one of your drafts of a single form to keep editing it. The assistant opens by itself and shows its welcome text. On a narrow screen, it opens as a panel at the bottom of the screen.
2. Read the notice that the assistant is AI and can make mistakes, for example "Form Assistant is AI and can make mistakes."
3. To read how your questions are handled, select **Privacy Policy**.
4. Select **I understand**.

If the form allows chat, a box for your question appears. If it doesn't, **I understand** closes the assistant.

To move the assistant out of your way, close it. It collapses to a **Need help?** button: select it to open the assistant again. The assistant opens by itself again each time the page loads.

## Ask a question

You can ask questions only when the form allows chat. If no question box appears after you select **I understand**, the form's designer hasn't turned chat on.

:::warning
Your questions and your recent conversation are sent to an AI service to produce answers, and your conversation is stored. Don't share personal or sensitive information in the chat.
:::

1. In **Ask a question...**, type your question. To ask about a field, name the field in your question.
2. Send the question.
3. Wait while the assistant shows **Thinking...**. The answer appears all at once.

You can ask follow-up questions: the assistant keeps up to your last 5 questions and answers in mind, fewer if they're long.

A question can be up to 4,000 characters by default. There's no counter. If your question is too long, the assistant refuses it with a message that gives the limit: shorten it and send it again.

Answers draw on the form's fields and on the guidance and documents the form's owner added. The assistant doesn't fill in the form for you. You still complete and submit the form yourself, and submitting starts the form's process as usual.

## See which documents an answer drew on

Under an answer, the assistant may show **The answers I give are based on these documents.** and a chip for each document.

1. Select a chip. The document opens in a new browser tab. Word, Excel, PowerPoint and CSV files download instead, under a generated file name rather than the name on the chip.

The chips list the documents the assistant looked up for your question. The answer may not rely on every one of them.

## Pick up a conversation after reloading the page

There's nothing to do. Reload the page in the same browser, and the assistant shows your conversation again. If you'd already had at least one question answered, you don't need to select **I understand** again.

Your conversation is kept on the formsflow server, for you and for this version of the form. Your browser keeps only a link to it. A draft of the same form version shares the same conversation.

:::warning
Opening the form in another browser, signing out, or clearing your browser's site data starts a new conversation. You can't get the earlier conversation back in the assistant, but it stays stored on the server.
:::

## Check that it worked

- After you select **I understand**, the **Ask a question...** box appears, when the form allows chat.
- After you send a question, an answer replaces **Thinking...**.

## Things to know

- Answers can be wrong. Check anything important against the source documents or with the form's owner.
- There's no way to clear your conversation history.
- Only uploaded documents are listed as sources. Guidance the form's owner typed into the form is never listed.
- You see no source chips when the form doesn't allow document downloads.
- There are no help icons on individual fields. Name the field in the chat instead.
- The assistant isn't available on bundled forms, and it doesn't appear in the form preview.
- If the assistant doesn't appear on a form where you expect it, reload the page. If it still doesn't appear, contact the person who manages the form.
