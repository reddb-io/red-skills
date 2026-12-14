# Data explorer

Use when the user needs to find, inspect and act on individual records. Lead with the query and results. Keep summary charts secondary.

```text
Search and active filters
Result count and sort
Selection actions with scope and count
Table or list | Optional inspector
Page controls and status
```

## Decisions

- Choose a table for cross-row comparison and a list for a single primary label. Start a desktop explorer at `compact` or `tiny` and respect the user's choice. A web explorer can scope dense rows to the results region.
- Store query, order and page separately from selected record IDs. Use a deterministic tie breaker. Apply sorting to the whole result before slicing pages. Reset the page for a new query.
- An active row opens details. A checked row participates in bulk actions. Give each a separate accessible state. Explicitly distinguish selecting the visible page from selecting every match. Clear hidden selections or expose their count before any action.
- Keep the focused row reachable during scrolling or virtualization. Offer a visible equivalent for shortcuts. Use a resizable inspector on desktop, and a return path to the same row in a narrow view.

## Reproduce

Give records A and B the same name and different owners. Select B, reverse the order and open its details. The action still targets B. Filter out B and verify the bulk-action count. Remove B during refresh and show that it is unavailable. Preserve the query and move focus to a surviving row or the results heading. Clear filters to recover from no matches. A failed fetch should preserve the query and offer retry.
