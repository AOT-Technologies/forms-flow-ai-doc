---
title: Add approved wording to the content library
sidebar_label: Add approved wording
sidebar_position: 20
description: Find your way around the formsflow.ai content library and create a governed content block that's required on every form or optional.
actions: [governed-content.view-library, governed-content.create-block]
---

# Add approved wording to the content library

<span className="badge badge--secondary">Added in 8.4</span>

Add a privacy notice, consent line or other approved wording to the formsflow.ai content library once, and designers no longer copy it by hand. Each piece of wording is a governed content block.

A required block is added to every new form built in the form builder. An optional block is there for designers to switch on.

## Before you start

- Permission: **Manage › Governed content**
- The **Manage** menu shows only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- To create a block, you need governed content turned on. See [Turn governed content on or off](./turn-governed-content-on-or-off.md).
- Have the approved wording ready, and know who owns it.

## View the content library

1. Go to **Manage › Content**.

The library lists every block with its **Name**, **Type**, **Owner** and **Policy reference**. Retired blocks have a **Retired** chip next to their name.

- Active blocks come before retired ones, then required before optional, then A to Z. Select the **Name** or **Owner** header to sort by that column. You can't sort by **Type** or **Policy reference**.
- The library shows 10 blocks per page. You can change it to 25, 50 or 100.
- Select **Refresh** in the table header to load the latest list.

An empty library reads "No governed content yet" and has a **Create new block** button.

## Create a block

:::warning
A new required block affects forms you already have:

- Unpublished forms can't be published until a designer adds the block. Designers see a "Required content is missing" banner on each one.
- Published forms stay as they are. When someone unpublishes one, it can't be published again until the block is added.

Saving a form never adds the block. If only some forms need the wording, make the block optional.
:::

1. Go to **Manage › Content**.
2. Select **Create new block**.
3. In **Name**, enter a name of up to 200 characters. It identifies the block in the library and isn't shown on forms.
4. Optional: in **Heading**, enter a heading to show above the wording.
5. In **Body**, enter the wording exactly as it was approved. The toolbar has bold, italic, links, and bulleted and numbered lists.
6. In **Owner**, enter who designers contact to request a change.
7. Optional: in **Policy reference**, enter the policy the wording comes from.
8. Under **Type**, select **Required — on every form** or **Optional — designers switch it on**.
9. Check the wording in the **Preview** panel, which shows the heading and body as people filling in a form will see them.
10. Select **Create block**. It's unavailable until **Name**, **Body**, **Owner** and **Type** are filled in.
11. For a required block, a dialog asks "Create a required block?" Select **Create block** in the dialog.

## Add a link to the body

1. In **Body**, select the text you want to link.
2. Select **Link** in the toolbar.
3. In **Address**, enter a full web address that starts with `http://` or `https://`, or an email address.
4. Select **Add link**.

An email address becomes a link that starts an email. When you change an existing link, the button reads **Update link**.

If formsflow shows "Enter a web address starting with https://, or an email address.", it can't use the address. Correct it and select **Add link** again.

## Check that it worked

A toast says "Block created successfully", and the block is in the library.

If the block wasn't created:

- **"Active governed content with this name already exists"** shows under **Name** when another active block has that name. Capital letters don't count as a difference. Change the name and select **Create block** again.
- An error toast means nothing was saved. What you entered is still on the page, so select **Create block** again.

## Things to know

- A retired block's name can be used again for a new block.
- Importing a form doesn't add required blocks to it.
- formsflow adds blocks below the form's **Submit** button, or on the last page of a wizard form. Designers can drag them to another position.
- The library doesn't show which forms carry a block.

## Next step

[Change a block's wording or type](./change-a-blocks-wording.md)
