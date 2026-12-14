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

When you can't finish a formsflow.ai form in one go while you're offline, save it as a draft on your device and come back to it. When you're done, your answers are kept on this device until you submit the form or delete the draft.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You carry the form. See [Take a form with you to use offline](./take-a-form-with-you.md).
- Your installation has drafts turned on.
- The form isn't a bundle. Bundles can't be saved as drafts on the device.

## Save a draft on this device

**Save draft** shows only while offline mode is on, and only when you opened the form in offline mode or from a draft on this device.

- If the connection drops after you open a form, you see **Save to offline** but no **Save draft**.
- If you continue a draft on this device while you're online, there's no **Save draft**.

:::warning
A draft on this device isn't backed up and never becomes a draft on the server. Logging out or clearing your browser data deletes it.
:::

1. In offline mode, open a form you carry, or continue a draft on this device.
2. Fill in what you can.
3. Select **Save draft**.

Only **Save draft** creates the draft. After that, it's saved again when you switch away from the page or close it.

## Check that it worked

A banner at the top of the form says "Draft saved on this device. It stays here until you submit it." Select **×** to close it.

The draft is listed under **Drafts on this device** in **Submit › Offline**.

If a toast says "The draft could not be saved on this device. Please try again.", select **Save draft** again.

## Continue a draft

1. Go to **Submit › Offline**.
2. Under **Drafts on this device**, select **Continue** on the draft's row.

You can also continue it from the form:

1. Go to **Submit › Forms**.
2. On the form's row, open the **Submit ▾** menu and select **View Submissions**.
3. On the draft's row, select **Continue**. A draft on this device shows **On this device** and no submission ID, and it's listed above the rows from the server.

When you're offline and no longer carry the form, **Continue** is unavailable under **Drafts on this device**, and the row shows **Continue online** next to the saved time. Continue the draft when you're back online.

## Delete a draft

:::warning
Deleting a draft can't be undone.
:::

1. Go to **Submit › Offline**.
2. Under **Drafts on this device**, select **Delete** on the draft's row.
3. In the **Delete This Draft?** dialog, select **Delete draft**. To keep the draft, select **Cancel**.

The draft is no longer listed. When there are no drafts left, the **Drafts on this device** section is hidden.

## Things to know

- Drafts on the server can't be opened offline.
- Removing a form from this device doesn't delete its drafts.

## Next step

[Send what you filled in offline](./send-what-you-filled-in-offline.md).
