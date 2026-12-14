---
title: Take retired content off a form
sidebar_label: Take retired content off a form
sidebar_position: 70
description: Learn when formsflow.ai removes a retired governed content block from your form, and how to make it come off a draft or a published form.
actions: [governed-content.retired-on-form]
---

# Take retired content off a form

<span className="badge badge--secondary">Added in 8.4</span>

When your organization retires approved wording, formsflow.ai takes the retired block off your form the next time you save a change to it. There's nothing extra to do. If the form is published, you need to unpublish it before you can save it, so the old wording stays on it until you do.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form that carries a governed block, either required content or optional content you switched on. See [Build a form with required content](./build-a-form-with-required-content.md) and [Add or remove optional content on a form](./add-or-remove-optional-content.md).
- An administrator has retired the block. See [Retire a block you no longer need](./retire-a-block.md).

## How you know a block is retired

You aren't told on the form. Until the form is saved, the **Builder** shows a retired block like any other governed block, and the form's **Content** tab doesn't list it. Your administrator can see retired blocks in **Manage › Content**, where they carry a **Retired** chip.

## Take a retired block off an unpublished form

1. Go to **Build › Forms** and open your form.
2. Make the change you need on the form.
3. Select **Save**.

**Save** is available only when the form has an unsaved change. The retired block comes off when the save goes through.

## Take a retired block off a published form

:::warning
While the form is unpublished, it's unavailable for new submissions. Publish it again as soon as your change is saved.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Unpublish**, then confirm with **Unpublish This Form & Flow**.
3. Make the change you need on the form.
4. Select **Save**. If formsflow asks how to save this version, choose **Create a new version** or **Update current version**. The retired block comes off when the save goes through.
5. Select **Publish**, then confirm with **Publish This Form**.

## Check that it worked

After the save, the retired block is no longer on the form in the **Builder**.

## Things to know

- If your form is missing required content when you unpublish it, a "Required content is missing" banner appears and **Publish** stays unavailable until you add it. See [Add missing required content and publish](./add-missing-required-content.md).

## Next step

[Add missing required content and publish](./add-missing-required-content.md).
