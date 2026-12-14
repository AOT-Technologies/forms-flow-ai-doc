---
title: Take a form with you to use offline
sidebar_label: Take a form with you to use offline
sidebar_position: 30
description: Save a formsflow.ai form on your device so you can fill it in without a connection, keep it up to date, and remove it when you're done.
actions: [offline.take-form-offline, offline.remove-form-offline]
---

# Take a form with you to use offline

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Before you go somewhere with a poor connection, save the formsflow.ai forms you need on your device. When you're done, you're carrying those forms: you can open and fill them in with no connection, and what you submit starts the form's workflow once it syncs.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- The form is published, and its designer has allowed offline submissions. See [Let people fill in a form offline](./let-people-fill-in-a-form-offline.md).
- Do this with a connection and offline mode off. The offline items in the form's menu are hidden while offline mode is on.
- Use the browser you'll fill the form in with. The forms you carry, drafts on this device and submissions waiting to sync are kept in that browser only.

## Make a form available offline

1. Go to **Submit › Forms**.
2. On the form's row, open the **Submit ▾** menu.
3. Select **Make available offline**.

## Check that it worked

A toast says "The form is available offline." The form's row shows the **Offline** badge, and the form is listed under **Carrying** in **Submit › Offline**.

If some nested forms couldn't be downloaded, the toast starts "The form is available offline, but these questions could not be downloaded and are hidden offline:" and lists those questions. You can use the form offline without them.

If the toast says "This form cannot be made available offline.", it gives the reason. For a bundle, "Bundle forms are not available offline yet." means your installation doesn't have offline bundles set up. Ask whoever runs your installation.

## Keep the copy up to date

While you have a good connection, formsflow refreshes the forms you carry by itself: 15 seconds after the app opens, every 30 minutes, and after you reconnect. It skips this while offline mode is on or while anything is waiting to sync.

When a form has changed and your copy is out of date, its row shows **Update available** instead of **Offline**. To refresh it yourself:

1. Go to **Submit › Forms**.
2. On the form's row, open the **Submit ▾** menu.
3. Select **Update offline copy**.

## Remove a form from this device

Removing a form from its row happens straight away, without asking. The **Carrying** list asks you first.

To remove it from the row:

1. Go to **Submit › Forms**.
2. On the form's row, open the **Submit ▾** menu.
3. Select **Remove from offline**.

To remove it from the **Carrying** list:

1. Go to **Submit › Offline**.
2. Under **Carrying**, select **Remove** on the form's row.
3. In the **Remove this form?** dialog, select **Remove**. To keep it, select **Cancel**.

A toast says "The form was removed from this device."

Anything from that form that's waiting to sync still syncs. Drafts of that form stay on the device.

## Things to know

- Dropdowns that load their options from a server or web address aren't saved with the form, so those questions are hidden offline.
- If the form is unpublished, or its designer turns offline submissions off, your copy stays on the device until you remove it.
- If the designer turns offline submissions off for the form, the server refuses submissions made from your copy with the reason "Offline submissions are turned off for this form." They're listed under **Needs attention**. See [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).

## Next step

[Fill in a form without a connection](./fill-in-a-form-without-a-connection.md).
