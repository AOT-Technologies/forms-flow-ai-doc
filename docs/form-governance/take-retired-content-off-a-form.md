---
title: Take retired content off a form
sidebar_label: Take retired content off a form
sidebar_position: 70
description: Get withdrawn wording off a formsflow.ai form after an administrator retires its block, on unpublished and published forms.
actions: [governed-content.retired-on-form]
---

# Take retired content off a form

<span className="badge badge--secondary">Added in 8.4</span>

When an administrator retires approved wording, formsflow.ai takes it off your form the next time the form is saved. You don't remove the block yourself. A published form can't be saved, so it keeps showing the old wording until you unpublish it and save a change.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- Your form carries a governed block. See [Build a form with required content](./build-a-form-with-required-content.md) or [Add or remove optional content on a form](./add-or-remove-optional-content.md).
- An administrator has retired that block. See [Retire a block you no longer need](./retire-a-block.md).

## How to tell that a block is retired

The form doesn't tell you. Until the form is saved, a retired block looks the same as any other governed block in the **Builder**, and the **Content** tab doesn't list retired blocks. If you're not sure, ask an administrator who manages the content library: retired blocks have a **Retired** chip there.

## Take a retired block off an unpublished form

1. Go to **Build › Forms** and open your form.
2. Make a change to the form. **Save** is unavailable until the form has an unsaved change.
3. Select **Save**.

## Take a retired block off a published form

:::warning
Unpublishing makes the form unavailable for new submissions until you publish it again.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Unpublish**.
3. In the dialog, select **Unpublish This Form & Flow**.
4. Make a change to the form.
5. Select **Save**.
6. If a dialog asks how to save this version, select **Create a new version** or **Update current version**.
7. Select **Publish**.
8. In the dialog, select **Publish This Form**.

If **Publish** is unavailable and a "Required content is missing" banner shows, the form also lacks a required block. See [Add missing required content and publish](./add-missing-required-content.md).

## Check that it worked

After the save, the retired block is gone from the form in the **Builder**.

## Next step

[Add missing required content and publish](./add-missing-required-content.md)
