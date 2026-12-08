---
title: Review your organization's governed content
sidebar_label: Review the content library
sidebar_position: 10
description: Open the content library to see every block of approved wording your organization has, its type, owner and policy reference.
actions: [governed-content.view-library]
---

# Review your organization's governed content

The content library in formsflow.ai lists every block of approved wording your organization keeps for its forms. Use it to check what's required on every form, what designers can add, who owns each block, and which blocks are retired.

## Before you start

- Permission: **Manage › Governed content**
- Form governance set up for your installation by whoever runs it. On SaaS, it already is.

## Open the content library

1. Go to **Manage › Content**.

The **Manage** menu shows only to users who can manage users, roles or dashboards. If **Manage › Governed content** is your only **Manage** permission, open the page by its address instead: add `/admin/content` to the end of your formsflow.ai address. If your formsflow.ai address includes `/tenant/` and your organization's key, the page is at `/tenant/` + your organization's key + `/admin/content`, for example `/tenant/acme/admin/content`.

## Read the library

The library has four columns:

- **Name**, with a **Retired** chip on retired blocks
- **Type**: **Required** or **Optional**
- **Owner**
- **Policy reference**

Active blocks come before retired ones, required blocks before optional ones, then names from A to Z. To sort by another column, select the **Name** or **Owner** header. **Type** and **Policy reference** can't be sorted.

The library shows 10 blocks per page. You can change this to 25, 50 or 100. To load the latest blocks, select **Refresh** in the table header.

## Check that it worked

The library shows your organization's blocks. If there are none yet, it shows "No governed content yet" with a **Create new block** button.

If governed content is off for your organization, a notice at the top of the library says so:

- With blocks in the library: "Governed content is off. Blocks can’t be created, changed or retired."
- With an empty library: "Governed content is off. Turn it on in Organization to start creating blocks."

If you can open **Manage › Organization**, the notice has a **Go to Organization** button. Otherwise, ask an organization administrator to turn governed content on.

## Things to know

- The library doesn't show which forms carry a block.
- While governed content is off, the library is read-only: you can see blocks but not create, change or retire them.

## Next step

[Turn governed content on or off](turn-governed-content-on-or-off.md)
