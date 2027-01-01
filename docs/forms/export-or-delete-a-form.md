---
title: Export or delete a form
sidebar_label: Export or delete a form
sidebar_position: 70
description: Download a formsflow.ai form as a file to keep or reuse, or delete a form that has no submissions.
actions: [forms.export, forms.delete]
---

# Export or delete a form

In formsflow.ai, you can download a form as a file, to keep a copy or to import it somewhere else. You can also delete a form that was never used, so it no longer shows in your Forms list.

## Before you start

- To export: **Design › View forms & flows**
- To delete: **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md).
- To delete, the form unpublished and with no submissions.

## Export a form

1. Go to **Build › Forms** and open your form.
2. Select **Actions**.
3. Under **Export Form**, leave the format as **JSON**.
4. Select **Export**.

Your browser downloads the form as a .json file. To use the file, see [Import a form from a file](./create-a-form.md#import-a-form-from-a-file) or [Replace a form with a file](./go-back-to-an-earlier-version.md#replace-a-form-with-a-file).

## Delete a form

:::warning
Deleting a form is permanent and can't be undone. Nobody can open the form afterwards. If you might need it again, export it first.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Actions**.
3. Under **Delete Form**, select **Delete Form**.
4. In the **Delete this form?** dialog, select **Delete Form**.

You can also delete an unpublished form from the Forms list:

1. On the form's row, open the **Edit** dropdown and select **Delete**.
2. In the dialog, for example **Delete Site inspection?**, select **Delete**.

## Check that it worked

- After an export, the .json file is in your browser's downloads.
- After a delete, the form is no longer listed in **Build › Forms**.

## Things to know

- **Delete Form** is unavailable while the form is published. Unpublish it first; see [Unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).
- You can't delete a form that has submissions. To stop people using it, unpublish it instead. Its submissions and tasks are kept.
- From 8.4, the export doesn't include what you set up for AI-assisted submissions (beta): the settings, context text and documents. Keep your own copy of the text and documents if you need them.

## Next step

[Create another form](./create-a-form.md).
