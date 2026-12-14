# Forms and inline editing

Use a single-field editor for an independent value. Choose one form with a shared submit when validity or persistence spans fields. A desktop form inherits the desktop app's initial `tiny` or `compact` density. A new web form can use `comfortable`. Stack fields before squeezing their labels.

## Inline field

```text
Label | Value or “Not set” | Edit
Editing → Input, Save, Cancel and local error
```

Look for an existing inline editor first. The empty value can be quiet while the edit action remains discoverable by touch and keyboard. Give a pencil icon a field-specific accessible name such as “Edit display name”. Focus the input on entry. Keep committed and draft values separate.

For a one-line field, Enter can submit and Escape can cancel when the control is ready. Respect text composition and an open suggestion menu. Preserve line breaks in multiline controls. On failure keep the draft and announce the error. On save or cancel return focus to the trigger, including when the displayed value changed.

## Related fields

Group the inputs under a shared label. Show dependencies next to the affected field. Validate related values together and keep valid input after a rejection. Prevent repeated submissions. When several fields fail, link a concise error summary to the fields. Make required state and errors readable without relying on color.

## Reproduce

Start with no display name. Enter “Orchard”, cancel, then reopen and save. Simulate a failed second edit and retry. Next try saving a date range with the end before the start. Correct only the end date and verify both values commit together. Repeat using the keyboard and a narrow layout.
