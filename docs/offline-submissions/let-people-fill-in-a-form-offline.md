---
title: Let people fill in a form offline
sidebar_label: Let people fill in a form offline
sidebar_position: 20
description: Allow offline submissions on a formsflow.ai form, and preview which questions are hidden without a connection.
actions: [offline.allow-on-form, offline.preview-offline]
---

# Let people fill in a form offline

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

In formsflow.ai, you choose which forms people can fill in without a connection. When you're done, people can take the form with them once it's published, and you know which questions they won't see offline. Each submission starts the form's workflow after it syncs.

## Before you start

- Permission: **Design › Manage forms & flows you create and that are shared with you**
- A form. You can create a new form, create one using AI, or import an existing one.
- Offline submission is on for your organization. See [Turn on offline submission for your organization](./turn-on-offline-submission.md).

## Allow offline submissions on the form

1. Go to **Build › Forms** and open your form.
2. Go to **Form › Settings › Form Permissions › Who Can Create Submissions**.
3. Select the **Allow offline submissions** checkbox. It's off by default.
4. Save the form.

## Preview how the form works offline

The offline preview shows what people get on their device. Use it before you publish, to find required questions that can't be answered offline.

**Preview** is unavailable until the form has been saved once.

1. With the form open in **Build › Forms**, select **Preview**. The preview opens in a new browser tab.
2. Select the **Offline** tab.
3. Read any notices above the form. Each one names a required question that is hidden offline, for example: "Site photo is hidden and required. The submission comes back incomplete."
4. Compare with the **Online** tab to find optional questions that are hidden. They disappear without a notice.

The preview uses the unsaved changes in your editor.

If a required question is hidden, everyone who fills in the form offline has to finish it online before it can be sent. To avoid that, make the question optional, or replace it with one that works offline.

## Check that it worked

- **Allow offline submissions** is still selected when you reopen the form's settings.
- With **Allow offline submissions** selected, the preview has **Online** and **Offline** tabs.

## Things to know

- These questions are hidden offline: file uploads, address lookups, reCAPTCHA, buttons that open a web address, lists loaded from a server or web address, and questions whose scripts need the network.
- The preview doesn't look inside nested forms. On the device, a nested form that can't be downloaded is hidden.
- The checkbox shows only while offline submission is on for your organization. If an administrator turns that off, the checkbox is hidden but keeps its value.
- New versions of the form keep the setting. So does importing a file into the existing form. Importing a file as a new form turns it off.
- The setting is separate from **Also allow anonymous users to create submissions**. Anonymous users can't submit offline.
- Bundles don't use this setting, and the bundle preview has no offline view.

## Next step

Publish the form. Then people can [take it with them to use offline](./take-a-form-with-you.md).
