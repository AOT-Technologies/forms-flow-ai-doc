---
title: Publish or unpublish a form from an AI assistant
sidebar_label: Publish or unpublish a form
sidebar_position: 60
description: Publish a formsflow.ai form so people can submit it, know when to use the web app instead, and unpublish a form to change it.
actions: [mcp.publish-form, mcp.unpublish-form]
---

# Publish or unpublish a form from an AI assistant

<span className="badge badge--secondary">Added in 8.4</span>

Publishing a formsflow.ai form lets people submit it, and each submission starts the form's workflow. Unpublishing stops new submissions so that you can change the form. Where you publish depends on the form's workflow.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A connected assistant. See [Connect an AI assistant](./connect-an-ai-assistant.md).
- A finished draft form. See [Create and change a form](./create-and-change-a-form.md).
- The right roles on the form. See [Control who can use a form](./control-who-can-use-a-form.md).

## Choose where to publish

| The form's workflow | Where to publish |
| --- | --- |
| A BPMN workflow, such as a shared subflow you attached | The assistant or the web app |
| A low-code workflow, built in the form editor's **Flow** tab | The web app only |

A form that the assistant created has a low-code workflow, unless you chose a BPMN one for it. Publish it from the web app.

## Publish a form with a BPMN workflow

:::warning
Don't publish a form with a low-code workflow from the assistant. formsflow would run the default workflow instead of the one built in the **Flow** tab.

Publishing makes the form available for submissions, so check a preview first.
:::

1. Ask the assistant to publish the form, for example: "Publish the Employee Intake form."
2. Wait for the assistant to confirm that the form is published.

## Publish a form with a low-code workflow

1. In the web app, open your form from **Build › Forms**.
2. Select **Publish**.
3. Confirm in the dialog.

If you already published a form like this from the assistant, unpublish it, then publish it again from the web app.

## Unpublish a form

:::warning
Unpublishing stops new submissions to the form. Existing submissions and tasks are kept.
:::

1. Ask the assistant to unpublish the form, for example: "Unpublish the RSVP form so I can edit it."
2. Wait for the assistant to confirm that the form is unpublished.
3. Make your changes. See [Change a draft form](./create-and-change-a-form.md#change-a-draft-form).
4. Publish the form again when it's ready.

## Check that it worked

Open the form in **Build › Forms** in the web app. A published form has an **Unpublish** button. An unpublished form has a **Publish** button.

## Next step

[Review and summarize submissions from an AI assistant](./review-and-summarize-submissions.md).
