# CSS and web foundations

Trace the stylesheet from the application entry to the rendered control. Check the installed base styles, fonts, theme, token declarations and any required example layout. A functional component can still render unstyled.

- Apply the project's theme, scheme, density and motion settings at a shared root. Inspect computed values on one control and an overlay. A portal mounted elsewhere may need the same scope.
- Use semantic roles for surfaces, content, borders, focus, selection and charts. Use existing spatial tokens for controls and layout. Keep visible hover, focus, pressed, selected and disabled states distinct.
- If a table needs a denser scope, change the density at that region only. Use layout adaptation for narrow widths. Keep the user's preference and preserve touch targets.
- Use existing reduced-motion rules. Check that removing transitions does not hide content or defer completion.

For a visual comparison, verify the stylesheet loaded and the expected font, spacing and focus styles resolved before capturing screenshots. Repeat with the other supported scheme and with a menu open. For a public page, also inspect the initial HTML before scripts run.
