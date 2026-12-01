# Blue Oak Network

A simple static plan site for a **Blue Oak Way** home network and automation build — UniFi + Home Assistant, VLANs, Protect cameras, placement/wiring drawings, and rough estimates.

Personal names and street numbers are intentionally omitted from the public page. The electrical schematic is included with the title block cropped.

## Stack

Plain **HTML / CSS / JS**. No build step.

## Preview locally

```bash
python3 -m http.server 5173
```

Open [http://localhost:5173](http://localhost:5173).

## Edit content

| File | What |
|------|------|
| `index.html` | Copy, VLAN table, placement, drawings, next steps |
| `js/plan.js` | BOM prices, phases, doorbell stock notes |
| `css/styles.css` | Look and layout |
| `assets/placement-overlay.svg` | Device placement + home-run sketch |
| `assets/topology.svg` | Logical rack topology |
| `assets/blue-oak-floor-plan.png` | Cropped electrical schematic |

## Publish

Static host from repo root (GitHub Pages, Netlify, Cloudflare Pages). Branch: `main`. Build command: empty. Publish directory: `.`

## Drawing references

- [HomeWise Automation — documentation set](https://www.homewisetx.com/documentation/) (devices + FOV on architect plans, schedules, rack elevations)
- [CEDIA smart home wiring guidance](https://cedia.org/en-us/smart-home-professionals/news/the-ultimate-smart-home-wiring-guide/)
- [UniFi Design Center](https://design.ui.com/)
- Classic OhhDenny topology style: [ohhdennyservices.com/about](https://ohhdennyservices.com/about)

## Notes

- Doorbell stock was checked against [store.ui.com](https://store.ui.com) (US). Re-check before ordering.
- Full PDF/plan sources stay local under `plans/` (gitignored).
