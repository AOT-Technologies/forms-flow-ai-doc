---
title: Forms
sidebar_label: Overview
sidebar_position: 1
description: How forms work in formsflow.ai, from building and sharing a form to publishing it and keeping its versions, and who can do what.
actions: []
---

# Forms

A process usually starts with someone filling in a form: an application, a request, an inspection report. The people who design that form build it and decide who can fill it in and who can see the answers. Later, they need to change it without losing track of what was there before.

In formsflow.ai, you build forms in **Build › Forms**. Each form comes with its own workflow, so when someone submits the form, formsflow starts the steps that follow, such as reviews and approvals. When the form is ready, you publish it so people can fill it in. If it allows anonymous users, you can share its public link.

## How it works

### A form and its flow

Every form has two parts that you edit in the same place:

- **Form:** the fields people fill in, their layout, the form's settings, its style and its history.
- **Flow:** the workflow that runs when someone submits the form, plus the form variables the workflow can use.

You can build the fields yourself, import them from a file, or describe the form and let AI draft it. On the **Form** tab, AI drafts and changes the fields only. You review the result, then save it like any other change.

### Saved, published and unpublished

You save your changes as you work. Saving keeps the form, but nobody can fill it in yet.

When you publish a form, the people you allowed can open it and submit it, and each submission starts the form's workflow. Publishing locks the whole form, including the layout and the flow. To change a published form, you unpublish it, make the change, save it and publish it again.

Unpublishing stops new submissions. Submissions and tasks that already exist are kept.

### Form permissions

Each form has three permission settings, in **Form › Settings › Form Permissions**:

- **Who Can View/Edit This Form:** who can open the form in the editor. Either **Only you** or **Owner and specific roles**.
- **Who Can Create Submissions:** who can fill in the form. Either **Registered users** or **Specific roles**. You can also allow anonymous users, who don't sign in.
- **Who Can View Submissions:** who can see what was submitted. Either **Submitter** or **Submitter and specified roles**.

These settings are separate from the role permissions in **Manage › Roles**. A role permission decides what kind of work someone can do in formsflow. A form's permissions decide which forms they can do it on.

### Form variables

A form variable makes the answer to one form field available to the form's workflow, for example so the workflow can use a requested amount to decide what happens next. You choose which fields become form variables in **Flow › Variables › Form**.

### Versions

formsflow keeps a history of each form and of its flow. Each entry shows its version number, when it was saved and published, and who saved it. You can go back to an earlier version while the form is unpublished.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Form designer | Creates, imports, builds, styles, saves, publishes, unpublishes, duplicates and deletes forms, sets their permissions, and reverts to earlier versions | **Design › Manage forms & flows you create and that are shared with you** |
| Viewer | Finds forms, opens them read-only, exports them, views their history and copies their link | **Design › View forms & flows** |

A person can do an action if any of their roles grants the permission. A designer works on the forms they created and the forms shared with them through **Who Can View/Edit This Form**.

## What you need

- A role with one of the permissions above.
- To work on a form someone else created, the form shared with one of your roles.
- To create or edit forms with AI, the AI service. Your installation needs it set up by whoever runs it. On SaaS, it's already set up.

## Known limits

- A published form can't be changed. Unpublish it first.
- You can delete only a form that is unpublished and has no submissions.
- Changing a form's custom URL stops the old link from working.
- Creating and editing forms with AI has a daily limit for each person.
- Some controls show to people with only **Design › View forms & flows** but don't work for them. They can change things on screen, but there is no **Save**, so the changes are lost.

## Next steps

- [Create a form](./create-a-form.md)
- [Build, style and save a form](./build-style-and-save-a-form.md)
- [Name a form, share its link and set who can use it](./set-form-name-link-and-permissions.md)
- [Send form answers to the workflow](./send-form-answers-to-the-workflow.md)
- [Publish or unpublish a form](./publish-or-unpublish-a-form.md)
- [Go back to an earlier version of a form](./go-back-to-an-earlier-version.md)
- [Export or delete a form](./export-or-delete-a-form.md)
- [Permissions and locations for every forms action](./reference.md)
