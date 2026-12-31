---
title: Connect an AI assistant to formsflow.ai
sidebar_label: Connect an AI assistant
sidebar_position: 10
description: Connect Claude, ChatGPT or Cursor to formsflow.ai, so you can work with your forms and submissions by asking for what you need.
actions: [mcp.connect]
---

# Connect an AI assistant to formsflow.ai

<span className="badge badge--secondary">Added in 8.4</span>

After you connect it, your AI assistant can work with your forms, workflows and submissions in formsflow. You add the server address to your assistant, then sign in to formsflow in your browser.

## Before you start

- Permission: any signed-in user (each tool is gated by your own permissions)
- An account with Claude, ChatGPT or Cursor.
- The MCP server. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- The server address. On SaaS, it's `https://mcp.formsflow.cloud`. Enter it exactly as shown, with nothing after it.

:::warning
Once you connect, the assistant acts in formsflow as you, with your permissions. What it reads, including people's submitted answers, goes to that AI assistant. Check that your organization allows this before you connect.
:::

Menu names can differ between versions of each assistant. The pattern is always the same: add the server address, then sign in in the browser.

## Connect Claude

These steps work in Claude on the web and on the desktop.

1. Select your profile, then go to **Settings › Connectors**.
2. Select **Add custom connector**.
3. Enter a name, such as formsflow, and the server address.
4. Confirm.
5. In the browser, sign in to formsflow.
6. If a screen asks you to allow access, allow it.
7. Start a new chat.

## Connect ChatGPT

These steps work in ChatGPT on the web and on the desktop.

1. In the left-hand navigation, select **Plugins**.
2. At the top right, select **Add › Add Custom MCP Server**.
3. Enter a name, such as formsflow, and the server address.
4. Leave **Authentication** on the default OAuth setting.
5. Tick **I understand and want to continue**.
6. Choose **Create as a plugin**.
7. Confirm.
8. In the browser, sign in to formsflow.
9. If a screen asks you to allow access, allow it.
10. Start a new chat.

## Connect Cursor

1. Go to **Settings › MCP Servers**.
2. Select **Add**.
3. Paste the server address.
4. In the browser, sign in to formsflow.
5. If a screen asks you to allow access, allow it.
6. Start a new chat.

## Check that it worked

In the new chat, ask the assistant to list your forms, for example: "List my forms in formsflow."

The assistant replies with the forms your roles let you see. If none of your roles let you list forms, this request is refused even though the connection works.

## If something goes wrong

- The assistant can't reach formsflow any more. Your session may have ended. A server restart or update can also sign everyone out. Connect again and sign in.
- Requests are refused after a lot of activity. You can make up to 30 requests a minute. Signing in counts, and so does every message the assistant sends to formsflow, so one thing you ask for can use several requests. Wait a minute, then ask again.
- An action is refused because of a permission. The message can use an internal name for the permission. Look up what you were trying to do in the [reference](./reference.md) to see which permission it needs, and ask your administrator to add it to one of your roles.

## Next step

[Find, read and preview forms from an AI assistant](./find-and-preview-forms.md).
