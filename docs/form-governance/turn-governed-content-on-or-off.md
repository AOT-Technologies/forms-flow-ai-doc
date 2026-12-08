---
title: Turn governed content on or off
sidebar_label: Turn governed content on or off
sidebar_position: 20
description: Turn governed content on so administrators can create, change and retire blocks in the content library, or turn it off to make the library read-only.
actions: [governed-content.toggle]
---

# Turn governed content on or off

In formsflow.ai, governed content has to be on before anyone can create, change or retire blocks in the content library. Turn it on when your organization is ready to manage its approved wording. Turn it off to freeze the library.

## Before you start

- Permission: **Manage › Organization (Billing)** and **Manage › Governed content**. You need both.

## What the setting changes

The setting controls the content library only.

While governed content is on, users with **Manage › Governed content** can create, change and retire blocks.

While governed content is off:

- the content library is read-only: **Create new block** is disabled, and blocks can't be edited or retired;
- new forms still get your active required blocks;
- the form's **Content** tab still shows;
- forms missing required content still can't be published from the web app.

Turning governed content on doesn't add required blocks to existing forms, now or when they're next saved. A designer adds missing required content to a form before publishing it. See [Keep required content on your forms](keep-required-content-on-forms.md).

## Turn governed content on

1. Go to **Manage › Organization**.
2. Find the **Governed Content** card. It reads **Governed content is off**.
3. Turn on the switch on the card.
4. The **Turn on governed content?** dialog asks you to confirm. If the library has required blocks, it says how many. Select **Turn on**.

## Turn governed content off

Turning governed content off makes the library read-only and nothing else. New forms keep getting required content, the form's **Content** tab stays, and forms missing required content still can't be published from the web app.

1. Go to **Manage › Organization**.
2. Find the **Governed Content** card. It reads **Governed content is on**.
3. Turn off the switch on the card.
4. The **Turn off governed content?** dialog asks you to confirm. Select **Turn off**.

## Check that it worked

A toast says **Governed content turned on** or **Governed content turned off**, and the card reads **Governed content is on** or **Governed content is off**.

In **Manage › Content**, **Create new block** is enabled while governed content is on and disabled while it's off.

## Things to know

- Governed content may be off when your organization starts using formsflow.ai. Check the **Governed Content** card to see whether it's on.

## Next step

[Create a block of governed content](create-a-block.md)
