---
title: Create a block of approved wording
sidebar_label: Create a block
sidebar_position: 30
description: Add approved wording, such as a privacy notice or consent statement, to the content library as a required or optional block.
actions: [governed-content.create-block]
---

# Create a block of approved wording

Write your organization's approved wording once in formsflow.ai, as a governed content block, so designers put the same words on their forms. A required block goes on every new form. An optional block is there for designers who need it.

## Before you start

- Permission: **Manage › Governed content**
- Governed content turned on for your organization. See [Turn governed content on or off](turn-governed-content-on-or-off.md).
- The approved wording, and the name of the team or person who owns it.

## Decide whether the block is required or optional

Make a block required when every form your organization publishes must carry it. Make it optional when only some forms need it.

A new required block changes what designers can do with forms you already have:

- Forms created in the form builder from now on get the block automatically.
- Existing unpublished forms don't get it. Designers see an alert that required content is missing, and they can't publish the form from the web app until they add the block.
- Published forms don't change. When someone unpublishes one, it shows the same alert and needs the block before it can be published again.
- Saving a form never adds the block.

## Create the block

1. Go to **Manage › Content**.
2. Select **Create new block**.
3. In **Name**, enter a name that identifies the block in the library. Respondents don't see it. It can be up to 200 characters and must differ from every other active block's name, ignoring capital letters.
4. In **Heading**, enter the heading respondents see above the body. This is optional.
5. In **Body**, enter the wording exactly as it was approved. You can use bold, italic, links, and bulleted and numbered lists.
6. In **Owner**, enter the team or person designers contact to request a change.
7. In **Policy reference**, enter the policy the wording comes from. This is optional.
8. In **Type**, choose **Required — on every form** or **Optional — designers switch it on**.

   :::warning
   Creating a required block stops every existing form that doesn't carry it from being published in the web app until a designer adds the block.
   :::

9. Select **Create block**.
10. If the block is required, the **Create a required block?** dialog asks you to confirm. Select **Create block**.

**Create block** stays disabled until **Name**, **Body**, **Owner** and **Type** are filled in.

## Add links to the body

A link must be a full address that starts with `http://` or `https://`, for example `https://www.example.com/privacy`. If you enter an email address on its own, such as `privacy@example.com`, it becomes a link that opens the respondent's email app.

## Check that it worked

A toast says "Block created successfully", and the block appears in the library at **Manage › Content** with its type, owner and policy reference.

If another active block already has the name, the message "Active governed content with this name already exists" shows under **Name**. Choose a different name, or retire the other block first. A retired block's name is free to reuse.

## Things to know

- **Create new block** is disabled while governed content is off.
- On a form, the block's owner and policy reference show on the block in the form builder. Respondents see the heading and body.
- A form keeps the wording the block had when it went on the form. Changing the block later doesn't update that form.

## Next step

[Change or retire a block](change-or-retire-a-block.md)
