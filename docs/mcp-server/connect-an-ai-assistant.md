---
title: Connect an AI assistant to formsflow.ai
sidebar_label: Connect an AI assistant
sidebar_position: 10
description: Add the formsflow.ai MCP server to Claude or Cursor and sign in, so your assistant can work with your forms and submissions.
actions: [mcp.connect]
---

# Connect an AI assistant to formsflow.ai

Connect your AI assistant to formsflow so you can ask it to find forms, build them and read submissions for you. When you're done, the assistant is signed in to formsflow as you and can do what your roles allow.

## Before you start

- Permission: **Any signed-in user**. Each task the assistant does then needs its own permission.
- A formsflow account.
- The formsflow MCP server. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- Claude (web or desktop) or Cursor.

The server address is:

```
https://mcp.formsflow.cloud
```

Enter it exactly as shown, with nothing after the host name.

## Connect Claude

1. In Claude's settings, add a custom connector.
2. Enter a name, such as `formsflow`, and the server address `https://mcp.formsflow.cloud`.
3. Connect the new connector. A browser window opens.
4. Sign in to formsflow with your usual account.
5. If you're asked to allow access, allow it. You might see more than one of these screens.

## Connect Cursor

1. In Cursor, open its MCP settings file, `mcp.json`.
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

Ask the assistant: "List my formsflow forms." If your roles let you find forms, it returns the forms you can see. See [Find, read and preview forms from an AI assistant](./find-and-preview-forms.md) for the permissions.

## Things to know

- You can make up to 30 requests a minute. Every message the assistant sends to formsflow counts, not only each task, and signing in counts too. Over the limit, requests are refused for up to a minute. Wait a minute, then ask again.
- When your session ends, you're signed out. The MCP server restarting or being updated can also sign everyone out. Connect again from your assistant's settings.
- The assistant can only do what your formsflow roles allow. Each task checks your permissions, and formsflow checks them again.
- For each request, formsflow records your IP address. For each task the assistant does, it also records your username and organization.
- Inline form previews need an assistant that supports MCP Apps. Other assistants show the form as text.

## Next step

[Find, read and preview forms from an AI assistant](./find-and-preview-forms.md)
