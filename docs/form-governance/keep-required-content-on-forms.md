---
title: Keep required content on your forms
sidebar_label: Keep required content on your forms
sidebar_position: 50
description: Build forms that carry your organization's required wording, move it where it belongs, and add it to a form that's missing it before you publish.
actions: [governed-content.required-on-form, governed-content.reposition-block, governed-content.publish-check]
---

# Keep required content on your forms

Your organization's required wording, such as a privacy notice, belongs on every form people fill in. formsflow.ai adds required content to new forms for you, and keeps **Publish** disabled on a form that's missing it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- Your organization has at least one required block. A content administrator creates it. See [Create a block of approved wording](create-a-block.md).
- To add missing required content: a form you created with **Create New Form**, from scratch or with AI, or uploaded with **Upload an existing form**.

## Get required content on a new form

1. Go to **Build › Forms**.
2. Select **Create New Form**.
3. Select **Create a form or flow from scratch using Form Builder**, or **Create a new form instantly with AI from a prompt, link or image**.

The **Builder** opens with every active required block already on the form. The blocks go at the end of the form, which on a new form is below the **Submit** button. On a wizard form, they go on the last page. To put them above **Submit**, move them as described in the next section.

A message at the top of the builder says "This form includes content your organization requires." Select **Learn more** to open the form's **Content** tab. Select **×** to dismiss the message for this form in this browser. The dismissal is remembered only after the form has been saved once, so on a new form the message can come back.

A form uploaded with **Upload an existing form** doesn't get required content when it's created. Add it before publishing, as described in [Add missing required content and publish](#add-missing-required-content-and-publish).

## Move a governed block on a form

A governed block is locked. You can drag it to a new place on the form, but you can't edit, copy or remove it in the builder. This applies to every role.

1. Go to **Build › Forms** and open your form.
2. On the **Form** tab, open **Builder**.
3. Find the block. Its strip shows **Governed**, the owner and policy reference (for example, "Owned by Privacy Office · Privacy Policy 4.2"), and **Locked**.
4. Drag the block to where you want it, for example above the **Submit** button.

   :::warning
   Deleting a panel, columns or wizard page that holds a governed block removes the block too. If it's a required block the form had when it was last saved, formsflow.ai won't save the form, unless you have **Manage › Governed content** or the admin role. Drag the block out of the container before you delete the container.
   :::

5. Select **Save**. The block keeps its new position.

If a governed block was changed or a required block was removed, formsflow.ai won't save the form and shows an error toast. Ask someone with **Manage › Governed content** or the admin role to make the change.

## Add missing required content and publish

A form is missing required content when it was created before a required block existed, was uploaded with **Upload an existing form**, or doesn't carry an optional block that has since been changed to required. While it's missing, **Publish** is disabled and a warning banner shows above the page header:

"Required content is missing from this form. This form was changed outside the builder. Adding it restores the content and publishes."

The banner shows only on unpublished forms. If your form is published, unpublish it first.

1. Go to **Build › Forms** and open your form.

   :::warning
   **Add it** adds the missing blocks and then starts publishing the form. The form is saved and published only when you confirm.
   :::

2. In the banner, select **Add it**.
3. If the form hasn't been migrated, the migration dialog opens first. Complete it.
4. If the form has no title, a dialog asks you to name it. Enter a name.
5. In the publish confirmation, select **Publish This Form**.

The missing blocks go at the end of the form, or just above the **Submit** button when **Submit** is the form's last component. To put them somewhere else before you publish, select **Cancel** in step 5. The blocks stay on the form as an unsaved change and the banner goes away. Move the blocks, select **Save**, then publish as usual.

## Check that it worked

- On a new form, the required blocks show in the builder with the **Governed** and **Locked** strip.
- After **Add it** and **Publish This Form**, the banner is gone and the form is published.

## Things to know

- Required content goes on a form by itself only when the form is created in the form builder, from scratch or with AI.
- Saving a form never adds a missing required block. Use **Add it**.
- A governed block on a form keeps the wording it had when it went on the form.

## Next step

[Add optional content to a form](add-optional-content-to-a-form.md)
