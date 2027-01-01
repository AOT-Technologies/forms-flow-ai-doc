---
title: AI-assisted submissions
sidebar_label: Overview
sidebar_position: 1
description: How the formsflow.ai AI assistant helps people fill in forms, what it answers from, what it sends to the AI model provider, and its limits.
actions: []
---

# AI-assisted submissions

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

People often get stuck partway through a form. They don't know what a question means, which rule applies to them, or what to attach. They stop to search for guidance, contact someone, or guess, and a wrong guess comes back later as a correction.

In formsflow.ai, you can add an AI assistant to a form. People ask it about the form while they fill it in, and it answers from the form's fields and the information you give it. They then submit the form as usual, and its workflow starts.

## How it works

1. An administrator turns AI assistance on for the organization.
2. A form designer turns it on for a form, decides whether people can chat with the assistant, and adds information for it to answer from.
3. The designer publishes the form.
4. A signed-in person opens the form, and the assistant opens with it.

### The assistant

The assistant opens each time the page with the form loads. It shows a welcome text, a reminder that it's AI and can make mistakes, a **Privacy Policy** toggle and an **I understand** button. When it's closed, it becomes a **Need help?** button.

The assistant explains the form. It doesn't fill it in.

### What the assistant answers from

- The form's fields: the label, type, description and validation rules of each field people can fill in. For select, radio and select boxes fields, it also knows the fixed options. It doesn't know options that are loaded from a web address.
- Context text: guidance the form designer writes for the assistant.
- Context documents: files the form designer uploads, such as a policy or a fee table.

The assistant doesn't open web addresses. A link in the context text is only text to it.

### Chat

Chat lets people type questions and follow-up questions. It's set for each form, and it's off by default. With chat off, the assistant shows its welcome text and privacy notice, but there's no question box.

### Documents under an answer

Under an answer, the assistant can list the uploaded documents it found for the question, and people can open them. The list appears only when the form lets people download documents. The answer doesn't necessarily rely on every document listed, and context text is never listed.

### Conversations

Each conversation is stored on the server, for one person and one version of a form. It comes back when the person reloads the page in the same browser.

### What's sent to the AI model provider

The assistant uses an AI model provider, so some information leaves formsflow.ai:

- When a designer saves context text or uploads a document, its text is sent to the provider to be indexed.
- When someone asks a question, formsflow.ai sends the question, the recent conversation, details of the form's fields, and the passages from the context text and documents that best match the question. The context text isn't sent whole at this point.

The field details are the ones listed in [What the assistant answers from](#what-the-assistant-answers-from).

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Organization administrator | Turns AI assistance on for the organization and writes its privacy notice | **Manage › Organization (Billing)** |
| Form designer | Turns the assistant on for a form, sets it up, and adds context text and documents | **Design › Manage forms & flows you create and that are shared with you** |
| Anyone who can view forms in Build | Downloads a form's context documents from its **Context** tab, while the form is unpublished and its assistant is on | **Design › View forms & flows** |
| Person filling in the form | Opens the assistant, asks questions and opens the documents it lists | **Submit › Manage submissions (create, save drafts, resubmit)** |

You can do an action if any of your roles grants its permission.

## What you need

- The AI assistant service, set up for your installation by whoever runs it. On SaaS, it's already set up.
- AI assistance turned on for your organization.
- A form that has been saved at least once, and is unpublished while you set up its assistant.
- People who sign in. Anyone who opens a public form link without signing in doesn't get the assistant.

## Known limits

- The assistant isn't available on bundled forms, and it doesn't appear in the form preview.
- You can't change a form's assistant while the form is published. Unpublish the form first.
- The assistant's settings, context text and documents are shared by every version of the form.
- Context text can be up to 20,000 characters.
- Each document can be up to 10 MB and about 35,000 words. The assistant can't read scanned pages.
- People can't clear their conversation history.

## Next steps

For administrators:

- [Turn on AI assistance for your organization](./turn-on-ai-assistance-for-your-organization.md)

For form designers:

- [Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md)
- [Give the assistant information about your form](./add-context-for-the-assistant.md)
- [Rename, delete or download context documents](./manage-context-documents.md)

For people filling in forms:

- [Get help from the AI assistant while you fill in a form](./get-help-from-the-ai-assistant.md)
