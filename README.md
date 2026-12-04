# Farouk Pandor — Professional Portfolio

This repository is the **public presentation layer** for Farouk Pandor. It contains public-facing identity, professional information, approved project destinations, publications and browser-based tools.

## Deployment

Published at https://faroukpandor.github.io/ using GitHub Pages and a static, provider-portable architecture.

The deployment workflow assembles an explicit allowlist into `_site`. Only approved HTML pages, static assets and `data/public-projects.json` are published by the workflow.

## Public/private boundary

- This repository intentionally remains **public**.
- Internal portfolio operations, opportunity/customer registers, repository inventories, action queues, commercial intelligence, security findings and working dashboards belong in the **private** `faroukpandor/fpcc` control centre.
- Do not place internal records, private customer or supplier information, credentials, working notes or operational dashboards in this repository.
- Public project destinations must be reviewed and verified before publication.
- Client and third-party assets must not be represented as Farouk-owned without evidence and permission.

## Public pages and tools

- `index.html` — public homepage and enquiry routing.
- `portfolio.html` and `portfolio-map.html` — public capability and project routing.
- `professional-record.html` — public professional record.
- `website-health-check.html` — browser-local website diagnostic tool.
- `sourcing-economics.html` — offline-first sourcing and landed-cost calculator.
- `privacy.html` — privacy and disclosure notice.
- `404.html` — branded not-found page.

## Verification

Run:

```bash
npm test
npm run verify
```

The Pages workflow deploys only the allowlisted static site artifact. Internal FPCC records are not required for a public website build.

## Content-boundary status

The working-document and research areas previously stored under `docs/`, together with raw `data/market-signals/` snapshots, have been preserved in the private FPCC control centre and are being removed from this public source tree. Their file-level preservation index is maintained privately in FPCC.

The public repository retains only approved public-facing site assets and the reviewed `data/public-projects.json` manifest. Internal operating templates and schemas are maintained in private FPCC; selected, deliberately published resources may be released separately after review. A file being excluded from the live Pages artifact does not make its GitHub source private.

Public Git history still contains earlier versions of migrated material. This current-source cleanup does not erase historical commits, forks, clones or caches; historical exposure remediation is tracked separately.
