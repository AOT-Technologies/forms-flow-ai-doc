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

Before you go somewhere with a poor connection, save the formsflow.ai forms you need on your device. When you're done, you're carrying those forms: you can open them and fill them in with no connection.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- The form is published, and its designer allows offline submissions. See [Let people fill in a form offline](./let-people-fill-in-a-form-offline.md).
- You have a connection, and offline mode is off. The offline menu items are hidden while offline mode is on.
- You're in the browser you'll use to fill in the form. The forms you carry are kept in that browser only.

## Make a form available offline

1. Go to **Submit › Forms**.
2. On the form's row, select the arrow next to **Submit**.
3. Select **Make available offline**.

If you don't see **Make available offline**, check the form's badge. **Offline** or **Update available** means you already carry it. With no badge and offline mode off, either the form doesn't allow offline submissions or offline submission is off for your organization. Ask the form's designer or your administrator.

## Check that it worked

- A toast says "The form is available offline."
- The form's row has an **Offline** badge.
- The form is listed under **Carrying** in **Submit › Offline**.

A different toast means one of these:

- It starts "The form is available offline, but these questions could not be downloaded and are hidden offline". You can use the form, but the questions it lists won't show offline. They come from nested forms that couldn't be downloaded.
- It starts "This form cannot be made available offline." The form wasn't saved, and the toast gives the reason. For a bundle, "Bundle forms are not available offline yet." means your installation isn't set up for offline bundles. Ask whoever runs it.

## Update your copy when the form changes

On a good connection, formsflow refreshes the forms you carry by itself: 15 seconds after the app opens, every 30 minutes, and after you reconnect. It skips this while offline mode is on or anything is waiting to sync.

When a form has changed since you saved it, its badge reads **Update available**. To update it yourself:

1. Go to **Submit › Forms**.
2. On the form's row, select the arrow next to **Submit**.
3. Select **Update offline copy**.

## Remove a form from this device

Submissions waiting to sync still sync after you remove their form, and drafts stay on the device. While you're offline, you can't continue a draft of a form you've removed.

To choose from the forms you carry:

1. Go to **Submit › Offline**.
2. Under **Carrying**, select **Remove** on the form's row.
3. In the **Remove this form?** dialog, select **Remove**.

To remove it from the forms list:

:::warning
From the forms list, the form is removed straight away, with no confirmation.
:::

1. Go to **Submit › Forms**.
2. On the form's row, select the arrow next to **Submit**.
3. Select **Remove from offline**.

Either way, a toast says "The form was removed from this device."

## Things to know

- Dropdowns that load their options from a server or web address aren't saved with the form, so those questions are hidden offline.
- If a form is unpublished, or its designer turns offline submissions off, your copy stays on the device until you remove it.
- If the designer turned offline submissions off, the server refuses submissions made from your copy, with the reason "Offline submissions are turned off for this form." See [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).
- Logging out removes the forms you carry from the device.

## Next step

[Fill in a form without a connection](./fill-in-a-form-without-a-connection.md).
