# GPLink Design System · v1.1

Clinical trust meets e-commerce conversion. Tokens and React + Tailwind components for the GPLink patient app (OTC shopping, prescription fulfilment, hybrid pickup/delivery) in English and Bahasa Malaysia.

Visual reference: `GPLink Design System.dc.html` at the project root.

## Files

| File | What it is |
| --- | --- |
| `tokens.json` | Source of truth. Tokens Studio format: `core` (primitives) and `semantic` sets, theme **Light**. Import via Tokens Studio → Load from file. |
| `tokens.css` | The same tokens as `--gplink-*` custom properties on `:root`. |
| `tailwind.config.js` | Tailwind 3.4 theme extension with the same values. |
| `components/Button.jsx` | `primary` · `secondary` · `doctor` · `danger` · `link`; `sm` / `md` / `lg`; `iconOnly`, `loading`, `strict` AA fill. |
| `components/ProductCard.jsx` | OTC/Rx listing tile: branch stock, MYR price, EN/BM copy. |
| `components/OrderTrackingCard.jsx` | Pending + 4-step lifecycle stepper and QR pickup panel with live expiry. |

Form fields, badges and chips, alerts and toasts, dialogs and bottom sheets, and empty/loading/error states are specified in the visual reference (marked “New in v1.1”) for developers to build with these tokens.

All three token files carry identical values. Edit `tokens.json` first, then mirror the change in the other two.

## Setup

```bash
npm i lucide-react
```

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap">
```

```css
@import './gplink-ds/tokens.css';
```

Merge `theme.extend` from `tailwind.config.js` into your config and add the components folder to `content`.

## Class cheatsheet

- Fills: `bg-action` (CTA), `bg-action-danger`, `bg-navy`, `bg-clinical`, `bg-canvas`, `bg-surface`, `bg-surface-partner`, `bg-surface-scrim` (behind dialogs)
- Text: `text-ink`, `text-ink-heading`, `text-ink-secondary`, `text-ink-link`
- Lines: `border-line`, `border-line-strong`, `border-line-input` (every input and control), `ring-line-focus`
- Status: `bg-{warning|info|success|critical}-soft text-{…}-ink`, dots/bars `bg-{…}`
- Type: `text-display`, `text-h1`, `text-h2`, `text-body`, `text-caption` (fluid from mobile to desktop)
- Shape: `rounded-sm` 6 · `rounded-md` 10 · `rounded-lg` 16 · `rounded-full`; `shadow-card`, `shadow-raised`, `shadow-overlay`, `shadow-cta`
- Layers: `z-sticky` 20 · `z-dropdown` 30 · `z-overlay` 40 · `z-modal` 50 · `z-toast` 60
- Sizing: `h-control-sm|md|lg` 36 / 44 / 52, `max-w-container` 1200; motion `duration-fast` 120 · `duration-base` 200 · `ease-standard`

## Rules that aren't obvious

1. **Orange label contrast: decision pending.** White on `#FA541C` is 3.31:1. That passes WCAG AA for large text and UI shapes only, not for the 14–15px bold button labels. For strict AA use `bg-action-strong` (`#C2410C`, 5.18:1) via `<Button strict>`.
2. **Status base colours are never text.** Amber `#F59E0B` (2.15:1) and emerald `#10B981` (2.54:1) fail on white. Use them for dots, bars and fills. Badge text is always `*-ink` on `*-soft`.
3. **Muted text (`#94A3B8`, 2.56:1) is for disabled and decorative use only.** Secondary text (`#64748B`) passes on white and Slate 50, but not on Slate 100 (4.34:1). Use Slate 600 there.
4. **Lifecycle colour logic.** Amber means the pharmacy is working (Pending, Accepted, Preparing). Blue means it's the patient's move (Ready for pickup, En route). Green means complete (Dispensed, Delivered). Rose means stopped (Cancelled, Out of stock).
5. **Privacy.** `OrderTrackingCard` has no props for medicine names, diagnosis or doctor's notes. This is deliberate. Keep it that way on every tracking surface.
6. **Bilingual layout.** Use `min-h-*`, never `h-*`, on anything holding text. Let labels wrap, clamp product names to two lines, keep product cards at least 176px wide, and test with BM strings (+20–30%). The QR panel always shows both languages, with the user's locale first.
7. **Orange budget.** One orange action per view, about 10% of the screen. Secondary actions use the outline button.
8. **Input borders are Slate 500.** `border-line-input` (`#64748B`, 4.76:1). Slate 200/300 outlines (1.2–1.5:1) fail WCAG 1.4.11 for controls; keep them for cards and dividers.
9. **Danger is for confirming, not starting.** `<Button variant="danger">` only inside a confirm dialog for something that cannot be undone. Never orange, never the first button on a page.
10. **Loading is not disabled.** `<Button loading>` keeps its colour and width, sets `aria-busy` and ignores taps. Use it for Place order, Pay and Send code.
11. **Discount tags use Action 700.** White on `#C2410C` (5.18:1); the brand orange fails at 12px.
12. **Errors are never toasts.** Toasts confirm what already happened (no medicine names). Problems that block the task are inline alerts.

## Changelog

**v1.1 — November 2026**
- `tokens.json` now matches `tokens.css`: caption, body-sm, body-lg and motion added.
- New tokens: `action.danger` / `danger-hover`, `surface.scrim`, `border.input`, z-index layers, icon and control sizes, breakpoints, container; reduced-motion zeroes the durations.
- Button: `danger`, `link`, `iconOnly`, `loading`. OrderTrackingCard: `pending` status.
- New specs in the visual reference: form fields, badges and chips, alerts and toasts, dialogs and bottom sheets, empty/loading/error states, breakpoints and grid, icons, motion and layers.

**v1.0** — tokens, Button, ProductCard, OrderTrackingCard.
