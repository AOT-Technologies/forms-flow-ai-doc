---
title: Review and summarize submissions from an AI assistant
sidebar_label: Review and summarize submissions
sidebar_position: 70
description: Find formsflow.ai submissions from your AI assistant, read what someone entered, and turn a form's submissions into a report.
actions: [mcp.list-submissions, mcp.view-submission, mcp.analyze-submissions]
---

# Review and summarize submissions from an AI assistant

<span className="badge badge--secondary">Added in 8.4</span>

You can ask your AI assistant which formsflow.ai submissions are waiting, what someone entered, or how the answers to a form add up. You get the submission in the chat, or a report you can share.

## Before you start

- Permission: **Submit › View their own past submissions**. You need it even if you have designer or reviewer permissions.
- To list other people's submissions, you also need **Tasks › View tasks** or **Tasks › Work on tasks (assign to themselves + complete tasks)**.
- A connected assistant. See [Connect an AI assistant](./connect-an-ai-assistant.md).

:::warning
The answers you ask for go to your AI assistant in full, including fields that are hidden on the form. Hidden fields can hold personal details, such as the submitter's name and email. Check that your organization allows this first.
:::

## Find submissions

1. Ask for the submissions you want by form, status or submitter, for example: "List the submissions to Employee Intake that are still waiting for approval."
2. If the list is long, ask for the next page.

Don't ask for a date range. Listing submissions by date fails in formsflow 8.4. Use the status or the submitter instead.

## Read what someone submitted

1. Find the submission in a list, or have its number ready.
2. Ask for its answers, for example: "Show me submission 4102."

You can also ask to see the filled-in form. For that, you need permission to view or edit the form itself. Most reviewers and submitters don't have it, so they can read the answers but can't see the filled-in form.

## Summarize a form's submissions

:::warning
A summary can include other people's submissions, even when your list shows only your own. It covers everyone's submissions if the form's **Who Can View Submissions** setting includes one of your roles or is open to all. Check what the report contains before you share it.
:::

1. Ask for a summary of one form, for example: "Summarize the responses to my Customer Feedback form."
2. To compare statuses, ask for a breakdown, for example: "What's the breakdown of approved versus rejected applications?"
3. Ask how many submissions the summary covers. Each request covers one page, newest first: 50 submissions unless you ask for more, and up to 200.
4. If the form has more submissions than that, ask for the next page. Counts and charts cover only the page they were made from.

The assistant builds the report and its charts from the submissions as they are when you ask.

## Check that it worked

- A list shows submissions that match the form, status or submitter you asked for.
- A submission shows the answers the person entered.
- A summary gives counts for the form you named.

## Whose submissions you can see

| What you ask for | What decides whose submissions you get |
| --- | --- |
| A list | Without one of the two **Tasks** permissions, you see only your own. Reviewers see the submissions they're authorized for. |
| One submission's answers | Your role. Reviewers can read any submission, and submitters can read only their own. The form's **Who Can View Submissions** setting doesn't limit this. |
| A summary | Not the same rule as a list. You get everyone's submissions if the form's **Who Can View Submissions** setting includes one of your roles or is open to all. |

If a summary leaves out other people's submissions that you should see, ask the form's owner to check that setting.

## Next step

See the [example requests](./example-requests.md) for more things you can ask.
