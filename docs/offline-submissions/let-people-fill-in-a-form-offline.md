---
title: Let people fill in a form offline
sidebar_label: Let people fill in a form offline
sidebar_position: 20
description: Allow offline submissions on a formsflow.ai form and preview which questions people can't answer without a connection.
actions: [offline.allow-on-form, offline.preview-offline]
---

# Let people fill in a form offline

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, you choose which forms people can take with them and fill in without a connection. When you're done, people can carry the form once it's published, and you know which questions they can't answer offline. Their submissions start the form's workflow when they sync.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form, made with Create a new form, Create a new form using AI, or Import an existing form.
- Offline submission turned on for your organization. See [Turn on offline submission for your organization](./turn-on-offline-submission.md).

## Allow offline submissions on the form

**Allow offline submissions** is off by default.

1. Go to **Build › Forms** and open your form.
2. Select **Form**, then **Settings**.
3. Under **Form Permissions › Who Can Create Submissions**, select **Allow offline submissions**. It's under **Also allow anonymous users to create submissions**.
4. Save the form.

The setting is saved with the form. Once the form is published, people can make it available offline.

## Preview how the form works offline

The offline preview shows the form as people see it on their device without a connection. Use it to find questions that won't work offline before people rely on the form.

**Preview** is unavailable until the form has been saved once. The **Online** and **Offline** tabs show only while **Allow offline submissions** is selected.

1. Go to **Build › Forms** and open your form.
2. Select **Preview**. The preview opens in a new browser tab.
3. Select the **Offline** tab.

The preview uses your unsaved changes in the editor. Select the **Online** tab to compare.

## Check that it worked

- **Allow offline submissions** is still selected when you reopen the form's settings.
- On the **Offline** tab of the preview, a notice above the form names each required question that is hidden offline, for example: "Proof of address is hidden and required. The submission comes back incomplete."

## What the offline preview hides

The preview uses the same checks as the device. Questions whose scripts need the network, and lists that load their options from a server or web address, are always hidden.

Only required questions get a notice. Optional ones disappear without one.

If a required question is hidden, a submission saved offline comes back incomplete. The person filling it in has to answer that question online before it can be sent. Where you can, don't make the questions people need offline depend on a connection.

## Things to know

- **Allow offline submissions** shows only while offline submission is on for your organization. If offline submission is turned off, the checkbox is hidden but keeps its value.
- **Allow offline submissions** doesn't depend on **Also allow anonymous users to create submissions**. Anonymous users can't submit offline.
- New versions of the form keep the setting, and so does importing a file into an existing form. Importing a file as a new form turns it off.
- The offline preview doesn't look inside nested forms. On the device, a nested form that can't be downloaded is hidden.
- Bundles don't use this setting, and the bundle preview has no offline view.

## Next step

Publish the form, then [take a form with you to use offline](./take-a-form-with-you.md).
