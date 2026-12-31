---
title: Find, read and preview forms from an AI assistant
sidebar_label: Find and preview forms
sidebar_position: 20
description: Find a formsflow.ai form from your AI assistant, see its fields and settings, and preview how it looks to the people who fill it in.
actions: [mcp.list-forms, mcp.get-form, mcp.preview-form]
---

# Find, read and preview forms from an AI assistant

<span className="badge badge--secondary">Added in 8.4</span>

You can find a formsflow.ai form, check what it asks and see how it looks without leaving the chat. This helps you pick the right form before you change it, publish it or look at its submissions.

## Before you start

- To list and search forms, any one of these permissions:
  - **Design › View forms & flows**
  - **Design › Manage forms & flows you create and that are shared with you**
  - **Submit › Manage submissions (create, save drafts, resubmit)**
  - **Submit › View their own past submissions**
- To read or preview a form: **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**
- A connected assistant. See [Connect an AI assistant](./connect-an-ai-assistant.md).

## Find a form

1. Ask the assistant to list your forms. If you have one of the **Design** permissions above, you can ask for drafts only, for example: "List my draft forms in formsflow."
2. To narrow the list, ask for part of a form's name, for example: "Search my forms for anything with 'onboarding' in the name."
3. If the list is long, ask for the next page.

The list shows only the forms your roles let you see.

## See a form's fields and settings

1. Ask what the form contains, for example: "What fields are on my Customer Feedback form in formsflow?"
2. To see everything, including layout and settings, ask for the definition, for example: "Show me the full definition of the Employee Intake form in formsflow."

The assistant can then explain the form or help you plan a change to it.

## Preview a form

:::warning
The assistant may offer you a link to share even when other people can't open the form. The link always points to the form's public page, including for unpublished forms and forms that don't allow anonymous submissions. It works only for people who could open the form there. Before you share it, check that the form is published and who can submit it.
:::

1. Ask to see the form, for example: "Show me what the Customer Feedback form looks like."
2. Look through the form in the chat. You can't fill it in or submit it there.

If your assistant supports MCP Apps, an addition to MCP for showing interactive content, the form appears inside the chat. If it doesn't, you get the form as text, with a share link when the form has one.

## Check that it worked

- When you search, the assistant lists forms that match what you searched for.
- When you read a form, the assistant names its fields.
- When you preview a form, you see it in the chat or get it as text.

## Things to know

- If your only permissions from the list above are the **Submit** ones, you can list forms but not read or preview them. Ask your administrator for one of the **Design** permissions above.
- You can preview only the forms you're allowed to view or edit. If a preview is refused, ask the form's owner to add one of your roles to the form's **Who Can View/Edit This Form** setting.

## Next step

[Create and change a form from an AI assistant](./create-and-change-a-form.md).
