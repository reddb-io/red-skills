# Check the interaction in its actual runtime

Use the platform's native semantics or the project's accessible primitives. Test with realistic content, including an untranslated long label, an empty value and a disabled action with a reason.

1. **Keyboard.** Reach, operate and leave the control without a pointer. Verify logical order, visible focus, expected Escape behavior and focus restoration. In a desktop app check shortcuts during text entry. In a browser preserve standard navigation.
2. **Names and state.** Inspect role, name, value, selected or expanded state and associated errors in the available accessibility tools. Confirm that a row action identifies its row. Expose summaries or tabular alternatives for charts. A screenshot alone cannot establish this.
3. **Input and layout.** Try touch or coarse input in both dense settings. Keep hit areas separated. Test text zoom, narrow panes, scrolling and long strings. A sticky header must leave the focused item visible. Avoid hover-only commands.
4. **Visual and motion preferences.** Check focus, selection, invalid and disabled states under supported schemes. Use a label, shape or icon alongside color. Repeat with reduced motion. Completion, errors and progress must remain understandable.
5. **Updates.** Announce meaningful status once and keep focus stable during refresh. Let a user retry a failure without repeating unaffected work.

Report the platform and interaction actually tested. If native assistive technology, a screen reader or a target device was unavailable, identify the remaining check explicitly.
