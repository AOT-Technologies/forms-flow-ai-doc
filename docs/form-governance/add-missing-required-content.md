---
title: Add missing required content and publish
sidebar_label: Add missing required content
sidebar_position: 80
description: Find out why Publish is unavailable on a formsflow.ai form, add the required wording it's missing, and publish it.
actions: [governed-content.publish-check]
---

# Add missing required content and publish

<span className="badge badge--secondary">Added in 8.4</span>

If a formsflow.ai form is missing wording your organization requires, **Publish** is unavailable. A banner on the form lets you add the wording and go straight on to publishing, so the form doesn't go live without it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- You have a form to work on: create a new form, create a new form using AI, or import an existing form.
- Your organization has at least one active required block. See [Add approved wording to the content library](./add-approved-wording-to-the-library.md).

## Why a form is missing required content

- The form was created before the required block was.
- The form was imported.
- An administrator changed an optional block to required, and the form doesn't carry it.
- The form was changed outside the form builder.

Saving the form doesn't add the block.

## Find the banner

1. Go to **Build › Forms** and open your form.
2. Look for the warning banner above the page header.

The banner says: "Required content is missing from this form. This form was changed outside the builder. Adding it restores the content and publishes." The wording is the same whatever the cause, so you can see it on a form that was never changed outside the builder.

### If the form is published

The banner shows only on unpublished forms.

:::warning
Unpublishing makes the form unavailable for new submissions until you publish it again.
:::

1. Select **Unpublish**.
2. In the dialog, select **Unpublish This Form & Flow**. If the form is missing required content, the banner appears.

## Add the content and publish

:::warning
**Add it** also starts the publish steps. If you want to check or move the wording first, follow [Add the content without publishing](#add-the-content-without-publishing) instead.
:::

1. Select **Add it** on the banner. formsflow adds every missing required block below the **Submit** button, or on the last page of a wizard form.
2. If the form has no title, enter a name when formsflow asks for one. formsflow saves the form when you enter it.
3. If the form hasn't been migrated, a migration dialog opens instead of the publish dialog. Migrate the form. formsflow returns you to the forms list without saving the added blocks, so open the form and select **Add it** again.
4. In the publish dialog, select **Publish This Form**. formsflow saves the form and publishes it.

## Add the content without publishing

1. Select **Add it** on the banner.
2. Select **Cancel** in the dialog that opens. The blocks stay on the form as an unsaved change, and the banner goes away.
3. Move the blocks if you need to. See [Move a governed block](./build-a-form-with-required-content.md#move-a-governed-block).
4. Select **Save**.
5. When you're ready, select **Publish**.

If you leave without saving, the form is still missing the blocks and the banner shows the next time you open it.

## Check that it worked

The banner is gone. In the **Builder**, each added block shows a strip with **Governed** and **Locked**. If you published, the form's status reads **Published**.

## Things to know

- When an administrator creates a required block, every existing form is missing it until a designer adds it. Published forms stay live as they are.
- The banner shows only to people who can manage forms.
