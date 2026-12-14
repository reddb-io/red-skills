# Public product page

Use when the audience needs to understand, evaluate or try a product before opening the application. Choose the Marketing direction, a readable scheme and generous spacing where available. A compact desktop product can have a spacious public page. An embedded dashboard keeps its own `tiny` or `compact` preference.

```text
Product name and task in the main heading
A short explanation and a real destination
Worked example with accessible text or table
Optional interactive preview
Setup, documentation and contribution links
```

## Publish the useful part as HTML

Include meaningful headings, an accurate page title, descriptive links and the example's result in the initial HTML. Give each public task a stable URL. Use ordinary navigable links between tasks. Verify the deployed page is public, returns the intended status and has no accidental indexing restrictions. These checks establish discoverability. A search engine still decides what to index.

Keep interactive previews optional. Load expensive renderers on demand and reserve space. A canvas or WebAssembly view needs an equivalent readable explanation. When loading fails, preserve the explanation and offer retry. Use expressive motion for orientation if supported. Under reduced motion, reveal the result immediately.

## Reproduce

Show a synthetic run history with one failure out of three and a link to the setup guide. Open the page without JavaScript and follow the link. Enable the preview, test keyboard navigation and simulate a failed preview download. The result remains understandable in all three cases. Check narrow screens, both color schemes and visible focus. Link only to destinations a public contributor can access.
