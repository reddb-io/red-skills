# Review a screen before adding UI

Prefer a specific observed problem and a small correction. Preserve established project conventions when they already meet the task.

| Symptom | What to inspect | Smallest useful change |
| --- | --- | --- |
| Every group is a bordered card | Can spacing and a heading convey the hierarchy? | Reserve containers for independently actionable or movable regions. |
| A new control duplicates a library widget | Compare local exports, wrappers and examples. | Reuse the closest accessible control and document any remaining gap. |
| A desktop app becomes spacious after resize | Look for a breakpoint writing the density preference. | Reflow panels and keep the user's density. |
| Theme switching leaves a pale chart or invisible icon | Inspect literal colors, detached overlays and missing style entries. | Use semantic roles and bring detached content into the same theme scope. |
| A row jumps or sparkles on every update | Check mount keys and replayed animations. | Keep stable IDs and reserve celebration for an explicit milestone. |
| KPIs change when advancing a table page | Find an aggregate computed from visible rows. | Aggregate the full filtered dataset before pagination. |
| Edit is hidden until hover | Try touch and keyboard entry on an empty field. | Provide a named, reachable edit action and visible focus. |
| A browser preview passes but desktop fails | Compare input routing and state ownership in each host. | Reproduce the interaction in the failing runtime. |
| An open source example depends on a team account | Try the documented path from a clean checkout. | Supply a small synthetic example with expected results and public setup steps. |

In a review, include the trigger, the user-visible effect and the narrowest check that would catch a regression.
