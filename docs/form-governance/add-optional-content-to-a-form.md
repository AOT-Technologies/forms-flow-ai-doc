---
title: Add optional content to a form
sidebar_label: Add optional content to a form
sidebar_position: 60
description: Switch your organization's optional governed content on or off for a form, preview it, and save the change.
actions: [governed-content.toggle-optional]
---

# Add optional content to a form

Some approved wording applies only to some forms, such as a notice for forms that collect health information. In formsflow.ai, your organization keeps that wording as optional blocks, and you choose which ones go on each form from the form's **Content** tab.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form to work on. Create one in **Build › Forms** (Create a new form, Create a new form using AI, or Import an existing form).
- Your organization has at least one optional block. An administrator creates it. See [Create a block of governed content](create-a-block.md).
- The form is unpublished. The switches are disabled on published forms, so unpublish the form first.

## Switch optional content on or off

1. Go to **Build › Forms** and open your form.
2. On the **Form** tab, open **Content**.
3. Under **Optional content**, expand a block's row to preview it as respondents will see it.
4. Switch the block on to add it to the form, or off to remove it.
5. Select **Save**.

The switches change the form in the editor only. Your change is kept when you select **Save**.

When you switch a block on, it goes directly above the **Submit** button if **Submit** is the last thing on the form. Otherwise it goes at the end of the form. To move it, drag it in the **Builder**. See [Keep required content on your forms](keep-required-content-on-forms.md#move-a-governed-block-on-a-form).

## Read the Content tab

The tab has two sections:

- **Required content** lists all of your organization's active required blocks, not only those on this form. You can't change it here. It's hidden when your organization has no required blocks.
- **Optional content** lists every active optional block, with a count such as "3 available, 1 in use" or "3 available, none in use". The count includes changes you haven't saved yet.

The preview shows the block's current wording in the content library. The copy on your form can be older: a form keeps the wording a block had when it went on the form. To bring an optional block's wording up to date, switch it off, select **Save**, then switch it on and select **Save** again. Switching it off and on without saving in between keeps the old copy.

## Check that it worked

After you save, the count under **Optional content** shows the blocks in use, and the blocks show in the **Builder** with the **Governed** and **Locked** strip.

## Things to know

- Only active blocks are listed. Retired blocks don't show.
- If your organization has no optional blocks, the tab says "Nothing optional has been defined." and "Your organization has not made any optional content available yet." Ask a content administrator to create one.
- Users with **Design › View forms & flows** see the **Content** tab but can't use the switches.
- If the tab says "Governed content could not be loaded.", reload the page. If the message stays, contact your formsflow.ai administrator.

## Next step

[Take retired content off a form](remove-retired-content-from-a-form.md)
