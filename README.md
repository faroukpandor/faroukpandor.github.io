# Farouk Pandor — Public Professional Portfolio

This repository publishes the public-facing website for Farouk Pandor:

- Website: https://faroukpandor.github.io/
- Public portfolio: https://faroukpandor.github.io/portfolio.html
- Public portfolio map: https://faroukpandor.github.io/portfolio-map.html
- Professional record: https://faroukpandor.github.io/professional-record.html
- Privacy notice: https://faroukpandor.github.io/privacy.html

## Publishing boundary

This repository is intended for approved public website content only. Internal portfolio registers, repository inventories, operational queues, commercial planning, private enterprise relationships, credentials, client records and personal documents do not belong in this public repository.

Only destinations and claims that have been reviewed for publication should appear on the website. Client and third-party repositories remain separate; access or contribution does not imply ownership or permission to publish.

## Website architecture

The site is static HTML, CSS and JavaScript, designed for portable hosting. The GitHub Pages deployment uses an explicit artifact allowlist. The public data manifest at `data/public-projects.json` contains only separately reviewed public destinations.

## Local verification

Requires Node.js 24 or compatible supported runtime:

```bash
npm test
npm run verify
```

The public-site security workflow performs tests and checks the assembled artifact without deploying pull-request previews.
