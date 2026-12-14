# JavaScript and shared logic

Inspect the module entry point and installed exports. Some packages provide only calculations or state transitions. Use a documented DOM adapter or the app's existing renderer when the task needs a visual control.

Keep shared decisions independent of rendering. For a local dashboard, an ordinary function can produce the result before the table takes its page. Run this self-contained example in a JavaScript console or Node. It uses the same synthetic runs as the dashboard exercise.

```js
function summarize(runs, matches) {
  const rows = runs.filter(matches)
  const passed = rows.filter(run => run.result === 'Passed').length
  return {
    rows,
    total: rows.length,
    passed,
    failed: rows.length - passed,
    successRate: rows.length ? passed / rows.length : null
  }
}

// Use the day of the month for this single-month fixture.
const runs = [
  { id: 'A', day: 1, result: 'Passed' },
  { id: 'B', day: 2, result: 'Failed' },
  { id: 'C', day: 2, result: 'Passed' }
]
const all = () => true
const secondDay = run => run.day === 2
const failuresOn = day => run => run.day === day && run.result === 'Failed'

console.log(summarize(runs, all))           // 3 runs, 2/3 success
console.log(summarize(runs, secondDay))     // 2 runs, 1/2 success
console.log(summarize(runs, failuresOn(2))) // B only, 0 success
console.log(summarize(runs, failuresOn(1))) // empty, null rate
```

This example assumes only Passed and Failed. For additional states, define the denominator and count each state explicitly. With server pagination, request aggregates for the full query.

Test Apply, Reset and a zero denominator before wiring events. At the UI boundary translate events into stable IDs, detach listeners when the host is removed and ignore late responses after a query change. Keep focus and announcements with the renderer.
