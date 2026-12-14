# React

Start with a nearby import, the installed component types and the app's provider tree. Confirm the web styles load in the entry point. Check how existing components expose values, events and focus handles.

For a dashboard with Apply, keep draft values with the form and the committed query at the nearest common owner of the chart, KPIs and table. Derive display data during rendering or through the existing query layer. Avoid copying the same rows into multiple state variables through effects.

- Use one ownership mode for the lifetime of an input. Translate an event or a selected object into the expected value at the boundary.
- Use stable record keys so resorting or switching density preserves focus and drafts. Scope external subscriptions and cleanup to their actual lifetime.
- For server-rendered content, keep the initial markup consistent through hydration. Defer browser-only operations to the client.

Exercise one change through the actual controls. Type without applying, apply once, switch pages and reset. Check for duplicated requests or lost input on rerender. Verify keyboard focus returns to a stable trigger after cancel.
