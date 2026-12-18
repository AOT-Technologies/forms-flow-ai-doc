---
title: View or revert to an earlier version
sidebar_label: View or revert versions
sidebar_position: 60
description: See the saved versions of a form and its flow, and bring back an earlier one.
actions: [versions.view-history, versions.revert]
---

# View or revert to an earlier version

<span className="badge badge--secondary">Added in 8.0</span>

When a change to a form or its flow doesn't work out, you don't have to rebuild what you had. formsflow.ai keeps earlier versions of a form and its flow, so you can look back at them and go back to one.

## Before you start

- To view history: **Design › View forms & flows**
- To revert: **Design › Manage forms & flows you create and that are shared with you**
- A form that has been saved at least once. See [Build and save a form](./build-and-save-a-form.md).
- To revert, the form must be unpublished. See [Publish or unpublish a form](./publish-a-form.md).

## View a form's version history

1. Go to **Build › Forms** and select **Edit** on the form's row.
2. Select **Form › History**.

The list shows each saved version of the form. To see the flow's versions, select **Flow › History** instead.

## Revert the form to an earlier version

1. Go to **Form › History**.
2. Find the version you want and select **Revert**.
3. The builder opens with that version loaded. Check it.
4. Select **Save** to keep it as the form's current layout.

If you don't save, the form keeps its current version.

## Revert the flow to an earlier version

:::warning
Reverting the flow replaces the flow on screen with the version you choose.
:::

1. Go to **Flow › History**.
2. Find the version you want and select **Revert**.

You see "Process reverted successfully", and the flow's layout opens with that version as a change you haven't saved yet.

## Check that it worked

The form builder or the flow layout shows the earlier version. For a form revert, **Save** becomes available so you can keep it.

## Things to know

- **Revert** is unavailable while the form is published. Unpublish it first.
- After a form's flow has been switched to BPMN, **Revert** is hidden for its earlier no-code flow versions.
- If you have only **Design › View forms & flows**, you can select **Revert**, but a form revert only shows the old version on screen and can't be saved, and a flow revert fails.

## Next step

[Export, replace, duplicate or delete a form](./export-replace-duplicate-or-delete-a-form.md)
