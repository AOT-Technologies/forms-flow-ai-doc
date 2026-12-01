---
title: Set your organization's display name and button style
sidebar_label: Set your display name and button style
sidebar_position: 10
description: Add your organization's name to the formsflow.ai sidebar, choose rounded or square buttons, check them in the preview and save them for everyone.
actions: [app-styling.open, app-styling.set-display-name, app-styling.choose-button-shape, app-styling.preview, app-styling.update]
---

# Set your organization's display name and button style

Give formsflow.ai your organization's name and choose the shape of its buttons, so the people who fill in your forms and work on your tasks know whose app they're in. When you're done, everyone sees your name in the sidebar and your button shape the next time they load a page.

## Before you start

- Permission: **Manage › App styling**
- Edition: Go, Professional or Enterprise.

## Open the Appearance settings

1. In the sidebar, select **Manage**.
2. Select the **Appearance** tab.

The sidebar shows **Manage** only to people who can also manage users, roles or dashboards. If **Manage** isn't in your sidebar, open the page by its address instead:

1. In your browser's address bar, add `/admin` to the end of your formsflow address. On an installation with several tenants, add `/tenant/your-tenant-key/admin` instead.
2. If the page doesn't open on **Appearance**, select the **Appearance** tab.

:::warning Save before you leave this tab
Your changes are kept only until you leave the page. If you move to another **Manage** tab or select something in the sidebar before you select **Update**, your changes are dropped without a prompt. Your browser asks first only when you reload, close the tab or type a new address.
:::

## Set your display name

1. In **Display name**, type your organization's name, up to 20 characters.

To show no name, leave **Display name** empty. A name made only of spaces counts as no name, and spaces at the start or end are removed when you save.

The name shows under the logo at the top of the expanded sidebar, above the menu, and in the phone menu. The sidebar shows the first 15 characters followed by "…", and people see the full name when they point at it. When you've uploaded a logo, the name is also the logo's text alternative, which screen readers announce.

The name doesn't appear on the Home page, the account page, the browser tab's title or the login screen.

## Choose rounded or square buttons

1. Under **Buttons**, select **Rounded** or **Square**.

**Rounded** is the default. **Square** buttons have slightly rounded corners.

The shape applies to the app's own buttons throughout formsflow, such as **Update** and **Cancel**. It doesn't change:

- buttons that show only an icon
- buttons inside forms: published forms, drafts and submissions use the button shape set in **Manage › Style**
- buttons on the form builder's canvas

## Check your changes in the preview

The preview panel on the right of the page is a small live copy of your own Home page and menu. It shows your display name, logo and button shape as you change them, before anything is saved. Its sidebar opens expanded so you can see the logo and name.

The preview is for viewing only: you can't select or move around in it.

If the preview can't load, or hasn't loaded after 20 seconds, it shows the message "Preview unavailable. Reopen this tab to try again." To try again, leave **Appearance** and come back to it: move to another **Manage** tab and back, or reload the page. Leaving the tab or reloading drops changes you haven't saved, so select **Update** first if you want to keep them.

## Save your changes

:::warning Changes apply to everyone
**Update** saves your changes for your whole organization straight away, with no confirmation. Other users see them the next time they load a page.
:::

1. Select **Update**.

**Update** is unavailable until you change something, and while a save is in progress.

## Check that it worked

- A toast shows "Appearance updated successfully".
- Your own page updates without reloading. Expand the sidebar to see your display name under the logo.
- Your saved values stay in **Display name** and **Buttons**, and **Update** is unavailable again until your next change.

If the save fails, a message appears over the preview for 5 seconds, starting with "Error:". It shows either the reason the server gave, or "Appearance could not be saved. Your previous settings are unchanged."

Your previous settings stay in place and your edits stay on the page, so you can select **Update** again. If you were also saving a new logo, see [Add or remove your organization's logo](./add-or-remove-your-logo.md#if-your-logo-isnt-accepted).

## Things to know

- The preview shows your edits to you only. Nobody else sees them until you select **Update**.
- If you change the appearance through the REST API, send the display name and button shape in the same request: `PUT /branding` resets any text field you leave out.

## Next step

[Add or remove your organization's logo](./add-or-remove-your-logo.md)
