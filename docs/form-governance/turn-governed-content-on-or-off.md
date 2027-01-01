---
title: Turn governed content on or off
sidebar_label: Turn governed content on or off
sidebar_position: 10
description: Turn governed content on in formsflow.ai so administrators can manage approved wording in the content library, or turn it off to lock the library.
actions: [governed-content.toggle]
---

# Turn governed content on or off

<span className="badge badge--secondary">Added in 8.4</span>

In formsflow.ai, governed content has to be on before anyone can add approved wording to the content library. Turn it on to let administrators create, change and retire blocks. Turn it off to lock the library as it is.

## Before you start

- Permission: **Manage › Organization (Billing)** and **Manage › Governed content** (both are needed)
- The **Manage** menu shows only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Form governance is set up for your installation. On SaaS, it already is. Other installations need it set up by whoever runs them.

## What the switch changes

Governed content is off by default. The switch controls the content library only:

- When it's on, people with **Manage › Governed content** can create, change and retire blocks.
- When it's off, the library is read-only. **Create new block** is unavailable, and blocks can't be changed or retired.

Forms work the same way whether it's on or off:

- New forms built in the form builder get every active required block.
- The form's **Content** tab shows.
- A form that's missing required content can't be published until a designer adds it.

## Turn governed content on

1. Go to **Manage › Organization › Governed Content**.
2. Turn on the switch on the **Governed content is off** card. A dialog opens. If your library has required blocks, the dialog says how many.
3. Select **Turn on**.

Turning governed content on doesn't add blocks to existing forms, and neither does saving those forms. Designers add missing required blocks themselves. See [Add missing required content and publish](./add-missing-required-content.md).

## Turn governed content off

:::warning
Turning governed content off doesn't stop required content on forms. New forms still get every active required block, and forms that are missing one still can't be published. To stop using a block, [retire it](./retire-a-block.md) before you turn governed content off: blocks can't be retired while it's off.
:::

1. Go to **Manage › Organization › Governed Content**.
2. Turn off the switch on the **Governed content is on** card. A dialog opens.
3. Select **Turn off**.

Blocks that are already on forms stay there, locked.

## Check that it worked

A toast says "Governed content turned on" or "Governed content turned off", and the card reads **Governed content is on** or **Governed content is off**.

While governed content is off, **Manage › Content** shows a notice:

- If the library has blocks: "Governed content is off. Blocks can’t be created, changed or retired."
- If the library is empty: "Governed content is off. Turn it on in Organization to start creating blocks."

People who can open **Manage › Organization** also see a **Go to Organization** button on the notice.

If an error toast appears instead, the setting hasn't changed and the dialog stays open. Select **Turn on** or **Turn off** again.

## Next step

[Add approved wording to the content library](./add-approved-wording-to-the-library.md)
