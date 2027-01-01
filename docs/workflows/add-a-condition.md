---
title: Take different paths with a condition
sidebar_label: Take different paths with a condition
sidebar_position: 40
description: Add a true/false condition to a formsflow.ai workflow so that different answers lead to different steps.
actions: [workflows.add-condition]
---

# Take different paths with a condition

Not every submission needs the same steps. A small expense might need no review, while a large one goes to a manager.

In formsflow.ai, a **Condition** block checks the answers in a submission and sends the workflow down a **True** or a **False** branch. When you're done here, your workflow handles each case differently.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A saved form that you created, created with AI or imported, with the fields you want to check.
- The form unpublished.
- The workflow open in the no-code builder. See [Build a form's workflow](./build-a-workflow.md#open-the-workflow).

## Add a condition

This example checks whether an amount is greater than 1000.

1. In **Flow › Layout**, select **+** where the path should split.
2. Select **Condition**, then **Next**. The **Add A Condition** dialog opens.
3. In **Condition Name**, enter a name, for example "Large amount".
4. Under **Expression**, open **Choose a variable or value** and select the variable to check, for example the amount. If it isn't listed, [pick it from the form](#pick-a-variable-that-isnt-listed).
5. Open **Choose an operator** and select one, for example **Greater**.
6. Open the next **Choose a variable or value**, select **Enter custom value**, type the value, for example 1000, and press Enter. To compare with another answer, select a variable instead.
7. To check more than one thing, select **And** or **Or** as the next operator, then add the next comparison in the same way.
8. Select **Save and Apply**. The block appears with two branches, **True** and **False**.
9. On each branch, select **+** and add the steps for that case.
10. Select **Save** to save the form.

If you add a condition between two existing blocks, the blocks after it move to the **True** branch.

## Pick a variable that isn't listed

You don't need to create a form variable before you use it in a condition.

1. In **Choose a variable or value**, select **Select additional variables**. The **Select Variable** dialog shows your form.
2. Select a field in the form, or select from the lists **Form specific variables** and **System variables**.
3. Select **Select Variable**.

If **Select additional variables** isn't there, the form hasn't been saved yet. Save the form, then add the condition.

## Operators

| Symbol | Name in the list | What it does |
| --- | --- | --- |
| = | **Equals** | True when both sides are the same |
| &gt; | **Greater** | True when the left side is greater than the right |
| &lt; | **Less** | True when the left side is less than the right |
| &gt;= | **GreaterEqual** | True when the left side is greater than or equal to the right |
| &lt;= | **LessEqual** | True when the left side is less than or equal to the right |
| CONTAINS | **Contains** | True when the text on the left includes the text on the right |
| AND | **And** | True when the comparisons on both sides are true |
| OR | **Or** | True when at least one of the comparisons is true |
| + | **Add** | Adds two values. A value you type counts as text, so it's joined to the other value instead of added |
| - | **Subtract** | Subtracts the right value from the left |
| * | **Multiply** | Multiplies two values |
| / | **Divide** | Divides the left value by the right |

## Edit a condition

1. In **Flow › Layout**, select the condition.
2. Change its name, variables, operators or values.
3. Select **Save and Apply**.
4. Select **Save** to save the form.

## Check that it worked

The condition shows in **Flow › Layout** with the name you gave it, and with a **True** and a **False** branch. Select it to see its expression.

## Things to know

- **Save and Apply** is unavailable until the condition has a name and an expression. An expression can't end with an operator.
- Deleting a condition also deletes everything on both of its branches. See [Delete a block](./delete-a-block.md).

## Next step

[Delete a block](./delete-a-block.md) you no longer need.
