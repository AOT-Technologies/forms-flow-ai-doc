---
title: Go back to an earlier version of a form
sidebar_label: Go back to an earlier version
sidebar_position: 60
description: See the version history of a formsflow.ai form and its flow, restore an earlier version, or replace the form's layout or flow from a file.
actions: [versions.view-history, versions.revert, forms.replace-via-import]
---

# Go back to an earlier version of a form

<span className="badge badge--secondary">Added in 8.0</span>

formsflow.ai keeps a history of every form and of its flow. When a change didn't work out, you can see what changed and when, and go back to a version that worked. You can also replace the form's layout or flow with one from a file, for example a version exported from another form.

## Before you start

- To view the history: **Design › View forms & flows**
- To revert or replace: **Design › Manage forms & flows you create and that are shared with you**
- A saved form. See [Build, style and save a form](./build-style-and-save-a-form.md#save-the-form).
- To revert or replace, the form unpublished. See [Publish or unpublish a form](./publish-or-unpublish-a-form.md#unpublish-a-form).

## See the form's history

1. Go to **Build › Forms** and open your form.
2. Select **Form**, then **History**.

Each row shows the **Version**, when it was **Published on** and **Last saved**, and who it was **Saved by**. Select **Refresh** to load the latest entries.

To see the flow's history, select **Flow**, then **History**. The flow's history also shows each version's **Type**.

## Go back to an earlier form version

1. In **Form › History**, find the version you want.
2. Select **Revert**. A **Use Layout from Version** dialog opens.
3. Select **Replace Current Layout**. To leave the form as it is, select **Keep Current Layout**.
4. Check the layout in the **Builder**.
5. Select **Save** to keep it.

The row for the current version has no **Revert** button. **Revert** is unavailable while the form is published. Unpublish the form first.

## Go back to an earlier flow version

1. Select **Flow**, then **History**.
2. Find the version you want and select **Revert**. A **Use Flow from Version** dialog opens.
3. Select **Replace Current Flow**. To leave the flow as it is, select **Keep Current Flow**.

A toast reads "Process reverted successfully". The reverted flow counts as an unsaved change, so select **Save** to keep it.

## Replace a form with a file

Use this to bring a layout or flow from a file into the form you have open, instead of creating a new form. The file can be a .json form file or a .bpmn workflow file. Importing creates a new version of the form.

1. Open your form and select **Actions**.
2. Under **Import Form**, choose your file. The **Import Configuration** panel opens.
3. For **Layout** and **Flow**, choose the version to import from the file, or **Skip, do not import** to keep what the form has.
4. Select **Replace existing form**.

## Check that it worked

- After a form revert and save, the **Builder** shows the earlier layout when you reopen the form.
- After a flow revert and save, the **Flow** tab shows the earlier flow.
- After a replace, the form shows the imported layout or flow.

## Things to know

- If the form is published, the replace fails with "Cannot update a published form", and the panel shows **Try Again**. Unpublish the form, then start the import again.
- After a form's flow is switched to BPMN, **Revert** is hidden for its earlier no-code flow versions.
- If you have only **Design › View forms & flows**, you can see the history, but **Revert** is unavailable to you. You may also see the import panel, but an import fails for you.

## Next step

[Export or delete a form](./export-or-delete-a-form.md).
