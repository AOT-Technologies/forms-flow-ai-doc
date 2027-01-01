---
title: Add or change your logo
sidebar_label: Add or change your logo
sidebar_position: 20
description: Replace the formsflow.ai logo in the app's sidebar with your organization's own, swap it for a new one, or remove it.
actions: [app-styling.upload-logo, app-styling.delete-logo]
---

# Add or change your logo

<span className="badge badge--secondary">Added in 8.4</span>

When you're done, your organization's logo replaces the formsflow.ai logo in the app's sidebar and mobile menu, so people can see whose app they're in.

## Before you start

- Permission: **Manage › App styling**
- To see the **Manage** menu, you also need **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If the menu is missing, ask an administrator to check your role's permissions.
- Logo storage must be set up for your formsflow installation. On SaaS it already is. Otherwise, whoever runs your installation sets it up.
- An image file that meets these requirements:

| Requirement | Value |
| --- | --- |
| File type | JPEG, PNG or GIF. SVG isn't accepted. |
| File size | Up to 3 MB |
| Dimensions | At least 20 × 20 pixels |

The logo is fitted into a space 112 pixels wide and 48 pixels high, and it's never enlarged. A 20 × 20 image is accepted but looks small. Crop the image before you upload it, because formsflow has no crop, position or size controls.

## Upload your organization's logo

:::warning
The logo isn't saved until you select **Update**. If you switch to another **Manage** tab or sidebar item first, it's lost and formsflow doesn't ask you to confirm. **Update** saves everything you've changed on the page, for everyone in your organization, with no confirmation step.
:::

1. Go to **Manage › Appearance**.
2. Under **Logo**, select **Choose an image or file to upload** and pick your file, or drag the file onto that area. If a logo is already there, follow [Replace your logo](#replace-your-logo) instead.
3. Check the logo in the preview on the right.
4. Select **Update**.

## Replace your logo

:::warning
When you select **Update**, the new logo replaces the saved one for everyone in your organization, with no confirmation step. To use the old logo again, you need the original file.
:::

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon next to the current logo. The upload area comes back.
3. Select **Choose an image or file to upload** and pick the new file, or drag the file onto that area.
4. Check the logo in the preview on the right.
5. Select **Update**.

The current logo stays in use until you select **Update**.

## Remove the uploaded logo

:::warning
There's no confirmation step. When you select **Update**, the saved logo is removed for everyone in your organization. To use it again, you need the original file.
:::

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon next to the logo.
3. Select **Update**.

The app goes back to the formsflow logo.

If you select the trash icon on a new file you haven't saved, only that file is removed. Your saved logo comes back, or the empty upload area if you had none.

## Check that it worked

- A toast says "Appearance updated successfully".
- Expand the sidebar: your logo is at the top. If you removed it, the formsflow logo is there.

Other people see the change the next time they load a page.

The **Logo** section always shows the formsflow logo above the upload area, even when your own logo is in use. Check the sidebar or the preview instead.

## If the logo is refused

An alert starting with "Error:" appears over the preview for 5 seconds.

| Message | What to do |
| --- | --- |
| "Storage is not configured" | Ask whoever runs your formsflow installation to set up logo storage. You can still save a display name and button shape. |
| "Image file type is not supported" | The file isn't a JPEG, PNG or GIF, or it can't be read. Export the image again in one of those formats. |
| "Image is larger than 3MB" | Make the file smaller, then choose it again. |
| "Image is too small" | Use an image at least 20 pixels wide and 20 pixels high. |
| "Logo must be a JPEG, PNG or GIF image." | This appears after you select **Update**. The file's contents don't match its name, for example a WebP image renamed to `.png`. Export it as a real JPEG, PNG or GIF. |
| "Appearance could not be saved. Your previous settings are unchanged." | Select **Update** again. If it fails only when you include a logo, the logo may not have been stored: ask whoever runs your installation to check logo storage. |

## Things to know

- An uploaded logo is used unless it fails to load. There's no setting to switch between it and the formsflow logo.
- **Restore to Default** also removes the logo, but it resets the display name and button shape too.

## Next step

[Find your organization's logo and name](./find-your-logo-and-name.md) to see what everyone else sees, or [go back to the default appearance](./go-back-to-the-default-appearance.md).
