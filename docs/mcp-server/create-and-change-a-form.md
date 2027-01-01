---
title: Create and change a form from an AI assistant
sidebar_label: Create and change a form
sidebar_position: 30
description: Describe a form to your AI assistant to get a formsflow.ai draft, then refine it by asking for changes.
actions: [mcp.create-form, mcp.update-form]
---

# Create and change a form from an AI assistant

<span className="badge badge--secondary">Added in 8.4</span>

Describe the form you need and the assistant creates it in formsflow.ai as a draft. You then refine it by asking for changes, and nobody can submit it until it's published.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A connected assistant. See [Connect an AI assistant](./connect-an-ai-assistant.md).
- The names of the roles that should view and edit the form, submit it, and see its submissions.

## Create a form

:::warning
When the assistant creates the form, it also sets who can use it. Name the roles for all three settings: who can view and edit the form, who can submit it, and who can see its submissions. If the assistant doesn't ask, tell it. A setting left empty can give access to people you didn't intend.
:::

1. Describe the form. Say what each field captures and its type, such as text, email, dropdown or date. For example: "Create a customer feedback form with a name, email, 1-5 rating fields and a comment box."
2. Name the roles for the three settings.
3. Look at the result. If the assistant doesn't show the form, ask for a preview.

The form gets its own low-code workflow, which starts when someone submits the form.

### Create a form with several pages

1. Ask for a multi-page form and say what it collects, for example: "Build a multi-page event registration form to collect attendee details and session choices."
2. Name the roles for the three settings.

### Recreate an existing form

1. Attach a PDF or an image of the form to the chat.
2. Ask the assistant to recreate it, for example: "Recreate this form in formsflow."
3. Name the roles for the three settings.
4. Compare the draft with the original.

### Use a workflow you already have

1. Name the workflow when you ask for the form, for example: "Create an expense claim form and use the Standard Approval workflow."
2. Name the roles for the three settings.

To find a shared workflow by its name, you also need **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)**. Without it, give the assistant the workflow's ID instead. To see which shared workflows you can choose from, go to [Attach a shared workflow to a form](./attach-a-shared-workflow.md).

## Change a draft form

The assistant can change draft forms only. If the form is published, [unpublish it first](./publish-and-unpublish-a-form.md#unpublish-a-form).

1. Ask for the change and name the form, for example: "Add a phone number field to my RSVP form."
2. Ask for further changes in the same chat, for example: "Rename the 'comments' field to 'Additional feedback'."
3. Ask for a preview.
4. Check the form before you publish it.

## Check that it worked

- After you create a form, it's in **Build › Forms** in the web app with the status **Unpublished**.
- After you change a form, a new preview shows the change.

## Things to know

- You don't have to describe everything at once. Start with a rough version, look at it, then refine it with follow-up requests.
- The assistant you connected designs the form. This doesn't use formsflow's AI service or your AI quota.
- You can check or change the roles later. See [Control who can use a form](./control-who-can-use-a-form.md).

## Next step

[Attach a shared workflow to a form](./attach-a-shared-workflow.md), or go straight to [publishing the form](./publish-and-unpublish-a-form.md).
