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

Some work happens where the connection is poor or missing: a site inspection, a home visit, a rural clinic. If a form needs a connection, the person filling it in has to stop, write their answers on paper and type them in later.

With offline form submissions in formsflow.ai, people save forms on their device before they go, fill them in without a connection, and send them when they're back online. Once a submission is sent, formsflow saves it and starts the form's workflow on the submitter's behalf, the same as for a form submitted online.

## How it works

### Offline submission for the organization

An administrator turns offline submission on for the organization. It's off by default. While it's off, people don't see the offline options, and devices keep anything waiting on them instead of sending it.

### Forms that allow offline submissions

A form designer chooses which forms people can fill in offline, one form at a time. Each form is off by default. The designer can preview the form as it looks offline before people rely on it.

### Carrying a form

When you select **Make available offline** on a form, formsflow saves a copy of the form on your device. The forms on your device are the forms you're carrying. A form you carry stays on the device until you remove it, and formsflow refreshes its copy when the form changes and you have a good connection.

Everything offline is kept in the browser you use: the forms you carry, drafts on this device and submissions waiting to sync. Take a form offline in the browser you'll fill it in with.

### Offline mode

In offline mode, formsflow works only with the forms you carry. It turns on by itself when formsflow can't reach the server, and off again when the connection returns.

You can also turn it on yourself before you go somewhere with a poor connection. Then it stays on until you turn it off or log out.

### Questions that need a connection

Some questions can't work offline. While you're offline, these are hidden and made optional:

- file uploads
- address lookups
- reCAPTCHA
- buttons that open a web address
- lists loaded from a server or web address
- questions whose scripts need the network

If a hidden question is required, the submission comes back as an incomplete submission. You answer those questions online and submit it again.

### Saving on the device

Offline, the form's **Submit** button reads **Save to offline**. The submission waits on the device, under **Waiting to sync**, until it syncs.

You can also save a draft on this device and finish it later. It stays only on this device and never becomes a draft on the server. Logging out or clearing your browser data deletes it.

### Sync

Sync is how your device sends what is waiting on it to formsflow. There are two sync modes:

- **Automatically:** submissions sync on their own when the connection returns.
- **Ask first:** submissions wait until you select **Sync now**.

Everyone is on **Ask first** unless your installation has automatic sync set up and your organization or you choose automatic sync. A submission is sent once formsflow has received it.

### Needs attention

A submission that can't get through on its own is listed under **Needs attention**: the server refused it, it came back incomplete, or the form changed after it was filled in. Each one needs you to open it.

### Your sign-in

With offline submission on, an expired sign-in doesn't log you out. Your unsent work stays on the device until you sign in again, and nothing is sent until you do. You can start formsflow with no connection for up to 24 hours after you were last online.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Organization administrator | Turns offline submission on for the organization and sets the default sync mode | **Manage › Organization (Billing)** |
| Form designer | Allows offline submissions on a form and previews how it works offline | **Design › Manage forms & flows you create and that are shared with you** |
| Person filling in forms | Carries forms, fills them in offline, saves drafts on the device, syncs, and deals with submissions that need attention | **Submit › Manage submissions (create, save drafts, resubmit)** |
| Any signed-in user | Signs in again after a sign-in expires, and logs out with unsent work on the device | None beyond being signed in |

A person can do an action if any of their roles grants the permission.

## What you need

- The offline services. Your installation needs them set up by whoever runs it. On SaaS, they're already set up.
- Offline submission turned on for your organization.
- A published form that allows offline submissions.
- A signed-in user. Anonymous users can't submit offline.
- The same browser. The forms you carry, your drafts and waiting submissions, offline mode and your sync choice are kept in the browser you use.

## Known limits

- Questions that need a connection are hidden offline, as listed above.
- Bundles don't use the form's offline setting. They can be carried only when your installation has offline bundles set up, and they can't be saved as drafts on the device.
- Drafts on this device aren't backed up, and drafts on the server can't be opened offline.
- Logging out deletes your offline data from the device, including drafts and submissions that haven't been sent.
- There's no manual retry once a submission's tries are used up.
- The **Offline** tab shows only this device's submissions.

## Next steps

- [Turn on offline submission for your organization](./turn-on-offline-submission.md)
- [Let people fill in a form offline](./let-people-fill-in-a-form-offline.md)
- [Take a form with you to use offline](./take-a-form-with-you.md)
- [Fill in a form without a connection](./fill-in-a-form-without-a-connection.md)
- [Save and continue drafts on your device](./save-drafts-on-your-device.md)
- [Send what you filled in offline](./send-what-you-filled-in-offline.md)
- [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md)
