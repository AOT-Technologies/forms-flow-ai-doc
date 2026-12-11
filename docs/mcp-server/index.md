---
title: MCP server
sidebar_label: Overview
sidebar_position: 1
description: How the formsflow.ai MCP server lets an AI assistant find, build and publish forms and read submissions for you, within your own permissions.
actions: []
---

# MCP server

Building a form or checking on its submissions usually means switching between your AI assistant and formsflow.ai. You describe the form in one place, then build it, set its permissions and publish it in another, and come back later to read what people sent.

The formsflow MCP server connects an AI assistant, such as Claude, ChatGPT or Cursor, to your formsflow account. You ask the assistant in plain words, and it does the work in formsflow for you. It finds forms, drafts new ones, attaches workflows, sets who can use a form and publishes it. It also reads and summarizes the submissions that start the form's workflow.

## How it works

### MCP

MCP (Model Context Protocol) is an open standard that lets an AI assistant use tools from another application. The formsflow MCP server gives your assistant a set of tools, one for each thing it can do in formsflow, such as listing forms or publishing one. When you ask for something, the assistant picks the tool, and formsflow does the work.

You connect once, from your assistant's settings, and sign in to formsflow in your browser. After that, the assistant acts as you.

### Your permissions apply

The assistant can do only what your formsflow roles let you do. Each tool checks your permissions before it runs, and formsflow checks them again.

When a request is refused, the message sometimes names a role key (for example `manage_advance_workflows`) rather than the permission name you see in **Manage › Roles**. The pages in this section say which permission each task needs.

### What the assistant sees

Whatever a tool returns goes to your AI assistant. That includes form definitions and, when you read or summarize submissions, the answers in them, including hidden fields such as the submitter's name and email. Check what the assistant writes before you share it.

### Form previews in the chat

Some assistants support MCP Apps, which lets them show a form inline in the chat. In assistants that don't, you get the form as text instead, and a share link when the form has one.

### What's recorded

The MCP server records your IP address for each request, and your username and organization for each action the assistant takes. Passwords and sign-in tokens are left out of these records; other personal data isn't.

Many actions, such as permission changes, workflow attachments and summaries, also record your username and what changed. Publishing, unpublishing and changing a form are recorded only as the request. There's no separate audit log of changes made through an assistant.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Anyone with a formsflow account | Connects an AI assistant | Any signed-in user |
| Form designer | Finds, reads, previews, creates, changes, publishes and unpublishes forms; attaches workflows; views and sets who can use a form | **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**, depending on the task |
| Workflow designer | Browses the organization's shared workflows | **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)** |
| Submitter or reviewer | Finds forms, lists submissions, reads answers and summarizes a form's submissions | **Submit › View their own past submissions** |

A person can do an action if any of their roles grants the permission.

## What you need

- The formsflow MCP server. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- An AI assistant that can connect to a remote MCP server. These pages give steps for Claude (web and desktop), ChatGPT (web and desktop) and Cursor.
- A formsflow account with the permissions for the tasks you want to do.

## Known limits

- You can make up to 30 requests a minute. Every message the assistant sends to formsflow counts, not only each task, and signing in counts too. Over the limit, requests are refused for up to a minute.
- When your session ends, you're signed out. A restart or update of the MCP server can also sign you out. Connect again.
- Forms you create from an assistant start as drafts.
- Publishing from an assistant doesn't deploy a low-code workflow built in the form editor's **Flow** tab. Publish those forms from the web app.
- Filtering the list of submissions by date doesn't work in 8.4.

## Next steps

- [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md)
- [Find, read and preview forms from an AI assistant](./find-and-preview-forms.md)
- [Create and change a form from an AI assistant](./create-and-change-a-form.md)
- [Attach a shared workflow to a form](./attach-a-shared-workflow.md)
- [Control who can use a form](./control-who-can-use-a-form.md)
- [Publish or unpublish a form from an AI assistant](./publish-and-unpublish-a-form.md)
- [Review and summarize submissions from an AI assistant](./review-and-summarize-submissions.md)
- [Example requests](./example-requests.md): what you can ask for, grouped by task
