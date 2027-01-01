---
title: Set your display name and button shape
sidebar_label: Set your name and button shape
sidebar_position: 10
description: Show your organization's name in the app's sidebar, choose rounded or square buttons, and check both in the preview before you save.
actions: [app-styling.open, app-styling.set-display-name, app-styling.choose-button-shape, app-styling.preview, app-styling.update]
---

# Set your display name and button shape

<span className="badge badge--secondary">Added in 8.4</span>

When you're done, the formsflow.ai sidebar shows your organization's display name, and the app's buttons have the shape you chose. Everyone in your organization gets the same appearance.

## Before you start

- Permission: **Manage › App styling**
- To see the **Manage** menu, you also need **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If the menu is missing, ask an administrator to check your role's permissions.

## Open the Appearance settings

:::warning
Changes aren't saved until you select **Update**. If you switch to another **Manage** tab or sidebar item first, your changes are lost and formsflow doesn't ask you to confirm.
:::

1. Go to **Manage › Appearance**.

The settings are on the left and the preview is on the right. **Manage › Style** is a different tab: it styles forms, not the app.

## Set your organization's display name

1. In **Manage › Appearance**, go to **Display name**.
2. Enter a display name of up to 20 characters. To show no display name, leave the box empty.

For a display name longer than 15 characters, the sidebar shows the first 15, then "…". People can see the full display name in a tooltip.

## Choose rounded or square buttons

1. In **Manage › Appearance**, go to **Buttons**.
2. Select **Rounded** or **Square**. **Rounded** is the default. **Square** has slightly rounded corners.

This changes the app's own buttons, except icon-only buttons. It doesn't change buttons inside forms. Published forms, drafts and submissions use the button shape from **Manage › Style**.

## Preview your changes

1. In **Manage › Appearance**, look at the panel on the right. It shows a smaller copy of your own Home page and menu, with your unsaved display name, button shape and logo.
2. Change the settings until the preview looks right. It updates as you edit.

The preview is view only: you can't click or navigate in it.

If it doesn't load within 20 seconds, you see "Preview unavailable. Reopen this tab to try again." Reopening the **Appearance** tab loses unsaved changes, so save the ones you want to keep first.

## Save your changes

:::warning
**Update** applies your changes for everyone in your organization. There's no confirmation step.
:::

1. Select **Update**. The button is available only when you've changed something.

## Check that it worked

- A toast says "Appearance updated successfully".
- The app's buttons have the new shape, without a reload.
- Your organization's display name is under the logo when you expand the sidebar.

Other people see the change the next time they load a page.

## If the changes don't save

An alert starting with "Error:" appears over the preview for 5 seconds. It gives the reason, or says "Appearance could not be saved. Your previous settings are unchanged." Your edits stay on the page, so you can correct them or select **Update** again.

## Things to know

- Spaces at the start and end of the display name are removed. A display name made only of spaces counts as no display name.
- The display name appears in the expanded sidebar and the mobile menu. It isn't on the Home page, the account page, the page title or the login screen.
- If you've uploaded a logo, the display name is also its alternative text, which screen readers read out.
- If you reload the page, close the browser tab or type a new address with unsaved changes, your browser asks you to confirm first.

## Next step

[Add or change your logo](./add-or-change-your-logo.md).
