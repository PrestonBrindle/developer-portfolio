# Developer portfolio

Responsive personal site with existing product case studies, category filters, and a persistent theme preference.

## Run locally

Open index.html in a modern browser or serve the directory with `python -m http.server 8000`. No installation or build step.

## Verification checklist

- Filter All / Web / Digital products; expect 3 / 1 / 2 cards.
- Toggle theme and reload; verify persistence.
- Check navigation and focus at mobile and desktop widths.

## Design and provenance

Uses native browser controls, HTML, CSS and JavaScript. AI-assisted portfolio demonstration for learning and review; not a client engagement. Browser and assistive-technology testing remains to be completed. To publish, enable GitHub Pages from main / root in repository settings.

## Automated checks

Run `node --test tests.mjs` with Node.js 20 or newer. The suite checks source structure, JavaScript syntax, and selected logic or mocked interactions. The assertions were verified against the committed source in a JavaScript harness; the Node CLI and real-browser checks have not been run here. These are not end-to-end tests.
