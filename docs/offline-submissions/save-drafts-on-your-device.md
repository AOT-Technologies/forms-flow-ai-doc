---
title: Save and continue drafts on your device
sidebar_label: Save and continue drafts on your device
sidebar_position: 50
description: Save a half-finished formsflow.ai form as a draft on your device while you're offline, then continue it or delete it.
actions: [offline.save-device-draft, offline.continue-device-draft, offline.delete-device-draft]
---

# Save and continue drafts on your device

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

If you can't finish a formsflow.ai form in one go while you're offline, save it as a draft on your device. When you're done, you can come back to your answers, finish the form and submit it.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You carry the form, and it isn't a bundle. See [Take a form with you to use offline](./take-a-form-with-you.md).
- Your installation has drafts turned on.
- Offline mode is on. See [Fill in a form without a connection](./fill-in-a-form-without-a-connection.md).

## Save a draft on this device

:::warning
A draft on this device isn't backed up. Logging out or clearing your browser data deletes it.
:::

1. With offline mode on, go to **Submit › Forms** and open a form you carry.
2. Fill in what you can.
3. Select **Save draft**.

The first draft is saved only when you select **Save draft**. After that, formsflow saves it again when you leave or close the page.

**Save draft** shows only while offline mode is on, and only if you opened the form in offline mode or from a draft on this device. If the connection dropped after you opened the form, finish it and select **Save to offline** instead.

## Check that it worked

A banner at the top of the form says "Draft saved on this device. It stays here until you submit it." The draft is listed under **Drafts on this device** in **Submit › Offline**.

If a toast says "The draft could not be saved on this device. Please try again.", your answers are still on the page. Select **Save draft** again before you leave it.

## Continue a draft

1. Go to **Submit › Offline**.
2. Under **Drafts on this device**, select **Continue** on the draft's row.
3. Finish the form.
4. Submit it. Offline, the button reads **Save to offline**. Online, it reads **Submit**.

You can also find the draft in the form's list of submissions:

1. Go to **Submit › Forms**.
2. On the form's row, select the arrow next to **Submit**.
3. Select **View Submissions**. The draft is above the submissions from the server, marked **On this device**, with no submission ID.
4. Select **Continue** on the draft's row.

In **Submit › Offline**, if **Continue** is unavailable and the row says **Continue online**, you're offline and no longer carry the form. Continue the draft when you're back online.

If you continue the draft online, there's no **Save draft** button. Submit the form when you finish it, or turn offline mode on before you continue the draft.

## Delete a draft

:::warning
Deleting a draft can't be undone.
:::

1. Go to **Submit › Offline**.
2. Under **Drafts on this device**, select **Delete** on the draft's row.
3. In the **Delete This Draft?** dialog, select **Delete draft**.

The draft is no longer listed. When you have no drafts left, the **Drafts on this device** section is hidden.

## Things to know

- A draft on this device never becomes a draft on the server. You can't continue it on another device or in another browser.
- You can't open drafts on the server while you're offline.
- Removing a form from your device keeps its drafts.

## Next step

[Send what you filled in offline](./send-what-you-filled-in-offline.md).
