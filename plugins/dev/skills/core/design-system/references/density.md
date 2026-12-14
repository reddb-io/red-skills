# Choose density by task

Density changes spacing and control geometry. Use the installed spacing and target tokens. Leave type legible and preserve meaningful labels, focus rings and hit areas.

## Resolve the preference

1. Respect an explicit user choice, including a roomier accessibility setting. Use the product's existing preference scope and storage. A saved dashboard choice applies inside that dashboard.
2. For **every desktop app** and **every dashboard**, including a dashboard in a web app, start with `tiny` or `compact`. Reuse an established default in that pair. If neither is specified, pick `compact`. For a dedicated high-volume workspace, `tiny` is also a valid initial choice.
3. In other web views, inherit the app's density. For a new form-heavy site, start at `comfortable`. For a reading or product presentation page, consider `spacious`.
4. Apply the result at the narrowest shared root. Keep it stable across window resize, theme switches, navigation and refresh. A renderer or viewport change alone never writes a preference.

| Choice | Useful when | Check before shipping |
| --- | --- | --- |
| `tiny` | Comparing many rows, logs or values | Can users still select, edit and open row actions? |
| `compact` | Alternating between reading, filtering and editing | Can users scan the hierarchy and reach the tools? |
| `comfortable` | Reading help or completing unfamiliar fields | Do related fields still read as a group? |
| `spacious` | Presenting a few ideas or a primary action | Is the next action still easy to find? |

## Example

An open source desktop client starts at `compact`. The user selects `tiny` for its dashboard. Keep the toolbar, KPIs and results consistent inside that view. Opening the app's unrelated settings leaves them compact. A second window showing the same dashboard resolves the same choice if the preference is shared. Reset removes the override and reveals the inherited default.

On a small screen, stack or collapse secondary content. For touch, preserve the project's minimum target size and separate adjacent actions even at `tiny`. Never shrink text, use page zoom or hide required actions to fit another column.
