---
title: Send what you filled in offline
sidebar_label: Send what you filled in offline
sidebar_position: 60
description: See what is waiting on your device, sync it to formsflow.ai, choose when your device syncs, and sign in or log out without losing unsent work.
actions: [offline.view-sync-status, offline.sync-now, offline.change-sync-mode, offline.sign-in-again, offline.log-out-unsent]
---

# Send what you filled in offline

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

What you save offline stays on your device until it syncs. A submission is sent once formsflow has received it. Then formsflow saves it and starts the form's workflow.

Check what's waiting, send it, and keep it safe when your sign-in expires or you log out.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**. Signing in again and logging out need no permission beyond being signed in.
- Offline submission is on for your organization. While it's off, the **Offline** tab doesn't appear.

## See what is waiting, syncing and sent

1. Go to **Submit › Offline**.

The tab shows, from the top:

- the offline mode switch
- the sync row, for example **Sync: ask first**
- **Carrying**, with the number of forms you carry
- **Drafts on this device**, when you have any
- **Waiting to sync**, with a number when something is waiting
- **Needs attention**, with a number when something needs you

With nothing carried, drafted or waiting, the tab shows an empty state instead. To see what syncing means, point to the information icon next to **Waiting to sync**.

When nothing is waiting, **Waiting to sync** shows one of these:

- For 10 minutes after your last send: "Everything you submitted has been sent." with "Last sent at 2:45 PM today." (on another day, it gives the date as well as the time).
- After that: "Nothing waiting to sync."
- If nothing has ever been sent from this device: "Nothing saved yet."

While a sync runs, the section shows how many submissions are syncing.

## Sync waiting submissions now

With sync set to **ask first**, your submissions wait until you send them. **Sync now** shows only when sync is set to **ask first**, you have a connection, nothing is syncing, and something is waiting.

1. Go to **Submit › Offline**.
2. Under **Waiting to sync**, select **Sync now**.

When you come back online with submissions waiting, a banner also says how many are waiting, with a **Sync now** button.

**Sync now** also re-sends failed submissions that still have tries left.

## Check that it worked

Your submissions show **Syncing** under **Waiting to sync** while formsflow finishes them. When they're done, **Waiting to sync** says "Everything you submitted has been sent." with the time of the last send.

If the toast says "Your sign-in has expired. Sign in again to send them.", sign in again (below), then select **Sync now**.

If the connection drops during the sync, a toast says you're offline. With sync set to **ask first**, select **Sync now** again when you're back online.

## Change when this device syncs

The sync row shows **Sync: automatically** or **Sync: ask first**. Under it, "Your organization's default." means you're using your organization's choice. "You changed this." means you've changed it on this device, and the note says what your organization's default is.

**Change** shows only when your installation has automatic sync set up.

1. Go to **Submit › Offline**.
2. In the sync row, select **Change** to switch to the other mode. Or select the arrow next to **Change** and choose **Automatically** or **Ask first**.

Your choice applies to this browser only, and logging out resets it to your organization's default.

## Sign in again after your sign-in expires

With offline submission on, an expired sign-in doesn't log you out. Your unsent work stays on the device, but nothing can be sent until you sign in again. A banner says "Your sign-in has expired. Sign in again to continue."

1. In the banner, select **Sign in**.
2. Sign in.

Before you sign in, formsflow saves the open form as a draft on this device. It does this when the form has a draft or changed answers, and you opened it in offline mode or from a draft on this device.

You can start formsflow with no connection for up to 24 hours after you were last online.

## Log out with unsent work on this device

:::warning
Logging out deletes your offline data from this device, including drafts on this device and submissions waiting to sync. This can't be undone. Sync first if you can.
:::

1. In the sidebar, select **Logout**.
2. If anything is unsent, formsflow asks first. The dialog title is **Log out without sending?**, **Log out while syncing?** (with, for example, "Syncing 2 of 5."), or **Log out and delete your drafts?** when only drafts are on the device.
3. Choose one:
   - **Sync and log out** sends what's waiting and logs you out once nothing is left on the device. If some submissions can't be sent, the dialog says so and you stay signed in. While a sync is running, this button reads **Log out when done**.
   - **Log out anyway** logs you out and deletes what's on the device.
   - **Cancel** keeps you signed in.

When you're offline, the dialog has only **Cancel** and **Log out anyway**. Select **Cancel** and log out when you're back online and your work has synced.

On some pages, such as admin pages, the browser's own confirm box asks instead, for example: "3 submission(s) haven't been sent. Logging out deletes them from this device, and this can't be undone. Log out anyway?"

## Things to know

- The **Offline** tab shows only this device's submissions.
- Failed submissions are listed under **Needs attention** on the same tab. The number is shown on the **Offline** tab and on **Submit** in the sidebar.
- The logout check runs once, in the tab where you log out. It covers the offline data that all your tabs share.

## Next step

[Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).
