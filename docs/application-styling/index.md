---
title: Application styling
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai application styling puts your organization's name, logo and button shape on the app, who can change it, and its limits.
actions: []
---

# Application styling

<span className="badge badge--secondary">Added in 8.4</span>

Out of the box, formsflow.ai shows the formsflow logo and its own button style. The people who use it every day, such as reviewers, designers and staff filling in forms, can't tell at a glance that it's your organization's app.

Application styling lets you put your organization's name and logo in the app's menu and choose the shape of its buttons. Everyone in your organization then sees your branding each time they load a page.

## How it works

### App styling and form styling

formsflow has two separate places for styling:

- **Manage › Appearance** styles the formsflow app itself: the display name, the logo and the shape of the app's buttons. These pages cover Appearance.
- **Manage › Style** styles forms. Published forms, drafts and submissions take their button shape from **Manage › Style**, not from Appearance.

A change in one doesn't change the other. The form builder canvas uses neither.

### Display name

The display name is your organization's name as people see it in the app, up to 20 characters. It shows in the expanded sidebar, under the logo and above the menu, and in the mobile menu.

It's also the logo's alternative text. It doesn't appear on Home, the Account page, the page title or the login screen.

### Logo

You can upload a JPEG, PNG or GIF logo of up to 3 MB. formsflow fits it into a space 112 pixels wide and 48 pixels high, left-aligned.

While you have a logo uploaded, the app shows it in place of the formsflow logo. If you have none, or your logo fails to load, the app shows the formsflow logo.

### Button shape

You choose **Rounded** buttons, the default, or **Square** buttons, which have slightly rounded corners. The shape applies to the app's own buttons throughout formsflow, except icon-only buttons.

### Live preview

The Appearance page has a live preview in its right-hand panel. It's a scaled-down copy of your Home page and menu, with your display name, logo and button shape applied as you edit. Nothing changes for anyone else until you select **Update**.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Administrator | Sets the display name, logo and button shape, previews them, saves them, and restores the defaults | **Manage › App styling** |
| Everyone in the organization | Sees the logo and display name in the expanded sidebar and the mobile menu | Any signed-in user |

A person can do an action if any of their roles grants the permission.

## What you need

- **Manage › App styling** to change the appearance.
- The **Manage** menu. It shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. Without one of those, you can't reach **Manage › Appearance**, even with **Manage › App styling**.
- Logo storage, to upload a logo. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.

## Known limits

- The display name can be up to 20 characters. The sidebar shows the first 15 and then "…", with the full name in a tooltip.
- The logo has no crop, position or size controls. A logo smaller than 112 × 48 pixels isn't enlarged.
- SVG logos aren't accepted.
- The logo and name don't show in the collapsed sidebar, and the sidebar starts collapsed each time a page loads.
- The logo and name don't show on the login screen.
- Other people see your changes the next time they load a page.
- **Restore to Default** resets the display name, logo and button shape together. It deletes the uploaded logo for good.

## Next steps

- [Set your organization's name and button shape](./set-your-name-and-button-shape.md)
- [Add or change your organization's logo](./add-or-change-your-logo.md)
- [Go back to the default appearance](./go-back-to-the-default-appearance.md)
- [Find your organization's logo and name in the app](./find-your-logo-and-name.md)
