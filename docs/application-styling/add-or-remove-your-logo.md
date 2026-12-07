---
title: Add or remove your organization's logo
sidebar_label: Add or remove your logo
sidebar_position: 30
description: Upload your organization's logo to the formsflow.ai sidebar, replace it with a new one, or remove it to go back to the formsflow.ai logo.
actions: [app-styling.upload-logo, app-styling.delete-logo]
---

# Add or remove your organization's logo

Put your organization's logo at the top of the formsflow.ai sidebar, so the people filling in your forms and working on your tasks see your brand rather than formsflow's. You can replace the logo later, or remove it to go back to the formsflow.ai logo.

## Before you start

- Permission: **Manage › App styling**
- Logo storage set up for your installation. On a self-hosted installation, an administrator does this first: see [Set up logo storage (self-hosted)](./set-up-logo-storage.md).
- An image file:
  - JPEG, PNG or GIF. SVG isn't accepted.
  - Up to 3 MB.
  - At least 20 × 20 pixels.
- Your logo is fitted into a space 112 pixels wide and 48 pixels tall without cropping, and a smaller image isn't enlarged. A wide logo uses the space best.
- Your logo is served as a public image: anyone with its web address can view it.

## Upload your logo

1. Go to **Manage › Appearance**. If **Manage** isn't in your sidebar, see [Open the Appearance settings](./set-display-name-and-buttons.md#open-the-appearance-settings).
2. Under **Logo**, select **Choose an image or file to upload**, or drag your image onto it.
3. Choose your image.

   The file's name and a small copy of the image appear under **Logo**, and the preview panel shows your logo in the sidebar. The formsflow.ai logo above the upload area always stays there. Your logo is the one in the upload area.

:::warning Your logo isn't saved yet
The logo is saved only when you select **Update**, and then everyone in your organization sees it the next time they load a page. If you move to another **Manage** tab or sidebar item first, the file is dropped without a prompt.
:::

4. Select **Update**.

The hint under the upload area says images "should be 20 x 20 pixels in size". That's the smallest size accepted, not a required size.

## Replace your logo

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon (**Delete logo**) next to your current logo.
3. Select **Choose an image or file to upload**, and choose the new image.
4. Select **Update**.

The new logo replaces the old one when you select **Update**.

## Remove your logo

:::warning No confirmation
The trash icon removes the logo without asking. A logo you've already saved is removed for everyone when you select **Update**. To use it again, you upload the file again.
:::

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon (**Delete logo**).
   - If the logo was a new file you hadn't saved, your saved logo comes back, or the empty upload area if you don't have one. You're done: there's nothing to save.
   - If the logo was your saved logo, the empty upload area shows. Go on to the next step.
3. Select **Update**.

The sidebar goes back to the formsflow.ai logo.

## Check that it worked

- A toast shows "Appearance updated successfully".
- Expand the sidebar: it shows your new logo, or the formsflow.ai logo if you removed yours.
- Other users see the change the next time they load a page.

## If your logo isn't accepted

When the browser refuses a file, a message appears over the preview for 5 seconds:

| Message | What it means | What to do |
| --- | --- | --- |
| "Error: Storage is not configured" | Your installation can't store logos yet. | Ask the administrator who manages your installation to set up logo storage. |
| "Error: Image file type is not supported" | The file isn't a JPEG, PNG or GIF, or it can't be read. | Save the image as a PNG, JPEG or GIF and choose it again. |
| "Error: Image is larger than 3MB" | The file is over 3 MB. | Make the file smaller and choose it again. |
| "Error: Image is too small" | The image is under 20 pixels wide or tall. | Use a larger image. |

Some problems show only when you select **Update**:

- "Error: Logo must be a JPEG, PNG or GIF image." The file's contents aren't a real JPEG, PNG or GIF, even though its name says they are. For example, a WebP image renamed to `.png` gets past the first check but not this one. Open the image in an image editor, export it as PNG, JPEG or GIF, and upload that file.
- "Error: Appearance could not be saved. Your previous settings are unchanged." formsflow couldn't save your changes. When you're uploading a logo, this usually means it couldn't store the logo. Select **Update** again. If the message comes back, ask the administrator who manages your installation to check its logo storage.

## If your logo doesn't show in the sidebar

- The sidebar is collapsed. The logo shows only in the expanded sidebar, and the sidebar starts collapsed each time a page loads. Expand it.
- The image doesn't load. formsflow shows its own logo instead, with no message. On a self-hosted installation, ask the administrator to check the logo storage's public address.
- A custom theme hides logos. If your installation uses a custom theme, and the theme sets `--hide-formsflow-logo: true`, every sidebar logo is hidden, including yours. The sample theme sets it. To show your logo, the administrator who manages the theme removes `--hide-formsflow-logo` from it, and can also remove `--custom-logo-path`.

## Things to know

- There are no crop, position or size controls.
- There's no setting to choose between the formsflow.ai logo and yours. Your uploaded logo is used unless it fails to load or a custom theme hides logos.
- **Restore to Default** also deletes your uploaded logo for good. See [Restore the default appearance](./restore-default-appearance.md).

## Next step

[See your organization's logo and name in the app](./see-your-branding.md)
