---
title: Add approved wording to the content library
sidebar_label: Add approved wording
sidebar_position: 20
description: Find the formsflow.ai content library and create a governed content block, required on every new form or optional for designers to switch on.
actions: [governed-content.view-library, governed-content.create-block]
---

# Add approved wording to the content library

<span className="badge badge--secondary">Added in 8.4</span>

In formsflow.ai, approved wording such as a privacy notice lives in the content library as a governed content block. When you add a block, designers stop copying the wording by hand. A required block goes on every new form built in the form builder. An optional block is there for designers to switch on when a form needs it.

## Before you start

- Permission: **Manage › Governed content**
- You see the **Manage** menu in the sidebar only if your roles also grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**.
- Governed content is turned on for your organization. See [Turn governed content on or off](./turn-governed-content-on-or-off.md).
- The approved wording, the name of the person or team who owns it, and the policy it comes from, if there is one.

## Open the content library

1. Go to **Manage › Content**.

The library lists every block, with these columns:

- **Name**, with a **Retired** chip on retired blocks
- **Type**: **Required** or **Optional**
- **Owner**
- **Policy reference**

Active blocks come first, then retired ones. Within each group, required blocks come before optional ones, then blocks are sorted A to Z. To sort by name or owner, select the **Name** or **Owner** column header. **Type** and **Policy reference** can't be sorted.

The library shows 10 blocks per page. You can show 10, 25, 50 or 100. Select **Refresh** in the table header to load the latest list.

If the library is empty, it reads "No governed content yet", with a **Create new block** button.

If governed content is off, a notice says so, and you can't create, change or retire blocks.

## Create a block

1. Go to **Manage › Content**.
2. Select **Create new block**.
3. In **Name**, type a name that identifies the block in the library, up to 200 characters. It isn't shown on forms.
4. Optional: in **Heading**, type a heading to show above the wording on the form.
5. In **Body**, enter the wording exactly as it was approved. Use the toolbar for bold, italic, links, and bulleted and numbered lists.
6. In **Owner**, type who designers contact to request a change.
7. Optional: in **Policy reference**, type the policy the wording comes from.
8. Under **Type**, select **Required — on every form** or **Optional — designers switch it on**.

The **Preview** panel shows the heading and body as people filling in the form will see them.

**Name**, **Body**, **Owner** and **Type** are required. **Create block** stays unavailable until they're filled in.

### Add a link to the body

1. In **Body**, select the text you want to link.
2. Select **Link** in the editor's toolbar.
3. In **Address**, enter a full web address that starts with `http://` or `https://`, or an email address.
4. Select **Add link**.

An email address becomes a link that opens an email to that address. When you edit an existing link, the button reads **Update link** instead.

### Save an optional block

1. Select **Create block**.

### Save a required block

:::warning
A new required block affects forms that already exist:

- Every unpublished form that doesn't carry it shows a "Required content is missing" banner to its designers. They can't publish that form until they add the block.
- Published forms don't change. They get the banner when someone unpublishes them.
- Saving a form never adds the block. Designers add it from the banner.

Forms created in the form builder after this get the block automatically.
:::

1. Select **Create block**. A dialog, **Create a required block?**, asks you to confirm.
2. Select **Create block** in the dialog.

## Check that it worked

A toast says "Block created successfully", and the block appears in the library.

If a message under **Name** says "Active governed content with this name already exists", another active block has the same name. Names are compared without regard to capital letters. Choose a different name and select **Create block** again.

If a toast says "The block could not be saved. Please try again.", nothing was saved. Select **Create block** again.

## Things to know

- Names must be unique among active blocks. A retired block's name is free to reuse.
- Required content goes on forms created in the form builder, from scratch or with AI. Importing a form doesn't add it.
- formsflow adds governed blocks below the form's **Submit** button. On a wizard form, they go on the last page.
- The library doesn't show which forms carry a block.

## Next step

[Change a block's wording or type](./change-a-blocks-wording.md).
