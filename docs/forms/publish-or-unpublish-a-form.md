---
title: Publish or unpublish a form
sidebar_label: Publish or unpublish a form
sidebar_position: 50
description: Publish a formsflow.ai form so people can fill it in and start its workflow, or unpublish it to stop new submissions and make changes.
actions: [forms.publish, forms.unpublish]
---

# Publish or unpublish a form

In formsflow.ai, a form goes live when you publish it. From then on, the people you allowed can fill it in, and each submission starts the form's workflow. When you need to change the form or stop taking submissions, you unpublish it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form. See [Save the form](./build-style-and-save-a-form.md#save-the-form).
- The right people allowed to fill it in. See [Set who can edit, fill in and see submissions](./set-form-name-link-and-permissions.md#set-who-can-edit-fill-in-and-see-submissions).

## Publish a form

:::warning
Publishing makes the form live and locks all of it, including the layout and the flow. To change anything afterwards, you have to unpublish the form first.
:::

1. Go to **Build › Forms** and open your form.
2. If you have unsaved changes, select **Save**. **Publish** is unavailable until you do.
3. Select **Publish**.
4. In the **Confirm Publish** dialog, select **Publish this form**.

### If Publish is unavailable after you save

From 8.4, **Publish** is also unavailable while the form is missing content your organization requires. A banner starts "Required content is missing from this form."

:::warning
**Add it** adds the content and goes straight on to publishing.
:::

1. Select **Add it** on the banner.
2. In the **Confirm Publish** dialog, select **Publish this form**.

## Unpublish a form

:::warning
Unpublishing makes the form unavailable for new submissions. Submissions and tasks that already exist are kept, and you can publish the form again later.
:::

### From the form editor

1. Go to **Build › Forms** and open your form.
2. Select **Unpublish**.
3. In the **Unpublish** dialog, select **Unpublish This Form & Flow**.

### From the Forms list

1. Go to **Build › Forms**.
2. On the form's row, open the **Edit** dropdown.
3. Select **Unpublish**.
4. In the dialog, for example **Unpublish Site inspection?**, select **Unpublish Form**.

A message reads "Form unpublished successfully."

## Check that it worked

- After you publish, the form's status reads **Published** and the button reads **Unpublish**.
- After you unpublish, the status reads **Unpublished** and the button reads **Publish**.

The same status shows for the form in **Build › Forms**.

## Things to know

- To change a published form, unpublish it, save your changes, then publish it again.
- If you have only **Design › View forms & flows**, you may see **Unpublish** in a row's **Edit** dropdown, but it fails with "Form unpublish failed." Ask someone who can manage the form to unpublish it.
- From 8.4, the context you give the AI assistant for AI-assisted submissions (beta) isn't part of a version. Every version of the form shares it, and changes to its documents apply to a published form straight away.

## Next step

[Go back to an earlier version of a form](./go-back-to-an-earlier-version.md), if a change didn't work out.
