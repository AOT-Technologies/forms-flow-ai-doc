---
title: Fix a submission that didn't go through
sidebar_label: Fix a submission that didn't go through
sidebar_position: 70
description: Open a formsflow.ai offline submission that needs attention, finish one that came back incomplete, and contact support about one the server refused.
actions: [offline.review-needs-attention, offline.finish-incomplete, offline.view-refused]
---

# Fix a submission that didn't go through

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Most offline submissions sync to formsflow.ai without help. A few can't: a required question was hidden while you were offline, the form changed after you filled it in, or the server refused the submission. When you're done, the ones you can fix are sent and their workflows start. You've reported the rest to support.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You've saved a submission on this device. See [Fill in a form without a connection](./fill-in-a-form-without-a-connection.md).

## How a submission ends up here

There's no **Retry** button. Your device tries to send each submission 3 times: once, then after 1 minute, then after 5 minutes. If those tries fail, the submission is listed under **Needs attention**.

- A refusal, or a form that changed, goes to **Needs attention** straight away, without the tries.
- No connection, or an expired sign-in, doesn't use up a try.
- Once the server has a submission, it keeps trying to save it by itself for up to 24 hours from its first failed try.

## Open a submission that needs attention

1. Go to **Submit › Offline**. When something needs attention, **Submit** in the sidebar shows a dot or a number.
2. Under **Needs attention**, read the reason on the submission's row.
3. Select **Open**.

The reason tells you what to do next:

- "Came back incomplete because a question that needed a connection was hidden." Finish it online (below).
- "Needs your review: the form changed after you filled it in." Check your answers and submit again (below).
- Any other reason means the submission can't be sent again from this device. **Open** shows it with **Contact support**: view it and contact support (below). These reasons include:
  - "The server refused this submission." The server refused it and gave no reason.
  - "The server could not save the form right now." The server gave no reason.
  - The server's own reason, such as "Offline submissions are turned off for this form." or a reason that starts "Waited 6 days to be saved:". The server's reason can also say it stopped trying to save the submission because its tries ran out.

When nothing needs attention, the section says "All clear."

## Finish a submission that came back incomplete

The questions you need to answer are the ones that needed a connection, so do this online.

1. Under **Needs attention**, select **Open**. The form opens with your answers.
2. Read the banner: "Incomplete and saved on this device. One required question was hidden while you were offline." With more than one, it says, for example, "Incomplete and saved on this device. 2 required questions were hidden while you were offline."
3. Select **See details** to go to the first question to answer. Each one has the note "This question needed a connection. You can answer it now."
4. Answer the questions.
5. Select **Submit**. There's no separate send button. If you're still offline, the button reads **Save to offline**, and the submission waits on the device again.

If the form changed after you filled it in, it opens with "Saved on this device. The form changed after you filled it in. Check your answers and submit again." Check your answers, then select **Submit**.

## View a submission the server refused

1. Under **Needs attention**, select **Open** on the submission. Its page opens, titled with its number, for example **Offline Submission 4**.
2. In the banner that says when the server refused it, select **Contact support**.
3. Your email app opens a new message to support@formsflow.ai. Send it.

Your answers are shown on the page and can't be changed. If you're offline and the form isn't on your device, the answers can't be shown.

The page doesn't show the refusal reason, but the email does.

The email's subject reads, for example, "Offline submission 4 was refused: Site inspection". The message has the form, when it was refused, the reason, the receipt number and your organization. It never includes your answers.

## Check that it worked

- A submission you finish and submit online is no longer listed under **Needs attention**.
- When nothing needs attention, the section says "All clear."

## Things to know

- **Sync now** re-sends failed submissions that still have tries left. Once their tries are used up, it doesn't.
- Failures are in **Needs attention** on the **Offline** tab. There's no separate tab for them.

## Next step

[Send what you filled in offline](./send-what-you-filled-in-offline.md).
