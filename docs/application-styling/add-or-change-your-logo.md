---
title: Add or change your organization's logo
sidebar_label: Add or change your logo
sidebar_position: 20
description: Upload your organization's logo to the formsflow.ai menu, replace it with a new one, or remove it to go back to the formsflow logo.
actions: [app-styling.upload-logo, app-styling.delete-logo]
---

# Add or change your organization's logo

In formsflow.ai, you can replace the formsflow logo in the app's menu with your organization's own. When you're done, everyone in your organization sees your logo in the sidebar and the mobile menu.

## Before you start

- Permission: **Manage › App styling**
- You see the **Manage** menu in the sidebar only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Logo storage. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- A logo file that is:
  - a JPEG, PNG or GIF image (SVG isn't accepted)
  - 3 MB or smaller
  - at least 20 × 20 pixels

The logo is fitted into a space 112 pixels wide and 48 pixels high, and it's never enlarged. You can't crop, move or resize it in formsflow.

:::warning
Changes on **Manage › Appearance** are saved only when you select **Update**. If you switch to another **Manage** tab or select another sidebar item first, your changes are discarded without a warning.
:::

## Upload your logo

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the upload area and choose your file, or drag the file onto the upload area.
3. Check the logo in the preview on the right.
4. Select **Update**.

The file is saved only when you select **Update**.

The hint under the upload area gives 20 × 20 pixels as the size. That's the smallest size accepted, not a required size.

### If your file isn't accepted

When you choose a file, formsflow checks it. If there's a problem, an alert shows over the preview for 5 seconds:

| Alert | What to do |
| --- | --- |
| "Error: Image file type is not supported" | Choose a JPEG, PNG or GIF file. This alert also shows when the image can't be read. |
| "Error: Image is larger than 3MB" | Make the file smaller, then choose it again. |
| "Error: Image is too small" | Choose an image at least 20 × 20 pixels. |
| "Error: Storage is not configured" | Logo storage isn't set up for your installation. Ask whoever runs it to set it up. |

formsflow checks the file's contents again when you select **Update**. A file renamed to a different type, such as a WebP image saved as `.png`, passes the first check and fails at **Update** with "Error: Logo must be a JPEG, PNG or GIF image." Save the image as a real JPEG, PNG or GIF file and upload it again.

If storing the logo fails at **Update**, the alert shows "Error: Appearance could not be saved. Your previous settings are unchanged." Nothing was saved, and your new file stays on the page. Select **Update** again.

## Replace your logo

You can replace a saved logo in one of two ways:

- Remove it, choose the new file, then select **Update**.
- [Restore the default appearance](./go-back-to-the-default-appearance.md), then upload the new logo and select **Update**. Restoring the default also clears your display name and sets buttons back to **Rounded**.

To replace a saved logo by removing it:

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon.
3. Choose your new file, or drag it onto the upload area.
4. Select **Update**.

## Remove your logo

:::warning
The trash icon removes the logo without asking you to confirm. A saved logo is removed for everyone when you select **Update**.
:::

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon.
3. Select **Update**.

What the trash icon removes depends on whether the logo is saved:

- A new file you haven't saved yet: the trash icon removes it, and the saved logo comes back. If there's no saved logo, the empty upload area comes back.
- Your saved logo: after you select **Update**, the app shows the formsflow logo instead.

## Check that it worked

A toast says "Appearance updated successfully". Your own sidebar shows the new logo straight away. Expand the sidebar to see it.

Other people see the change the next time they load a page.

## Things to know

- If your uploaded logo can't be loaded, the app shows the formsflow logo instead, with no message.
- There's no setting to switch back to the formsflow logo while keeping yours. To show the formsflow logo, remove yours.
- The logo is left-aligned in the sidebar and never enlarged.

## Next step

[Go back to the default appearance](./go-back-to-the-default-appearance.md).
