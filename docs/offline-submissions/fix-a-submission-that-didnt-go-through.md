---
title: Fix a submission that didn't go through
sidebar_label: Fix a submission that didn't go through
sidebar_position: 70
description: Open a formsflow.ai offline submission that needs attention, finish it if it's incomplete, or contact support if the server refused it.
actions: [offline.review-needs-attention, offline.finish-incomplete, offline.view-refused]
---

# Fix a submission that didn't go through

<span className="badge badge--secondary">Added in 8.4</span>

:::info Beta
Offline form submissions is in beta in formsflow.ai 8.4. Behaviour may change in a later release.
:::

Some offline submissions can't reach formsflow.ai on their own, and their workflows don't start until someone deals with them. When you're done, you've finished and submitted the ones you can fix, and contacted support about the rest.

## Before you start

- Permission: **Submit › Manage submissions (create, save drafts, resubmit)**
- You're using the browser you saved the submission in. See [Fill in a form without a connection](./fill-in-a-form-without-a-connection.md).
- You have a connection. You need one to answer the questions that were hidden offline.

## Open a submission that needs attention

When a submission needs attention, **Submit** in the sidebar shows a dot or a number.

1. Go to **Submit › Offline**.
2. Under **Needs attention**, read the reason on the submission's row.
3. Select **Open**.

What to do next depends on the reason:

| Reason | What to do |
| --- | --- |
| "Came back incomplete because a question that needed a connection was hidden." | [Finish the incomplete submission](#finish-a-submission-that-came-back-incomplete) |
| "Needs your review: the form changed after you filled it in." | [Check your answers and submit again](#submit-again-after-the-form-changed) |
| Any other reason | [View the submission and contact support](#view-a-submission-the-server-refused) |

Other reasons include:

- The server's own reason, such as "Offline submissions are turned off for this form."
- "The server could not save the form right now.", when the server gave no reason.
- A reason that starts "Waited 6 days to be saved", when the server held the submission too long.
- A reason that says the server stopped trying, because its tries ran out.

## Finish a submission that came back incomplete

A submission is incomplete when a required question was hidden while you were offline.

1. Under **Needs attention**, select **Open** on the submission's row. The form opens with your answers. A banner says how many required questions were hidden.
2. In the banner, select **See details** to go to the first of those questions. Each one has the note "This question needed a connection. You can answer it now."
3. Answer the questions.
4. Select **Submit**.

If the button reads **Save to offline**, offline mode is on. Before you finish the form, turn it off, or wait for the connection to return.

## Submit again after the form changed

1. Under **Needs attention**, select **Open** on the submission's row. A banner says "Saved on this device. The form changed after you filled it in. Check your answers and submit again."
2. Check your answers against the changed form, and correct them if you need to.
3. Select **Submit**.

## View a submission the server refused

You can't edit or resend a refused submission. You can view your answers and contact support.

1. Under **Needs attention**, select **Open** on the submission's row. Its page is titled, for example, **Offline Submission 12**. A banner says when the server refused it.
2. Select **Contact support**. Your email app opens a new message to support@formsflow.ai.
3. Send the message.

The message already has the form's name, when the submission was refused, the reason, the receipt number and your organization. It never includes your answers.

The page itself doesn't show the reason. Read it on the submission's row under **Needs attention**, or in the message.

If offline mode is on and you no longer carry the form, the page can't show your answers. Open it again when offline mode is off.

## Check that it worked

A submission you finished and submitted is no longer listed under **Needs attention**. When nothing is left there, the section says "All clear."

## Things to know

- Your device tries to send a submission 3 times, waiting 1 minute after the first try and 5 minutes after the second. Then it lists the submission under **Needs attention**. There's no **Retry** button.
- A submission the server refuses, or one that needs your review, skips those tries and goes to **Needs attention** straight away.
- Having no connection, or an expired sign-in, doesn't use up a try.
- Once the server has the submission, it keeps trying to save it by itself, for up to 24 hours from its first failed try.
- Logging out deletes the submissions on this device, including ones that need attention. Deal with them before you log out.

## Next step

[Send what you filled in offline](./send-what-you-filled-in-offline.md), if anything is still waiting to sync.
