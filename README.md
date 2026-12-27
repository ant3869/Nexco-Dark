# Nexco Dark

![Nexco Dark banner with the arrow-and-laurel emblem](assets/readme-banner.png)

Nexco Dark is a design reference and source kit for dense, dark dashboards. It contains CSS tokens, React primitives, and browser demos. It is **not** the Mission Control application, a published npm package, or a backend. You do not need Tailwind, Express, the upstream repository, or an API key to use the exported CSS or preview the kit.

## Start here

| Use | Open |
| --- | --- |
| Adopt the theme | [`styles.css`](styles.css) and [`tokens/`](tokens/): colors, type, spacing, motion, and base styles |
| Understand the design | [`DESIGN.md`](DESIGN.md), the original Mission Control spec; [original export README](docs/original-readme.md), which records how the export diverges from it; and [visual specimens](guidelines/) |
| Find a React primitive | [`components/`](components/): named JSX exports, adjacent `.d.ts` and `.prompt.md` files, and `.card.html` previews |
| See patterns assembled | [Dashboard](templates/dashboard/Dashboard.dc.html), [Settings](templates/settings/Settings.dc.html), and the [example app](ui_kits/app/index.html) |
| Orient an agent | Use the adoption workflow below and the consuming project's own instructions. [`SKILL.md`](SKILL.md) is the preserved export skill, whose `readme.md` reference now corresponds to [`docs/original-readme.md`](docs/original-readme.md) |

## Apply it to an existing project

1. **Start with one route.** Inventory the host's theme variables, global reset, typography, component library, and CSP. Keep the host's routing, data, forms, focus behavior, and build setup. Adapt in the target project, not in this reference copy.
2. **Choose a CSS integration.** For a standalone page, copy `styles.css` and `tokens/` together, keeping their relative layout, and load `styles.css`. For an existing app, do not load the whole entry blindly: `base.css` zeroes margin/padding and applies global element styles, and `motion.css` has a global reduced-motion rule and generic animation class names. Map app semantic tokens to the exported values, or scope a copy of the needed rules to a root such as `.nexco-theme`, including the light and reduced-motion overrides. Resolve name collisions (`--border`, `--text-primary`, `.animate-spin`, etc.). Load [typography tokens](tokens/typography.css); [fonts.css](tokens/fonts.css) requests Outfit and JetBrains Mono from Google Fonts. Omit that import if disallowed and set approved fonts or the documented fallback stacks in the host.
3. **Prefer styling existing components.** Use `--bg-base` → `--bg-surface` → `--bg-card` → `--bg-card-hover` for hierarchy, 6px/8px/12px radii for controls/panels/cards, and semantic accents for states. Start from samples like [Button](components/actions/Button.jsx), [Badge](components/core/Badge.jsx), and [Card](components/data/Card.jsx). Use a softly tinted background and strong accent text; avoid glow effects, glass, and decorative gradients. Most badges are rounded rectangles in the export, while count badges can be pills. The source spec differs on pills and elevation; the export uses shadows only on overlays.
4. **If adopting JSX, copy just the pieces you need.** Preserve the relative imports, or rewrite them deliberately; e.g., `Badge.jsx` needs `components/core/tone.js`, and charts share `components/core/motion.js`. Source imports React and needs the host's JSX transform (demos use React/ReactDOM 18.3.1). Adjacent `.d.ts` files are export references: keep them aligned with any adaptation and verify the host resolves and type-checks the import. The JSX does not require Tailwind. `Icon.jsx` expects PascalCase icons in `window.lucide.icons` from Lucide UMD; importing `lucide-react` alone does not populate that global. For production, use the host's packaged icon components or replace the copied adapter with an explicit icon map. For non-React apps, port tokens and visual patterns instead of shipping React just for the theme.
5. **Validate real states.** Dark is the default; `data-theme="light"` on `<html>` or a scoped container activates the light tokens. Match the root of any portal to its theme. Check the host's keyboard flow, visible focus, labels, dialogs (accessible name, focus trap/return, Escape), statuses without color alone, reduced motion, and widths including narrow/half-window layouts. Verify default, hover, focus, disabled, loading, empty and error states. Do not use `--text-muted` for essential text without changing the contrast; even dark secondary text on the card is about 4.36:1, below 4.5:1 for normal text. `color-mix()` requires a modern browser or deliberate fallbacks. Run the host's build, tests, and typecheck and review rendered screenshots before broad rollout.

## Preview locally

From this folder, run `python -m http.server 8000 --bind 127.0.0.1` (or use `py` in place of `python` on Windows), then open:

- `http://127.0.0.1:8000/guidelines/light-theme.html` — compare theme tokens.
- `http://127.0.0.1:8000/components/actions/buttons.card.html` — button states and variants.
- `http://127.0.0.1:8000/ui_kits/app/index.html` — sample To-Do, Tasks, and Inventory screens. Some nav entries are inert; Approvals and Inbox are placeholders. The browser remembers its selected sections through `localStorage`.
- `http://127.0.0.1:8000/templates/dashboard/Dashboard.dc.html` and `http://127.0.0.1:8000/templates/settings/Settings.dc.html` — interactive mockups, not live account controls. Keep each template's `support.js` and `ds-base.js` with it and preserve their paths back to the root; `<x-dc>` / `<x-import>` are export runtime syntax, not native HTML components.

Loopback binding avoids exposing the folder on the LAN. Do not deploy this web root or point a shared dev server at it; it contains local-only material. Preview code requests React/ReactDOM, Babel Standalone 7.29.0, and Lucide UMD 0.460.0 from `unpkg.com`; font CSS requests Google Fonts (and may then load binaries from `fonts.gstatic.com`). The stylesheet specimens can be viewed with fallback fonts. For offline or locked-down environments, use approved local dependencies in a separate preview copy; do not weaken the production CSP or ship Babel/UMD demo loaders. There is no package manifest, lockfile, build command, or automated test suite in the export. `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`, and the thumbnail files are export tooling/metadata, not production dependencies; no bundle-generation workflow was supplied.

## Provenance and sharing

- The export identifies `ant3869/mission-control` (`main`) as upstream. [`github.md`](github.md) records a 2026-12-04 sync and file mappings; neither the upstream branch nor redistribution terms were verified. [`DESIGN.md`](DESIGN.md) and the [original export README](docs/original-readme.md) were preserved byte-for-byte; the original lowercase `readme.md` is archived under `docs/` to avoid a Windows filename collision.
- No license file was in the ZIP. No license is granted or inferred here. Confirm rights for the upstream code/design, the user-supplied emblem in [`assets/`](assets/), and third-party fonts/icons before redistribution or product use. Private visibility does not grant those rights.
- Treat `uploads/` and exported thumbnail images as **local-only unless specifically cleared**. Redacted OCR flagged screenshots with work/task, inventory/hardware, cost/spend, agent/model, account/site, and internal endpoint/path indicators. Demo fixtures may also contain product-specific example data; review or sanitize before sharing. A local pattern and metadata scan found no obvious credential files or credential matches; this is not proof that every file or screenshot is safe. [`.gitignore`](.gitignore) covers the uploads and exported thumbnail images by default. Do not force-add them; review the staged file list before even a private push.
