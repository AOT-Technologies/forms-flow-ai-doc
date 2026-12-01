---
title: AI-assisted submissions
sidebar_label: Overview
sidebar_position: 1
description: How the AI assistant answers submitters' questions while they fill in a form, who sets it up, what it needs, and its limits.
actions: []
---

# AI-assisted submissions

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

People filling in a form often stop to ask what a question means or which rules apply to them. Some give up, and some guess. A wrong guess comes back as rework once the submission reaches its workflow.

With AI-assisted submissions in formsflow.ai, a form designer gives a form its own knowledge: guidance text and reference documents. An AI assistant then appears beside the form and answers the submitter's questions from that knowledge, so more submissions arrive complete and correct before the workflow picks them up.

The assistant answers questions. It doesn't fill in the form. The submitter still submits the form, and the form's workflow starts as usual.

## How it works

- AI assistant service: a separate service answers questions and reads the documents designers upload. On SaaS it's provided for you. On a self-hosted installation, your administrator deploys and connects it.
- Organization AI switch: on a multi-tenant installation, an organization administrator turns AI assistance on for the whole organization. Until then, designers can't turn it on for a form.
- Form AI settings: each form has its own AI settings on its **Context** tab. AI assistance is off for every form until a designer turns it on. The settings are saved with the form and shared by every version of the form.
- Knowledge base: the assistant answers from the form's own fields, the form's context text and the documents uploaded to the form.
- Multi-turn chat: when a form allows chat, submitters type questions and the assistant answers. It keeps the last few questions and answers in mind for follow-ups. When a form doesn't allow chat, submitters see only the welcome text and notices.
- Citations: when a form allows document downloads, chips under each answer list the uploaded documents the assistant looked up. Submitters select a chip to open the document.
- Disclaimer and privacy notice: the assistant tells submitters it's AI and can make mistakes. It shows a privacy notice (the organization's own, or a built-in one) and asks them to select **I understand** before they start.
- Sessions: each conversation is stored on the formsflow server, for that submitter and that version of the form. Reloading the page in the same browser picks it up where it left off.

## Who does what

| Role | What they do | Permission |
| --- | --- | --- |
| Self-hosted administrator | Deploys and connects the AI assistant service | Server access to your installation |
| Organization administrator | Turns AI assistance on for the organization and sets the privacy notice | **Manage › Organization (Billing)** |
| Form designer | Turns the assistant on for a form, gives it knowledge, manages its documents, and sets how it greets submitters | **Design › Manage forms & flows you create and that are shared with you** |
| Submitter | Opens the assistant on a form, asks questions and checks sources | **Submit › Manage submissions (create, save drafts, resubmit)** |

## What you need

- Edition: Go, Professional or Enterprise.
- Deployment: SaaS or self-hosted. A self-hosted installation needs the AI assistant service deployed and connected.
- A saved form: AI settings, context text and documents can only be added to a form that has been saved at least once.
- An unpublished form while you set it up: on a published form, the AI settings are read-only.
- A published form for submitters: submitters use the assistant on the published form.

## What happens to the data

Submitters' questions and recent conversation, and the form knowledge needed to answer them, are sent to an AI service. So are the context text and the text of uploaded documents, so the assistant can search them. Conversations are stored on the formsflow server.

The assistant's built-in privacy text reminds submitters not to share personal or sensitive information in the chat. An organization that sets its own privacy notice replaces that text.

## Known limits

- Only signed-in submitters get the assistant. Anonymous users on a public form link don't.
- The assistant isn't available on bundled forms, and it doesn't appear in the form preview.
- There are no help icons on individual fields. To ask about a field, the submitter names it in the chat.
- Scanned documents can't be read, because there's no text recognition (OCR).
- Only uploaded documents are cited as sources, never the context text.
- Links in the context text aren't opened. The assistant reads only the text itself.
- Submitters can't clear their conversation history.

## Next steps

- [Deploy and connect the AI assistant service](./deploy-ai-assistant-service.md) (self-hosted administrators)
- [Turn on AI assistance for your organization](./turn-on-ai-for-your-organization.md) (organization administrators)
- [Turn on the AI assistant for a form](./turn-on-ai-assistant-for-a-form.md) (form designers)
- [Give the assistant knowledge about your form](./add-knowledge-to-a-form.md) (form designers)
- [Manage a form's context documents](./manage-context-documents.md) (form designers)
- [Get help from the AI assistant while filling in a form](./get-help-from-the-assistant.md) (submitters)
- [Reference: every action and its permission](./reference.md)
