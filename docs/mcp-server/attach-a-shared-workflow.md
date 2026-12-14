---
title: Attach a shared workflow to a form
sidebar_label: Attach a shared workflow
sidebar_position: 40
description: Ask your AI assistant to list your organization's shared formsflow.ai workflows and attach one to a form, instead of building a workflow for each form.
actions: [mcp.list-workflows, mcp.attach-workflow]
---

# Attach a shared workflow to a form

Reuse a workflow your organization already has instead of building one for each form. When you're done, the form uses the shared workflow in formsflow.ai.

## Before you start

- To list shared workflows: **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**
- To attach a workflow: **Design › Manage forms & flows you create and that are shared with you**
- An AI assistant connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- A form to attach the workflow to. See [Create and change a form from an AI assistant](./create-and-change-a-form.md).

## Browse shared workflows

1. Ask the assistant for your organization's shared workflows, for example: "What workflows are available in my organization?"
2. Look through the list. It includes draft and published workflows.

The list shows your organization's shared BPMN subflows and can also show low-code ones. Decision tables aren't listed, because they can't be a form's workflow.

If the assistant reports "You need the 'manage_advance_workflows' role to list workflows.", you don't have **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**. Ask your administrator for a role that has it, or ask someone who has it which workflow to use.

## Attach a workflow to a form

:::warning
Attaching replaces the form's current workflow straight away, with no confirmation. This happens even when the form is published.
:::

1. Ask the assistant to attach the workflow, for example: "Attach the Standard Approval workflow to my Expense Claim form."
2. Check that the assistant's reply names the form and the workflow you meant.

## Check that it worked

The assistant confirms that the form now uses the workflow you named.

## Things to know

- Attaching doesn't deploy the workflow.
- The assistant can attach any BPMN or low-code workflow by its key, including drafts and workflows that belong to other forms. Make sure you name the one you mean.
- Decision tables can't be attached.
- The web app has no option to reuse an existing workflow. There, you can instead import a .bpmn file from **Build › Forms ›** *your form* **› Actions › Import Form**. This replaces the form's own workflow with a copy of the file.

## Next step

[Control who can use a form](./control-who-can-use-a-form.md)
