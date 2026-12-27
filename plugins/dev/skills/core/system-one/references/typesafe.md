# From a report to a triage queue

A keyword rule flags “How do I delete my drafts?” and misses “I saved my notes yesterday. After reopening the app, the page was blank.” The application needs to recognize a report of missing saved work. A reviewer still has to confirm the cause.

## Try the policy offline

Ask “Does the author say previously saved work is missing?” The answer's `noul` field estimates the probability of “yes”. A confident “no” has a low probability of “yes”, so a generic confidence score would be the wrong gate.

| Input or event | Illustrative probability | What the code does |
| --- | --- | --- |
| “My saved notes vanished when I reopened the app.” | 0.96 | Flag for priority triage |
| “My draft is gone. I may have closed it before saving.” | 0.55 | Request human review |
| “How do I delete my drafts?” | 0.03 | Keep in normal triage |
| Blank report | No call | Request missing context |
| No usable answer or a timeout | Unavailable | Record the failure and send to review |

Save this as `policy.mjs` and run `node policy.mjs` with Node.js 24.2 or later. It uses synthetic answers and makes no network calls.

```js
import assert from "node:assert/strict";

const normalMax = 0.1;
const priorityMin = 0.9;

export function route(p) {
  if (!Number.isFinite(p) || p < 0 || p > 1) return "review_unavailable";
  if (p >= priorityMin) return "priority";
  if (p <= normalMax) return "normal";
  return "review_uncertain";
}

if (import.meta.main) {
  assert.equal(route(0.9), "priority");
  assert.equal(route(0.899), "review_uncertain");
  assert.equal(route(0.101), "review_uncertain");
  assert.equal(route(0.1), "normal");
  for (const p of [undefined, null, "0.9", NaN, -0.1, 1.1]) {
    assert.equal(route(p), "review_unavailable");
  }
  console.log("Policy checks passed");
}
```

The cutoffs illustrate a policy. If missing a real incident costs more than a false alarm, try lowering the priority cutoff and count the extra alerts on held-out reports. Keep the review reasons distinct so an outage is visible. No branch closes a report or confirms that data was lost.

## Connect TypeSafe when the project uses it

The [official agent skill](https://docs.typesafe.ai/agent-skill) helps a coding agent integrate TypeSafe. The running app uses the API separately. If the skill is already available, use it. Otherwise choose one installation method when requested.

**Claude Code**

```sh
claude plugin marketplace add typesafe-ai/skills
claude plugin install typesafe@typesafe-ai
```

**Other agents**

```sh
npx skills add typesafe-ai/skills --skill typesafe-ai
```

Select the target agent. You can also [read the skill directly](https://raw.githubusercontent.com/typesafe-ai/skills/main/skills/typesafe-ai/SKILL.md) without installing anything. To try it, ask “Use the TypeSafe skill to compare our issue labels with a System One question. Show the cases where the two disagree.”

## Make a server-side request

For the [JavaScript SDK](https://docs.typesafe.ai/go/js-sdk.md), run `npm install @typesafe-ai/sdk` in the server project and save this as `triage.mjs` beside `policy.mjs`. Keep `TYPESAFE_API_KEY` in the server environment. Only send data approved for that service. Start with synthetic reports and run live trials within the project's data and spend limits.

```js
import { noul, TypeSafeClient, TypeSafeError } from "@typesafe-ai/sdk";
import { route } from "./policy.mjs";

const question = noul("Does the author of `report` say previously saved work is missing?");

export async function triage(report, client) {
  if (typeof report !== "string" || !report.trim()) return "review_missing_context";
  try {
    const api = client ?? new TypeSafeClient();
    const result = await api.systemOne({
      state: { report },
      questions: { missingWork: question },
    });
    const answer = result?.answers?.missingWork;
    return route(answer?.type === "noul" ? answer.noul : undefined);
  } catch (error) {
    if (!(error instanceof TypeSafeError)) throw error;
    return "review_unavailable";
  }
}
```

Call `await triage("I saved a draft and it disappeared after reload.")` from the server. Have the caller record `review_unavailable` without logging the report or key. Leave authorization and queue changes in the caller. Verify what a reviewer actually sees for a timeout, a blank report and each probability band.

See [TypeSafe's probability guidance](https://docs.typesafe.ai/patterns/probability-routing.md) and the [original skill revision](https://github.com/typesafe-ai/skills/blob/302eea662c54bca6730873fe245bec1d69ebc23d/skills/typesafe-ai/SKILL.md).
