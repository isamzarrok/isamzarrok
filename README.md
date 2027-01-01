# isamzarrok.github.io

> **Senior QA & Test Automation Engineer · Copenhagen, DK**  
> Context-driven investigation, testability, and accessible software—built as a zero-runtime-dependency, bilingual (`EN` / `DA`) archival portfolio.

[![Live Site](https://img.shields.io/badge/live-isamzarrok.github.io-24332A?style=flat-square)](https://isamzarrok.github.io)
[![WCAG 2.2 AA](https://img.shields.io/badge/accessibility-WCAG%202.2%20AA-24332A?style=flat-square)](#accessibility--verification)
[![Deploy](https://img.shields.io/github/actions/workflow/status/isamzarrok/isamzarrok.github.io/deploy.yml?branch=main&style=flat-square&label=pages)](https://github.com/isamzarrok/isamzarrok.github.io/actions)

---

## Point of View

Tools perform checks; humans perform testing. This repository hosts my public portfolio and acts as a living specimen of how I structure frontend craft: calm typography, explicit state boundaries, native browser primitives, and evidence over checklists.

- **Bilingual by design:** Full `EN` / `DA` parity across sections, `<dialog>` specimens, SVG `aria-label`s, and interactive states.
- **Editorial restraint:** Warm bone (`#F4F2EC`) and deep moss (`#24332A`) tokens with persisted light/dark modes, synced `theme-color`, and zero flash on load.
- **Strict boundary hygiene:** No employer credentials, internal tooling paths, or proprietary artifacts—only public framing and reproducible specimens.

---

## Architecture

```text
isamzarrok.github.io/
├── index.html                     # Semantic markup, #iz-monogram symbol, mobile nav, native <dialog>
├── css/
│   └── style.css                  # Design tokens, light/dark themes, layout & responsive components
├── js/
│   └── app.ts                     # Bilingual dictionary, state rendering, i18n/theme/favicon sync
├── scripts/
│   ├── serve.mjs                  # Zero-dependency local static server (127.0.0.1:4173)
│   └── stage.mjs                  # Stages runtime assets into dist/ for GitHub Pages
├── cypress/
│   ├── e2e/
│   │   ├── accessibility.cy.ts    # WCAG 2.2 AA matrix (axe-core) & a11y smoke checks
│   │   └── critical-flows.cy.ts   # SEO, persistence, accordions, dialog, cycle & link checks
│   ├── support/
│   │   └── e2e.ts                 # Registers cypress-axe commands
│   └── tsconfig.json              # Strict TypeScript config for Cypress tests
├── cypress.config.ts              # Cypress e2e configuration
├── tsconfig.json                  # Browser TypeScript build config (js/app.ts -> js/app.js)
└── .github/workflows/
    └── deploy.yml                 # PR checks, dist/ Pages deploy & post-deploy live verification
```

---

## Local Development

```bash
npm install
npm run build              # Compile js/app.ts -> js/app.js
npm run build:pages        # Compile and stage static runtime assets into dist/
npm run serve              # Serve locally at http://127.0.0.1:4173
```

Run automated checks:

```bash
npm run typecheck:cypress  # Typecheck Cypress tests
npm run test:e2e           # Start local server and run Cypress + axe-core headlessly
npm run cy:open            # Open Cypress interactive runner
```

To run the suite against the live published site:

```bash
CYPRESS_BASE_URL=https://isamzarrok.github.io npm run cy:run
```

---

## Accessibility & Verification

Verified with **Cypress + `cypress-axe` (`axe-core`)** against **WCAG 2.2 Level A & AA** rules alongside manual keyboard and screen-reader walkthroughs:

- **4-state matrix:** `EN / DA` × `Light / Dark` at desktop (`1280×800`) and mobile (`390×844`).
- **Interactive checks:** Single-click theme/language toggles, synced `#themeColor` meta, mobile navigation open/`Escape` focus restoration, 6-step testing cycle keyboard nav + `aria-hidden` + `#cycleLive` announcements, **See more** accordions, and `<dialog>` focus restoration on close.
- **Single-source identity:** Shared `#iz-monogram` `<symbol>` synced with the SVG favicon across theme changes.

### CI/CD Pipeline

Defined in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. **Pre-deploy (`build` job — PRs & pushes to `main`):** Installs dependencies (`npm ci`), builds and stages only static assets into `dist/`, typechecks the Cypress suite, and runs `npm run test:e2e` against the local server.
2. **Deploy (`deploy` job — pushes to `main` & manual dispatch):** Uploads `dist/` and deploys to GitHub Pages.
3. **Post-deploy (`verify-live` job — pushes to `main` & manual dispatch):** Waits for the published URL to respond and runs Cypress + `axe-core` directly against the live site (`CYPRESS_BASE_URL`).

---

## Companion Repositories

Planned / separate public companion work:

- `failure-mode-teardown` — Charters, investigation logs, and targeted high-risk Cypress + TypeScript checks.
- `a11y-checks-vs-testing` — Side-by-side `axe-core` WCAG 2.2 AA runs vs. human audits.

---

## License

Code in this repository is personal portfolio work; role descriptions and references remain attributable to their respective contexts.
