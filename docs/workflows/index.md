---
title: Workflows
sidebar_label: Overview
sidebar_position: 1
description: How workflows act on form submissions in formsflow.ai, what the no-code builder and BPMN are for, and who can build them.
actions: []
---

# Workflows

Submitting a form is usually the start of a process. Someone has to review the request, someone has to be told, and the next step often depends on the answers. Without a workflow, people pass that work along by hand, and requests wait or get lost.

In formsflow.ai, every form has a workflow. When someone submits the form, the workflow runs the steps you set up: it sends emails, creates tasks for reviewers, asks for approvals, updates values and takes different paths for different answers.

## How it works

### A workflow belongs to a form

There is no separate menu item for a form's workflow. You build it inside the form, in **Build › Forms ›** *your form* **› Flow**. The workflow is locked while the form is published, together with the rest of the form.

### The no-code builder

A form's workflow starts in the no-code builder, at **Flow › Layout**. It shows the workflow as a diagram that begins with a **Form Submitted** block.

You add blocks with the **+** buttons, and the workflow runs them in order.

There are two kinds of block:

- **Action:** does something.
- **Condition:** checks something, then sends the workflow down a **True** or a **False** branch.

### Action blocks

| Action | What it does |
| --- | --- |
| **Send email** | Sends an email you wrote in advance. It can include answers from the form. |
| **Create task** | Creates a task for everyone who can view tasks, or for specific roles. Reviewers work on it in Tasks. |
| **Set or update variables** | Changes a value, such as the submission's status, for later steps to use. |
| **Create approval flow** | Asks a reviewer for a decision, then follows an **Approved** or a **Rejected** branch. |

### Form variables

Blocks can use form variables: the answers to fields in the form, such as an amount or an email address. When a block needs one, you pick the field from a view of your form. Blocks can also use system variables, such as **Submitter Email** and **Submission Status**, which formsflow provides.

### BPMN

BPMN (Business Process Model and Notation) is a standard way to draw a process as a diagram. If you want to work in BPMN instead of blocks, you can switch a form's workflow to BPMN or import a BPMN file. A workflow that has been switched to BPMN can't go back to the no-code builder.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Form designer | Builds and changes workflows, switches them to BPMN and imports BPMN files | **Design › Manage forms & flows you create and that are shared with you** |

You can do an action if any of your roles grants its permission. Without this permission, a workflow's layout is read-only.

## What you need

- The permission in the table above.
- A form. You can create one, create one with AI, or import one.
- The form unpublished.

## Known limits

- A published form's workflow can't be changed. Unpublish the form first.
- Switching to BPMN can't be undone.
- Importing a BPMN file replaces the form's current workflow.
- Deleting a **Condition** or **Create approval flow** block also deletes every block on its branches.

## Next steps

- [Build a form's workflow](./build-a-workflow.md)
- [Send emails and update values](./send-emails-and-update-values.md)
- [Assign tasks and ask for approval](./assign-tasks-and-approvals.md)
- [Take different paths with a condition](./add-a-condition.md)
- [Delete a block](./delete-a-block.md)
- [Use BPMN for a workflow](./use-bpmn.md)
- [Workflows: reference](./reference.md)
