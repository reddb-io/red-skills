# Visual report

Write one HTML file to the system's temporary directory with a timestamp in its name, so the repository stays clean and earlier reports survive. Open it for the user when the host allows and give the full path.

Put all CSS and SVG inside the file. Loading a stylesheet, font or script from the network leaves a broken page offline or behind a strict security policy. Look at the rendered page before handing it over when a browser is available.

## Page

Start with the repository name, the date and a short legend, then go straight to the candidates. Give each candidate a card with:

- a title that names the change, such as “Bring invoice rules into one module”
- its strength and the kind of dependencies it has
- the files involved
- before and after diagrams side by side, large enough to read without zooming
- one sentence for the problem and one for the change
- a few short gains in the [vocabulary's](deep-modules.md) terms, such as “locality: discount bugs have one home”

End with the candidate you would do first, one sentence on why, and a link to its card.

## Diagrams

Let the diagram carry the explanation. If it needs a paragraph to make sense, redraw it. Pick the form that fits each candidate:

| Form | Shows |
| --- | --- |
| **Call graph** | Tangled calls before, and one entry point after. |
| **Collapsed tree** | Separate modules before, and the same modules faded inside one box after. |
| **Layers** | A request crossing many thin layers before, and one thick one after. |
| **Mass** | Interface size against implementation size for each module. |
| **Sequence** | Several round trips before, and one after. |

Use a solid box for a module, a dashed line for a seam and a thick border for a deep module. Mark leaks with both color and a label. Label everything with names from the project.

Adapted from Matt Pocock’s [HTML Report Format](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/improve-codebase-architecture/HTML-REPORT.md).
