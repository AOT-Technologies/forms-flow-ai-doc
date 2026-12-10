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

You can check what's waiting, send it, and keep it safe when your sign-in expires or you log out.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**. Signing in again and logging out need only a signed-in user.
- Offline submission is on for your organization. See [Turn on offline submission for your organization](./turn-on-offline-submission.md). While it's off, the offline tabs don't appear.

## See what is waiting, syncing and sent

1. Go to **Submit › Offline**.

The tab shows, from the top:

- the offline mode switch
- the sync row, for example **Sync: ask first**
- **Carrying**, with the number of forms you carry
- **Drafts on this device**, when you have any
- **Waiting to sync**, with a number when something is waiting
- **Needs attention**, with a number when something needs you

With nothing carried, drafted or waiting, the tab shows an empty state instead. The **What syncing means** tooltip explains sync.

When nothing is waiting, **Waiting to sync** shows one of these:

- For 10 minutes after the last send: "Everything you submitted has been sent."
- After that: "Nothing waiting to sync."
- If nothing was ever sent: "Nothing saved yet."

Under the first two, a line gives the time of the last send, for example "Last sent at 2:45 PM today." If the last send was on another day, the line gives the date instead of "today", for example "Last sent at 12 Oct, 2:45 PM."

While a sync runs, the tab shows a count of what's syncing, not a progress bar.

## Sync waiting submissions now

With sync set to **ask first**, your submissions wait until you send them. **Sync now** shows only when sync is set to **ask first**, you have a connection, nothing is syncing and something is waiting.

1. Go to **Submit › Offline**.
2. Under **Waiting to sync**, select **Sync now**.

When you come back online, the banner that tells you so also has **Sync now**.

**Sync now** also re-sends failed submissions that still have tries left.

## Check that it worked

A toast gives the number sent, for example "3 form(s) sent." **Waiting to sync** then says "Everything you submitted has been sent." with the time of the last send.

- If the toast says "Your sign-in has expired. Sign in again to send them.", sign in again (below), then select **Sync now**.
- If a toast says you're offline, what's still listed under **Waiting to sync** wasn't sent. With sync set to **ask first**, select **Sync now** again when you're back online.

## Change when this device syncs

The sync row shows **Sync: automatically** or **Sync: ask first**. Under it, "Your organization's default." means you're using your organization's choice. "You changed this. Your organization's default is to …" means you've changed it on this device.

**Change** shows only when your installation has automatic sync set up.

1. Go to **Submit › Offline**.
2. In the sync row, select **Change** to switch to the other mode. Or select the arrow next to **Change** and choose **Automatically** or **Ask first**.

Your choice applies to this browser only. Logging out resets it.

## Sign in again after your sign-in expires

With offline submission on, an expired sign-in doesn't log you out. Your unsent work stays on the device, but nothing can be sent until you sign in again. A banner says "Your sign-in has expired. Sign in again to continue."

1. In the banner, select **Sign in**.
2. Sign in.

You can start formsflow with no connection for up to 24 hours after you were last online.

## Log out with unsent work on this device

:::warning
Logging out deletes your offline data from this device, including drafts on this device and submissions waiting to sync. This can't be undone. Sync first if you can.
:::

1. In the sidebar, select **Logout**.
2. If anything is unsent, a dialog asks first. Depending on what's on the device, its title is **Log out without sending?**, **Log out and delete your drafts?** or **Log out while syncing?** (with, for example, "Syncing 2 of 5.").
3. Choose one:
   - **Sync and log out**, to send what's waiting first. While a sync is running, this reads **Log out when done**. It shows only when you're online and something is waiting to sync.
   - **Log out anyway**, to log out and delete what's on the device.
   - **Cancel**, to stay signed in.

When you're offline, or when only drafts are on the device, the dialog has only **Cancel** and **Log out anyway**. To keep your work, select **Cancel** and sync when you're back online.

If the dialog can't show, for example on an admin page, the browser's own confirm box asks instead. With no drafts on the device, it reads, for example: "3 submission(s) haven't been sent. Logging out deletes them from this device, and this can't be undone. Log out anyway?" With drafts, it counts them too.

## Things to know

- The **Offline** tab shows only this device's submissions.
- Failed submissions are listed under **Needs attention** on the same tab. There's no separate tab. The number shows on the **Offline** tab and on **Submit** in the sidebar.
- The logout check runs once, in the tab where you log out. It covers the offline data that all your tabs share.

## Next step

[Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).
