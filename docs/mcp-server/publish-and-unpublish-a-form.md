---
title: Publish or unpublish a form from an AI assistant
sidebar_label: Publish or unpublish a form
sidebar_position: 60
description: Ask your AI assistant to publish a finished formsflow.ai form so people can submit it, or unpublish it to stop new submissions while you change it.
actions: [mcp.publish-form, mcp.unpublish-form]
---

# Publish or unpublish a form from an AI assistant

Publish a finished form so people can submit it and each submission starts its workflow in formsflow.ai. Unpublish it when you need to stop new submissions, for example to change it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- An AI assistant connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- A finished form. See [Create and change a form from an AI assistant](./create-and-change-a-form.md).
- Check who can submit the form and see its submissions. See [Control who can use a form](./control-who-can-use-a-form.md).
- Know which kind of workflow the form uses: a BPMN workflow, or a low-code workflow built in the form editor's **Flow** tab. Forms the assistant created with their own workflow use a low-code workflow.

## Publish a form

:::warning
Publish from the assistant only when the form uses a BPMN workflow. For a low-code workflow, including the one a form created by the assistant gets, publishing from the assistant deploys a default workflow instead of the one built in the **Flow** tab. Publish those forms from the web app.
:::

1. Ask the assistant to publish the form, for example: "Publish the Employee Intake form."
2. Check that the assistant's reply confirms the form is published.

## Unpublish a form

:::warning
Unpublishing stops new submissions straight away. People can't submit the form until it's published again.
:::

1. Ask the assistant to unpublish the form, for example: "Unpublish the RSVP form so I can edit it."
2. Check that the assistant's reply confirms the form is unpublished.

## Check that it worked

Ask the assistant to list your forms. A form you published shows as published, and a form you unpublished shows as a draft.

## Things to know

- Unpublishing keeps the form's existing submissions and tasks.
- The assistant can change only draft forms. Unpublish a form before you ask it for changes.

## Next step

[Review and summarize submissions from an AI assistant](./review-and-summarize-submissions.md)
