# Farouk Pandor — Personal Brand & Professional Portfolio

Canonical public publishing site for Farouk Pandor.

This repository is the presentation layer for professional information, public resources and verified destinations. It is not intended to serve as a public index of internal portfolio operations or private project records.

## Deployment

Designed for GitHub Pages at https://faroukpandor.github.io/ using a static, provider-portable architecture with no runtime server, database or paid SaaS dependency.

## Public trust rules

- Do not present historical concepts as active enterprises without confirmation.
- Do not present client or third-party assets as Farouk-owned.
- Distinguish documented evidence from self-reported or unverified claims.
- Do not imply professional licensure or regulated authority without current evidence.
- Keep enterprise-specific functionality in its canonical, appropriately governed repository.
- Publish only information intended for public access.

## Public pages and static tools

- `index.html` — Problem-first routing homepage with consent-aware portable intake and clipboard fallback.
- `portfolio.html` & `portfolio-map.html` — Public capabilities, verified public destinations and visual/non-visual routing.
- `professional-record.html` — Conservative education, experience and continuing-development record with print styling.
- `website-health-check.html` — Free offline-first Website & Digital Presence Health Check tool (CC BY 4.0, Markdown/JSON/PDF export).
- `sourcing-economics.html` — Offline-first Botswana landed-cost and working-capital calculator.
- `privacy.html` — Public privacy notice, tracking disclosures, ownership boundaries and publication rules.
- `404.html` — Branded not-found page that routes visitors to a working public page.

## Local verification

Run the offline test suite and verification checks in a suitable Node.js environment:

```bash
npm test
npm run verify
```

The verification scripts check public portfolio integrity, repository inventory consistency, cached market-signal data and local schemas. A successful local run is not, by itself, evidence of a successful hosted deployment.

## Publication boundary

This README describes the intended public presentation surface only. Repository visibility, Git history, tracked files, generated site output, deployment artifacts and external caches require separate review; removing a link from this README does not make a tracked file private or erase its history. Do not place credentials, customer records, supplier terms or other confidential information in this public repository.
