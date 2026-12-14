# Set the visual direction

Choose the product surface first. A renderer is how it draws. React or Svelte can power a website or a packaged desktop app. A native view can also have a browser demo. Use the same vocabulary for the user's task across them.

| Independent choice | What it controls | Example |
| --- | --- | --- |
| Theme | Visual direction and materials | Application for a release tracker, Marketing for its public introduction |
| Color scheme | Contrast roles | Light and dark both work with either theme |
| Density | Spatial rhythm | A compact workspace with a tiny results region |
| Motion | Feedback intensity | Tactile controls with a calm live feed |

The available component sets and renderer determine what can be imported. Inspect the installed choices before translating any label here into a token, prop or attribute.

## Starting points for a new screen

| Surface | Theme | Density with no user setting | Motion |
| --- | --- | --- | --- |
| Desktop workspace, including settings and forms | Application | compact or tiny | tactile |
| Dashboard on desktop or web | Application | compact or tiny | tactile |
| Browser form or account settings | Application | comfortable | calm or tactile |
| Public product page | Marketing | spacious | expressive |
| Onboarding | Inherit the host | Inherit the host | expressive for milestones |

Respect user and accessibility preferences throughout. Apply defaults once at the appropriate root. A dialog opened from a desktop app inherits that workspace. A new window should resolve the same preferences. Keep the same semantic success, warning and error roles in both color schemes. Verify them on elevated surfaces, selected rows and disabled controls.
