---
title: Form governance
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai keeps approved wording, such as privacy notices and consent statements, on your organization's forms.
actions: []
---

# Form governance

Most organizations have wording that has to appear on their forms exactly as approved: a privacy notice, a consent statement, a legal disclaimer. When every designer copies that text into their own forms, it drifts. Someone shortens it, someone pastes an old version, and someone forgets it.

Form governance in formsflow.ai lets your organization write that wording once, as a governed content block, and put it on forms in a way designers can't change. Required blocks go on new forms automatically, and a form can't be published from the web app while a required block is missing.

## How it works

### Governed content blocks

A governed content block is a piece of approved wording kept in your organization's content library under **Manage › Content**. Each block has:

- a **Name**, which identifies it in the library;
- an optional **Heading**, shown at the top of the block on the form;
- a **Body**, the wording respondents read, with bold, italic, links and lists;
- an **Owner**, the team or person responsible for the wording;
- an optional **Policy reference**, such as the policy the wording comes from;
- a **Type**: required or optional.

### Required and optional content

Required content belongs on every form. A new form built in the form builder gets every active required block when it's created. A form that's missing a required block can't be published from the web app until a designer adds it.

Optional content is available to designers who want it. They turn optional blocks on or off for each form on the form's **Content** tab.

### Locked blocks

On a form, a governed block is locked. Designers can drag it to a new position, but they can't edit, copy or remove it in the builder. Its wording stays as the content library had it when the block went on the form.

### Each form keeps its own copy

When a block goes on a form, the form gets a copy of the block's wording at that moment. Changing the block in the library later doesn't change forms that already carry it. New wording reaches a form only when the block is put on the form again.

### Retired blocks

When wording is no longer in use, an administrator retires its block. A retired block stays in the library, marked **Retired**, and can't be edited or restored. It comes off each form the next time that form is changed and saved.

## Who does what

| Role | What they do | Permission |
| --- | --- | --- |
| Content administrator | Creates, changes and retires blocks in the content library | **Manage › Governed content** |
| Organization administrator | Turns governed content on or off | **Manage › Organization (Billing)** and **Manage › Governed content** |
| Form designer | Builds forms that carry required content, adds optional content, moves blocks on a form, and adds missing required content before publishing | **Design › Manage forms & flows you create and that are shared with you** |
| Form viewer | Sees a form's **Content** tab, without changing it | **Design › View forms & flows** |
| Respondent | Reads the governed wording on the form while filling it in | None beyond access to the form |

A user can do an action if any of their roles grants the permission.

## What you need

- Form governance set up for your installation by whoever runs it. Without it, the **Content** tab doesn't appear under **Manage**.
- Governed content turned on for your organization in **Manage › Organization**. While it's off, the content library is read-only. Forms still get required content and the publish check still applies.
- A role with the permissions in the table above.

## Known limits

- The content library doesn't show which forms carry a block.
- Changing a block's wording doesn't update forms that already carry it.
- Required content is added only to forms created in the form builder, from scratch or with AI. A form uploaded with **Upload an existing form** doesn't get it until a designer adds it before publishing.
- A published form can't be saved, so a newly required block or a retired block doesn't change it until someone unpublishes and saves it.
- Retiring a block can't be undone.

## Next steps

- [Review your organization's governed content](review-the-content-library.md)
- [Turn governed content on or off](turn-governed-content-on-or-off.md)
- [Create a block of governed content](create-a-block.md)
- [Change or retire a block](change-or-retire-a-block.md)
- [Keep required content on your forms](keep-required-content-on-forms.md)
- [Add optional content to a form](add-optional-content-to-a-form.md)
- [Take retired content off a form](remove-retired-content-from-a-form.md)
