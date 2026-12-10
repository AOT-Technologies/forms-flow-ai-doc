---
title: Turn on AI assistance for your organization
sidebar_label: Turn on AI for your organization
sidebar_position: 20
description: Switch AI assistance on for your organization so form designers can add an AI assistant to their forms, and set the privacy notice submitters see.
actions: [ai-submissions.org-toggle, ai-submissions.org-submitter-chat, ai-submissions.org-privacy-notice]
---

# Turn on AI assistance for your organization

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, AI assistance is off for your organization until you turn it on. Once it's on, your form designers can add an AI assistant to their forms, so the people filling those forms in get answers without leaving the page. You also set the privacy notice that tells submitters how your organization handles what they type.

## Before you start

- Permission: **Manage › Organization (Billing)**
- On a self-hosted installation, the AI assistant service is deployed and connected. See [Deploy and connect the AI assistant service](./deploy-ai-assistant-service.md). On SaaS, this is done for you.
- A multi-tenant installation. On a single-tenant installation, AI assistance is already on and these settings can't be saved.
- Edition: Go, Professional or Enterprise

## Turn AI assistance on or off

1. Go to **Manage › Organization**.
2. In the **AI Permissions** section, turn on the switch. Its label changes to **AI Form submissions assistance is ON for your organization**.
3. Select **Save**.

To turn it off, turn off the same switch and select **Save**. The label reads **AI Form submissions assistance is OFF for your organization**.

## Allow submitter chat

This option is available once the organization switch is on.

1. In the **AI Permissions** section, select **Allow Submitter AI chat in your organization**.
2. Select **Save**.

In formsflow 8.4, this option doesn't change what submitters see. Whether submitters can chat follows each form's own setting, which designers set on the form. Its only effect is to make the **Privacy Notice** field editable.

## Set your organization's Privacy Notice

The **Privacy Notice** field is available when both the organization switch and **Allow Submitter AI chat in your organization** are on.

1. In the **AI Permissions** section, find **Privacy Notice**.
2. Enter text that explains how your organization uses and stores the information submitters give the assistant. You can enter up to 300 characters by default. The counter shows how many are left.
3. Select **Save**.

Submitters see your notice in the assistant on every form that has the assistant turned on, whether or not the form allows chat. It sits behind a **Privacy Policy** toggle, above the **I understand** button. If your installation allows a longer notice, submitters still see only the first 300 characters.

If you leave the notice blank, submitters see the assistant's built-in text instead: "Your questions are processed by an AI service to help you complete this form. Do not share personal or sensitive information in the chat. Conversations may be stored to improve the service."

## Check that it worked

- A toast says "Update success!".
- The switch reads **AI Form submissions assistance is ON for your organization**.
- When form designers open a form's **Context** tab, they see the form's AI assistance switch instead of a message that AI assistance isn't available.

If a toast says "Update failed!" on a single-tenant installation, that's expected: AI assistance is already on there, and the installation controls it.

## Things to know

- **Save** stays unavailable until you change something.
- If **Organization (Billing)** is your only Manage permission, the sidebar doesn't show a **Manage** link.
- The **AI Permissions** section appears only when AI assistance is enabled for your installation. If you don't see it, ask whoever runs your installation.
- On a single-tenant installation, submitters always see the built-in privacy text, because the organization's notice can't be saved.

## Next step

[Turn on the AI assistant for a form](./turn-on-ai-assistant-for-a-form.md)
