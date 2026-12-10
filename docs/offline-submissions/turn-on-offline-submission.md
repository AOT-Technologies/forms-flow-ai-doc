---
title: Turn on offline submission for your organization
sidebar_label: Turn on offline submission for your organization
sidebar_position: 10
description: Turn offline form submission on or off for your formsflow.ai organization and choose whether submissions sync automatically by default.
actions: [offline.toggle-org, offline.set-default-sync]
---

# Turn on offline submission for your organization

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Before anyone in your organization can fill in forms without a connection, an administrator turns offline submission on for the organization. When you're done, form designers can allow offline submissions on their forms, and you've chosen whether those submissions sync on their own when the connection returns.

## Before you start

- Permission: **Manage › Organization (Billing)**
- If your roles grant only **Manage › Organization (Billing)** and no other **Manage** permission, you don't see the **Manage** menu in the sidebar.
- Your installation needs the offline services set up by whoever runs it. On SaaS, they're already set up. You see **Offline Submission** only when your installation has offline submission set up.

## Turn offline submission on

1. Go to **Manage › Organization › Offline Submission**.
2. Turn on the switch. Its label changes to **Offline submission is on**.

The switch saves your change straight away. There's no **Save** button, and it doesn't ask you to confirm. A "Saved" toast appears. The help text under the switch reads: "Submitters can take forms offline and fill them in without a connection."

## Choose whether submissions sync automatically

This setting is the default for everyone in your organization. You see it only when your installation also has automatic sync set up. Without that, every submitter is on **Ask first**: their submissions wait on the device until they select **Sync now**, and they can't change this.

The automatic sync switch is unavailable while offline submission is off.

1. Go to **Manage › Organization › Offline Submission**.
2. Turn on the second switch, **Automatic sync is off**, to make submissions sync on their own when the connection returns. Its label changes to **Automatic sync is on**.

To make **Ask first** the default, turn the switch off. The label changes to **Automatic sync is off**.

## Turn offline submission off

:::warning
Turning offline submission off takes effect straight away, with no confirmation, and it also turns automatic sync off.

While it's off, formsflow stops sending offline submissions. Devices keep them waiting.

The server holds the ones it has already received for up to 6 days. After that, they fail, with a reason that starts "Waited 6 days to be saved".

Turn offline submission off only when you're sure no one has work waiting.
:::

1. Go to **Manage › Organization › Offline Submission**.
2. Turn off the switch. Its label changes to **Offline submission is off**.

Data on people's devices stays there. If you turn offline submission back on, automatic sync stays off until you turn it on.

## Check that it worked

The switch label reads **Offline submission is on** (or **Automatic sync is on**). When automatic sync is on, its help text reads: "Submissions sync on their own when the connection returns. Each submitter can change this on their own device."

If a toast says "The setting could not be saved. Please try again.", your change wasn't saved. Turn the switch again.

## Things to know

- Other people see the change the next time they sign in or reconnect.
- Each submitter can change the sync mode on their own device. You can't stop them.
- Turning offline submission on doesn't allow it on any form. Each form is off until its designer allows it.

## Next step

[Let people fill in a form offline](./let-people-fill-in-a-form-offline.md).
