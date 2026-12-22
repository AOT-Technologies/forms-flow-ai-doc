---
title: Export or delete a form
sidebar_label: Export or delete a form
sidebar_position: 70
description: Download a formsflow.ai form as a file to keep or reuse, or delete a form nobody has used.
actions: [forms.export, forms.delete]
---

# Export or delete a form

<span className="badge badge--secondary">Added in 8.0</span>

In formsflow.ai, you can download a form as a file to keep a copy or to import it into another form. When a form was never used, you can delete it to keep your Forms list tidy.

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

Your browser downloads the form as a .json file. You can import the file later as a new form, or into an existing form. See [Create a form](./create-a-form.md#import-a-form-from-a-file) and [Replace a form with a file](./go-back-to-an-earlier-version.md#replace-a-form-with-a-file).

## Delete a form

:::warning
Deleting a form is permanent and can't be undone. The form becomes inaccessible to everyone.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Actions**.
3. Under **Delete Form**, select **Delete Form**.
4. In the **Delete this form?** dialog, select **Delete Form**.

You can also delete an unpublished form from the Forms list: on the form's row, open the **Edit** dropdown and select **Delete**.

## Check that it worked

- After an export, the .json file is in your browser's downloads.
- After a delete, the form is no longer listed in **Build › Forms**, and a message reads "Form deleted successfully".

## Things to know

- **Delete Form** is unavailable while the form is published. Unpublish it first; see [Publish or unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).
- **Delete Form** is also unavailable once the form has submissions. The panel reads "This form cannot be deleted as it has submissions associated with it". If you no longer want people to use the form, unpublish it instead. Its submissions and tasks are kept.

## Next step

[Work with forms from an AI assistant](./work-with-forms-from-an-ai-assistant.md).
