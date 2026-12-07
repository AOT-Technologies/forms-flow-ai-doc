---
title: Application styling
sidebar_label: Overview
sidebar_position: 1
description: Put your organization's name and logo in the formsflow.ai sidebar and choose the shape of the app's buttons, so people know whose app they're using.
actions: []
---

# Application styling

When people sign in to formsflow.ai to fill in forms or work on tasks, they should know straight away whose app they're in.

Application styling lets an administrator add your organization's name and logo to the app's sidebar and choose the shape of its buttons, without a developer or a custom theme.

Everyone in your organization sees the result the next time they load a page.

## How it works

You set application styling in **Manage › Appearance**. It has three settings:

- **Display name:** your organization's name, up to 20 characters. It shows under the logo at the top of the expanded sidebar and in the phone menu.
- **Logo:** a JPEG, PNG or GIF image that replaces the formsflow.ai logo at the top of the sidebar.
- **Buttons:** **Rounded** (the default) or **Square**. This changes the app's own buttons, such as **Update** and **Cancel**, throughout formsflow.

A preview panel on the right of the page shows your Home page and menu with your changes applied as you make them. Nothing changes for anyone else until you select **Update**. **Restore to Default** puts all three settings back to the defaults: no display name, the formsflow.ai logo and rounded buttons.

### Application styling and form styling

Application styling and form styling are separate:

- **Manage › Appearance** (application styling) changes the app around your forms: the sidebar's logo and name, and the app's buttons.
- **Manage › Style** (form styling) changes how forms look: published forms, drafts and submissions take their button shape from there, not from **Manage › Appearance**.

Changing one doesn't change the other. The form builder's canvas uses neither button setting.

## Who does what

| Who | What they do | What they need |
| --- | --- | --- |
| Administrator in the app | Sets the display name, logo and button shape, and restores the defaults | The **Manage › App styling** permission |
| Self-hosted administrator | Sets up logo storage so the logo can be uploaded | Server access to the installation |
| Everyone who signs in | Sees the logo and name in the sidebar and the chosen button shape | A formsflow account |

A user can change the appearance if any of their roles grants **Manage › App styling**.

## What you need

- Edition: Go, Professional or Enterprise.
- Deployment: SaaS or self-hosted.
- Logo storage: to upload a logo, the installation needs logo storage. On a self-hosted installation, an administrator sets it up first. The display name and button shape work without it.

## Known limits

- The logo and name show only in the expanded sidebar and the phone menu. The sidebar starts collapsed each time a page loads, and the login screen doesn't show them.
- The button shape doesn't change buttons inside forms, or buttons that show only an icon.
- The logo is fitted into a space 112 pixels wide and 48 pixels tall. There are no crop, position or size controls, and SVG files aren't accepted.
- Changes aren't saved until you select **Update**. Moving to another **Manage** tab or sidebar item before then drops them without asking.
- A custom theme that hides logos also hides your uploaded logo.

## Next steps

- [Set your organization's display name and button style](./set-display-name-and-buttons.md)
- [Set up logo storage (self-hosted)](./set-up-logo-storage.md)
- [Add or remove your organization's logo](./add-or-remove-your-logo.md)
- [Restore the default appearance](./restore-default-appearance.md)
- [See your organization's logo and name in the app](./see-your-branding.md)
- [Application styling: reference](./reference.md) lists every action, the permission it needs and where to find it.
