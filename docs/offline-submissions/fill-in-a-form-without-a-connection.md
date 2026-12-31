---
title: Fill in a form without a connection
sidebar_label: Fill in a form without a connection
sidebar_position: 40
description: Turn on offline mode in formsflow.ai, fill in a form you carry, and save it on your device, including after a failed submit.
actions: [offline.switch-offline-mode, offline.fill-form-offline, offline.save-after-failed-submit]
---

# Fill in a form without a connection

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

When you carry a formsflow.ai form, you can fill it in with no connection. When you're done, your submission is saved on your device, ready to sync. The form's workflow starts after it's sent.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You carry the form. See [Take a form with you to use offline](./take-a-form-with-you.md).
- You're signed in. You can't save public (anonymous) forms offline.

## Turn offline mode on or off

Offline mode turns on by itself when formsflow can't reach the server, and off again when the connection returns. If you know the connection will be poor, turn it on before you go.

1. Go to **Submit › Offline**.
2. Turn on the **Offline mode is off** switch. Its label changes to **Offline mode is on**.

Offline mode you turn on yourself stays on until you turn it off or log out. To turn it off, use the same switch.

The switch shows only when this device carries a form, or holds a draft or a waiting submission. It's unavailable while the connection is lost.

## Fill in the form and save it on this device

1. Go to **Submit › Forms**.
2. On the row of a form you carry, select **Submit**. Offline, only the forms you carry open.
3. Fill in the form.
4. Select **Save to offline**. While offline mode is on, it replaces the form's **Submit** button.

A toast tells you the submission is saved on this device. What happens next depends on your sync mode, shown in **Submit › Offline**:

- **Sync: ask first:** the submission waits until you're online and select **Sync now**. It isn't sent on its own, even though the toast says it will be sent when you're back online.
- **Sync: automatically:** the submission syncs on its own when the connection returns.

### If required questions were hidden

Questions that need a connection are hidden offline. If any of them were required, the toast says "Some required questions need the internet. Finish them online before the form can be sent."

The submission is listed under **Needs attention**. When you're online, [finish the submission](./fix-a-submission-that-didnt-go-through.md).

## If you submit on a weak connection

With offline mode off, a form you carry may be kept on the device when you submit it on a weak connection. A toast says "Saved on this device. It will finish sending on a better network."

You don't need to do anything. The submission sends by itself when the connection improves, even with sync set to ask first.

## Save a submission after a failed submit

If you submit a form you carry with offline mode off, and the server doesn't answer, the **Couldn't reach the server** dialog opens. Your answers are still on the form.

:::warning
Your answers aren't saved on the device until you select **Save to offline**.
:::

1. In the dialog, select **Save to offline**.

To go back to the form and try again instead, select **Keep editing**.

With sync set to ask first, the submission usually waits for **Sync now**. If the server already had its details, it sends by itself.

## Check that it worked

Go to **Submit › Offline**. The submission is listed under **Waiting to sync**, or under **Needs attention** if required questions were hidden. With sync set to automatically and a connection, it may have synced already, so it's no longer listed.

## Things to know

- These questions are hidden offline: file uploads, address lookups, reCAPTCHA, buttons that open a web address, lists loaded from a server or web address, and questions whose scripts need the network.
- While the connection is lost, pages other than **Submit** show **Not available offline**. Select **Go to Submit** to get back to your forms.
- Turning offline mode on yourself doesn't stop waiting submissions from syncing if there's a connection.
- The forms you carry aren't refreshed while offline mode is on.
- Offline mode is set for this browser only.

## Next step

If you can't finish the form in one go, [save a draft on your device](./save-drafts-on-your-device.md). When you're back online, [send what you filled in offline](./send-what-you-filled-in-offline.md).
