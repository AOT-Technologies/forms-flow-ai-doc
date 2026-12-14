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

People filling in a form often get stuck on a question. They don't know what a field means, which rule applies to them, or where the guidance is, so they stop to search a policy document or contact someone. In formsflow.ai, you can add an AI assistant to a form. People ask it about the form while they fill it in, and it answers from the fields and the information you choose. They get an answer without leaving the form, then submit it to start the form's workflow as usual.

## How it works

### How the assistant appears on a form

When a form has AI assistance turned on, the assistant opens on the form for signed-in people each time the page loads. It shows a welcome message, a reminder that it's AI and can make mistakes, a **Privacy Policy** toggle with your organization's privacy notice, and an **I understand** button. When it's closed, it becomes a **Need help?** button.

The assistant explains. It doesn't fill in the form.

### What the assistant answers from

- The form's fields: for each field people can fill in, the assistant knows its label, type, description and the validation rules that are set. For select, radio and select boxes fields, it also knows the fixed options. It doesn't know options that the form loads from a web address.
- Context text: written guidance that the form designer adds to the form.
- Context documents: files the form designer uploads, such as a policy, a guide or a fee table. They can be PDF, DOCX, PPTX, XLSX, CSV or TXT files.

The context text and documents are the form's knowledge base. The assistant doesn't open web addresses: a link in the context text stays as plain text.

### Chat with the assistant

Chat is a separate setting on each form, and it's off by default. With chat on, people type questions and can ask follow-up questions. The assistant uses up to the last 5 questions and answers to understand them. With chat off, the assistant shows its welcome message, disclaimer and privacy notice, with no question box.

### Documents listed under an answer

Under an answer, the assistant can list uploaded documents that relate to the question, and people can open them. This happens only when the form allows people to download documents. Context text is never listed.

### How conversations are kept

The conversation is kept for each person and each version of the form. If the person reloads the page in the same browser, it comes back. A draft of the same form version shows the same conversation.

### What formsflow sends to the AI model provider

- When a form designer saves context text or uploads a document, its text is sent to the AI model provider to be indexed.
- When someone asks a question, formsflow sends the question, the recent conversation, details of the form's fields, and the passages from the context text and documents that best match the question. The context text isn't sent whole.

Your organization's privacy notice tells people how this information is used and stored.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Organization administrator | Turns AI assistance on for the organization and sets the privacy notice | **Manage › Organization (Billing)** |
| Form designer | Turns the assistant on for a form, sets its chat and download options, name and welcome message, and adds context text and documents | **Design › Manage forms & flows you create and that are shared with you** |
| Anyone who views forms in Build | Downloads a form's context documents from its **Context** tab | **Design › View forms & flows** |
| Person filling in the form | Opens the assistant, asks questions and opens the documents it lists | **Submit › Manage submissions (create, save drafts, resubmit)** |

A person can do an action if any of their roles grants the permission.

## What you need

- The AI assistant service. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- AI assistance turned on for your organization.
- A form that has been saved at least once and is unpublished while you set it up. People use the assistant once the form is published.
- Signed-in users. People who open a public form link without signing in don't get the assistant.

## Known limits

- The assistant isn't available on bundled forms, and it doesn't appear in the form preview.
- A form's AI settings, context text and documents are shared by every version of the form.
- You can't change a form's AI settings or documents while the form is published. Unpublish it first.
- Context text can be up to 20,000 characters.
- Each document can be up to 10 MB and about 35,000 words of text. Scanned pages can't be read.
- People can't clear their conversation history.

## Next steps

- [Turn on AI assistance for your organization](./turn-on-ai-assistance-for-your-organization.md)
- [Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md)
- [Give the assistant information about your form](./add-context-for-the-assistant.md)
- [Rename, delete or download context documents](./manage-context-documents.md)
- [Get help from the AI assistant while you fill in a form](./get-help-from-the-ai-assistant.md)
