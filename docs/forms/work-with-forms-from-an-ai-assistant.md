---
title: Work with forms from an AI assistant
sidebar_label: Work with forms from an AI assistant
sidebar_position: 80
description: Ask an AI assistant connected to formsflow.ai to read a form, check its permissions or attach an existing workflow to it.
actions: [forms.view-definition, forms.view-permissions, forms.attach-workflow]
---

# Work with forms from an AI assistant

<span className="badge badge--secondary">Added in 8.0</span>

When your AI assistant is connected to formsflow.ai through the formsflow MCP connector, you can ask it about your forms in plain words. Each request needs the same formsflow permission as the matching task in the web app. A few things, such as attaching an existing workflow to a form, are possible only this way.

## Before you start

- An AI assistant connected to formsflow through the MCP connector.
- To read a form's definition: **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**
- To view a form's permissions or attach a workflow: **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md), that you created or that is shared with you.

## Read a form's full definition

Ask the assistant to get the form, for example: "Show me the fields in the Site inspection form."

The assistant reads the form's fields, layout and settings, including system fields. In the web app, you see the same thing by opening the form in the **Builder**.

## See who can use a form

Ask the assistant to view the form's permissions, for example: "Who can fill in the Site inspection form?"

The assistant reports who can view and edit the form, who can create submissions, including whether anonymous users can, and who can view submissions. These are the same settings as **Form › Settings › Form Permissions** in the web app.

You need **Design › Manage forms & flows you create and that are shared with you** for this, even though it only reads the settings.

## Attach an existing workflow to a form

In the web app, each form has its own flow, built in the form's **Flow** tab. Through the assistant, you can instead attach one of your organization's shared workflows to a form.

:::warning
Attaching a workflow replaces the workflow the form uses straight away, even on a published form. Check the request before you send it.
:::

1. Ask the assistant which shared workflows are available. To list them, you also need **Manage advanced workflows**.
2. Ask the assistant to attach the workflow you want to the form, for example: "Attach the Inspection review workflow to the Site inspection form."

Only shared workflows can be attached. Decision tables can't.

## Other things the assistant can do

The assistant can also find forms, preview a form in the chat, set a form's permissions, and publish or unpublish a form. Each needs the same permission as in the web app. Two differences:

- A preview in the chat can't be filled in.
- Permission changes made through the assistant apply straight away, with no confirmation and no undo. Check the request before you send it.

## Check that it worked

- After you change permissions through the assistant, open **Form › Settings › Form Permissions** in the web app to confirm them.

## Things to know

- Attaching an existing workflow is possible only through the assistant. The web app has no way to do it.
- Every form created in the web app starts with a default, empty workflow, so a form always has a workflow that an attached one replaces.
