---
title: Application styling
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai lets you show your organization's name and logo in the app and choose its button shape, who can change it, and its limits.
actions: []
---

# Application styling

When the app shows your organization's name and logo, people can tell at a glance whose app they're working in.

With application styling in formsflow.ai, an administrator adds the organization's name and logo to the app's menu and chooses whether the app's buttons are rounded or square. Everyone in the organization sees the change the next time they load a page.

## How it works

### App styling and form styling

formsflow has two separate places for styling:

- **Manage › Appearance** styles the app itself: the name and logo in the menu, and the shape of the app's own buttons. This is application styling, and it's what these pages cover.
- **Manage › Style** styles forms: how published forms, drafts and submissions look, including the shape of buttons inside forms.

Changing one doesn't change the other. Restoring the default appearance doesn't affect **Manage › Style**.

### Display name

The display name is your organization's name as it shows in the app. It appears in the expanded sidebar, under the logo and above the menu, and in the mobile menu. It's also your uploaded logo's text alternative for screen readers.

It can be up to 20 characters. The sidebar shows the first 15 characters and then "…", with the full name in a tooltip. If you leave it blank, no name is shown.

The display name doesn't appear on Home, on the Account page, in the browser tab's title or on the login screen.

### Logo

You can upload your organization's logo as a JPEG, PNG or GIF file. It replaces the formsflow logo in the sidebar and the mobile menu.

The logo is fitted into a space 112 pixels wide and 48 pixels high. It's left-aligned and never enlarged. You can't crop it, move it or resize it in formsflow.

If your uploaded logo can't be loaded, the formsflow logo shows instead, with no message. There's no setting to choose between the formsflow logo and your own: if you've uploaded one, formsflow uses it.

### Button shape

You choose one shape for the app's own buttons throughout formsflow:

- **Rounded**, the default.
- **Square**, which has slightly rounded corners.

Icon-only buttons don't change. Buttons inside forms don't change either: published forms, drafts and submissions use the button shape from **Manage › Style**, and the form builder canvas uses neither.

### Live preview

While you edit, a panel on the right of **Manage › Appearance** shows a scaled-down copy of your Home page with your changes applied. It's for viewing only. Nothing is saved until you select **Update**.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Administrator | Sets the display name, logo and button shape, previews them, saves them and restores the default | **Manage › App styling** |
| Any signed-in user | Sees the organization's logo and name in the sidebar and the mobile menu | None |

A person can do an action if any of their roles grants the permission.

## What you need

- The **Manage › App styling** permission to change the appearance.
- Logo storage, to upload a logo. Your installation needs it set up by whoever runs it. On SaaS, it's already set up. The display name and button shape don't need it.

## Known limits

- The **Manage** menu shows in the sidebar only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. **Manage › App styling** on its own doesn't show it.
- The display name is limited to 20 characters, and the sidebar shows only the first 15.
- The logo must be a JPEG, PNG or GIF file of up to 3 MB and at least 20 × 20 pixels. SVG files aren't accepted.
- The collapsed sidebar shows neither the logo nor the name. The sidebar starts collapsed each time a page loads.
- Your name and logo don't appear on the login screen.
- Switching to another **Manage** tab or sidebar item discards changes you haven't saved, without asking.
- Restoring the default deletes your uploaded logo for good.

## Next steps

- [Set your organization's name and button shape](./set-your-name-and-button-shape.md)
- [Add or change your organization's logo](./add-or-change-your-logo.md)
- [Go back to the default appearance](./go-back-to-the-default-appearance.md)
- [Find your organization's logo and name in the app](./find-your-logo-and-name.md)
