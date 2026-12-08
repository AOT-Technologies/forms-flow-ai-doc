---
title: Take retired content off a form
sidebar_label: Take retired content off a form
sidebar_position: 70
description: Remove a retired governed content block from a form by saving the form's next change.
actions: [governed-content.retired-on-form]
---

# Take retired content off a form

When an administrator retires a governed content block, formsflow.ai takes it off a form the next time the form is saved. There's no separate step. Until then, the form keeps the retired wording, and on a published form respondents keep seeing it.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- The form carries the block, either as required content or as optional content. See [Keep required content on your forms](keep-required-content-on-forms.md) and [Add optional content to a form](add-optional-content-to-a-form.md).
- An administrator has retired the block. See [Change or retire a block](change-or-retire-a-block.md).

## Remove the retired block

**Save** is disabled until the form has an unsaved change, so the retired block comes off with the form's next real change.

1. Go to **Build › Forms** and open your form.

   :::warning
   Unpublishing a form makes it unavailable for new submissions. If you unpublish it in the next step, publish it again when you're done.
   :::

2. If the form is published, unpublish it. A published form can't be saved.
3. Make the change you need on the form.
4. Select **Save**.

## Check that it worked

After you save, the retired block is no longer on the form in the **Builder**.

## Things to know

- Until the form is saved, the builder shows a retired block like any other governed block.
- The form's **Content** tab doesn't list retired blocks, so it won't tell you a form carries one.
- A published form keeps a retired block, and respondents keep seeing it, until someone unpublishes the form and saves a change.
- If the form is missing required content when you unpublish it, add it before you publish again. See [Add missing required content and publish](keep-required-content-on-forms.md#add-missing-required-content-and-publish).
