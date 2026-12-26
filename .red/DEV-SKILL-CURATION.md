# Choosing the Dev skills

The [catalog](../skills/README.md) lists the skills installed by the [Dev manifest](../plugins/dev/.claude-plugin/plugin.json).

## What we adapted

Take “fix the crash in #42”. Read the issue for the agreed behavior, exercise the interface where it fails, and carry the evidence to the endpoint the user asked for. The same three influences apply when planning or reviewing a change.

| Source | Choice in Red Skills |
| --- | --- |
| [Matt Pocock’s engineering skills](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering) | Use the team’s domain language to make decisions and slice GitHub issues into independently demonstrable changes. |
| [Matt Pocock’s architecture skills](https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/improve-codebase-architecture) | Find shallow modules and design deep ones with a shared vocabulary. Red Dev reports in chat, proposes a concrete interface before asking questions, and says so when nothing is worth changing. |
| [Lauren Tan (@poteto), pstack](https://github.com/cursor/plugins/tree/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/pstack) | Settle technical questions with a prototype, preserve rules in code and executable checks, and substantiate review findings. Prove the fact that makes a risky change safe. List the decisions waiting on the user in `catch-up`. |
| [Theo Browne, tstack](https://github.com/t3dotgg/tstack/tree/b4260d887cf22bd26617cdf86847138577d46414/skills) | Put phrases people say into descriptions. Keep asking for findings, publishing a PR and following it to readiness as separate requests. Convene a council when requested and identify who took part. Offer “full stop” and “full send” as two endpoints of the same workflow. |

`retro` combines Matt’s Retro with Lauren’s Reflect. Both turn a repeated mistake into a check before writing another instruction.

Pstack allows written plans on request and some comment exceptions. Red Dev keeps planning in chat or the requested issue, and allows only required legal notices and tool directives as comments.

## Parked skills

[`quarantine/`](../quarantine/) holds skills that work on their own and are not installed. Bring one back when a real request keeps needing its result and no default skill delivers it. Try that request and its nearest neighbor in a fresh session first.
