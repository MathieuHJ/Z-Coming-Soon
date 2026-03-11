# Z Coming Soon - Static Site

Standalone implementation from the provided Figma frame.

## Files
- `index.html`
- `styles.css`
- `script.js`
- `assets/` (Figma-exported images)

## Run locally
Serve the folder with any static server, for example:

```bash
python3 -m http.server 8080 --directory coming-soon-site
```

Then open `http://localhost:8080`.

## Notes
- Interactions implemented in vanilla JS with `requestAnimationFrame` and CSS variables.
- Includes reduced-motion support via `prefers-reduced-motion`.
- Replace placeholder social links (`#`) and form action with production URLs/endpoints.
