---
title: Turn on the AI assistant for a form
sidebar_label: Turn on the AI assistant for a form
sidebar_position: 20
description: Add the AI assistant to a form, choose whether people can chat with it, and set its name and welcome message.
actions: [ai-submissions.form-toggle, ai-submissions.form-chat-toggle, ai-submissions.set-assistant-settings]
---

# Turn on the AI assistant for a form

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Turn on the AI assistant for a form so the people filling it in can get help without leaving the page. When you're done, the form has an assistant with the name and welcome message you choose, and you've decided whether people can type questions to it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, made with "Create a new form", "Create a new form using AI" or "Import an existing form".
- The form must have been saved at least once. On a form that has never been saved, the AI settings aren't saved with the first save.
- The form must be unpublished. On a published form, the **Context** tab looks the same but can't be changed, and **Save** is disabled. Unpublish the form first.
- AI assistance turned on for your organization. See [Turn on AI assistance for your organization](./turn-on-ai-assistance-for-your-organization.md).

## Turn on AI assistance for the form

AI assistance is off for every form until you turn it on.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Turn on the switch at the top of the tab. Its label changes to **AI form submissions assistance is ON for this form**.
3. Select the form's **Save** button.

If the tab shows "AI forms submission assistance is not available for your organization. Please contact your Admin to request access.", AI assistance is off for your organization. Ask an administrator with **Manage › Organization (Billing)** to turn it on.

## Turn submitter chat on or off

Chat lets people type questions and get answers. It's off by default.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **AI Settings**, select **Allow Submitter AI chat on this form**. To turn chat off, clear it.
3. Select the form's **Save** button.

With chat off, people see the welcome message, the disclaimer, the **Privacy Policy** toggle and an **I understand** button, which closes the assistant. There's no question box.

## Set the assistant's name and welcome message

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Under **AI Settings**, in **Assistant Name**, enter a name of up to 100 characters. If you leave it as it is, the name is **Form Assistant**.
3. In **Assistant Welcome Text**, enter the first thing people read when the assistant opens. If you leave it as it is, the text is "Hi! I can help you understand how to fill this form."
4. Select the form's **Save** button.

## Check that it worked

On the **Context** tab, the switch reads **AI form submissions assistance is ON for this form**. If you allowed chat, **Allow Submitter AI chat on this form** is selected.

After you publish the form, open it from **Submit** as a signed-in user. The assistant opens with your name and welcome message. It doesn't appear in the form preview.

## Things to know

- These settings are shared by every version of the form. A change applies to all of them.
- Turning off AI assistance for the form also turns off chat.
- There's no privacy text or policy link for a single form. People see the organization's privacy notice.
- The assistant isn't available on bundled forms.

## Next step

[Give the assistant information about your form](./add-context-for-the-assistant.md).
