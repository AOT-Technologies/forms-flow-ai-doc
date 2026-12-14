---
title: Turn governed content on or off
sidebar_label: Turn governed content on or off
sidebar_position: 10
description: Turn governed content on for your formsflow.ai organization so administrators can create and change approved wording, or turn it off to lock the library.
actions: [governed-content.toggle]
---

# Turn governed content on or off

<span className="badge badge--secondary">Added in 8.4</span>

Before anyone can add approved wording to the content library in formsflow.ai, an administrator turns governed content on for the organization. When you're done, people with **Manage › Governed content** can create, change and retire blocks in **Manage › Content**.

## Before you start

- Permission: **Manage › Organization (Billing)** and **Manage › Governed content**. You need both.
- You see the **Manage** menu in the sidebar only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If your roles grant only the two permissions above, you don't see it.
- Your installation needs form governance set up by whoever runs it. On SaaS, it's already set up.

## What the switch controls

The switch controls only the content library at **Manage › Content**:

- When it's on, people with **Manage › Governed content** can create, change and retire blocks.
- When it's off, the library is read-only. **Create new block** is unavailable, and blocks can't be changed or retired.

The switch doesn't change how governed content works on forms. Whether it's on or off:

- new forms built in the form builder still get every active required block;
- the form's **Content** tab still shows, and designers can still switch optional blocks on or off;
- forms that are missing required content still can't be published until it's added.

Governed content is off by default.

## Turn governed content on

1. Go to **Manage › Organization › Governed Content**.
2. Turn on the switch on the **Governed content is off** card. A dialog asks you to confirm. If your library has required blocks, it tells you how many.
3. Select **Turn on**.

Existing forms don't pick up required blocks when they're saved. Designers see a banner on each unpublished form that's missing a required block, and they add it from there. See [Add missing required content and publish](./add-missing-required-content.md).

## Turn governed content off

1. Go to **Manage › Organization › Governed Content**.
2. Turn off the switch on the **Governed content is on** card. A dialog asks you to confirm.
3. Select **Turn off**.

Blocks already on forms stay there, locked. New forms still get required content, and the form's **Content** tab still shows.

## Check that it worked

A toast says "Governed content turned on" or "Governed content turned off". The card reads **Governed content is on** or **Governed content is off**.

When governed content is off, **Manage › Content** shows a notice: "Governed content is off. Blocks can’t be created, changed or retired." If the library is empty, the notice reads "Governed content is off. Turn it on in Organization to start creating blocks." People who can open **Manage › Organization** also see a **Go to Organization** button.

If a toast says "The setting could not be saved. Please try again.", nothing changed. Turn the switch again.

## Things to know

- Turning governed content on doesn't add any blocks to forms by itself. Forms get required blocks when they're created in the form builder, or when a designer adds missing ones.
- Selecting **Cancel** in either dialog leaves the setting as it was.

## Next step

[Add approved wording to the content library](./add-approved-wording-to-the-library.md).
