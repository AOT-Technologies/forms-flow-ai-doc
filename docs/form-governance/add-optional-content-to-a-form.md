---
title: Add optional content to a form
sidebar_label: Add optional content to a form
sidebar_position: 60
description: Switch your organization's optional blocks of approved wording on or off for one form, from the form's Content tab.
actions: [governed-content.toggle-optional]
---

# Add optional content to a form

Some approved wording belongs only on some forms, such as a consent statement for forms that collect health details. In formsflow.ai, your organization keeps that wording as optional blocks, and you switch on the ones your form needs.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, created with **Create New Form** (from scratch or with AI) or uploaded with **Upload an existing form**.
- At least one optional block in your organization's library. See [Create a block of approved wording](create-a-block.md).
- The form is unpublished. The switches are disabled on published forms.

## Switch optional content on or off

1. Go to **Build › Forms** and open your form.
2. On the **Form** tab, open **Content**.
3. Under **Optional content**, expand a block's row to preview it as respondents will see it.
4. Switch the block on to add it to the form, or off to remove it.
5. Select **Save**.

When you switch a block on, it goes directly above the **Submit** button if **Submit** is the last component on the form. Otherwise it goes at the end of the form. You can drag it somewhere else in the **Builder**. See [Move a governed block on a form](keep-required-content-on-forms.md#move-a-governed-block-on-a-form).

## Check that it worked

The **Optional content** heading counts the blocks, for example "4 available, 1 in use", or "4 available, none in use". The count includes changes you haven't saved yet, so select **Save** to keep them.

## Things to know

- The **Required content** section lists all of your organization's active required blocks, not only the ones on this form. You can't change it here. It's hidden when your organization has no required blocks.
- Only active blocks are listed. Retired blocks don't show on this tab.
- The preview uses the library's current wording. A block already on your form may carry an older copy.
- To give your form a block's latest wording, switch the block off, select **Save**, then switch it on and select **Save** again. Switching it off and on without saving in between keeps the old copy.
- If your organization has no optional blocks, the tab says "Nothing optional has been defined." Ask a content administrator to create one.
- If the tab says "Governed content could not be loaded.", reload the page to try again.
- Users with **Design › View forms & flows** can see this tab, but the switches are disabled for them.

## Next step

[Take retired content off a form](remove-retired-content-from-a-form.md)
