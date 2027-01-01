---
title: Send what you filled in offline
sidebar_label: Send what you filled in offline
sidebar_position: 60
description: See what is waiting on your device, sync it to formsflow.ai, choose when your device syncs, and sign in or log out without losing unsent work.
actions: [offline.view-sync-status, offline.sync-now, offline.change-sync-mode, offline.sign-in-again, offline.log-out-unsent]
---

# Send what you filled in offline

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

What you save offline stays on your device until it syncs to formsflow.ai. When you're done, formsflow has received your submissions and can save them and start their workflows.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**. Any signed-in user can sign in again or log out.
- Offline submission is on for your organization. Without it, the **Offline** tab doesn't show. See [Turn on offline submission for your organization](./turn-on-offline-submission.md).
- To send submissions, you need a connection and a current sign-in.

## See what is waiting, syncing and sent

1. Go to **Submit › Offline**.
2. Look at **Waiting to sync** for submissions that haven't finished syncing, including any marked **Syncing**.
3. Look at **Needs attention** for submissions you need to open.

The tab also has the offline mode switch, your sync mode, the forms you're **Carrying**, and any **Drafts on this device**. If you carry no forms and have no drafts or submissions on this device, it shows an empty state instead.

When nothing is waiting, **Waiting to sync** says one of these:

- "Everything you submitted has been sent." for 10 minutes after the last send. The time of the last send is below it.
- "Nothing waiting to sync." after that, also with the time of the last send.
- "Nothing saved yet." if nothing was ever sent from this device.

These messages don't cover **Needs attention**, so check that section too.

## Sync waiting submissions now

With sync set to ask first, submissions you save in offline mode wait until you send them.

1. Connect to the internet.
2. Go to **Submit › Offline**.
3. Under **Waiting to sync**, select **Sync now**.

When you come back online with submissions waiting, a banner also has **Sync now**.

**Sync now** shows only when sync is set to ask first, you have a connection, something is waiting and nothing is syncing. With sync set to automatically, you don't need it.

**Sync now** also sends failed submissions again if they have tries left.

## Check that it worked

**Waiting to sync** says "Everything you submitted has been sent.", with the time of the last send. While submissions sync, the section shows how many there are.

If submissions are still waiting:

- A toast says "Your sign-in has expired. Sign in again to send them." [Sign in again](#sign-in-again-after-your-sign-in-expires), then select **Sync now**.
- A toast says you're offline. Connect to the internet. Then, with sync set to ask first, select **Sync now** again.

If a submission moves to **Needs attention**, see [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).

## Change when this device syncs

You can change this only when your installation has automatic sync set up. Without it, there's no **Change** button and sync is always set to ask first.

1. Go to **Submit › Offline**. The sync mode reads **Sync: automatically** or **Sync: ask first**.
2. Select the arrow on the **Change** button.
3. Select **Automatically** or **Ask first**.

Selecting **Change** itself, not its arrow, switches to the other mode straight away.

The text next to the sync mode says whether it's your organization's default or you changed it. Your choice applies to this browser only, and logging out resets it.

## Sign in again after your sign-in expires

With offline submission on, an expired sign-in doesn't log you out. A banner says "Your sign-in has expired. Sign in again to continue." Your unsent work stays on the device, but it can't be sent until you sign in.

:::warning
If a form is open, selecting **Sign in** saves your answers as a draft on this device only if you opened the form in offline mode or from a draft on this device. Otherwise, your answers aren't saved as a draft on this device.
:::

1. In the banner, select **Sign in**.
2. Sign in.
3. If sync is set to ask first, go to **Submit › Offline**.
4. If sync is set to ask first, select **Sync now**.

### If you see "Unable to sign in"

You can start formsflow with no connection for up to 24 hours after you were last online. After that, it shows **Unable to sign in**. The forms you carry and your unsent work stay on the device.

1. Connect to the internet.
2. Select **Try again**.
3. Sign in if you're asked to.

## Log out with unsent work on this device

:::warning
Logging out deletes your offline data from this device: the forms you carry, your drafts, and anything waiting to sync. This can't be undone.
:::

Before you log out, submit any drafts you want to keep and finish any incomplete submissions. Syncing doesn't send either of them.

1. In the sidebar, select **Logout**. If you have unsent work, a dialog asks what to do.
2. Choose one:
   - **Sync and log out** sends what's waiting, then logs you out. If a sync is already running, the button reads **Log out when done**. It shows only when you have a connection and submissions to send.
   - **Cancel** keeps you signed in, with your work still on the device.
   - **Log out anyway** logs you out and deletes the unsent work.

With no connection, the choices are **Cancel** and **Log out anyway**. To keep your work, select **Cancel** and sync when the connection is back.

If the dialog says "Some submissions could not be sent. They are still on this device.", you're still signed in. Select **Cancel**, then check **Waiting to sync** and **Needs attention** in **Submit › Offline**.

On some pages, such as admin pages, your browser's own confirm box may ask instead. It can't sync first. To keep your work, cancel it, then go to **Submit › Offline** and sync.

## Things to know

- The **Offline** tab shows only the submissions on this device.
- The number of submissions that need attention shows on the **Offline** tab and on **Submit** in the sidebar.
- All your open formsflow tabs in this browser share the same offline data. Logging out in one tab deletes it for all of them, and only that tab asks you first.

## Next step

[Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).
