---
title: Form governance
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai keeps approved wording, like privacy notices, on your forms without designers changing it, who manages it, and its limits.
actions: []
---

# Form governance

<span className="badge badge--secondary">Added in 8.4</span>

Many forms need the same approved wording: a privacy notice, a retention statement, a consent line. When each designer copies that wording into their own forms, it drifts, gets edited and goes out of date, and nobody can say which forms carry the approved version.

With form governance in formsflow.ai, an administrator keeps approved wording in one library, as governed content blocks. Required blocks are added to every new form built in the form builder, and designers can't edit or remove them. Optional blocks are there for designers to switch on when a form needs them. People who fill in the form see the wording exactly as it was approved.

## How it works

### Governed content blocks

A governed content block is a piece of approved wording that sits on a form as locked content. Each block has:

- **Name:** identifies the block in the library. It isn't shown on forms.
- **Heading:** an optional heading shown above the body.
- **Body:** the wording itself. It can use bold, italic, links, and bulleted and numbered lists.
- **Owner:** who designers contact to request a change to the wording.
- **Policy reference:** optional. The policy the wording comes from.
- **Type:** required or optional.

Blocks live in the content library, at **Manage › Content**.

### Required content

A required block belongs on every form. When a designer creates a form in the form builder, from scratch or with AI, formsflow adds every active required block to it. Designers can move a required block but can't edit, copy or remove it.

Forms that existed before a required block was created don't get it automatically. Each of those forms that's unpublished shows designers a banner, and they can't publish it until they add the block.

### Optional content

An optional block is approved wording that only some forms need. Designers switch it on or off for each form on the form's **Content** tab.

### Where blocks go on a form

formsflow places governed blocks below the form's **Submit** button. On a wizard form, they go on the last page. Designers can drag a block to another position and save the form to keep it there.

### Each form keeps its own copy

When a block goes on a form, the form keeps a copy of its wording. Changing the block in the library doesn't change forms that already carry it. A form gets the new wording only when the block is added to it again.

### Retired blocks

When approved wording is no longer needed, an administrator retires its block. A retired block stays in the library, marked **Retired**, and can't be changed or restored. It comes off a form the next time that form is saved with a change. Published forms keep it until someone unpublishes the form and saves it.

### Turning governed content on and off

Governed content is off by default. While it's off, the content library is read-only: no one can create, change or retire blocks there. Forms aren't affected. New forms still get required content, the form's **Content** tab still shows, and forms missing required content still can't be published.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Administrator | Turns governed content on or off for the organization | **Manage › Organization (Billing)** and **Manage › Governed content** (both are needed) |
| Administrator | Views the content library, and creates, changes and retires blocks | **Manage › Governed content** |
| Form designer | Builds forms with required content, moves governed blocks, switches optional content on or off, and adds missing required content before publishing | **Design › Manage forms & flows you create and that are shared with you** |
| Anyone who views forms | Sees a form's **Content** tab, without changing it | **Design › View forms & flows** |

A person can do an action if any of their roles grants the permission.

## What you need

- The permission for your task, from the table above.
- Governed content turned on in **Manage › Organization › Governed Content**, to create, change or retire blocks.
- Form governance set up for your installation. On SaaS, it's already set up. Other installations need it set up by whoever runs them.

## Known limits

- The **Manage** menu shows in the sidebar only if your roles grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. **Manage › Governed content** and **Manage › Organization (Billing)** on their own don't show it.
- The library doesn't show which forms carry a block.
- Required content is added only to forms created in the form builder. Importing a form with **Upload an existing form** doesn't add it.
- Changing a block's wording doesn't change forms that already carry it.
- A published form can't be saved, so it keeps its governed content as it is until someone unpublishes it.
- Retiring a block can't be undone.
- formsflow adds governed blocks below the **Submit** button. Drag them if you want them somewhere else.

## Next steps

- [Turn governed content on or off](./turn-governed-content-on-or-off.md)
- [Add approved wording to the content library](./add-approved-wording-to-the-library.md)
- [Change a block's wording or type](./change-a-blocks-wording.md)
- [Retire a block you no longer need](./retire-a-block.md)
- [Build a form with required content](./build-a-form-with-required-content.md)
- [Add or remove optional content on a form](./add-or-remove-optional-content.md)
- [Take retired content off a form](./take-retired-content-off-a-form.md)
- [Add missing required content and publish](./add-missing-required-content.md)
