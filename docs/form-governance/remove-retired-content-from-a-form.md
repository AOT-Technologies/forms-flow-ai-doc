---
title: Take retired content off a form
sidebar_label: Take retired content off a form
sidebar_position: 70
description: Remove wording your organization has retired from a form by saving the form with a change.
actions: [governed-content.retired-on-form]
---

# Take retired content off a form

When your organization retires a block of approved wording, formsflow.ai takes it off each form the next time that form is changed and saved. You don't remove it yourself, but until the form is saved, respondents still see the retired wording.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- The form carries a governed block, added when the form was created or from its **Content** tab. See [Keep required content on your forms](keep-required-content-on-forms.md) and [Add optional content to a form](add-optional-content-to-a-form.md).
- A content administrator has retired the block. See [Change or retire a block](change-or-retire-a-block.md).

## Save the form to remove the retired block

1. Go to **Build › Forms** and open your form.
2. If the form is published, unpublish it. A published form can't be saved.
3. Make the change you need on the form. **Save** stays disabled until the form has an unsaved change.
4. Select **Save**.

formsflow.ai removes the retired block when it saves the form. If you unpublished the form, publish it again when you're ready.

## Check that it worked

After the save, the retired block is no longer in the **Builder**.

## Things to know

- Until the form is saved, the builder shows a retired block like any other governed block, with the **Governed** and **Locked** strip.
- The form's **Content** tab doesn't list retired blocks or say that a form carries one. If you have **Manage › Governed content**, you can check for the **Retired** chip in the content library at **Manage › Content**. Otherwise, ask a content administrator.
- A published form keeps the retired block until someone unpublishes it and saves it.
