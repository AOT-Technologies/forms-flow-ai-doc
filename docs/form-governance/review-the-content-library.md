---
title: Review your organization's governed content
sidebar_label: Review the content library
sidebar_position: 10
description: Open the governed content library and see every block your organization has, its type, owner and policy reference.
actions: [governed-content.view-library]
---

# Review your organization's governed content

The content library in formsflow.ai lists every governed content block your organization has: the approved wording that goes on your forms. Use it to see what's required, what's optional and who owns each block.

## Before you start

- Permission: **Manage › Governed content**

## Open the content library

1. Go to **Manage › Content**.

The **Manage** menu in the sidebar shows only for users who can manage users, roles or dashboards. If you have **Manage › Governed content** but don't see the **Manage** menu, open the library by its address:

1. Copy your formsflow.ai address up to the domain name, for example `https://forms.example.com`.
2. Add `/admin/content` to the end and open it.

If the addresses you see in formsflow.ai include `/tenant/` followed by your organization's key, add `/admin/content` after the key instead, for example `https://forms.example.com/tenant/your-organization/admin/content`.

## Read the library

The library is a table with these columns:

- **Name:** the block's name. A retired block has a **Retired** chip next to its name.
- **Type:** whether the block is required or optional.
- **Owner:** the team or person responsible for the wording.
- **Policy reference:** the policy the wording comes from, if the block has one.

By default, active blocks come before retired ones, required blocks before optional ones, and then blocks are in A–Z order. To sort by a column, select the **Name** or **Owner** header. You can't sort by **Type** or **Policy reference**.

The table shows 10 rows per page. You can change this to 25, 50 or 100.

To load the latest changes, select **Refresh** in the table header.

## Check that it worked

You see the table of blocks. If your organization has no blocks yet, the library shows **No governed content yet** with a **Create new block** button.

If governed content is turned off, a notice at the top of the library says so:

- With blocks in the library: "Governed content is off. Blocks can’t be created, changed or retired."
- With an empty library: "Governed content is off. Turn it on in Organization to start creating blocks."

If you can open **Manage › Organization**, the notice has a **Go to Organization** button. If you can't, ask someone who manages your organization's settings to turn governed content on.

## Things to know

- The library doesn't show which forms carry a block.
- While governed content is off, the library is read-only.

## Next step

[Turn governed content on or off](turn-governed-content-on-or-off.md)
