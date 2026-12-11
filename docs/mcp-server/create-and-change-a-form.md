---
title: Create and change a form from an AI assistant
sidebar_label: Create and change a form
sidebar_position: 30
description: Describe a form to your AI assistant to get a formsflow.ai draft with its own workflow, then change the draft by describing what you want.
actions: [mcp.create-form, mcp.update-form]
---

# Create and change a form from an AI assistant

Describe the form you need, and your assistant creates it in formsflow.ai as a draft. You then refine it by describing changes. Each new form gets a workflow, so its submissions are ready to be processed once you publish it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- An AI assistant connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- To change an existing form: the form must be a draft. Unpublish a published form first. See [Publish or unpublish a form from an AI assistant](./publish-and-unpublish-a-form.md).
- The names of the roles that should edit the form, submit it and see its submissions.

## Create a form

When the assistant creates a form, it also sets three of the form's permissions:

- **Who Can View/Edit This Form**
- **Who Can Create Submissions**
- **Who Can View Submissions**

:::warning
If you leave one of these empty while setting the others, that setting is open to everyone:

- An empty **Who Can View/Edit This Form** lets every designer view and edit the form.
- An empty **Who Can Create Submissions** lets every registered user submit it.
- An empty **Who Can View Submissions** lets every reviewer see its submissions.

Give the assistant roles for all three.
:::

1. Describe the form to the assistant, for example: "Create a customer feedback form with a name, email, 1-5 rating fields and a comment box." Say what each field captures and its type, such as text, email, dropdown or date.
2. To copy a form you already have on paper, attach a PDF or image of it and ask the assistant to recreate it, for example: "Recreate this form in formsflow."
3. Tell the assistant which roles can view and edit the form, which can submit it, and which can see its submissions. If it doesn't ask, give them anyway.
4. If the form should use a workflow your organization already has, name it, for example: "Create an expense claim form and use the Standard Approval workflow." Otherwise the form gets its own low-code workflow.
5. Check the assistant's summary of the new form.

Start with a rough version, look at it, then refine it with follow-up requests.

## Change a draft form

1. Ask the assistant to make the change, for example: "Add a phone number field to my RSVP form."
2. Check the assistant's summary of the changes.
3. Preview the form to see the result. See [Find, read and preview forms from an AI assistant](./find-and-preview-forms.md).

## Check that it worked

The form appears in the web app under **Build › Forms**, unpublished. When you ask the assistant to read or preview it, it shows your fields and changes.

## Things to know

- New forms are created as drafts. People can't submit them until they're published. Review a form before you ask to publish it.
- Your assistant designs the form itself. formsflow's AI service isn't used, and the form doesn't count against your organization's AI quota.
- Only draft forms can be changed. To change a published form, unpublish it first.
- If the form has its own low-code workflow, publish it from the web app, not from the assistant. Publishing from the assistant deploys a default workflow instead of the one built in the **Flow** tab.
- To check or change the form's permissions later, see [Control who can use a form](./control-who-can-use-a-form.md).

## Next step

[Attach a shared workflow to a form](./attach-a-shared-workflow.md)
