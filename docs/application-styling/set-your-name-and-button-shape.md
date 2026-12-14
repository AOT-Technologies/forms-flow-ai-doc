---
title: Set your organization's name and button shape
sidebar_label: Set your name and button shape
sidebar_position: 10
description: Set your organization's display name and button shape in formsflow.ai, check them in the live preview, and save them for everyone.
actions: [app-styling.open, app-styling.set-display-name, app-styling.choose-button-shape, app-styling.preview, app-styling.update]
---

# Set your organization's name and button shape

<span className="badge badge--secondary">Added in 8.4</span>

Give formsflow.ai your organization's name and the button shape that suits your brand, so people know they're in your organization's app. When you're done, everyone in your organization sees the name in the sidebar and the new button shape the next time they load a page.

## Before you start

- Permission: **Manage › App styling**
- The **Manage** menu. It shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If you have **Manage › App styling** but don't see **Manage**, you can't reach Appearance. Ask whoever manages roles in your organization.

## Open the Appearance settings

1. Go to **Manage**.
2. Select the **Appearance** tab.

The settings for the display name, buttons and logo are on the page, with a live preview in the right-hand panel.

:::warning
formsflow keeps your changes only while you stay on the Appearance tab. Switching to another Manage tab or selecting a sidebar item drops unsaved changes without asking. If you reload, close the browser tab or type a new address, your browser asks you to confirm before you leave. Select **Update** before you leave.
:::

Appearance styles the formsflow app. To style forms, use **Manage › Style** instead.

## Set the display name

1. In **Manage › Appearance**, go to **Display name**.
2. Enter your organization's name, up to 20 characters.
3. Check the name in the preview.
4. Save your changes. See [Save your changes](#save-your-changes).

formsflow trims spaces at the start and end of the name. A name of only spaces counts as no name. If you leave **Display name** blank, the app shows no name.

## Choose rounded or square buttons

1. In **Manage › Appearance**, go to **Buttons**.
2. Select **Rounded** or **Square**. **Rounded** is the default. **Square** buttons have slightly rounded corners.
3. Check the buttons in the preview.
4. Save your changes. See [Save your changes](#save-your-changes).

The shape applies to the app's own buttons throughout formsflow, except icon-only buttons. It doesn't change buttons inside forms: published forms, drafts and submissions use the button shape set in **Manage › Style**.

## Check your changes in the preview

The right-hand panel on **Manage › Appearance** shows a scaled-down copy of your own Home page and menu. Your draft display name, logo and button shape appear in it as you edit, before you save. Its sidebar opens expanded, so you can see the logo and name.

The preview is view-only. You can't click or move around in it.

If the preview doesn't load within 20 seconds, the panel shows "Preview unavailable. Reopen this tab to try again." Reopen the **Appearance** tab. Leaving the tab drops unsaved changes, so save first the changes you want to keep.

## Save your changes

The **Update** button is available once you've changed something.

:::warning
**Update** saves without asking you to confirm. Everyone in your organization sees the new appearance the next time they load a page.
:::

1. In **Manage › Appearance**, select **Update**.

While the save runs, **Update** is disabled.

## Check that it worked

- A toast shows "Appearance updated successfully".
- Your own page updates without a reload. Expand the sidebar to see the display name under the logo.

If the save fails, formsflow shows an alert that starts with "Error:" and gives the reason, or the message "Appearance could not be saved. Your previous settings are unchanged." Your earlier appearance is still in place. Select **Update** to try again.

## Things to know

- The sidebar shows the first 15 characters of the display name and then "…". The full name is in a tooltip.
- The display name shows only in the expanded sidebar and the mobile menu. It doesn't appear on Home, the Account page, the page title or the login screen.
- The display name is also the logo's alternative text.
- The form builder canvas uses neither the Appearance button shape nor the **Manage › Style** one.

## Next step

[Add or change your organization's logo](./add-or-change-your-logo.md).
