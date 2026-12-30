---
title: Name a form, share its link and set who can use it
sidebar_label: Name, link and permissions
sidebar_position: 30
description: Set a formsflow.ai form's name, description and link, copy the link to share, and choose who can edit it, fill it in and see submissions.
actions: [forms.edit-settings, forms.copy-link, forms.set-permissions]
---

# Name a form, share its link and set who can use it

<span className="badge badge--secondary">Added in 8.0</span>

In formsflow.ai, a form's settings decide how people find it and who can do what with it. When you're done here, your form has a clear name and link, and only the right people can change it, fill it in and see what was submitted.

## Before you start

- To change settings and permissions: **Design › Manage forms & flows you create and that are shared with you**
- To copy the link: **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**
- A form, from [Create a form](./create-a-form.md), that you created or that is shared with you.

## Change the name and description

1. Go to **Build › Forms** and open your form.
2. Select **Form**, then **Settings**.
3. Under **Form Basics**, change **Form Name** and **Form Description**.
4. Select **Save**.

## Change the form's link

The **Custom URL** field sets the last part of the form's link.

:::warning
Changing the custom URL makes the previous link stop working. Anyone who has the old link can't open the form from it. Share the new link after you save.
:::

1. In **Form › Settings**, go to **Custom URL**.
2. Change the text after the fixed part of the link.
3. Select **Save**.

## Copy the form's link to share

1. In **Form › Settings**, go to **Custom URL**.
2. Select the copy button next to the link (**Copy URL to clipboard**).

"URL copied" shows next to the field. Paste the link wherever you share the form with the people who fill it in. They can open it once the form is published.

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
6. Select **Save**.

The new permissions apply when you save.

## Check that it worked

- When you reopen **Form › Settings**, the name, description, link and permissions show the values you saved.
- The form's new name shows in **Build › Forms**.

## Things to know

- You can set permissions only on forms you created or that are shared with you. No separate administrator permission is needed.
- If you have only **Design › View forms & flows**, you can open **Settings** and change fields on screen, but there's no **Save**, so the changes are lost. You can still copy the link.

## Next step

[Send form answers to the workflow](./send-form-answers-to-the-workflow.md).
