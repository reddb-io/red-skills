# Settings

Use for durable preferences. Say whether the change applies to this view, device, account or workspace. Group by task and show the effective value when it comes from a parent.

```text
Settings navigation
  Appearance
    Color scheme
    Density with preview
    Motion with reduced-motion explanation
  Save and Cancel if changes are staged
  Status and restore defaults
```

## Pick one save model per group

Use immediate save for independent, reversible choices. A failure restores the previous effective value and explains how to retry. For interdependent changes, keep a draft, preview in a bounded region, save the group together and let Cancel restore the original view. Preserve unsaved input on a failed save. Protect a dirty draft when navigating away.

Desktop settings inherit the app's `tiny` or `compact` starting density. Browser settings can use `comfortable` where appropriate. Respect saved accessibility preferences. Keep labels readable and avoid moving the control being used during a preview. Explain when an operating system motion preference limits the preview.

## Reproduce

Start with a compact workspace. Stage a tiny dashboard override. Cancel and verify both remain compact. Stage again and save. Reopen the dashboard and verify tiny while unrelated screens stay compact. Reset the override, then change the parent preference and confirm inheritance resumes. Test a failed write and a keyboard-only recovery. In a narrow window, keep the active section and save controls reachable.
