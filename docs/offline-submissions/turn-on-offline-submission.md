---
title: Turn on offline submission for your organization
sidebar_label: Turn on offline submission for your organization
sidebar_position: 10
description: Turn offline submission on or off for your formsflow.ai organization, and choose whether submissions sync automatically by default.
actions: [offline.toggle-org, offline.set-default-sync]
---

# Turn on offline submission for your organization

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Nobody in your organization can fill in forms without a connection until an administrator turns offline submission on in formsflow.ai. When you're done, form designers can allow it on their forms, and you've chosen how submissions sync by default.

## Before you start

- Permission: **Manage › Organization (Billing)**
- The **Manage** menu shows only for users who also hold **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. If you don't see the menu, ask an administrator who manages roles to add one of these to your role.
- Your installation needs the offline services, set up by whoever runs it. On SaaS, they're already set up. Without them, the **Offline Submission** switches don't show.

## Turn offline submission on

Offline submission is off by default. The switch saves your change straight away, with no confirmation.

1. Go to **Manage › Organization › Offline Submission**.
2. Turn on the **Offline submission is off** switch. Its label changes to **Offline submission is on**.

## Choose whether submissions sync automatically

This is the second switch in the **Offline Submission** section. It sets the default for everyone in your organization, and it also saves straight away.

You see it only when your installation has automatic sync set up. Without it, every submitter is on **Ask first** and can't change that. The switch is unavailable while offline submission is off.

1. Go to **Manage › Organization › Offline Submission**.
2. Turn the second switch on or off:
   - **Automatic sync is on:** submissions sync on their own when the connection returns.
   - **Automatic sync is off:** submitters are asked before anything syncs.

Submitters can change the sync mode on their own device. There's no way to stop that.

## Turn offline submission off

:::warning
Turning offline submission off takes effect without a confirmation. It also turns automatic sync off.

While it's off, devices stop sending and keep their submissions waiting. The server holds submissions it has already received for up to 6 days. After that, they fail.
:::

1. Go to **Manage › Organization › Offline Submission**.
2. Turn off the **Offline submission is on** switch. Its label changes to **Offline submission is off**.

Data on people's devices stays there. If you turn offline submission on again, check the automatic sync switch too, because it was turned off.

A submission that fails after the 6 days has a reason that starts "Waited 6 days to be saved". The person who submitted it can see it under **Needs attention**, and contact support about it, only while offline submission is on. See [Fix a submission that didn't go through](./fix-a-submission-that-didnt-go-through.md).

## Check that it worked

A toast says "Saved", and the switch's label shows the new state.

If a toast says "The setting could not be saved. Please try again.", nothing changed. Use the switch again.

## Things to know

- Other users see the change the next time they sign in or reconnect.
- Turning offline submission on doesn't allow it on any form. A designer allows it on each form.

## Next step

[Let people fill in a form offline](./let-people-fill-in-a-form-offline.md).
