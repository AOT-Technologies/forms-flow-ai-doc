---
title: Name a form, share its link and set who can use it
sidebar_label: Name, link and permissions
sidebar_position: 30
description: Set a formsflow.ai form's name, description and link, copy the link to share, and choose who can edit it, fill it in and see submissions.
actions: [forms.edit-settings, forms.copy-link, forms.set-permissions]
---

# Name a form, share its link and set who can use it

In formsflow.ai, a form's settings decide how people reach it and who can do what with it. When you're done here, your form has a clear name and link, and only the right people can change it, fill it in and see what was submitted.

## Before you start

- To change settings and permissions: **Design › Manage forms & flows you create and that are shared with you**
- To copy the link: **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md), that you created or that is shared with you.
- To change anything, the form unpublished. See [Unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).

## Change the name and description

1. Go to **Build › Forms** and open your form.
2. Select **Form**, then **Settings**.
3. Under **Form Basics**, change **Form Name** and **Form Description**.
4. Select **Save**.

A form name can have letters, numbers, spaces, hyphens, underscores and parentheses. Other characters are removed as you type.

## Change the form's link

The **Custom URL** field sets the last part of the form's link.

:::warning
Changing the custom URL makes the previous link stop working. Anyone who has the old link can't open the form from it, so share the new link after you save.
:::

1. In **Form › Settings**, go to **Custom URL**.
2. Change the text after the fixed part of the link.
3. Select **Save**.

## Copy the form's link to share

1. In **Form › Settings**, go to **Custom URL**.
2. If you changed the link, select **Save** first.
3. Select the copy button next to the link (**Copy URL to clipboard**).

"URL copied" shows below the link. This is the form's public link, for people who fill it in without signing in. It works only when the form is published and **Also allow anonymous users to create submissions** is selected (see [Set who can edit, fill in and see submissions](#set-who-can-edit-fill-in-and-see-submissions)). Otherwise, people who aren't signed in see "Form not available".

## Set who can edit, fill in and see submissions

1. In **Form › Settings**, go to **Form Permissions**.
2. Under **Who Can View/Edit This Form**, choose:
   - **Only you**, or
   - **Owner and specific roles**, then select the roles.
3. Under **Who Can Create Submissions**, choose:
   - **Registered users**, or
   - **Specific roles**, then select the roles.
4. To let people fill in the form without signing in, select **Also allow anonymous users to create submissions**.
5. Under **Who Can View Submissions**, choose:
   - **Submitter**, or
   - **Submitter and specified roles**, then select the roles.
6. Select **Save**. The new permissions apply when you save.

## Check that it worked

- When you reopen **Form › Settings**, the name, description, link and permissions show the values you saved.
- The form's new name shows in **Build › Forms**.

## Things to know

- You can set permissions only on forms you created or that are shared with you. You don't need a separate administrator permission.
- If you have only **Design › View forms & flows**, you can open **Settings** and change fields on screen, but there's no **Save**, so the changes are lost. You can still copy the link.
- From 8.4, **Who Can Create Submissions** also has an **Allow offline submissions** checkbox (beta) when offline submission is on. It works independently of the anonymous users checkbox.

## Next step

[Send form answers to the workflow](./send-form-answers-to-the-workflow.md).
