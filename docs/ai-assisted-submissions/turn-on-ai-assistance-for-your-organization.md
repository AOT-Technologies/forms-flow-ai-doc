---
title: Turn on AI assistance for your organization
sidebar_label: Turn on AI assistance for your organization
sidebar_position: 10
description: Turn on AI form submission assistance for your organization and set the privacy notice that people see in the assistant.
actions: [ai-submissions.org-toggle, ai-submissions.org-submitter-chat, ai-submissions.org-privacy-notice]
---

# Turn on AI assistance for your organization

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Before any form in your organization can have an AI assistant, an administrator turns AI assistance on for the organization. When you're done, form designers can add the assistant to their forms, and the people filling in those forms see your privacy notice.

## Before you start

- Permission: **Manage › Organization (Billing)**
- Your installation needs the AI assistant service set up by whoever runs it. On SaaS, it's already set up.

## Turn AI assistance on for the organization

:::warning
When AI assistance is on, formsflow sends information to the AI model provider each time someone asks the assistant a question: the question, the recent conversation, details of the form's fields, its context text and the matching passages from its documents. Check that this fits your organization's privacy rules before you turn it on.
:::

1. Go to **Manage › Organization › AI Permissions**.
2. Turn on the switch. Its label changes to **AI Form submissions assistance is ON for your organization**.
3. Select **Save**.

To turn AI assistance off, turn off the same switch and select **Save**. The label changes to **AI Form submissions assistance is OFF for your organization**.

## Allow submitter chat for the organization

You can select the **Allow Submitter AI chat in your organization** option once the organization switch is on.

1. Go to **Manage › Organization › AI Permissions**.
2. Select **Allow Submitter AI chat in your organization**.
3. Select **Save**.

In formsflow 8.4, this option doesn't decide whether people can chat on a form. Each form's own chat setting decides that. The option's only effect is to let you edit the organization's **Privacy Notice**.

## Set the organization's privacy notice

The privacy notice tells the people filling in your forms how the information they give the assistant is used and stored. You can edit it when AI assistance and submitter chat are both on for the organization.

1. Go to **Manage › Organization › AI Permissions**.
2. In **Privacy Notice**, enter your notice. You can use up to 300 characters.
3. Select **Save**.

People see the notice in the assistant on every form that has the assistant turned on, whether or not the form allows chat. It appears when they select **Privacy Policy**, above the **I understand** button.

If you leave the notice blank, the assistant shows this built-in text instead:

> Your questions are processed by an AI service to help you complete this form. Do not share personal or sensitive information in the chat. Conversations may be stored to improve the service.

## Check that it worked

After you select **Save**, a toast says **Update success!**, and the switch label reads **AI Form submissions assistance is ON for your organization**.

If the toast says **Update failed!**, your change wasn't saved. Select **Save** again.

## Things to know

- If your roles grant only **Manage › Organization (Billing)**, you don't see a **Manage** link in the sidebar.
- Turning AI assistance on for the organization doesn't turn it on for any form. Each form is off until its designer turns it on.
- The assistant shows only the first 300 characters of the privacy notice.

## Next step

[Turn on the AI assistant for a form](./turn-on-the-ai-assistant-for-a-form.md).
