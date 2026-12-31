---
title: Control who can use a form
sidebar_label: Control who can use a form
sidebar_position: 50
description: Check and set, from your AI assistant, which roles can edit a formsflow.ai form, submit it and see its submissions.
actions: [mcp.view-form-permissions, mcp.set-form-permissions]
---

# Control who can use a form

<span className="badge badge--secondary">Added in 8.4</span>

Each formsflow.ai form has its own settings for who can edit it, submit it and see what was submitted. You can check and change the roles in these settings from your AI assistant, so the right people have access before the form goes live.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- Access to the form: its **Who Can View/Edit This Form** setting includes you.
- A connected assistant. See [Connect an AI assistant](./connect-an-ai-assistant.md).

## The three settings

These are the same settings you see in the web app:

- **Who Can View/Edit This Form:** the people who can open and change the form.
- **Who Can Create Submissions:** the people who can fill in the form and submit it.
- **Who Can View Submissions:** the people who can see what was submitted.

## Check who can use a form

1. Ask about the form, for example: "Who can see the submissions for the Employee Intake form?"
2. To see all three settings, ask for all of the form's permissions.

## Change who can use a form

:::warning
Changes take effect straight away. formsflow doesn't ask you to confirm, and there's no undo and no history of earlier roles.

- The roles you name replace the roles already in that setting. To add a role, also name the roles that are already there.
- Name at least one role for each setting you change. If you empty **Who Can Create Submissions**, every registered user can submit the form. Emptying either of the other two settings can also change who has access in ways you don't expect.
- If **Who Can View Submissions** is set to **Submitter** in the web app, naming roles removes that choice.
:::

1. Ask the assistant which roles each setting has now.
2. Keep a note of them.
3. Ask for the change, for example: "Let reviewers see the submissions for my RSVP form." If the setting already has roles you want to keep, name them in the same request.
4. Ask the assistant for the form's permissions again.
5. Compare them with your note.

Settings you don't mention stay as they are. If a role is missing afterwards, ask again and name every role the setting should have.

## Make a form available only to you

Do this in the web app, not from the assistant.

1. If the form is published, [unpublish it first](./publish-and-unpublish-a-form.md#unpublish-a-form). You can't save the settings of a published form in the web app.
2. In the web app, open the form's settings.
3. Under **Who Can View/Edit This Form**, choose **Only you**.
4. Select **Save**.

To choose **Submitter** under **Who Can View Submissions**, use the web app's form settings too.

## Check that it worked

Ask the assistant for the form's permissions. Each setting you changed lists the roles you named. The form's settings in the web app show the same roles.

## Things to know

- If a request is refused although you have the permission above, the form's **Who Can View/Edit This Form** setting probably doesn't include you. The message can wrongly suggest that you're missing a permission. Ask the form's owner to add one of your roles to that setting.
- You can't turn on offline submissions for a form this way.

## Next step

[Publish or unpublish a form](./publish-and-unpublish-a-form.md).
