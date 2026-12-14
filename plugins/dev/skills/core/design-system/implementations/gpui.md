# Rust / GPUI

Identify the actual crate, features and version from the app's manifest and lockfile. Read a nearby view, the native theme and font setup, and the commands the project documents for running a window. Verify available controls and behaviors in that build.

For a desktop workspace, start at `tiny` or `compact` and respect user preferences. Use `compact` when there is no other direction. Resolve colors, spacing and motion from the native theme. Keep durable data in the owning model or entity. Keep window focus, transient menus and drag state scoped to the window.

- Route actions through the active focus context. Offer visible commands for shortcuts. Verify that an editor handles text input before workspace shortcuts.
- Follow the local state update and redraw mechanism. Preserve stable element identity during filtering. Ignore stale background results and release subscriptions when their owner closes.
- Resize the window while the inspector is open. Test scale changes, hover, press, keyboard navigation, reduced motion, focus restoration and reopening with saved density.

## Browser preview

A WebAssembly preview can illustrate the same scenario. Check its browser input and rendering separately. It cannot establish native keyboard routing, window behavior or assistive technology support. For public discovery, include the task, data and expected result in ordinary HTML alongside the preview. If only the preview ran, record native verification as pending.
