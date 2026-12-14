---
title: Add missing required content and publish
sidebar_label: Add missing required content
sidebar_position: 80
description: Add the required wording a formsflow.ai form is missing, so you can publish it, using Add it on the Required content is missing banner.
actions: [governed-content.publish-check]
---

# Add missing required content and publish

<span className="badge badge--secondary">Added in 8.4</span>

formsflow.ai won't publish a form that's missing your organization's required wording. A banner on the form tells you when it's missing, and one button adds it back and starts publishing. When you're done, the form carries every required block and people can fill it in.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form to work on. You can create a new form, create a new form using AI, or import an existing form.
- Your organization has at least one required block in its content library. See [Add approved wording to the content library](./add-approved-wording-to-the-library.md).
- The form is unpublished. The banner shows only on unpublished forms.

## Why a form is missing required content

A form misses a required block when:

- it was created before the required block existed;
- it was imported with **Upload an existing form**;
- it was saved somewhere other than the form builder without the block;
- an optional block it doesn't carry was changed to required.

Saving the form doesn't add the block. You add it from the banner.

## Find the banner

1. Go to **Build › Forms** and open your form.

If the form is missing required content, a warning banner above the page header reads: "Required content is missing from this form. This form was changed outside the builder. Adding it restores the content and publishes." The banner stays until the content is added. While it shows, **Publish** is unavailable.

The banner uses the same wording whatever the reason the content is missing.

If the form is published, you don't see the banner. Select **Unpublish** and confirm with **Unpublish This Form & Flow** to see it. While the form is unpublished, it's unavailable for new submissions.

## Add the missing content and publish

:::warning
**Add it** also starts publishing. After you confirm, formsflow saves and publishes the form. If you're not ready to publish, select **Cancel** in the dialog that follows: the content stays on the form as an unsaved change.
:::

1. Select **Add it** on the banner. formsflow adds every missing required block below the **Submit** button and opens a dialog to start publishing. On a wizard form, the blocks go on the last page.

   The dialog is usually the publish confirmation. If the form hasn't been migrated yet, the migration dialog opens first. If the form has no title, a dialog asks you to name it first.

2. Select **Publish This Form**.

## If you cancel instead

1. Select **Cancel** in the dialog.

The required blocks stay on the form as an unsaved change, and the banner goes away. Select **Save** to keep them, and **Publish** when you're ready.

## Check that it worked

The banner is gone, the form's status reads **Published**, and the required blocks show in the **Builder** with a **Governed** and **Locked** strip, below the **Submit** button.

## Things to know

- Every existing form reaches this state when an administrator creates a new required block or changes an optional block to required.
- You can drag the added blocks to another position. See [Build a form with required content](./build-a-form-with-required-content.md#move-a-governed-block).
- Added blocks use the library's current wording.
