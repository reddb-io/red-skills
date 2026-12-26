# Blast radius

The blast radius is how much else a change can break. The size of the diff says little about it. One changed default can matter more than hundreds of lines of markup.

| Level | When | What it needs |
| --- | --- | --- |
| **Low** | Only the thing you changed can break, and it is easy to undo. | The project's checks and the user's scenario. |
| **Medium** | A known set of callers depends on it. | The same, plus each affected caller exercised. |
| **High** | It touches shared state, stored data, a public contract, permissions, money, deletion or concurrency. It is also high when it is hard to undo or you cannot tell what depends on it. | The same, plus the safety fact proven, an independent review, and the maintainer's go-ahead before merging. |

## Prove the safety fact

Most risky-looking changes are safe because of one fact, such as “this call only removes expired entries”. Find that fact and prove it by running the real code. Pointing at a line shows where to look, and running it shows what happens. If you could not run it, call it unproven.

Listing callers is the easy part. Look where a search stops:

- data already stored in the old shape
- messages, files or APIs read by another program or language
- feature flags, configuration and defaults
- the order things run in, including retries, shutdown and cleanup
- the exact version of the library being called

Report the level, the safety fact and whether it was proven, and the risks that remain with how to check each one. Leave out risks you ruled out unless someone would ask about them.

Adapted from Lauren Tan’s [Blast Radius](https://github.com/cursor/plugins/blob/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/pstack/skills/blast-radius/SKILL.md) in Pstack.
