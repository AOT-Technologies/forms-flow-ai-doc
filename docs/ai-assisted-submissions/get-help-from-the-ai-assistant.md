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

Some forms in formsflow.ai have an AI assistant. Ask it what a question means or what you need to provide, and get an answer without leaving the form. The assistant explains the form, but you fill it in yourself.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You're signed in. The assistant doesn't appear if you open a public form link without signing in.
- The form is published, and its designer has [turned on the assistant](./turn-on-the-ai-assistant-for-a-form.md). Bundled forms don't have it.

## Open the assistant

1. From **Submit**, open the form or a draft of it. The assistant opens by itself.
2. To read how what you type is used, select **Privacy Policy**.
3. Select **I understand**.

If the form allows chat, a question box appears. If it doesn't, the assistant closes.

A closed assistant becomes a **Need help?** button. Select it to open the assistant again. On a narrow screen, the assistant opens from the bottom of the screen.

If you expected the assistant and it isn't there, reload the page.

## Ask a question

:::warning
Your question and the recent conversation are sent to an AI model provider, and the conversation is stored. You can't clear it afterwards, so leave out personal or sensitive information.
:::

1. In **Ask a question...**, type your question. To ask about a field, use its name, because the assistant can't tell which field you're on.
2. Select the send button. The assistant shows **Thinking...**, then the whole answer at once.
3. To ask a follow-up question, type it in the same box. The assistant takes up to your last 5 questions and answers into account.

The assistant can make mistakes. Check anything important before you submit the form.

### What the assistant knows

The assistant knows the form's fields: their labels, types, descriptions and rules, and most lists of choices.

Some lists are loaded from another source, and it can't see the choices in those. It also knows any context text and documents the form's designer added.

### If your question is too long

A question can be up to 4,000 characters, and the box doesn't count them. If yours is longer, a message gives the limit. Ask again with a shorter question, or split it into several.

## See which documents an answer drew on

If the form lets you download documents, an answer can have a list under it, labelled **The answers I give are based on these documents.**

1. Under the answer, select a document's name. It opens in a new browser tab.

Word, Excel, PowerPoint and CSV files download instead. The downloaded file has a generated name, not the name you selected, so look for the newest file in your downloads.

The list shows the documents the assistant found for your question. The answer may not rely on all of them. It can also draw on the designer's context text, which is never listed.

## Pick up a conversation after reloading the page

1. Reload the page, or come back to the form later in the same browser without signing out. Your earlier questions and answers appear by themselves.

If at least one of your questions was answered, you don't have to select **I understand** again. A draft of the same version of the form shows the same conversation.

You start a new conversation if you use another browser, sign out or clear your browser's site data. You can't get back to the earlier one, but it's still stored on the server.

## Check that it worked

The assistant's answer appears under your question. After a reload, both are still there.

## Next step

Finish the form and submit it as usual. The assistant doesn't submit it for you.
