---
title: Application styling
sidebar_label: Overview
sidebar_position: 1
description: How application styling puts your organization's logo, name and button shape on the formsflow.ai app, who can change it, and what it doesn't change.
actions: []
---

# Application styling

<span className="badge badge--secondary">Added in 8.4</span>

With application styling, an administrator puts your organization's logo, display name and button shape on the formsflow.ai web app. Signed-in people can then see whose app they're using.

## How it works

You set three things in **Manage › Appearance**:

- **Display name:** a short name, up to 20 characters, shown in the sidebar under the logo.
- **Buttons:** **Rounded** (the default) or **Square**, for the app's own buttons.
- **Logo:** an image that replaces the formsflow logo in the sidebar.

A live preview beside the settings shows your changes as you make them. Nothing changes for anyone else until you select **Update**. After that, your own page updates straight away, and other people see the change the next time they load a page.

**Restore to Default** resets all three settings at once.

## Application styling and form styling are separate

formsflow has two places to change how things look. Changing one doesn't change the other.

| | Application styling | Form styling |
| --- | --- | --- |
| Where you set it | **Manage › Appearance** | **Manage › Style** |
| What it changes | The app around your forms: the sidebar logo and name, and the app's own buttons | The forms themselves, including the buttons inside published forms, drafts and submissions |

The form builder canvas uses neither button shape.

## Who does what

| Person | What they can do | Permission |
| --- | --- | --- |
| Administrator | Set, preview, save and restore the appearance | **Manage › App styling** |
| Everyone else | See the logo and name in the app | Any signed-in user |

## What you need

- The App styling permission. You need **Manage › App styling** to open and change the settings.
- A permission that shows the Manage menu. The menu shows only for people who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Logo storage, to upload a logo. On SaaS it's already set up. Otherwise, whoever runs your formsflow installation sets it up. The display name and button shape don't need it.

## Known limits

- The logo and display name show in the expanded sidebar and the mobile menu. They don't show in the collapsed sidebar or on the login screen.
- The sidebar shows the first 15 characters of a longer display name, then "…".
- The logo is fitted into a space 112 pixels wide and 48 pixels high. You can't crop, position or resize it in formsflow.
- The button shape doesn't change icon-only buttons or buttons inside forms.

## Next steps

- [Set your display name and button shape](./set-your-name-and-button-shape.md)
- [Add or change your logo](./add-or-change-your-logo.md)
- [Go back to the default appearance](./go-back-to-the-default-appearance.md)
- [Find your organization's logo and name](./find-your-logo-and-name.md)
- [Application styling: reference](./reference.md)
