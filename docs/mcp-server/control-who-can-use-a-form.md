---
title: Control who can use a form
sidebar_label: Control who can use a form
sidebar_position: 50
description: Ask your AI assistant who can edit a formsflow.ai form, submit it and see its submissions, and change those settings safely.
actions: [mcp.view-form-permissions, mcp.set-form-permissions]
---

# Control who can use a form

Check and change who can edit a form, who can submit it and who can see its submissions in formsflow.ai. These settings decide who can start the form's workflow and who can read what people send, so check them before a form goes live.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- To see or change a form's settings, you must be on its **Who Can View/Edit This Form** setting.
- An AI assistant connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- The form you want to check. See [Find, read and preview forms from an AI assistant](./find-and-preview-forms.md).

## The three form permission settings

The assistant works with the same three settings as the web app. Each holds a list of roles.

- **Who Can View/Edit This Form**: who can view and change the form. In the web app, its options are **Only you** and **Owner and specific roles**.
- **Who Can Create Submissions**: who can submit the form.
- **Who Can View Submissions**: who can see the form's submissions.

## See who can use a form

1. Ask the assistant about the settings you want to check, for example: "Who can see the submissions for the Employee Intake form?"
2. Read the roles it lists for each setting.

If the request is refused even though you have **Design › Manage forms & flows you create and that are shared with you**, you aren't on the form's **Who Can View/Edit This Form** setting. The refusal message says you need a designer role, but a different role won't help. Ask the form's owner to add one of your roles to that setting.

## Change who can use a form

:::warning
Changes apply straight away, with no confirmation, undo or history. For each setting you change, the roles you give replace its current roles. Check the current settings first, and name at least one role for every setting you change.
:::

An empty role list doesn't mean "nobody":

- An empty **Who Can Create Submissions** lets every registered user submit the form.
- An empty **Who Can View Submissions** lets every reviewer see its submissions.
- An empty **Who Can View/Edit This Form** keeps the form owner-only, but only if it was set to **Only you** in the web app. If it was set to **Owner and specific roles**, or the form was created from an AI assistant, an empty list lets every designer view and edit the form. This applies even when the web app shows **Only you** because every role was removed from **Owner and specific roles**.

1. Ask the assistant who can use the form now, as in [See who can use a form](#see-who-can-use-a-form).
2. Tell the assistant what to change, for example: "Let reviewers see the submissions for my RSVP form."
3. To add a role to a setting, also name the roles it already has. Otherwise the roles you give replace them.
4. Check that the assistant's reply lists the roles you meant for each setting.

Settings you don't mention are left as they are.

## Check that it worked

Ask the assistant who can use the form again. Each setting you changed lists the roles you gave.

## Things to know

- One request can change one or more settings.
- The assistant can't choose the web app's **Submitter** or **Only you** options. To make a form owner-only, choose **Only you** in the form's settings in the web app.
- Changing **Who Can View Submissions** from the assistant removes the web app's **Submitter** choice from that setting. To add it back, set it in the web app.
- You can't turn on offline submissions this way.

## Next step

[Publish or unpublish a form from an AI assistant](./publish-and-unpublish-a-form.md)
