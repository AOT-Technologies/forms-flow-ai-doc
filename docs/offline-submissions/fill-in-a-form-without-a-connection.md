---
title: Fill in a form without a connection
sidebar_label: Fill in a form without a connection
sidebar_position: 40
description: Use offline mode in formsflow.ai, fill in a form you carry, and save it on your device until it can sync, including after a failed submit.
actions: [offline.switch-offline-mode, offline.fill-form-offline, offline.save-after-failed-submit]
---

# Fill in a form without a connection

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

With a form on your device, you can fill it in where there's no connection and save it there. When you're done, your submission waits on the device until it syncs. Once it's sent, formsflow saves it and starts the form's workflow.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You carry the form. See [Take a form with you to use offline](./take-a-form-with-you.md).
- You're signed in. Public forms filled in without signing in can't be saved offline.

## Turn offline mode on before you lose the connection

Offline mode turns on by itself when formsflow can't reach the server. You can also turn it on yourself before you go somewhere with a poor connection.

The switch appears once this device carries a form or holds a draft or a waiting submission. Before that, the **Offline** tab shows an empty state.

1. Go to **Submit › Offline**.
2. Turn on the switch. Its label changes from **Offline mode is off** to **Offline mode is on**.

The help text under the switch reads: "Turn this on before you go somewhere with a poor connection."

Offline mode you turn on stays on until you turn it off or log out. It's kept for this browser. Turning it on doesn't stop waiting submissions from syncing.

To turn it off, turn off the same switch.

## Fill in the form and save it on this device

1. Go to **Submit › Forms** and open a form you carry. In offline mode, only the forms you carry open.
2. Fill in the form. Questions that need a connection are hidden and made optional.
3. Select **Save to offline**. It takes the place of **Submit**, with the note "Nothing is sent while you are offline."

A toast says "Saved on this device. It will be sent when you're back online." The submission is listed under **Submit › Offline › Waiting to sync**.

When it's sent depends on the sync mode:

- **Sync: automatically:** it syncs on its own when the connection returns.
- **Sync: ask first:** it waits until you select **Sync now**, even though the toast says it will be sent when you're back online. This is the mode you're on unless your installation has automatic sync set up and your organization or you choose it.

If a required question was hidden, the toast says "Saved on this device. Some required questions need the internet. Finish them online before the form can be sent." The submission comes back incomplete, and you finish it online. See [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).

## If you submit on a weak connection

With offline mode off, if you submit a form you carry on a weak connection, formsflow keeps the submission on the device. A toast says "Saved on this device. It will finish sending on a better network."

## Save your answers after a failed submit

If you select **Submit** on a form you carry, with offline mode off, and the server doesn't answer, formsflow keeps your answers. A **Couldn't reach the server** dialog says: "Nothing is lost. Your answers are still here. Save them on this device and they wait under Offline until they can sync."

1. Select **Save to offline**.

To stay on the form and try again later, select **Keep editing** instead.

The saved submission is listed under **Submit › Offline › Waiting to sync**. With sync set to **ask first**, it may wait for **Sync now**, even though the message says it will be sent.

## Check that it worked

Go to **Submit › Offline**. Your submission is listed under **Waiting to sync**, with the number waiting next to the heading.

## Things to know

- While formsflow can't reach the server, the offline mode switch is unavailable, and a banner says: "Offline mode is on. We can't reach the server, so only the forms you are carrying are available."
- While the connection is lost, pages other than **Submit** show **Not available offline**: "This page needs a connection. Your saved forms still work." Select **Go to Submit** to get back to your forms.
- These questions are hidden offline and made optional: file uploads, address lookups, reCAPTCHA, buttons that open a web address, lists loaded from a server or web address, and questions whose scripts need the network.
- Carried forms aren't refreshed while offline mode is on.
- Saving after a failed submit works only for forms you carry.

## Next step

[Save and continue drafts on your device](./save-drafts-on-your-device.md), or [send what you filled in offline](./send-what-you-filled-in-offline.md).
