---
title: Turn on AI assistance for your organization
sidebar_label: Turn on AI assistance for your organization
sidebar_position: 10
description: Turn on AI form submission assistance for your organization and set the privacy notice people see in the assistant.
actions: [ai-submissions.org-toggle, ai-submissions.org-submitter-chat, ai-submissions.org-privacy-notice]
---

# Turn on AI assistance for your organization

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Before any form in your organization can have an AI assistant, an administrator turns AI assistance on for the organization. When you're done, form designers can add the assistant to their forms, and the people filling in those forms see your privacy notice.

## Before you start

- Permission: **Manage › Organization (Billing)**
- To see the **Manage** menu, your roles must also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. With **Manage › Organization (Billing)** alone, the menu doesn't appear.
- Your installation needs the AI assistant service set up by whoever runs it. On SaaS, it's already set up.

## Turn AI assistance on or off for the organization

:::warning
With AI assistance on, formsflow sends information to the AI model provider:

- When a form designer saves context text or uploads a document, its text is sent to be indexed.
- When someone asks the assistant a question, formsflow sends the question, the recent conversation, details of the form's fields, and the passages from the form's context text and documents that best match the question.

Check that this fits your organization's privacy rules before you turn it on.
:::

1. Go to **Manage › Organization › AI Permissions**.
2. Turn on the switch. Its label changes to **AI Form submissions assistance is ON for your organization**.
3. Select **Save**.

To turn AI assistance off, turn off the same switch and select **Save**. The label reads **AI Form submissions assistance is OFF for your organization**.

## Allow submitter chat for the organization

You can select **Allow Submitter AI chat in your organization** only when the organization switch is on.

1. Go to **Manage › Organization › AI Permissions**.
2. Select **Allow Submitter AI chat in your organization**.
3. Select **Save**.

In formsflow 8.4, this option doesn't decide whether people can chat with the assistant. Each form's own chat setting decides that. The option's only effect is to let you edit the organization's **Privacy Notice**.

## Set the organization's privacy notice

The privacy notice tells people filling in your forms how the information they give the assistant is used and stored. You can edit it when AI assistance and submitter chat are both on for the organization.

1. Go to **Manage › Organization › AI Permissions**.
2. In **Privacy Notice**, enter your notice. You can use up to 300 characters.
3. Select **Save**.

People see the notice on every form that has the assistant turned on, whether or not the form allows chat. It appears when they open the **Privacy Policy** toggle, above the **I understand** button.

If you leave the notice blank, the assistant shows this built-in text instead:

> Your questions are processed by an AI service to help you complete this form. Do not share personal or sensitive information in the chat. Conversations may be stored to improve the service.

## Check that it worked

After you select **Save**, a toast says **Update success!**, and the switch reads **AI Form submissions assistance is ON for your organization**.

If the toast says **Update failed!**, your change wasn't saved. Your edits stay on the page and **Save** stays available. Select **Save** again.

## Things to know

- Turning AI assistance on for the organization doesn't turn it on for any form. Each form stays off until its designer turns it on.
- There's no privacy notice for a single form. Every form with the assistant shows the organization's notice.

## Next step

[Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md).
