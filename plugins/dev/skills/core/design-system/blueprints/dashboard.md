# Operational dashboard

Use when one question drives several summaries and a list of underlying records. The same scenario below works from local data in a desktop or web checkout.

```text
Title and last update
Period, status, Apply and Reset
Run count and success rate
Runs by status
Run table and optional detail pane
```

## One source of truth

Own the applied filters, sort, page and optional selection in the screen. If Apply exists, hold edits in a separate draft. For immediate filters, commit directly. Use one filtered collection or equivalent server queries for the full result. Aggregate before pagination. Declare whether the chart is informational or adds a visible filter.

For a new filter, reset pagination and reconcile selection by ID. Keep the last valid snapshot during refresh, mark it as updating and discard late results. Do not pair a new total with stale rows. Offer retry on failure. Distinguish a failed query, an empty project and a filter with zero matches.

## Same task on both platforms

Both start at `tiny` or `compact` according to user preference, with `compact` as the fallback. Keep routine actions tactile and frequent refreshes calm.

| Desktop | Web |
| --- | --- |
| Keep the filter bar reachable while resizing panes. Scope shortcuts and selection to the active window. | Stack controls as width shrinks. Use a shareable URL for safe, applied filters when supported. |
| Reopen the dashboard with its saved density. Restore focus after closing the inspector. | Restore applied filters on Back. Reflow at narrow widths without changing the saved density. |

## Reproduce with three synthetic runs

Use UTC calendar days, inclusive bounds and an informational chart. The [JavaScript example](../implementations/javascript.md) computes the results without a UI framework. The table can show one row per page.

| ID | Day | Result |
| --- | --- | --- |
| A | Apr 1 | Passed |
| B | Apr 2 | Failed |
| C | Apr 2 | Passed |

| Interaction | Matching IDs across pages | Total | Success | Chart passed / failed |
| --- | --- | --- | --- | --- |
| Initial or Reset | A, B, C | 3 | 2/3 | 2 / 1 |
| Draft Apr 2 only | A, B, C | 3 | 2/3 | 2 / 1 |
| Apply Apr 2 only | B, C | 2 | 1/2 | 1 / 1 |
| Select Failed and apply | B | 1 | 0/1 | 0 / 1 |
| Apply Apr 1 with Failed | None | 0 | Undefined | 0 / 0 |

Render the undefined rate as an accessible “No runs” value. Reset restores the first row of expectations even if an earlier request finishes afterward. Repeat in both densities with keyboard input. The values must agree throughout.
