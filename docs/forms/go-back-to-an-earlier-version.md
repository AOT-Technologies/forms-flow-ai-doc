---
title: Go back to an earlier version of a form
sidebar_label: Go back to an earlier version
sidebar_position: 60
description: See the version history of a formsflow.ai form and its flow, restore an earlier version, or replace the form's layout or flow from a file.
actions: [versions.view-history, versions.revert, forms.replace-via-import]
---

# Go back to an earlier version of a form

formsflow.ai keeps a history of every form and of its flow. When a change didn't work out, you can see what was saved and when, and go back to a version that worked. You can also replace the form's layout or flow with one from a file.

## Before you start

- To view the history: **Design › View forms & flows**
- To revert or replace: **Design › Manage forms & flows you create and that are shared with you**
- A saved form. See [Save the form](./build-style-and-save-a-form.md#save-the-form).
- To revert or replace, the form unpublished. See [Unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).

## See the history

1. Go to **Build › Forms** and open your form.
2. For the form's history, select **Form**, then **History**.
3. For the flow's history, select **Flow**, then **History**.

Each row shows the **Version**, when it was **Published on** and **Last saved**, and who it was **Saved by**. The flow's history also shows each version's **Type**.

## Go back to an earlier form version

:::warning
The earlier layout replaces the one in the **Builder**, including any changes you haven't saved. Save first if you might need them.
:::

1. In **Form › History**, find the version you want.
2. Select **Revert**. A dialog opens, for example **Use Layout from Version 1.2**.
3. Select **Replace Current Layout**. To leave the form as it is, select **Keep Current Layout**.
4. Check the layout in the **Builder**.
5. Select **Save** to keep it.

This brings back the form's layout. Check the form's name, description and permissions in **Form › Settings** yourself.

## Go back to an earlier flow version

:::warning
The earlier flow replaces the current one, including any changes you haven't saved. Save first if you might need them.
:::

1. Select **Flow**, then **History**.
2. Find the version you want and select **Revert**. A dialog opens, for example **Use Flow from Version 1.2**.
3. Select **Replace Current Flow**. To leave the flow as it is, select **Keep Current Flow**. A message reads "Process reverted successfully".
4. Select **Save** to keep it.

## Replace a form with a file

Use this to bring a layout or flow from a file into the form you have open, instead of creating a new form. The file can be a .json form file or a .bpmn workflow file.

:::warning
The import is saved as soon as you select **Replace existing form**. You don't get to review it first, and **Discard Changes** doesn't undo it. A .json file that holds both a form and its flow replaces both, along with the form's name, link, description, form variables and permissions.
:::

1. Open your form and select **Actions**.
2. Under **Import Form**, choose your file. formsflow checks it. Nothing in your form changes yet.
3. Select **Replace existing form**. To stop, select **Cancel** instead.
4. Check the form's fields, its flow and its settings.

If the import fails, the panel shows **Try Again**:

- If the form is published, you can't replace it. Unpublish it, then import the file again.
- If the file holds both a form and its flow, and another form already has the name or link in the file, the import fails. To copy a form you still have, [duplicate it](./create-a-form.md#duplicate-a-form) instead.

## Check that it worked

- After you revert the form and save, the **Builder** shows the earlier layout when you reopen the form.
- After you revert the flow and save, the **Flow** tab shows the earlier flow.
- After you replace a form, it shows the layout or flow from the file.

## Things to know

- **Revert** is unavailable while the form is published. The newest version has no **Revert** button.
- If the workflow was switched to BPMN, the **Flow** tab is unavailable and its history is in **BPMN › History**. **Revert** is hidden there for the earlier no-code versions.
- If you have only **Design › View forms & flows**, you can see the history, but you can't revert to a version or import a file. Ask someone who can manage the form.
- From 8.4, importing doesn't check governed content, the wording your organization controls. If the file has a changed governed block, a later save can fail with a message such as "'Privacy notice' cannot be modified". Import a file where the governed content is unchanged.

## Next step

[Publish the form again](./publish-or-unpublish-a-form.md#publish-a-form) so people can fill it in.
