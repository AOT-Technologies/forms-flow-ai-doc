---
title: Set a form's details, link and permissions
sidebar_label: Set details, link and permissions
sidebar_position: 30
description: Name and describe a form, set and copy its public link, and choose who can edit it, submit it and see its submissions.
actions: [forms.edit-settings, forms.copy-link, forms.set-permissions]
---

# Set a form's details, link and permissions

<span className="badge badge--secondary">Added in 8.0</span>

A clear name and description help people find the right form, and the public link is how submitters reach it. In formsflow.ai you set these on the form's **Settings** tab, along with who can edit the form, who can fill it in, and who can see what was submitted.

## Before you start

- To change details and permissions: **Design › Manage forms & flows you create and that are shared with you**. You can set permissions only on forms you created or that are shared with you.
- To copy the link: **Design › View forms & flows** or **Design › Manage forms & flows you create and that are shared with you**
- A form to work on. See [Find or create a form](./find-or-create-a-form.md).
- To save changes, the form must be unpublished. See [Publish or unpublish a form](./publish-a-form.md).

## Change the form's name, description and URL

1. Go to **Build › Forms**, select **Edit** on the form's row, then select **Form › Settings**.
2. Under **Form Basics**, change **Form Name** and **Form Description** as needed.

:::warning
Changing the URL makes the form's previous link stop working. Anyone who saved or shared the old link can't reach the form with it.
:::

3. In **Custom URL**, change the last part of the form's link if you need to.
4. Select **Save**.

Each form's URL must be unique. If another form already uses it, choose a different one.

## Copy the form's public link

1. Open the form and select **Form › Settings**.
2. In **Custom URL**, select the copy button next to the link.

You see "URL copied" under the link. Paste the link wherever you share the form with submitters.

## Choose who can edit the form, submit it and see submissions

1. Open the form and select **Form › Settings**.
2. Under **Form Permissions**, set **Who Can View/Edit This Form**:
   - **Only you**, or
   - **Owner and specific roles**, then choose the roles.
3. Set **Who Can Create Submissions**:
   - **Registered users**, for everyone who can sign in, or
   - **Specific roles**, then choose the roles.
4. To let people fill in the form without signing in, select **Also allow anonymous users to create submissions**.
5. Set **Who Can View Submissions**:
   - **Submitter**, so people see only their own submissions, or
   - **Submitter and specified roles**, then choose the roles that can see everyone's submissions.
6. Select **Save**.

The new permissions apply when you save.

## Check that it worked

After you save, **Save** is unavailable until you make another change. Reopen **Form › Settings** to see the saved name, URL and permissions.

## Things to know

- If you have only **Design › View forms & flows**, you can open **Settings** and change fields on screen, but there's no **Save**, so your changes are lost.
- Anyone who can open a form's **Settings** tab can copy its link.
- Permissions can also be viewed and set from an AI assistant. See [Work with forms from an AI assistant](./work-with-forms-from-an-ai-assistant.md).

## Next step

[Choose the form fields your flow can use](./manage-form-variables.md)
