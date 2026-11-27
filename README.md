# CODING AGENTS: READ THIS FIRST

This is a **handoff bundle** from Claude Design (claude.ai/design).

A user mocked up designs in HTML/CSS/JS using an AI design tool, then exported this bundle so a coding agent can implement the designs for real.

## What you should do — IMPORTANT

**Read `project/GPLink Pharmacy v8.dc.html` in full.** v8 is the latest iteration of the prototype and the design to build. Earlier versions (v2–v7) are kept for reference; v3 also carries the prescription upload flow (flow 15). Read it top to bottom — don't skim. Then **follow its imports**: open every file it pulls in (shared components, CSS, scripts) so you understand how the pieces fit together before you start implementing.

**If anything is ambiguous, ask the user to confirm before you start implementing.** It's much cheaper to clarify scope up front than to build the wrong thing.

## About the design files

The design medium is **HTML/CSS/JS** — these are prototypes, not production code. Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase (React, Vue, native, whatever fits). Match the visual output; don't copy the prototype's internal structure unless it happens to fit.

**Don't render these files in a browser or take screenshots unless the user asks you to.** Everything you need — dimensions, colors, layout rules — is spelled out in the source. Read the HTML and CSS directly; a screenshot won't tell you anything they don't.

## Bundle contents

- `README.md` — this file
- `project/GPLink Pharmacy v2–v8.dc.html` — prototype iterations; **v8 is current**
- `project/GPLink User Flow.dc.html` — feature map and user flows (15 flows)
- `project/GPLink Design System.dc.html` — visual reference for the design system (v1.1)
- `project/gplink-ds/` — design tokens (`tokens.json`, `tokens.css`, `tailwind.config.js`), React + Tailwind components (`Button`, `ProductCard`, `OrderTrackingCard`) and a README with the rules developers need
- `project/assets/`, `project/uploads/`, `project/vendor/` — images, logos, map tiles and vendored Leaflet used by the prototypes
- `project/screens/`, `project/screenshots/` — exported screens
