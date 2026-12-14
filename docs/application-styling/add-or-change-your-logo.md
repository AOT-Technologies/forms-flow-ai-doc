---
title: Add or change your organization's logo
sidebar_label: Add or change your logo
sidebar_position: 20
description: Upload your organization's logo to formsflow.ai, replace it, or remove it so the app shows the formsflow logo again.
actions: [app-styling.upload-logo, app-styling.delete-logo]
---

# Add or change your organization's logo

<span className="badge badge--secondary">Added in 8.4</span>

Put your organization's logo in formsflow.ai, in place of the formsflow logo, so people recognize the app as yours. When you're done, everyone in your organization sees your logo at the top of the expanded sidebar and the mobile menu.

## Before you start

- Permission: **Manage › App styling**
- The **Manage** menu. It shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Logo storage. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.
- A logo file that is:
  - a JPEG, PNG or GIF image (SVG isn't accepted)
  - up to 3 MB
  - at least 20 × 20 pixels

formsflow fits the logo into a space 112 pixels wide and 48 pixels high. There are no crop, position or size controls, so prepare the image at the shape you want first.

## Upload a logo

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the upload area and choose your file, or drag the file onto the upload area.
3. Check the logo in the preview on the right.

:::warning
**Update** saves without asking you to confirm. Everyone in your organization sees the new logo the next time they load a page.
:::

4. Select **Update**. The logo is saved only when you do.

Switching to another Manage tab or selecting a sidebar item before you select **Update** drops the file without asking.

## Remove the logo

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon. There's no confirmation.

What happens next depends on the logo:

- If it's a new file you haven't saved, the saved logo comes back, or the empty upload area if there's no saved logo. Nothing changes for anyone else.
- If it's the saved logo, the logo leaves the preview. Go on to the next step.

:::warning
When you select **Update** after removing the saved logo, everyone in your organization sees the formsflow logo in its place the next time they load a page.
:::

3. Select **Update**.

## Replace the logo

1. Go to **Manage › Appearance**.
2. Under **Logo**, select the trash icon.
3. Choose the new file in the upload area, or drag it there.
4. Select **Update**. Everyone in your organization sees the new logo the next time they load a page.

You can also replace a logo by restoring the default appearance and then uploading the new logo. That also resets the display name and button shape. See [Go back to the default appearance](./go-back-to-the-default-appearance.md).

## Check that it worked

- A toast shows "Appearance updated successfully".
- Your own page updates without a reload. Expand the sidebar to see the logo at the top.

## If formsflow doesn't accept the file

When you choose a file, formsflow checks it in the browser. If there's a problem, an alert that starts with "Error:" shows over the preview for 5 seconds.

| The alert says | What it means | What to do |
| --- | --- | --- |
| Storage is not configured | Logo storage isn't set up for your installation. | Ask whoever runs your installation to set up logo storage. |
| Image file type is not supported | The file isn't a JPEG, PNG or GIF, or the image can't be read. | Save the logo as a JPEG, PNG or GIF and choose it again. |
| Image is larger than 3MB | The file is over 3 MB. | Make the file smaller and choose it again. |
| Image is too small | The image is less than 20 pixels wide or less than 20 pixels high. | Use a larger image. |

When you select **Update**, formsflow checks the file again. A problem shows in the same "Error:" alert:

- "Logo must be a JPEG, PNG or GIF image." means the file's contents aren't JPEG, PNG or GIF, even though its name is. For example, a WebP image renamed to end in `.png`. Open the image in an image editor, save it as a JPEG, PNG or GIF, and upload that file.
- "Appearance could not be saved. Your previous settings are unchanged." means formsflow couldn't store the logo. Your earlier appearance is still in place. Select **Update** to try again.

## Things to know

- While a logo is uploaded, the app uses it. There's no setting to switch back to the formsflow logo without removing yours.
- A logo smaller than 112 × 48 pixels shows at its own size. It isn't enlarged.
- If your logo fails to load, people see the formsflow logo, with no message.
- The logo shows only in the expanded sidebar and the mobile menu. It doesn't show on the login screen.
- The display name is the logo's alternative text. See [Set your organization's name and button shape](./set-your-name-and-button-shape.md).

## Next step

[Find your organization's logo and name in the app](./find-your-logo-and-name.md).
