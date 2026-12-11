---
title: Review and summarize submissions from an AI assistant
sidebar_label: Review and summarize submissions
sidebar_position: 70
description: Ask your AI assistant to list a formsflow.ai form's submissions, read what someone submitted, and turn the submissions into counts and a report.
actions: [mcp.list-submissions, mcp.view-submission, mcp.analyze-submissions]
---

# Review and summarize submissions from an AI assistant

Find submissions, read what people sent, and get a summary of a form's submissions without opening formsflow.ai. Use this to check on the requests a form's workflow is handling, or to report on them.

## Before you start

- Permission: **Submit › View their own past submissions**
- An AI assistant connected to formsflow. See [Connect an AI assistant to formsflow](./connect-an-ai-assistant.md).
- The form whose submissions you want. See [Find, read and preview forms from an AI assistant](./find-and-preview-forms.md).

Designer permissions alone aren't enough: without **Submit › View their own past submissions**, these requests are refused. Ask your administrator for a role that has it.

## List a form's submissions

1. Ask the assistant for the submissions you want. You can filter by form, status or submitter, for example: "List the submissions to Employee Intake that are still waiting for approval."
2. If the list is long, ask for the next page.

Which submissions you see depends on your role. Without **Tasks › View tasks** or **Tasks › Work on tasks (assign to themselves + complete tasks)**, you see only your own submissions. Reviewers see the submissions they're authorized for.

Filtering by date doesn't work in 8.4: the request fails. Ask again and filter by status or submitter instead.

## Read a submission

1. Ask the assistant for a submission from the list, for example: "Show me submission 4102."
2. To see the answers in the form itself, ask the assistant to show the filled-in form, for example: "Show me what this person entered on their application."

The answers come back in full, including hidden fields.

Showing the filled-in form also needs permission to view or edit the form itself. Most reviewers and submitters don't have it, so they can read the answers but not see the filled-in form. Ask for the answers as data instead.

## Summarize a form's submissions

:::warning
Unless the assistant asks for specific fields, the summary includes every field in the submissions, including hidden ones such as the submitter's name and email. Your AI assistant receives all of it to build the report. Check the report before you share it.
:::

1. Ask the assistant to summarize one form, for example: "Summarize the responses to my Customer Feedback form."
2. Read the counts and the report.
3. If the form has more submissions than one page, ask for the next page and summarize it too.

The assistant builds the report and its charts from the submissions formsflow returns.

## Check that it worked

The assistant lists submissions with their status, shows a submission's answers, or gives you counts and a report for the form.

## Things to know

- A summary covers one form at a time and uses live data.
- Each summary request returns one page of submissions, newest first: 50 unless you ask for more, and up to 200. Counts and charts cover only that page.
- Which submissions you can read one at a time depends on your role: reviewers can read any submission, and submitters only their own. The form's **Who Can View Submissions** setting doesn't change this.
- Which submissions a summary covers comes from the form's **Who Can View Submissions** setting. A submitter on that setting, or on a form open to everyone, gets everyone's submissions in the summary. A submitter who isn't on it gets none.
