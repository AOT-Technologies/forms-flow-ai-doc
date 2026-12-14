---
title: Turn on offline submission for your organization
sidebar_label: Turn on offline submission for your organization
sidebar_position: 10
description: Turn offline form submission on or off for your formsflow.ai organization and choose whether submissions sync automatically by default.
actions: [offline.toggle-org, offline.set-default-sync]
---

# Turn on offline submission for your organization

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Before anyone in your organization can fill in forms without a connection, an administrator turns offline submission on in formsflow.ai. When you're done, form designers can allow offline submissions on their forms, and you've chosen whether those submissions sync on their own when the connection returns.

## Before you start

- Permission: **Manage › Organization (Billing)**
- The **Manage** menu shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If your roles grant only **Manage › Organization (Billing)**, you don't see the menu.
- Your installation needs the offline services set up by whoever runs it. On SaaS, they're already set up. You see the **Offline Submission** section only when your installation has offline submission set up.

## Turn offline submission on

Offline submission is off by default.

1. Go to **Manage › Organization › Offline Submission**.
2. Turn on the switch. Its label changes to **Offline submission is on**.

The switch saves your change straight away. There's no **Save** button, and you aren't asked to confirm. A toast says "Saved".

## Choose whether submissions sync automatically

This sets the default for everyone in your organization. It's the second switch in the **Offline Submission** section, under the offline submission switch.

You see it only when your installation also has automatic sync set up. Without that, every submitter is on **Ask first**: their submissions wait on the device until they select **Sync now**, and they can't change this.

The switch is unavailable while offline submission is off.

1. Go to **Manage › Organization › Offline Submission**.
2. Under the offline submission switch, turn the automatic sync switch on or off:
   - On (**Automatic sync is on**): submissions sync on their own when the connection returns.
   - Off (**Automatic sync is off**): submitters are asked before anything syncs.

Like the offline submission switch, it saves straight away, and a toast says "Saved".

## Turn offline submission off

:::warning
Turning offline submission off saves straight away, with no confirmation. It also turns automatic sync off.

While it's off, formsflow stops sending offline submissions, and devices keep them waiting. Submissions the server already has are held for up to 6 days. After that, they fail with a reason that starts "Waited 6 days to be saved".
:::

1. Go to **Manage › Organization › Offline Submission**.
2. Turn off the switch. Its label changes to **Offline submission is off**.

Data on people's devices stays there. If you turn offline submission back on later, turn automatic sync back on too if you want it.

## Check that it worked

- A toast says "Saved".
- The offline submission switch reads **Offline submission is on** or **Offline submission is off**. In both states, the help text reads: "Submitters can take forms offline and fill them in without a connection."
- The automatic sync switch reads **Automatic sync is on** or **Automatic sync is off**. When it's on, the help text reads: "Submissions sync on their own when the connection returns. Each submitter can change this on their own device." When it's off: "Submitters are asked before anything syncs, so a backlog does not go all at once. Each submitter can change this on their own device."

If a toast says "The setting could not be saved. Please try again.", your change wasn't saved. Turn the switch again.

## Things to know

- Other people see the change the next time they sign in or reconnect.
- Each submitter can change the sync mode on their own device. There's no way to stop that.
- Turning offline submission on doesn't allow it on any form. Each form stays off until its designer allows it.

## Next step

[Let people fill in a form offline](./let-people-fill-in-a-form-offline.md).
