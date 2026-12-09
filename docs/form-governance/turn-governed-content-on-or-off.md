---
title: Turn governed content on or off
sidebar_label: Turn governed content on or off
sidebar_position: 20
description: Turn governed content on so administrators can create, change and retire blocks of approved wording, or off to make the content library read-only.
actions: [governed-content.toggle]
---

# Turn governed content on or off

Governed content is off for each organization in formsflow.ai until an administrator turns it on. Turn it on before anyone creates your first block of approved wording. Turn it off to stop blocks from being created, changed or retired.

## Before you start

- Permissions: **Manage › Organization (Billing)** and **Manage › Governed content**. You need both.
- Form governance set up for your installation by whoever runs it. On SaaS, it already is.

## Turn governed content on

1. Go to **Manage › Organization › Governed Content**. The card reads **Governed content is off**.
2. Select the switch on the card.
3. The **Turn on governed content?** dialog opens. If your library already has required blocks, it tells you how many. Select **Turn on**.

## Turn governed content off

1. Go to **Manage › Organization › Governed Content**. The card reads **Governed content is on**.
2. Select the switch on the card.
3. In the **Turn off governed content?** dialog, select **Turn off**.

To keep the setting as it is, select **Cancel** in either dialog.

## Check that it worked

A toast says "Governed content turned on" or "Governed content turned off", and the card reads **Governed content is on** or **Governed content is off**.

## Things to know

The switch affects only the content library at **Manage › Content**. It doesn't change any form. While governed content is off:

- **Create new block** is disabled, and blocks can't be edited or retired.
- Forms created in the form builder still get your organization's required blocks.
- The form's **Content** tab still shows to designers.
- On a form that's missing required content, **Publish** stays disabled until a designer adds it.

Turning governed content on doesn't add required blocks to existing forms, and saving those forms doesn't add them either. A designer adds a missing required block before they next publish each form. See [Keep required content on your forms](keep-required-content-on-forms.md).

## Next step

[Create a block of approved wording](create-a-block.md)
