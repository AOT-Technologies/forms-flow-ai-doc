---
title: Connect an AI assistant to formsflow.ai
sidebar_label: Connect an AI assistant
sidebar_position: 10
description: Add the formsflow.ai MCP server to Claude, ChatGPT or Cursor and sign in, so your assistant can work with your forms and submissions.
actions: [mcp.connect]
---

# Connect an AI assistant to formsflow.ai

Connect your AI assistant to formsflow.ai so you can ask it to find forms, build them and read submissions for you. When you're done, the assistant is signed in to formsflow as you and can do what your roles allow.

## Before you start

- Permission: **Any signed-in user**. Each task the assistant does then needs its own permission.
- A formsflow account.
- The formsflow MCP server. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- Claude (web or desktop), ChatGPT (web or desktop) or Cursor.

The server address is:

```
https://mcp.formsflow.cloud
```

Enter it exactly as shown, with nothing after the host name.

Menu labels vary between versions of each assistant. The pattern is always the same: add the server address, then sign in to formsflow in your browser.

## Connect Claude

1. In Claude, open your profile menu and go to **Settings › Connectors**.
2. Select **Add custom connector**.
3. Enter a name, such as `formsflow`, and the server address `https://mcp.formsflow.cloud`.
4. Confirm. A browser window opens.
5. Sign in to formsflow with your usual account.
6. If you're asked to allow access, allow it. You might see more than one of these screens.

## Connect ChatGPT

You don't need a particular ChatGPT plan or setting.

1. In ChatGPT, select **Plugins** in the left-hand navigation.
2. Select **Add** (top right), then **Add Custom MCP Server**.
3. Enter a name, such as `formsflow`, and the server address `https://mcp.formsflow.cloud`.
4. Leave **Authentication** on its default OAuth setting.
5. Tick **I understand and want to continue**.
6. Choose **Create as a plugin**.
7. Confirm. A browser window opens.
8. Sign in to formsflow with your usual account.
9. If you're asked to allow access, allow it. You might see more than one of these screens.

## Connect Cursor

You can add the server from Cursor's settings or from its `mcp.json` file. Either way works.

### From Cursor's settings

1. In Cursor, go to **Settings › MCP Servers**.
2. Select **Add**.
3. Paste the server address `https://mcp.formsflow.cloud`.
4. Sign in to the formsflow server. A browser window opens.
5. Sign in to formsflow with your usual account.
6. If you're asked to allow access, allow it. You might see more than one of these screens.

### From mcp.json

1. Open Cursor's `mcp.json` file.
2. Add the formsflow server:

   ```json
   {
     "mcpServers": {
       "formsflow": {
         "url": "https://mcp.formsflow.cloud"
       }
     }
   }
   ```

3. Save the file.
4. In Cursor's MCP settings, sign in to the formsflow server. A browser window opens.
5. Sign in to formsflow with your usual account.
6. If you're asked to allow access, allow it. You might see more than one of these screens.

## Check that it worked

1. Start a new chat. The formsflow tools are available in new chats.
2. Ask the assistant to list your forms, for example: "List my forms in formsflow."

If your roles let you find forms, the assistant returns the forms you can see. See [Find, read and preview forms from an AI assistant](./find-and-preview-forms.md) for the permissions.

## Things to know

- You can make up to 30 requests a minute. Every message the assistant sends to formsflow counts, not only each task, and signing in counts too. Over the limit, requests are refused for up to a minute. Wait a minute, then ask again.
- When your session ends, you're signed out. A restart or update of the MCP server can also sign everyone out. Connect again from your assistant's settings.
- The assistant can only do what your formsflow roles allow. Each task checks your permissions before it runs, and formsflow checks them again.
- The MCP server records your IP address for each request, and your username and organization for each action the assistant takes.
- Inline form previews need an assistant that supports MCP Apps. Other assistants show the form as text, with a share link when the form has one.

## Next step

[Find, read and preview forms from an AI assistant](./find-and-preview-forms.md)
