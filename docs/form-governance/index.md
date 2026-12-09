---
title: Form governance
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai keeps approved wording, such as privacy notices and consent statements, on your organization's forms.
actions: []
---

# Form governance

Most organizations have wording that must appear on their forms exactly as approved: a privacy notice, a consent statement, a retention notice. When each designer copies that text into their own forms, it drifts. Someone shortens it, someone pastes an old version, someone leaves it out.

Form governance in formsflow.ai lets your organization write that wording once, as a governed content block, and put it on forms in a way designers can't change. Required blocks go on new forms by themselves, and a form that's missing one can't be published until a designer adds it. Respondents read the same approved wording on every form that carries it.

## How it works

### Governed content blocks

A governed content block is a piece of approved wording kept in your organization's content library at **Manage › Content**. Each block has:

- a **Name**, which identifies the block in the library and isn't shown on forms;
- an optional **Heading**, shown to respondents above the body;
- a **Body**, the wording respondents read, with bold, italic, links and lists;
- an **Owner**, the team or person designers contact to request a change;
- an optional **Policy reference**, the policy the wording comes from;
- a **Type**: required or optional.

### Required and optional content

Required content belongs on every form. A form created in the form builder gets every active required block when it's created. While a form is missing a required block, **Publish** is disabled until a designer adds it.

Optional content is there for the forms that need it. Designers switch optional blocks on or off for each form on the form's **Content** tab.

### Locked blocks

On a form, a governed block is locked. Designers can drag it to a new position, but they can't edit, copy or remove it in the form builder.

### Each form keeps its own copy

When a block goes on a form, the form gets a copy of the block's wording as it is at that moment. Changing the block in the library later doesn't change forms that already carry it, even when those forms are saved. New wording reaches a form only when the block is put on the form again.

### Retired blocks

When wording is no longer in use, a content administrator retires its block. A retired block stays in the library, marked **Retired**, and can't be edited or restored. It comes off each form the next time that form is changed and saved. A published form can't be saved, so the block stays on a published form until someone unpublishes it and saves it.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Content administrator | Creates, changes and retires blocks in the content library | **Manage › Governed content** |
| Organization administrator | Turns governed content on or off | **Manage › Organization (Billing)** and **Manage › Governed content** (both) |
| Form designer | Builds forms that carry required content, moves blocks on a form, adds optional content, and adds missing required content before publishing | **Design › Manage forms & flows you create and that are shared with you** |
| Respondent | Reads the approved wording on the form while filling it in | Access to the form |

A user can do an action if any of their roles grants the permission. Users with **Design › View forms & flows** can see a form's **Content** tab but can't change it.

## What you need

- Form governance set up for your installation by whoever runs it. On SaaS, it already is.
- Governed content turned on for your organization in **Manage › Organization**, to create, change or retire blocks. It's off until an administrator turns it on.
- A role with the permissions in the table above.

## Known limits

- The content library doesn't show which forms carry a block.
- If **Manage › Governed content** is your only **Manage** permission, the **Manage** menu doesn't show.
- Changing a block's wording doesn't update forms that already carry it.
- Required content goes on a form by itself only when the form is created in the form builder, from scratch or with AI. A form uploaded with **Upload an existing form** doesn't get it. A designer adds it before publishing.
- A new required block doesn't reach existing forms by itself. A designer adds it before they next publish each form.
- Turning governed content off makes the content library read-only. New forms still get required content, the form's **Content** tab still shows, and a form missing required content still can't be published until a designer adds it.
- Retiring a block can't be undone.

## Next steps

- [Review your organization's governed content](review-the-content-library.md)
- [Turn governed content on or off](turn-governed-content-on-or-off.md)
- [Create a block of approved wording](create-a-block.md)
- [Change or retire a block](change-or-retire-a-block.md)
- [Keep required content on your forms](keep-required-content-on-forms.md)
- [Add optional content to a form](add-optional-content-to-a-form.md)
- [Take retired content off a form](remove-retired-content-from-a-form.md)
