---
title: Use BPMN for a workflow
sidebar_label: Use BPMN for a workflow
sidebar_position: 60
description: Switch a formsflow.ai form's workflow from the no-code builder to BPMN, or replace it with a BPMN file you already have.
actions: [workflows.create-bpmn, workflows.import-bpmn]
---

# Use BPMN for a workflow

BPMN is a standard notation for drawing processes. In formsflow.ai, you can use it in place of the no-code builder, or bring in a process that someone already drew. When you're done here, the form's workflow is a BPMN diagram that runs when someone submits the form.

- To turn the workflow you built from blocks into BPMN, [switch to BPMN](#switch-a-workflow-to-bpmn).
- To use a process you have as a .bpmn file, [import the file](#import-a-bpmn-file).

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form that you created, created with AI or imported.
- The form unpublished. You can't switch or import while it's published.
- To import: a .bpmn file of up to 20 MB.

## Switch a workflow to BPMN

:::warning
Switching to BPMN can't be undone. After the switch, you can't go back to the no-code builder for this form.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Flow**.
3. Select **Switch to BPMN**.
4. In the dialog, select **Switch**. To stay in the no-code builder, select **Keep editing in no-code**.
5. Make any changes you need in the BPMN editor.
6. Select **Save** to save the form.

If the dialog offers only **Cancel**, the form is published. Unpublish it, then start again.

## Import a BPMN file

:::warning
Importing replaces the form's current workflow as soon as you select **Replace existing form**. If that workflow was built in the no-code builder, the form uses BPMN from then on, and you can't go back to the no-code builder.
:::

1. Go to **Build › Forms** and open your form.
2. Select **Actions**.
3. Under **Import Form**, drag your .bpmn file onto the upload area, or select the area and choose the file.
4. Wait for the upload to finish. The message "Import successful!" at this point means only that the file was uploaded. The workflow hasn't changed yet.
5. Select **Replace existing form**. To stop without changing anything, select **Cancel**.

The button says "form", but a .bpmn file replaces only the workflow. The form's fields stay as they are.

If you see "There was an error in the upload", check that the form is unpublished and that the file is a .bpmn file. Then select **Try Again** and choose the file again.

## Check that it worked

- After a switch, the **BPMN** tab opens with your workflow as a BPMN diagram, and the **Flow** tab is unavailable.
- After an import, the form opens on its **Form** tab. Select **BPMN** to see the imported diagram.

## Things to know

- An import is saved as a new version of the workflow.
- If you can only view the workflow, you can still select **Switch to BPMN**, but the change is only on your screen. You see a read-only diagram, and nothing is saved.

## Next step

Publish the form so that new submissions start the workflow.
