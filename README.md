# isamzarrok.github.io

> **Senior QA & Test Automation Engineer · Copenhagen, DK**  
> Context-driven investigation, testability, and accessible software—built as a zero-runtime-dependency, bilingual (`EN` / `DA`) archival portfolio.

[![Live Site](https://img.shields.io/badge/live-isamzarrok.github.io-24332A?style=flat-square)](https://isamzarrok.github.io)
[![WCAG 2.2 AA](https://img.shields.io/badge/accessibility-WCAG%202.2%20AA-24332A?style=flat-square)](#accessibility--verification)
[![Deploy](https://img.shields.io/github/actions/workflow/status/isamzarrok/isamzarrok.github.io/pages.yml?branch=main&style=flat-square&label=pages)](https://github.com/isamzarrok/isamzarrok.github.io/actions)

---

## Point of View

Tools perform checks; humans perform testing. This repository hosts my public portfolio and acts as a living specimen of how I structure frontend craft: calm typography, explicit state boundaries, native browser primitives, and evidence over checklists.

- **Bilingual by design:** Full `EN` / `DA` parity across sections, `<dialog>` specimens, and interactive states.
- **Editorial restraint:** Warm bone (`#F4F2EC`) and deep moss (`#24332A`) tokens with persisted light/dark modes and zero flash on load.
- **Strict boundary hygiene:** No employer credentials, internal tooling paths, or proprietary artifacts—only public framing and reproducible specimens.

---

## Architecture

```text
isamzarrok.github.io/
├── index.html                 # Semantic markup, #iz-monogram symbol, native <dialog>
├── css/
│   ├── tokens.css             # Light/dark design tokens & focus rings
│   ├── base.css               # Reset, typography & motion preferences
│   ├── layout.css             # Sticky 3-column header & archival section grids
│   └── components.css         # 6-step cycle, accordions, cards & modal surfaces
├── src/
│   ├── types.ts               # Shared TypeScript contracts
│   ├── data/content.ts        # EN/DA dictionary, specimens, roles & references
│   └── main.ts                # Rendering, i18n sync, favicon sync & focus restore
└── .github/workflows/
    └── pages.yml              # TypeScript build + GitHub Pages artifact deploy
```

---

## Local Development

```bash
npm install
npm run build
npm run serve
```

---

## Accessibility & Verification

Tested against **WCAG 2.2 Level A & AA** expectations alongside manual keyboard and screen-reader walkthroughs:

- **4-state matrix:** `EN / DA` × `Light / Dark` at desktop (`1280px`) and mobile (`390px`).
- **Focus integrity:** Keyboard navigation across the 6-step testing cycle, **See more** accordions, and `<dialog>` focus restoration on `Escape`.
- **Single-source identity:** Shared `#iz-monogram` `<symbol>` synced with the SVG favicon across theme changes.

---

## Companion Repositories

- `failure-mode-teardown` — Charters, investigation logs, and targeted high-risk Cypress + TypeScript checks.
- `a11y-checks-vs-testing` — Side-by-side `axe-core` WCAG 2.2 AA runs vs. human audits.

---

## License

Code in this repository is personal portfolio work; role descriptions and references remain attributable to their respective contexts.
