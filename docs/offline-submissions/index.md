---
title: Offline form submissions
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai lets people fill in forms without a connection and send them later, who sets it up, and its limits.
actions: []
---

# Offline form submissions

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Some work happens where the connection is poor or missing: a site inspection, a home visit, a rural clinic. If a form needs a connection, the person filling it in writes their answers on paper and types them in later.

With offline form submissions in formsflow.ai, people save forms on their device before they go, fill them in without a connection, and send them when they're back online. Once formsflow has received a submission, it saves it and starts the form's workflow on the submitter's behalf.

## How it works

1. An administrator turns offline submission on for the organization. It's off by default.
2. A form designer allows offline submissions on a form. This is also off by default, and it's set one form at a time.
3. The person filling in the form saves a copy of it on their device.
4. They fill in the form without a connection and save the submission on the device.
5. The submission syncs when they're back online, and the form's workflow starts.

### Carrying

The forms saved on your device are the forms you're carrying. You carry a form after you select **Make available offline**, and it stays on the device until you remove it or log out.

The forms you carry, drafts on this device and submissions waiting to sync are kept in the browser you use. They don't appear in another browser or on another device.

### Offline mode

In offline mode, formsflow works only with the forms you carry. It turns on by itself when formsflow can't reach the server, and off again when the connection returns.

You can also turn it on yourself before you go somewhere with a poor connection. Then it stays on until you turn it off or log out.

### Questions that need a connection

Some questions can't work offline. These are hidden while you're offline, and you can save the form without them:

- file uploads
- address lookups
- reCAPTCHA
- buttons that open a web address
- lists loaded from a server or web address
- questions whose scripts need the network

If a hidden question is required, you get an incomplete submission. You answer the hidden questions online and submit it again.

### Sync

Sync is how your device sends what is waiting on it to formsflow. There are two sync modes:

- **Automatically:** submissions sync on their own when the connection returns.
- **Ask first:** submissions you save in offline mode wait until you select **Sync now**.

Everyone is on **Ask first** unless your installation has automatic sync set up, and your organization or you choose it.

### Sent and needs attention

A submission is sent once formsflow has received it. Until then, it's waiting to sync.

Some submissions can't get through on their own: the server refused them, they came back incomplete, or the form changed after they were filled in. They're listed under **Needs attention**, and you need to open each one.

### Drafts on this device

While you're offline, you can save a draft on this device and finish it later, if your installation has drafts turned on and the form isn't a bundle. It stays only on this device and never becomes a draft on the server. Logging out or clearing your browser data deletes it.

### Expired sign-ins

With offline submission on, an expired sign-in doesn't log you out. Your unsent work stays on the device, and it can be sent after you sign in again. You can start formsflow with no connection for up to 24 hours after you were last online.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Organization administrator | Turns offline submission on or off, and chooses the default sync mode | **Manage › Organization (Billing)** |
| Form designer | Allows offline submissions on a form, and previews how the form works offline | **Design › Manage forms & flows you create and that are shared with you** |
| Person filling in forms | Carries forms, fills them in offline, saves drafts, syncs, and deals with submissions that need attention | **Submit › Manage submissions (create, save drafts, resubmit)** |
| Any signed-in user | Signs in again after a sign-in expires, and logs out with unsent work on the device | None beyond being signed in |

You can do an action if any of your roles grants its permission.

## What you need

- Offline services for your installation, set up by whoever runs it. On SaaS, they're already set up.
- Offline submission turned on for your organization.
- A published form that allows offline submissions.
- People who sign in. Anonymous users can't submit offline.

## Known limits

- Questions that need a connection are hidden offline.
- Bundles don't use the form's offline setting. You can carry them only when your installation has offline bundles set up, and you can't save them as drafts on the device.
- Drafts on this device aren't backed up. Drafts on the server can't be opened offline.
- Logging out deletes your offline data from the device, including drafts and submissions that haven't been sent.
- The **Offline** tab shows only the submissions on this device.
- There's no **Retry** button. When the automatic tries are used up, the next step is to contact support.

## Next steps

For administrators:

- [Turn on offline submission for your organization](./turn-on-offline-submission.md)

For form designers:

- [Let people fill in a form offline](./let-people-fill-in-a-form-offline.md)

For people filling in forms:

- [Take a form with you to use offline](./take-a-form-with-you.md)
- [Fill in a form without a connection](./fill-in-a-form-without-a-connection.md)
- [Save and continue drafts on your device](./save-drafts-on-your-device.md)
- [Send what you filled in offline](./send-what-you-filled-in-offline.md)
- [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md)
