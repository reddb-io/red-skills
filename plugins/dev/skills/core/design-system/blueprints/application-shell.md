# Application shell

Use for a product with persistent navigation and more than one working area. A single-purpose page may need only a title, its action and content.

```text
Window or page
  Workspace navigation
  Active view
    Title and primary action
    Local tools
    Main content
    Optional inspector
  Operation status
```

Keep navigation, the active record and panel visibility with the workspace that owns them. Keep unsaved input with the editor. Use stable IDs to restore context after refresh. The inspector reads the current selection.

## Desktop app

- Start at `compact` or `tiny` throughout the app, including forms and preferences. Honor saved choices. Use `compact` when undecided. Apply the same policy in a native window and in a desktop shell with web content.
- Follow platform window controls, menus and keyboard conventions. Give shortcuts a visible equivalent. Keep commands scoped to the active window, especially while editing text.
- Resize panes before hiding secondary tools. At narrow widths, make the inspector dismissible and restore focus to its opener. Persist non-sensitive layout preferences through the app's settings mechanism. Keep separate windows' selections independent.

## Web app

Use real destinations for navigation. Let the URL describe shareable, non-sensitive view state. Back and Forward restore the visible view. Collapse the sidebar into a keyboard-accessible menu on small screens. A dashboard still starts at `tiny` or `compact`. Other routes can inherit their own web defaults.

## Try it

Open a project named Orchard, select a record and open the inspector. Resize, close the inspector and reopen it. The same record remains selected. Open an empty project and show a useful first action. Simulate a read failure and retry without losing navigation. Check a keyboard-only trip from navigation to content and back.
