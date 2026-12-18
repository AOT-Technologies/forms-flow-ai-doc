---
title: Forms
sidebar_label: About forms
sidebar_position: 1
description: How forms work in formsflow.ai, who can build and publish them, and what to know before you start.
actions: []
---

# Forms

<span className="badge badge--secondary">Added in 8.0</span>

A form is how people bring work into formsflow.ai. Someone fills it in, and the submission starts the workflow attached to that form, so the right people get the right tasks. In **Build › Forms** you create the form, lay it out, decide who can use it, and publish it when it's ready.

## How forms work

### A form and its flow

Each form has its own workflow, called its flow. You build the form's layout on the **Form** tab and its flow on the **Flow** tab of the same editor. Every new form starts with a default, effectively blank flow, so there's always one in place. When someone submits the form, the flow runs.

### Draft and published

A form is either **Unpublished** or **Published**. You can see the status next to the form's name in the editor and in the **Status** column of the Forms list.

- While a form is unpublished, you can change it and save it as often as you like. Nobody can submit it.
- When you publish it, people with permission can fill it in. The form and its flow are locked: to change anything, you unpublish it first.
- Unpublishing stops new submissions. Existing submissions and their tasks stay as they are.

### Versions

formsflow.ai keeps versions of the form and its flow. The **History** tab lists them, and you can revert to an earlier version while the form is unpublished. When you save changes to a form that was published before, you choose whether to create a new version or update the current one.

### Form permissions

Each form has three sets of permissions, set on its **Settings** tab:

- **Who Can View/Edit This Form:** only you, or you and specific roles.
- **Who Can Create Submissions:** all registered users or specific roles, and optionally anonymous users too.
- **Who Can View Submissions:** the submitter only, or the submitter and specific roles.

### Form variables

Form variables are form fields you make available to the flow, so the workflow can use what people enter. You choose them on the form's **Flow › Variables › Form** tab.

## Who does what

What you can do with forms depends on two permissions. A user has a permission if any of their roles grants it.

| Permission | What it lets you do |
| --- | --- |
| **Design › View forms & flows** | Find forms, open them read-only, view their version history, export them, and copy a form's public link. |
| **Design › Manage forms & flows you create and that are shared with you** | Everything above, plus create, import, build, style, save, publish, unpublish, duplicate and delete forms, set form permissions, and revert versions. This applies to forms you created and forms shared with you. |

Users with only **Design › View forms & flows** see some buttons that don't work for them, such as **Edit with AI**, **Duplicate form** and **Unpublish** on a form's row, and they can change fields on screen that they can't save. If you need to make changes, ask an administrator for **Design › Manage forms & flows you create and that are shared with you**.

## What you need

- A formsflow.ai account with one of the permissions above.
- To create or edit forms with AI, your installation needs AI form generation set up. AI generation has a daily limit for each user.
- To work with forms from an AI assistant, the assistant needs to be connected to formsflow.ai.

## Known limits

- A published form can't be changed. Unpublish it, make your changes, save, and publish again.
- You can delete a form only if it's unpublished and has no submissions.
- In the web app, each form has its own flow. Attaching a different, existing workflow to a form is possible only from an AI assistant.
- Variables you add to the submissions list in **Analyze** are personal column layouts. They don't create form variables.

## Next steps

- [Find or create a form](./find-or-create-a-form.md)
- [Build and save a form](./build-and-save-a-form.md)
- [Set a form's details, link and permissions](./set-form-details-and-permissions.md)
- [Choose the form fields your flow can use](./manage-form-variables.md)
- [Publish or unpublish a form](./publish-a-form.md)
- [View or revert to an earlier version](./view-or-revert-form-versions.md)
- [Export, replace, duplicate or delete a form](./export-replace-duplicate-or-delete-a-form.md)
- [Work with forms from an AI assistant](./work-with-forms-from-an-ai-assistant.md)
