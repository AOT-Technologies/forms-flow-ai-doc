---
title: Turn on the AI assistant for a form
sidebar_label: Turn on the assistant for a form
sidebar_position: 30
description: Add an AI assistant to a form, choose whether submitters can chat with it, and set its name and welcome text.
actions: [ai-submissions.form-toggle, ai-submissions.form-chat-toggle, ai-submissions.set-assistant-settings]
---

# Turn on the AI assistant for a form

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, you can put an AI assistant beside a form so submitters get answers while they fill it in, instead of guessing or giving up. When you're done, the form has its assistant turned on, you've decided whether submitters can chat with it, and it greets them with your name and welcome text.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, made with **Create a form or flow from scratch using Form Builder**, **Create a new form instantly with AI from a prompt, link or image** or **Upload an existing form**, and saved at least once.
- The form isn't published. On a published form, these settings are read-only.
- On a multi-tenant installation, AI assistance is on for your organization. See [Turn on AI assistance for your organization](./turn-on-ai-for-your-organization.md).
- Edition: Go, Professional or Enterprise

## Turn AI assistance on for the form

:::warning
On a form that has never been saved, the AI settings aren't saved with its first save. Save the form once before you change anything on the **Context** tab.
:::

1. Go to **Build › Forms** and open your form.
2. Select the **Form** tab, then **Context**.
3. Turn on the switch. Its label changes to **AI form submissions assistance is ON for this form**.
4. Select **Save**.

The **Context Text**, **Context Documents** and **AI Settings** sections stay dimmed until the switch is on.

## Let submitters chat with the assistant

Chat is off by default.

1. On the **Context** tab, in **AI Settings**, select **Allow Submitter AI chat on this form**.
2. Select **Save**.

With chat off, submitters see the welcome text, the notice that the assistant is AI, the **Privacy Policy** toggle and an **I understand** button, which closes the assistant. There's no box for typing a question.

## Set the assistant's name and welcome text

1. On the **Context** tab, in **AI Settings**, enter an **Assistant Name**. The default is "Form Assistant". You can use up to 100 characters.
2. In **Assistant Welcome Text**, enter what submitters read first when the assistant opens. The default is "Hi! I can help you understand how to fill this form."
3. Select **Save**.

Submitters see the name in the assistant's title and in its notice, for example "Form Assistant is AI and can make mistakes."

## Check that it worked

- The **Context** tab shows **AI form submissions assistance is ON for this form**, and the sections below it are no longer dimmed.
- After you publish the form, a signed-in submitter who opens it under **Submit** sees the assistant with your welcome text. The assistant doesn't appear in the form preview.

## Things to know

- AI assistance is off for every form until you turn it on.
- These settings are saved when you save the form. Every version of the form shares them: they aren't versioned with the form.
- On a published form, the **Context** tab looks the same but can't be changed, and **Save** is unavailable. Unpublish the form, make your changes, save, and publish it again.
- Turning the form's AI assistance off also turns chat off.
- There's no privacy text or policy link for a single form. Submitters see your organization's privacy notice, or the assistant's built-in privacy text if there isn't one.
- If the tab says "AI forms submission assistance is not available for your organization. Please contact your Admin to request access.", ask an organization administrator to turn AI assistance on.

## Next step

[Give the assistant knowledge about your form](./add-knowledge-to-a-form.md)
