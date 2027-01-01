---
title: Turn on the AI assistant for a form
sidebar_label: Turn on the AI assistant for a form
sidebar_position: 20
description: Add the AI assistant to a form, choose whether people can chat with it, and set its name and welcome text.
actions: [ai-submissions.form-toggle, ai-submissions.form-chat-toggle, ai-submissions.set-assistant-settings]
---

# Turn on the AI assistant for a form

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
AI-assisted submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Add the formsflow.ai AI assistant to a form so people can get help without leaving it. When you're done, the assistant has a name and a welcome text, and you've chosen whether people can ask it questions.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form that has been saved at least once: one you created, created using AI, or imported. On a form that has never been saved, the first save doesn't keep the assistant's settings.
- The form is unpublished. On a published form, you can't change anything on the **Context** tab, and **Save** is disabled. Unpublish the form first.
- [AI assistance turned on for your organization](./turn-on-ai-assistance-for-your-organization.md)

## Turn on AI assistance for the form

AI assistance is off for each form until you turn it on.

1. Go to **Build › Forms ›** *your form* **› Form › Context**.
2. Turn on the switch. Its label changes to **AI form submissions assistance is ON for this form**.
3. Select the form's **Save** button.

If there's no switch and the tab says AI assistance isn't available for your organization, ask an administrator with the **Manage › Organization (Billing)** permission to turn it on.

To turn the assistant off, turn off the same switch and save the form. This also turns off chat for the form.

## Turn submitter chat on or off for the form

With chat on, people can type questions to the assistant. It's off by default.

1. Go to **Build › Forms ›** *your form* **› Form › Context › AI Settings**.
2. Select **Allow Submitter AI chat on this form**, or clear it to turn chat off.
3. Select the form's **Save** button.

With chat off, people see the welcome text, the disclaimer, the **Privacy Policy** toggle and **I understand**, which closes the assistant. There's no question box.

## Set the assistant's name and welcome text

1. Go to **Build › Forms ›** *your form* **› Form › Context › AI Settings**.
2. In **Assistant Name**, enter a name of up to 100 characters. The default is **Form Assistant**.
3. In **Assistant Welcome Text**, enter what people read first when the assistant opens. The default is "Hi! I can help you understand how to fill this form."
4. Select the form's **Save** button.

## Check that it worked

On the **Context** tab, the switch reads **AI form submissions assistance is ON for this form**.

To see the assistant as people will, publish the form, then open it from **Submit** while signed in. The assistant opens with the name and welcome text you set. It doesn't appear in the form preview.

## Things to know

- The settings are shared by every version of the form.
- The assistant isn't available on bundled forms, or to people who open a public form link without signing in.
- A form can't have its own privacy notice. The assistant shows the [organization's Privacy Notice](./turn-on-ai-assistance-for-your-organization.md#set-the-organizations-privacy-notice).

## Next step

[Give the assistant information about your form](./add-context-for-the-assistant.md) before you publish it.
