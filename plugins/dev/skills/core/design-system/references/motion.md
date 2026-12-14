# Choose motion by intent

Use the app's existing motion preferences and primitives. Choose the smallest effect that makes a change easier to understand.

| Level | Appropriate use | Example |
| --- | --- | --- |
| `calm` | Quiet utilities, high-frequency events, reduced motion | A counter updates in place |
| `tactile` | Routine application and dashboard actions | A press acknowledges Apply and a panel opens from its edge |
| `expressive` | A moment of orientation on a product page or during onboarding | A single introduction reveals the next step |
| `playful` | An intentional, infrequent milestone | The first successful setup celebrates once |

Keep density independent. A tiny control can give tactile feedback. A spacious page can stay calm. Apply a stronger level locally and only if the installed renderer supports it.

## Walk through a save

1. Hover or keyboard focus makes the action identifiable. A touch user can find it before pressing.
2. Press gives immediate feedback. Prevent duplicate submission while pending. Keep the label and layout stable.
3. On success show a persistent saved value or status. On failure retain the draft and expose a retry. Drive both from the operation result.
4. With reduced motion enabled, remove lifts, travel, overshoot and celebrations. Keep readable state, visible focus and completion feedback. State updates and focus never wait for an animation callback.

Try rapid repeats and changing the preference mid-transition. Verify that the latest state wins and background refreshes never replay an entrance animation.
