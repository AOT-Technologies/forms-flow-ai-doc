---
title: Form governance
sidebar_label: Overview
sidebar_position: 1
description: How formsflow.ai keeps approved wording, such as privacy notices, the same on your forms, who manages it, and what its limits are.
actions: []
---

# Form governance

<span className="badge badge--secondary">Added in 8.4</span>

Many forms need the same approved wording: a privacy notice, a retention statement, a consent line. When each designer copies that wording by hand, it gets edited, goes out of date, or is left off, and the form still goes live.

With form governance in formsflow.ai, an administrator keeps approved wording in one library.

Wording that every form needs is added to new forms built in the form builder, and a form that's missing it can't be published in the web app. Wording that only some forms need is there for designers to switch on. Designers choose where the wording goes on the form, but they can't edit it.

## How it works

### Governed content blocks

A governed content block is a piece of approved wording that sits on a form as locked content. Each block has:

- **Name:** identifies the block in the library. It isn't shown on forms.
- **Heading:** optional. Shown above the body on the form.
- **Body:** the approved wording.
- **Owner:** who designers contact to request a change.
- **Policy reference:** optional. The policy the wording comes from.
- **Type:** required or optional.

Blocks live in the content library at **Manage › Content**.

### Required content

A required block belongs on every form. When a designer creates a form in the form builder, from scratch or with AI, formsflow adds every active required block to it.

Forms that already exist when a required block is created don't get it automatically, and saving them doesn't add it. Instead, designers see a "Required content is missing" banner on each unpublished form that lacks the block. **Publish** stays unavailable until they add it.

### Optional content

An optional block is approved wording that only some forms need. Designers switch it on or off for each form on the form's **Content** tab.

### Where blocks go on a form

formsflow adds blocks below the form's **Submit** button. On a wizard form, they go on the last page. Designers can drag a block to another position.

### Each form keeps its own copy

A form keeps a copy of a block's wording from when the block was added to it. Changing the block in the library doesn't change that copy, even when the form is saved again. A form gets the new wording only when the block is added to it again.

### Retired blocks

An administrator retires a block when its wording is no longer needed. The block stays in the library, marked **Retired**, and can't be changed or restored. It comes off each form the next time that form is saved.

### What the on/off switch controls

Governed content is off by default. The switch at **Manage › Organization › Governed Content** controls the content library only. While it's off, no one can create, change or retire blocks in the library.

Forms don't follow the switch. While it's off, new forms still get required content, the form's **Content** tab still shows, and forms that are missing required content still can't be published.

## Who does what

| Who | What they do | Permission |
| --- | --- | --- |
| Administrator | Turns governed content on or off | **Manage › Organization (Billing)** and **Manage › Governed content** (both are needed) |
| Administrator | Views the library, and creates, changes and retires blocks | **Manage › Governed content** |
| Form designer | Builds forms with required content, moves blocks, switches optional content on or off, and adds missing required content | **Design › Manage forms & flows you create and that are shared with you** |
| Anyone who can view forms | Sees a form's **Content** tab, but can't change it | **Design › View forms & flows** |

You can do an action if any of your roles grants its permission.

## What you need

- The permission for your task, from the table above.
- Form governance set up for your installation. On SaaS, it already is. Other installations need it set up by whoever runs them.
- To create, change or retire blocks: governed content turned on.

## Known limits

- The **Manage** menu shows only if your roles grant **Manage › Users**, **Manage › Roles** or **Manage › Dashboards**. Without one of those, you don't see the menu, even if you hold the permissions for governed content.
- The library doesn't show which forms carry a block.
- Importing a form with **Upload an existing form** doesn't add required content.
- A published form can't be saved, so no block comes off it until someone unpublishes it and saves a change.
- A form doesn't show designers that a block on it has been retired.
- Retiring a block can't be undone.

## Next steps

For administrators:

- [Turn governed content on or off](./turn-governed-content-on-or-off.md)
- [Add approved wording to the content library](./add-approved-wording-to-the-library.md)
- [Change a block's wording or type](./change-a-blocks-wording.md)
- [Retire a block you no longer need](./retire-a-block.md)

For form designers:

- [Build a form with required content](./build-a-form-with-required-content.md)
- [Add or remove optional content on a form](./add-or-remove-optional-content.md)
- [Take retired content off a form](./take-retired-content-off-a-form.md)
- [Add missing required content and publish](./add-missing-required-content.md)
