---
title: Turn on AI assistance for your organization
sidebar_label: Turn on AI assistance for your organization
sidebar_position: 10
description: Let form designers add the AI assistant to their forms, and set the privacy notice people see in it.
actions: [ai-submissions.org-toggle, ai-submissions.org-submitter-chat, ai-submissions.org-privacy-notice]
---

# Turn on AI assistance for your organization

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Form designers in formsflow.ai can add an AI assistant to their forms only after an administrator turns AI assistance on for the organization. When you're done, designers can set up the assistant, and people who use it can read how your organization handles what they type.

## Before you start

- Permission: **Manage › Organization (Billing)**
- The **Manage** menu appears only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If you don't see it, ask an administrator who manages roles to add one of these.
- The AI assistant service, set up for your installation by whoever runs it. On SaaS, it's already set up.

## Turn AI assistance on or off for the organization

:::warning
With AI assistance on, text from your forms goes to the AI model provider:

- When a designer saves context text or uploads a document for a form, its text is sent to be indexed.
- When someone asks the assistant a question, formsflow.ai sends the question, the recent conversation, details of the form's fields, and the passages from the context text and documents that best match the question.

Check that this fits your organization's privacy rules before you turn it on.
:::

1. Go to **Manage › Organization › AI Permissions**.
2. Turn on the switch. Its label changes to **AI Form submissions assistance is ON for your organization**.
3. Select **Save**.

To turn it off, turn off the same switch and select **Save**. The label changes to **AI Form submissions assistance is OFF for your organization**.

## Allow submitter chat for the organization

In formsflow.ai 8.4, this setting does one thing: it lets you edit the organization's **Privacy Notice**. It doesn't turn chat on or off for people filling in forms. Each form's own chat setting does that.

1. Go to **Manage › Organization › AI Permissions**.
2. With the organization switch on, select **Allow Submitter AI chat in your organization**.
3. Select **Save**.

## Set the organization's Privacy Notice

Use the notice to tell people how what they type to the assistant is used and stored. You can edit it only when the organization switch and **Allow Submitter AI chat in your organization** are both on.

1. Go to **Manage › Organization › AI Permissions**.
2. In **Privacy Notice**, enter up to 300 characters.
3. Select **Save**.

People can read the notice on every form that has the assistant turned on, whether chat is on or off for that form. They select **Privacy Policy** in the assistant, above **I understand**, to show it.

If you leave the notice blank, people see this built-in text instead:

> Your questions are processed by an AI service to help you complete this form. Do not share personal or sensitive information in the chat. Conversations may be stored to improve the service.

## Check that it worked

A toast says **Update success!**, and the switch reads **AI Form submissions assistance is ON for your organization**.

If the toast says **Update failed!**, nothing was saved. Your edits are still on the page, so select **Save** again.

## Things to know

- Turning AI assistance on for the organization doesn't add the assistant to any form. A designer turns it on form by form.
- All forms share the organization's notice. A form can't have its own.

## Next step

[Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md), or ask your form designers to.
