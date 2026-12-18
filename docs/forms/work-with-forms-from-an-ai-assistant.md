---
title: Work with forms from an AI assistant
sidebar_label: Work with forms from an AI assistant
sidebar_position: 80
description: Ask an AI assistant connected to formsflow.ai to read a form, check its permissions, or attach an existing workflow to it.
actions: [forms.view-definition, forms.view-permissions, forms.attach-workflow]
---

# Work with forms from an AI assistant

<span className="badge badge--secondary">Added in 8.0</span>

When an AI assistant is connected to formsflow.ai through the formsflow.ai MCP connector, you can ask it about your forms and have it make changes for you. This page covers three things you can do only from an assistant: read a form's full definition, check a form's permissions, and attach an existing workflow to a form. The assistant acts with your own formsflow permissions.

## Before you start

- To read a form's definition: **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**
- To view a form's permissions or attach a workflow: **Design › Manage forms & flows you create and that are shared with you**
- To list the workflows you can attach: also **Manage advanced workflows**
- An AI assistant connected to formsflow.ai.
- A form to work with. See [Find or create a form](./find-or-create-a-form.md).

## Read a form's full definition

Ask the assistant for the form's definition, for example "Show me the fields and settings of the Leave request form".

The assistant returns the form's fields, layout and settings, including the system fields formsflow adds. In the web app, the same information is what you see when you open the form in the builder.

## View who can use a form

Ask the assistant who can work with the form, for example "Who can submit the Leave request form, and who can see its submissions?"

The assistant returns the same three settings you see under **Form Permissions** on the form's **Settings** tab: who can view and edit the form, who can create submissions, and who can view submissions. This needs **Design › Manage forms & flows you create and that are shared with you**, even though it only reads.

## Attach an existing workflow to a form

In the web app, each form has its own flow, built on its **Flow** or **BPMN** tab. From an assistant, you can instead attach one of your organization's shared workflows to a form.

:::warning
Attaching a workflow replaces the workflow the form uses straight away, even when the form is published.
:::

1. Ask the assistant which shared workflows are available.
2. Ask it to attach the one you want, for example "Attach the Expense approval workflow to the Travel request form".

## Check that it worked

Ask the assistant for the form's definition or open the form in **Build › Forms**. After attaching a workflow, the form's flow is the one you attached.

## Things to know

- Only your organization's shared workflows can be attached. Decision tables can't.
- From an assistant, you can also find forms, create a form from a description or an uploaded file, preview a form, edit it, set its permissions, and publish or unpublish it. Forms the assistant creates are saved as unpublished drafts.
- The assistant can edit only unpublished forms. Unpublish a form first. See [Publish or unpublish a form](./publish-a-form.md).
- A form preview from the assistant is shown in the chat and can't be filled in.
- Permission changes made from an assistant apply immediately, with no confirmation and no undo. Check the change before you ask for it.
- Creating forms from an assistant counts toward your daily AI limit.
