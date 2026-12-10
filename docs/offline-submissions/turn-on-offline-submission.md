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

Before anyone in your organization can fill in forms without a connection, an administrator turns offline submission on. When you're done, form designers can allow offline submissions on their forms, and you've chosen whether those submissions sync on their own when the connection returns.

## Before you start

- Permission: **Manage › Organization (Billing)**
- The **Manage** menu shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If your roles grant only **Manage › Organization (Billing)**, you don't see the menu.
- Your installation needs the offline services set up by whoever runs it. On SaaS, they're already set up. You see **Offline Submission** only when your installation has offline submission set up.

## Turn offline submission on

1. Go to **Manage › Organization › Offline Submission**.
2. Turn on the switch.

The switch saves your change straight away. There's no **Save** button, and you aren't asked to confirm.

## Choose whether submissions sync automatically

This sets the default for everyone in your organization. You see it only when your installation also has automatic sync set up. Without that, every submitter is on **Ask first**: their submissions wait on the device until they select **Sync now**, and they can't change this.

The setting is unavailable while offline submission is off.

1. Go to **Manage › Organization › Offline Submission › Automatic sync**.
2. Turn on the switch to make submissions sync on their own when the connection returns. To make **Ask first** the default, turn it off.

Like the offline submission switch, it saves straight away.

## Turn offline submission off

:::warning
Turning offline submission off saves straight away, with no confirmation. It also turns automatic sync off.

While it's off, formsflow stops sending offline submissions, and devices keep them waiting. Submissions the server already has are held for up to 6 days. After that, they fail with a reason that starts "Waited 6 days to be saved".
:::

1. Go to **Manage › Organization › Offline Submission**.
2. Turn off the switch.

Data on people's devices stays there. If you turn offline submission back on later, turn automatic sync back on too if you want it.

## Check that it worked

- The switch label reads **Offline submission is on** or **Offline submission is off**. In both states, the help text reads: "Submitters can take forms offline and fill them in without a connection."
- The automatic sync label reads **Automatic sync is on** or **Automatic sync is off**. When it's on, the help text reads: "Submissions sync on their own when the connection returns. Each submitter can change this on their own device."

If a toast says "The setting could not be saved. Please try again.", your change wasn't saved. Turn the switch again.

## Things to know

- Other people see the change the next time they sign in or reconnect.
- Each submitter can change the sync mode on their own device. There's no way to stop that.
- Turning offline submission on doesn't allow it on any form. Each form stays off until its designer allows it.

## Next step

[Let people fill in a form offline](./let-people-fill-in-a-form-offline.md).
