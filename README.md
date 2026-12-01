# Blue Oak Network

A simple static plan site for Sean Brown’s home network and automation at **8021 Blue Oak Way** — UniFi + Home Assistant, VLANs, Protect cameras, and rough estimates.

## Stack

Plain **HTML / CSS / JS**. No build step. ES modules load `js/plan.js` so the BOM and estimates stay easy to edit.

## Preview locally

Because the page uses ES modules, serve the folder (opening `index.html` via `file://` may block scripts):

```bash
python3 -m http.server 5173
```

Then open [http://localhost:5173](http://localhost:5173).

## Edit content

| File | What |
|------|------|
| `index.html` | Copy, VLAN table, placement, next steps |
| `js/plan.js` | BOM prices, phases, doorbell stock notes |
| `css/styles.css` | Look and layout |

## Publish

Drop the repo (minus `plans/` — gitignored) on any static host: GitHub Pages, Netlify, Cloudflare Pages, S3, etc. Point the host at the project root.

## Notes

- Doorbell stock was checked against [store.ui.com](https://store.ui.com) (US). Re-check before ordering — G4 Doorbell Pro was notify-only; **Doorbell Lite** was in stock.
- House plan PDFs/images stay local under `plans/` and are gitignored so the public site does not ship floor plans.
