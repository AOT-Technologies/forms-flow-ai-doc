---
title: Attach a shared workflow to a form
sidebar_label: Attach a shared workflow
sidebar_position: 40
description: See your organization's shared workflows from your AI assistant and attach one to a formsflow.ai form instead of building a new one.
actions: [mcp.list-workflows, mcp.attach-workflow]
---

# Attach a shared workflow to a form

<span className="badge badge--secondary">Added in 8.4</span>

If your organization already has a workflow that does what you need, such as a standard approval, you can reuse it. From your AI assistant, you can see the shared workflows in formsflow.ai and attach one to a form. The web app has no option to do this.

## Before you start

- To see the shared workflows: **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**
- To attach a workflow: **Design › Manage forms & flows you create and that are shared with you**
- A connected assistant. See [Connect an AI assistant](./connect-an-ai-assistant.md).
- A form to attach the workflow to. See [Create and change a form](./create-and-change-a-form.md).

## See the shared workflows

1. Ask the assistant for the list, for example: "What workflows are available in my organization?"
2. Note the name of the workflow you want, and whether it's a draft or published.

The list shows your organization's shared BPMN subflows. You can also ask for low-code ones. Decision tables aren't listed, because they can't be a form's workflow.

## Attach a workflow to a form

:::warning
Attaching replaces the form's current workflow straight away, even if the form is published. formsflow doesn't ask you to confirm. If the form is published, [unpublish it first](./publish-and-unpublish-a-form.md#unpublish-a-form).
:::

1. Check that you have the right workflow. The assistant can also attach drafts, and workflows that belong to other forms.
2. Ask the assistant to attach it, for example: "Attach the Standard Approval workflow to my Expense Claim form."
3. Check that the reply names the right form and workflow.
4. Publish the form when it's ready. Attaching a workflow doesn't deploy it.

How you publish depends on the kind of workflow. See [Publish or unpublish a form](./publish-and-unpublish-a-form.md).

## Check that it worked

The assistant confirms that the workflow is attached and names the form.

## Things to know

- If the assistant is refused the list of workflows, you don't have **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**. Ask your administrator for it. Or ask someone who has it for the workflow's ID, and give the ID to the assistant.
- Decision tables are refused. Choose a BPMN or low-code workflow instead.
- In the web app, you can import a `.bpmn` file from **Build › Forms ›** *your form* **› Actions › Import Form**. This replaces the form's own workflow with a copy of the file.

## Next step

[Control who can use a form](./control-who-can-use-a-form.md).
