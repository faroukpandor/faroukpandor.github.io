# Public Portfolio — Release Handover

**Last updated:** 16 December 2026 (Africa/Gaborone)
**Repository:** faroukpandor/faroukpandor.github.io
**Purpose:** public professional presentation and explicitly approved public project links.

## Public release boundary

The GitHub repository is public. GitHub Pages must publish only an explicit allowlist assembled into `_site`; it must never copy the repository root or the entire `assets/` directory.

Approved Pages output:
- Eight public HTML pages: index, portfolio, portfolio-map, professional-record, website-health-check, sourcing-economics, privacy and 404.
- `robots.txt` and `sitemap.xml`.
- `assets/css/site.css` and `assets/img/og-cover.jpg`.
- Six browser modules required by the public pages: index-intake, print-record, health-check, sourcing-workbench, landed-economics and demand-router.
- `data/public-projects.json` only.

`assets/js/opportunity-ops.mjs` is a generic internal operations helper and is intentionally excluded from the Pages artifact. Its presence in the public Git repository still means it is accessible through source/blob URLs; exclusion from Pages is not source confidentiality.

## Validation and deployment

- Pull requests run `npm test` and `npm run verify`, then assemble and inspect the exact public allowlist. Pull-request runs do not deploy.
- Pushes to `main` run the same validation and deploy only after checking that the commit is still the current `main` head.
- Manual deployment is permitted only when dispatched against `main`.
- The workflow retains one-day validation artifacts; no private data or internal registers may be included.

## Market-signal monitor

The scheduled monitor checks three official public sources and writes only status, timestamp, response size and SHA-256 digest to the Actions summary. It does not store raw HTML, create repository files, commit or push. Detailed research snapshots belong in a private, access-controlled repository, not this public presentation repository.

## Release controls and limitations

- A successful Pages build proves only that the allowlisted artifact was assembled and deployed; it does not prove that every public Git ref, source file, commit, fork or historical object is confidential.
- Do not commit client, employer, personal, financial, credential or other confidential material to this repository.
- Keep customer/client repositories and third-party assets outside this public site unless a documented licence or written publication permission exists.
- Do not publish unverified credentials, professional registrations, regulated service claims, client outcomes or production capabilities.
- No history rewrite, public-ref deletion, repository-visibility change or credential rotation is part of this handover. Those require separate evidence, backup and approval.

## Current review status

This handover accompanies a documentation/workflow review branch. It is not a production release approval. Merge only after exact-head validation, public-artifact inspection and owner review; deployment occurs only after a subsequent approved merge to `main`.
