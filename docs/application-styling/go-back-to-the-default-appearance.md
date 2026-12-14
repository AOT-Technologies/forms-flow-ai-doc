---
title: Go back to the default appearance
sidebar_label: Go back to the default appearance
sidebar_position: 30
description: Reset formsflow.ai to its default appearance, with no display name, rounded buttons and the formsflow logo.
actions: [app-styling.restore-default]
---

# Go back to the default appearance

<span className="badge badge--secondary">Added in 8.4</span>

Reset formsflow.ai to how it looked before you styled it, in one step. Use it to start your branding again or to remove it. When you're done, the app has no display name, uses rounded buttons and shows the formsflow logo.

## Before you start

- Permission: **Manage › App styling**
- The **Manage** menu. It shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- A saved appearance that isn't the default: a display name, **Square** buttons or a logo. Until one of these is saved, **Restore to Default** is disabled. See [Set your organization's name and button shape](./set-your-name-and-button-shape.md) and [Add or change your organization's logo](./add-or-change-your-logo.md).
- A copy of your logo file, if you might want it again. Restoring deletes the uploaded logo for good.

## Restore the default appearance

1. Go to **Manage › Appearance**.
2. Select **Restore to Default**. A dialog titled **Restore to Default** asks "Are you sure you want to restore to default state?"

:::warning
Restoring resets everything at once, for everyone in your organization: the display name is cleared, buttons go back to **Rounded**, and the uploaded logo is deleted for good. You can't undo it.
:::

3. Select **Yes, Restore to default**. To keep your current appearance, select **Cancel**.

Restoring doesn't change **Manage › Style**, so forms keep their styling.

## Check that it worked

On **Manage › Appearance**, **Display name** is empty, **Rounded** is selected and the logo upload area is empty. In the expanded sidebar, the formsflow logo shows with no name under it.

If an alert that starts with "Error:" says "Appearance could not be restored. Please try again.", your appearance hasn't changed. Select **Restore to Default** again.

## Things to know

- Other people see the default appearance the next time they load a page.
- To set a new logo after restoring, upload it and select **Update**. See [Add or change your organization's logo](./add-or-change-your-logo.md).

## Next step

[Find your organization's logo and name in the app](./find-your-logo-and-name.md).
