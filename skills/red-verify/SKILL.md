---
name: red-verify
description: "Use when the user wants evidence that existing behavior or a candidate works, e.g. “só confirma se resolveu”, “testa esse fluxo” or “verify the fix”."
---

# Verify behavior

Identify the candidate and write down the observable outcome. Exercise the actual entry point. For a CLI that writes a file, inspect both the exit result and file contents. For a desktop persistence bug, use the affected control and reopen the app. Test on a disposable fixture when the operation would alter user data.

Return the candidate, the action performed, expected and observed results, and any unavailable surface. A failing verification is a valid result. A request to verify alone ends with the finding and reproduction steps.
