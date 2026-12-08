---
title: Turn governed content on or off
sidebar_label: Turn governed content on or off
sidebar_position: 20
description: Turn governed content on so administrators can create, change and retire blocks of approved wording, or off to make the content library read-only.
actions: [governed-content.toggle]
---

# Turn governed content on or off

Governed content is off for each organization in formsflow.ai until an administrator turns it on. Turn it on before anyone creates the first block of approved wording. Turn it off to stop blocks from being created, changed or retired.

## Before you start

- Permissions: **Manage › Organization (Billing)** and **Manage › Governed content**. You need both.
- Form governance set up for your installation by whoever runs it. On SaaS, it already is.

## Turn governed content on

1. Go to **Manage › Organization › Governed Content**. The card reads **Governed content is off**.
2. Select the switch on the card.
3. In the **Turn on governed content?** dialog, check how many required blocks your library already has. Each one will be required on every form.
4. Select **Turn on**.

## Turn governed content off

1. Go to **Manage › Organization › Governed Content**. The card reads **Governed content is on**.
2. Select the switch on the card.
3. In the **Turn off governed content?** dialog, select **Turn off**.

## Check that it worked

A toast says "Governed content turned on" or "Governed content turned off", and the card reads **Governed content is on** or **Governed content is off**.

## Things to know

Turning governed content off affects only the content library at **Manage › Content**. While it's off:

- **Create new block** is disabled, and blocks can't be edited or retired.
- New forms created in the form builder still get your organization's required blocks.
- The form's **Content** tab still shows to designers.
- A form that's missing required content still can't be published from the web app until a designer adds it.

Turning governed content on doesn't add required blocks to existing forms. A designer adds a missing required block before they next publish each form. See [Keep required content on your forms](keep-required-content-on-forms.md).

## Next step

[Create a block of approved wording](create-a-block.md)
