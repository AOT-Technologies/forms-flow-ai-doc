---
title: AI-assisted submissions
sidebar_label: Overview
sidebar_position: 1
description: How the formsflow.ai AI assistant helps people fill in forms, what it draws on, who sets it up, and its limits.
actions: []
---

# AI-assisted submissions

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

People filling in a form often get stuck on a question: they don't know what a field means, which rule applies to them, or where the guidance is. They stop, search a policy document, or give up and call someone. In formsflow.ai, you can add an AI assistant to a form. People can then ask about the form while they fill it in, and get answers based on information you choose.

## How it works

### The assistant

When a form has AI assistance turned on, the assistant appears in the bottom-right corner of the page for signed-in people who open it. It opens each time the page loads. It shows a welcome message, a reminder that it's AI and can make mistakes, and a **Privacy Policy** button that shows the organization's privacy notice. The person selects **I understand** to continue.

The assistant answers questions. It doesn't fill in the form for anyone.

### What the assistant knows

The assistant answers from three sources:

- The form's fields: the questions the form asks.
- Context text: written guidance that the form designer adds to the form.
- Context documents: files that the form designer uploads, such as a policy, a guide or a fee table. Supported types are PDF, DOCX, PPTX, XLSX, CSV and TXT.

Together, the context text and documents are the form's knowledge base. The assistant doesn't follow links. A web address in the context text stays as plain text.

### Chat

Chat is a separate choice for each form. With chat on, the person can type questions and have a back-and-forth conversation. The assistant uses up to the last 5 exchanges to understand follow-up questions. With chat off, the assistant shows only its welcome message, disclaimer and privacy notice, with no question box.

### Sources

Under an answer, the assistant can list the uploaded documents it found for the question, and the person can open them. This happens only when the form allows people to download documents. Context text is never listed as a source.

### Conversations

The conversation is kept for each person and each version of the form. If the person reloads the page in the same browser, the conversation comes back. Opening a draft of the same form version shows the same conversation.

### What leaves formsflow

To answer, formsflow sends the person's question, the recent conversation, details of the form's fields, its context text and the matching passages from its documents to the AI model provider. Your organization's privacy notice tells people how this information is used and stored.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Organization administrator | Turns AI assistance on for the organization and sets the privacy notice | **Manage › Organization (Billing)** |
| Form designer | Turns the assistant on for a form, adds context text and documents, and chooses chat and download settings | **Design › Manage forms & flows you create and that are shared with you** |
| Form designer or reviewer | Downloads a form's context documents from the form | **Design › View forms & flows** |
| Person filling in the form | Opens the assistant, asks questions and opens sources | **Submit › Manage submissions (create, save drafts, resubmit)** |

A person can do an action if any of their roles grants the permission.

## What you need

- The AI assistant service. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- AI assistance allowed for your organization. If a form's **Context** tab says AI assistance isn't available for your organization, an organization administrator turns it on under **Manage › Organization › AI Permissions**.
- A saved, unpublished form to set up, and then a published form for people to use.
- Signed-in users. People who open a public form link without signing in don't get the assistant.

## Known limits

- The assistant isn't available on bundled forms, and it doesn't appear in the form preview.
- The form's AI settings, context text and documents are shared by every version of the form.
- You can't change a form's AI settings while the form is published. Unpublish it first.
- Scanned pages can't be read. Upload documents with selectable text.
- Each document can be up to 10 MB and about 35,000 words of text.
- People can't clear their conversation history.

## Next steps

- [Turn on AI assistance for your organization](./turn-on-ai-assistance-for-your-organization.md)
- [Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md)
- [Give the assistant information about your form](./add-context-for-the-assistant.md)
- [Rename, delete or download context documents](./manage-context-documents.md)
- [Get help from the AI assistant while you fill in a form](./get-help-from-the-ai-assistant.md)
