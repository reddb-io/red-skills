# Connect components through shared decisions

Sketch the flow before wiring events. For each value identify its owner, who can change it and which views read it. Keep transient state such as hover or an open menu with the control.

| State | Owner | What changes it |
| --- | --- | --- |
| Draft criteria | Filter form | Edits and Cancel |
| Applied query | Screen or route | Apply, Reset and history navigation |
| Matching records or aggregates | Query layer | The latest successful request for that query |
| Selection | Screen | Row action, chart selection or invalidation |
| Saved preferences | App or scoped settings | Explicit preference change or restore defaults |

## Example with a clickable chart

An operator selects the Failed bar. Decide whether that action merely highlights matching rows or adds a filter. If it filters, show a removable Failed chip, reset pagination and use the new query for every dependent metric. Keep the chart's comparison context only if its scope is labeled. Derive the chip and chart highlight from the same state so neither emits a second change during rendering.

## Exercise the edges

- Start request A, switch to B and let A finish last. Discard stale successes and errors. Pair each aggregate with the matching result revision.
- Test refresh, no data, zero matches, partial failure and retry. Never infer a zero from an unavailable measurement.
- Choose what survives navigation. Restore a route from safe serializable state or reopen a desktop workspace using its saved view. Keep transient drafts out of shared URLs.
- For removal, name the affected item and scope. If undo is promised, verify the operation can be reversed. On failure reconcile the list, count, focus and selection together.
