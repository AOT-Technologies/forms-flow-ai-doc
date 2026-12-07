---
title: Restore the default appearance
sidebar_label: Restore the default appearance
sidebar_position: 40
description: Put formsflow.ai back to its default appearance in one step, with no display name, rounded buttons and the formsflow.ai logo.
actions: [app-styling.restore-default]
---

# Restore the default appearance

Start again from the formsflow.ai defaults when your organization's branding changes or you no longer want it. One step clears the display name, sets the buttons back to rounded and deletes your uploaded logo, for everyone in your organization.

## Before you start

- Permission: **Manage › App styling**
- A saved change to the appearance: a display name, square buttons or an uploaded logo. Until one of these is saved, **Restore to Default** is unavailable.
- A copy of your logo file, if you might want it back. Restoring the defaults deletes the uploaded logo, and formsflow keeps no copy.

## Restore the defaults

1. Go to **Manage › Appearance**. If **Manage** isn't in your sidebar, see [Open the Appearance settings](./set-display-name-and-buttons.md#open-the-appearance-settings).
2. Select **Restore to Default**.

:::warning This can't be undone
The next step resets everything at once, for everyone in your organization: the display name is cleared, the buttons go back to **Rounded**, and the uploaded logo is deleted for good. Any changes you haven't saved on the page are dropped too. To use the logo again, you upload the file again.
:::

3. In the **Restore to Default** dialog, which asks "Are you sure you want to restore to default state?", select **Yes, Restore to default**. To keep your appearance, select **Cancel**.

## Check that it worked

- A toast shows "Appearance updated successfully".
- **Display name** is empty, **Rounded** is selected and the upload area under **Logo** is empty.
- **Restore to Default** is unavailable again.
- Expand the sidebar: it shows the formsflow.ai logo and no name. Other users see the change the next time they load a page.

If restoring fails, a message appears over the preview for 5 seconds: "Error: Appearance could not be restored. Please try again." Select **Restore to Default** again.

## Things to know

- Restoring the defaults doesn't change form styling in **Manage › Style**. Published forms, drafts and submissions keep their look.
- To change only one setting, such as removing the logo but keeping the display name, change that setting and select **Update** instead.

## Next step

To set up your branding again, see [Set your organization's display name and button style](./set-display-name-and-buttons.md).
