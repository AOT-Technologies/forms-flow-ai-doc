---
title: MCP server
sidebar_label: Overview
sidebar_position: 1
description: How to work with formsflow.ai forms, workflows and submissions from an AI assistant such as Claude, ChatGPT or Cursor, and what to know first.
actions: []
---

# MCP server

<span className="badge badge--secondary">Added in 8.4</span>

Building a form, checking who can use it, or finding out what people submitted usually means moving between several screens. With the formsflow.ai MCP server, you can ask for these things in words, in an AI assistant you already use, such as Claude, ChatGPT or Cursor. You describe a form and get a draft to refine, or ask about a form's submissions and get a summary to share.

## How it works

### The connection

MCP (Model Context Protocol) is a standard way for AI assistants to work with other applications. The formsflow MCP server is what your assistant connects to. You add its address to the assistant once and sign in to formsflow in your browser.

After that, you ask for what you need in a chat, and the assistant does it in formsflow.

### The assistant works with your permissions

The assistant acts as you. Your permissions are checked before each action runs, and formsflow checks them again. If your roles don't allow an action, the assistant is refused.

### Forms start as drafts

A form that the assistant creates is a draft, so nobody can submit it yet. The assistant can change draft forms only. To change a published form, you unpublish it first.

### Forms and their workflows

Each form has a workflow, which starts when someone submits the form. There are two kinds:

- Low-code workflows are built in the form editor's **Flow** tab. A form created by the assistant gets its own low-code workflow, unless you name an existing workflow.
- BPMN workflows include the shared subflows that your organization keeps for reuse. You can attach one to a form from the assistant.

The difference matters when you publish. The assistant can publish forms with BPMN workflows. Publish forms with low-code workflows from the web app: if you publish them from the assistant, formsflow runs the default workflow instead of the one you built.

### Where your data goes

- What the assistant reads from formsflow, including people's submitted answers, goes to the AI assistant you connected. That assistant's own terms and privacy settings apply to it.
- The MCP server logs your username, IP address and organization with each request. Passwords and sign-in tokens are removed from the logs.

## Who does what

| Who | What they can ask for | Permission |
| --- | --- | --- |
| Anyone with a formsflow account | Connect an assistant | Any signed-in user (each tool is gated by your own permissions) |
| Form designer | Create, change, publish and unpublish forms, attach a workflow, and see or set who can use a form | **Design › Manage forms & flows you create and that are shared with you** |
| Anyone who views forms in Build | Find, read and preview forms | **Design › View forms & flows** |
| Workflow designer | See the shared workflows to choose from | **Design › Manage advance flows (BPMNs + SubFlows + Decision Tables)** |
| Submitter or reviewer | List, read and summarize submissions | **Submit › View their own past submissions** |

You can do an action if any of your roles grants the permission.

## What you need

- An AI assistant that can connect to MCP servers. This guide has steps for Claude, ChatGPT and Cursor.
- A formsflow account.
- The MCP server. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.

## Known limits

- You can make up to 30 requests a minute. One thing you ask for can use several requests.
- Form previews show inside the chat only in assistants that support MCP Apps, an addition to MCP for showing interactive content. Others give you the form as text.
- You can't fill in or submit a form from its preview in the chat.
- Changing who can use a form, or which workflow it uses, takes effect straight away. formsflow doesn't ask you to confirm.
- You can't list submissions by date. Use the status or the submitter instead.
- A summary covers up to 200 submissions at a time.

## Next steps

- [Connect an AI assistant to formsflow.ai](./connect-an-ai-assistant.md)
- [Find, read and preview forms](./find-and-preview-forms.md)
- [Create and change a form](./create-and-change-a-form.md)
- [Attach a shared workflow to a form](./attach-a-shared-workflow.md)
- [Control who can use a form](./control-who-can-use-a-form.md)
- [Publish or unpublish a form](./publish-and-unpublish-a-form.md)
- [Review and summarize submissions](./review-and-summarize-submissions.md)
- [Example requests](./example-requests.md)
