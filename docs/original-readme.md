# Nexco Dark — design system

Nexco Dark is a reusable deep-dark theme for dashboards and tools. It was extracted from Mission Control, a personal AI command-center dashboard (React 18 + TypeScript + Tailwind, Express API) for orchestrating agents (OpenClaw, Hermes, Claude), to-dos, shopping, hardware inventory, memory and spend. Single product: a dark desktop web app, often run in a half-width window.

**Sources:** github.com/ant3869/mission-control (main) — `tailwind.config.js`, `src/index.css`, `src/components/layout/*`, `src/views/Todos.tsx`, `Tasks.tsx`, `Inventory.tsx`; `DESIGN.md` (repo root, copied here); 7 product screenshots in `uploads/`. Where DESIGN.md and screenshots disagree, screenshots win (see Visual foundations).

## Index
- `styles.css` — entry; imports `tokens/fonts|colors|typography|spacing|motion|base.css`
- `guidelines/` — foundation specimen cards
- `components/` — React primitives (below)
- `ui_kits/app/` — click-through app recreation (Sidebar, TopBar, To-Do + research drawer, Tasks kanban, Inventory)
- `assets/logo/` — brand emblem, square PNGs at 16–1024px (`assets/icon.png` = 256px copy)
- `DESIGN.md` — original repo spec · `SKILL.md` — agent skill · `github.md` — sync record

## Components
- core: **Badge**, **CountBadge**, **Tag**, **Kbd**, **LiveBadge**, **Icon**
- actions: **Button**
- forms: **Input**, **Select**, **FilterTabs**, **ToggleGroup**
- data: **Card**, **StatCard**, **Table**
- forms (cont.): **Checkbox**, **Switch**, **Tabs**
- motion: **StatusOrb**, **Spinner**, **ProgressBar**, **StreamingText**, **ActivityFeed**, **PulseGraph**
- charts: **Sparkline**, **AreaChart**, **BarChart**, **DonutChart**
- overlays: **Modal**, **Drawer**, **Tooltip**, **DropdownMenu**

Intentional additions: `Icon` (wraps Lucide UMD so components can render the app's lucide-react glyphs). The repo has no shared primitive library — these are extracted from repeated class strings in the views.

## Content fundamentals
- Terse, operator voice. Sentence case for titles and buttons ("Add item", "Research All (18)", "Hide completed"); UPPERCASE only for 10–11px section labels ("SUGGESTED STEPS", "KEY FACTS", "WORK").
- Counts everywhere, joined with middots: "21 items · 644 units · ~$1,112 est. value", "2 active · 1 blocked · 4 queued · 0 done".
- Relative time: "Synced just now", "3d ago", "19m ago".
- Second person only in agent output; UI chrome addresses no one ("Let an agent fill this in").
- Emoji: only as Inventory category glyphs (🔋 📷 🍓 💾) and in user content. Never in chrome.
- Agents are named (OpenClaw, Hermes, Claude) and shown as badges.

## Visual foundations
- **Palette:** near-black layered surfaces — base #0b0b0d → surface #0f0f12 → card #141417 → card-hover #1a1a1e; borders #1e1e24 / #17171c. Text #e4e4e8 / #7a7a8a / #4a4a58. Never pure white text (except solid blue button).
- **The glow.** Accents are Tailwind default ramps, applied with two recipes (verified by pixel-sampling the screenshots):
  - *soft* — `text-{c}-400 bg-{c}-950/50 border-{c}-900/50` (Tasks priority, Content platforms, Memory source badges, Inventory status). OpenClaw uses amber-**300**.
  - *tint* — `text-{c}-400 bg-{c}-500/10 border-{c}-500/30` (To-Do severity, "7 open", Add buttons).
  The pop is pure contrast: a bright 400 hue on a fill that is almost black. No text-shadow, no blur.
- **Semantic color:** red critical/urgent/blocked · orange high (To-Do) · amber medium/warning, OpenClaw · blue info/links/active/medium (Tasks) · violet AI (research, sparkles, User) · green/emerald live, done, value · teal memory. Never decorative.
- **Type:** Outfit everywhere (400/500/600; 700 only in tiny avatar initials); JetBrains Mono for versions, code, kbd. Page titles 18/600 tight; row titles 16/400; card titles 14/600; meta 12; labels 10–11 caps tracking .05em.
- **Radii:** 6px default (buttons, badges, nav), 8px inputs/panels, 12px cards & kanban columns, full for counts/dots/check circles. Badges are rounded rectangles, not pills (DESIGN.md says pills; screenshots win) — except the "N open" count pill.
- **Cards:** bg-card, 1px border, rounded-xl, no shadow. Status columns tint only their border (`{c}-900/40`). Research panels: violet-900/40 border, violet-950/25 fill.
- **Inventory groups:** per-category tinted row, `{c}-900/30` border, `{c}-950` faint fill, uppercase -400 label.
- **Elevation:** surface steps + borders. `shadow-2xl` only on modals/popovers. No glassmorphism, no gradients (single exception: agent avatar circle gradient in Tasks).
- **Hover:** neutral elements step up one surface (card → card-hover) and text secondary → primary; tinted elements raise their fill opacity (/15 → /25). No press scale.
- **Motion:** `drawer-in` 240ms (translateX 20px + fade), `rise-in` 300ms (translateY 6px) on agent output, both `cubic-bezier(.22,1,.36,1)`; `animate-pulse` on live dots/urgent; spin on loaders. Ambient keyframes (radar-sweep, breathe, brain-pulse) for agent visuals.
- **Layout:** 200px sidebar (48 collapsed), 48px top bar on surface, content on base. Detail opens as a right drawer (~440px) with its own border-l. Dense; fill spare space with metadata, not illustration.
- **Imagery:** none beyond the app icon. Scrollbars 4px, #2a2a32 thumb.

## Light variant
Set `data-theme="light"` on `<html>` (or any container). Surfaces flip to near-white, and every Tailwind ramp is remapped (950→50, 900→200, 400→600/700, 300→800), so badges, buttons and charts keep their tinted-fill + saturated-text recipe with readable contrast. No component changes needed.

## Motion rules
- Medium intensity: draw-ins 1.2s, pops 180ms, drawers 240ms, all `cubic-bezier(.22,1,.36,1)`. Ambient loops (orb, node pulse, packets) are slow (2–3s) and low-opacity.
- `prefers-reduced-motion: reduce` disables CSS animation globally (motion.css) and JS-driven components (charts, StreamingText, PulseGraph packets) jump to their end state via `useReducedMotion`.

## Templates
- `templates/dashboard/` — KPI tiles with sparklines, area/donut/bar charts, pulse graph, live feed, runs table.
- `templates/settings/` — tabbed settings with switches, checkboxes, inputs, theme toggle (dark/light) and a confirm modal.

## Iconography
Lucide (`lucide-react` in the repo) — 2px stroke, round caps, 12–16px. Linked from CDN (`lucide@0.460.0` UMD) and rendered via `Icon`. Sparkles (violet) marks AI-researched items; ExternalLink prefixes research links; Tag prefixes task tags. Emoji only for Inventory categories. No custom SVG set, no icon font.

## Caveats
- Fonts load from Google Fonts (no font binaries in the repo).
- Emblem is a detailed raster; at 16–32px it reads as a silhouette only.
