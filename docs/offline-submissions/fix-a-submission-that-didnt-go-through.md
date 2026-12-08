---
title: Fix a submission that didn't go through
sidebar_label: Fix a submission that didn't go through
sidebar_position: 70
description: Open a formsflow.ai offline submission that needs attention, finish one that came back incomplete, and contact support about one the server refused.
actions: [offline.review-needs-attention, offline.finish-incomplete, offline.view-refused]
---

# Fix a submission that didn't go through

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Most offline submissions sync without help. A few can't: a required question was hidden while you were offline, the form changed after you filled it in, or the server refused the submission. When you're done here, each of these is either sent, so its workflow can start, or reported to support.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You've saved a submission on this device. See [Fill in a form without a connection](./fill-in-a-form-without-a-connection.md).

## How a submission ends up here

There's no manual retry. Your device tries to send each submission 3 times: once, then after 1 minute, then after 5 minutes. If all 3 fail, the submission is listed under **Needs attention**.

- A refusal, or a form that changed, goes to **Needs attention** straight away, without the tries.
- Having no connection, or an expired sign-in, doesn't use up a try.
- Once the server has received a submission, it keeps trying to save it by itself for up to 24 hours from its first failed try.

## Open a submission that needs attention

1. Go to **Submit › Offline**. When something needs attention, **Submit** in the sidebar shows a dot or a number.
2. Under **Needs attention**, read the reason on the submission's row.
3. Select **Open**.

The reason is one of these:

- "Came back incomplete because a question that needed a connection was hidden." Finish the submission online (below).
- "Needs your review: the form changed after you filled it in." Check your answers and submit again (below).
- The server's own reason, such as "Offline submissions are turned off for this form." or one that starts "Waited 6 days to be saved". The server's reason can also say that it stopped trying to save the submission because its tries ran out.
- "The server could not save the form right now." The submission didn't get through and the server gave no reason.
- "The server refused this submission." The server refused it and gave no reason.

For the last three, the submission can't be sent again from this device. View it and contact support (below).

When nothing needs attention, the section says "All clear."

## Finish a submission that came back incomplete

You need a connection, because the questions you have to answer are the ones that need one.

1. Under **Needs attention**, select **Open**. The form opens with your answers.
2. Read the banner: "Incomplete and saved on this device. One required question was hidden while you were offline." With more than one, it reads, for example, "Incomplete and saved on this device. 2 required questions were hidden while you were offline."
3. Select **See details** to go to the first question you need to answer. Each one has the note "This question needed a connection. You can answer it now."
4. Answer the questions.
5. Select **Submit**. There's no separate send button. If you're still offline, the button reads **Save to offline**, and the submission waits on the device again.

If the form changed after you filled it in, it opens with "Saved on this device. The form changed after you filled it in. Check your answers and submit again." Check your answers, then select **Submit**.

## View a submission the server refused

1. Under **Needs attention**, select **Open**. The submission's page opens.
2. Select **Contact support** in the banner at the top.
3. Your email app opens a new message to support@formsflow.ai. Send it.

The page is titled with the submission's number, for example **Offline Submission 4**. The banner says the day and time the server refused it. Your answers are shown below it and can't be changed. If you're offline and the form isn't on your device, the answers can't be shown.

The page doesn't show the reason, but the email does. Its subject reads, for example, "Offline submission 4 was refused: Site inspection". The message includes the form, when it was refused, the reason, the receipt number and your organization. It never includes your answers.

## Check that it worked

- Once you submit an incomplete submission, it's no longer listed under **Needs attention**.
- When nothing needs attention, the section says "All clear."

## Things to know

- **Sync now** re-sends failed submissions that still have tries left. Once their tries are used up, it doesn't.
- Failures are in **Needs attention** on the **Offline** tab. There's no separate tab for them.

## Next step

[Send what you filled in offline](./send-what-you-filled-in-offline.md).
