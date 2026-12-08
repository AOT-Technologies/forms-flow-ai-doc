---
title: Create a block of governed content
sidebar_label: Create a block
sidebar_position: 30
description: Add approved wording, such as a privacy notice or consent statement, to the content library as a required or optional block.
actions: [governed-content.create-block]
---

# Create a block of governed content

Write your organization's approved wording once in formsflow.ai, as a governed content block, so designers put the same words on every form. A required block goes on every new form. An optional block is there for designers who need it.

## Before you start

- Permission: **Manage › Governed content**
- Governed content is turned on for your organization. See [Turn governed content on or off](turn-governed-content-on-or-off.md).
- Have the approved wording, and know who owns it.

## Decide whether the block is required or optional

Make a block required when every form your organization publishes must carry it. Make it optional when only some forms need it.

A new required block affects every form you already have:

- Forms created in the form builder from now on get the block automatically.
- Existing unpublished forms don't get it. Designers see an alert that required content is missing, and they can't publish the form from the web app until they add the block.
- Published forms don't change. When someone unpublishes one, it shows the same alert and needs the block before it can be published again.
- Saving a form never adds the block.

## Create the block

1. Go to **Manage › Content**.
2. Select **Create new block**.
3. In **Name**, enter a name for the block. It can be up to 200 characters and must be different from every other active block's name. Capital letters don't make a name different.
4. In **Heading**, enter the heading respondents see at the top of the block. This is optional.
5. In **Body**, write the wording respondents read. You can use bold, italic, links, and bulleted and numbered lists.
6. In **Owner**, enter the team or person responsible for the wording.
7. In **Policy reference**, enter the policy the wording comes from. This is optional.
8. In **Type**, choose **Required — on every form** or **Optional — designers switch it on**.

   :::warning
   Creating a required block stops every existing unpublished form from being published in the web app until a designer adds the block to it.
   :::

9. Select **Create block**.
10. If the block is required, the **Create a required block?** dialog asks you to confirm. Select **Create block**.

**Create block** stays disabled until **Name**, **Body**, **Owner** and **Type** are filled in.

## Add a link to the body

1. In **Body**, select **Link** in the editor's toolbar.
2. In **Address**, enter the full address, starting with `http://` or `https://`, for example `https://www.example.com/privacy`.
3. Select **Add link**.

If you enter an email address on its own, such as `privacy@example.com`, it becomes a link that opens the respondent's email app.

## Check that it worked

The block appears in the library at **Manage › Content**, with its type, owner and policy reference.

If another active block already has the name, "Active governed content with this name already exists" shows under **Name**. Choose a different name, or retire the other block first.

## Things to know

- **Create new block** is disabled while governed content is off.
- On a form, the block's owner and policy reference show on the block in the builder. Respondents see the heading and body.
- A form keeps the wording the block had when it went on the form. Changing the block later doesn't update that form.

## Next step

[Change or retire a block](change-or-retire-a-block.md)
