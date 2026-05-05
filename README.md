# CISM Exam Prep

A scenario-based study guide for the ISACA Certified Information Security Manager (CISM) exam, published as a static GitHub Pages site.

## What's here

- **All four CISM domains** (aligned to the 2022 Job Practice), each broken into sub-modules that map to ISACA's task statements.
- **Scenario-based practice questions** with reveal-able answers and explanations written in CISM exam style (manager / governance / risk perspective).
- **Local-storage progress tracking** per module, including a score bar and per-module reset.
- **Static, no build step** — pure HTML/CSS/JS, ready to deploy on GitHub Pages.

## Modules

1. [Domain 1 — Information Security Governance (~17%)](modules/domain-1-governance.html)
2. [Domain 2 — Information Security Risk Management (~20%)](modules/domain-2-risk.html)
3. [Domain 3 — Information Security Program (~33%)](modules/domain-3-program.html)
4. [Domain 4 — Incident Management (~30%)](modules/domain-4-incident.html)

## Local preview

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publishing on GitHub Pages

1. Push to GitHub.
2. In the repository: **Settings → Pages**.
3. Source: **Deploy from a branch**, branch: `main` (or the branch you publish), folder: `/ (root)`.
4. The site will be served from `https://<user>.github.io/<repo>/`.

A `.nojekyll` file is included so Pages serves the files as-is.

## Structure

```
.
├── index.html                      # Landing page
├── modules/
│   ├── domain-1-governance.html
│   ├── domain-2-risk.html
│   ├── domain-3-program.html
│   └── domain-4-incident.html
└── assets/
    ├── css/styles.css
    └── js/quiz.js                  # Shared quiz renderer & progress tracking
```

## Disclaimer

This is an unofficial community study aid. ISACA, CISM, and related marks belong to their respective owners. Always cross-reference with the official ISACA Review Manual and current Job Practice.
