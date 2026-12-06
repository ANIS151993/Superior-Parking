# Superior Parking

Static Next.js site for a parking garage in Downtown Bakersfield. React runs the example estimator on the rates page. The other pages use static content and native navigation, disclosures and contact links.

## Local development

Use Node 22.23.4 from `.nvmrc`. For the initial dependency setup, generate `package-lock.json` once on a machine with npm registry access and review it before committing. The current workspace could not reach the registry.

```sh
nvm use
npx --yes npm@11.9.0 install --package-lock-only --ignore-scripts
npx --yes npm@11.9.0 ci
npm run dev
```

After the lockfile is committed, use `npx --yes npm@11.9.0 ci` for subsequent installs.

## Verification

```sh
npm run check
npm run lint
npm test
npm run build
npm run check:assets
npx playwright install --with-deps chromium firefox
npm run test:e2e
npm audit
```

Playwright starts a local static preview against `out/`. To inspect the build separately, use `npm run preview`. The build prepares responsive photos, creates the sitemap, and adds a per-page Content Security Policy with hashes for inline scripts and styles. Cloudflare Pages serves additional security headers, including frame protection. The browser tests apply that policy to the estimator response because local static preview does not apply Pages' `_headers` file.

## Business updates

Use [business.ts](src/data/business.ts) for supplied values and confirmation flags. Check the source of truth, update the content and assertions together, and verify all uses of any confirmed terms. Before enabling the email link, check that the inbox is monitored. When confirming a separate vehicle entrance, add its actual address and update the directions target and location copy. Keep original media in `media-inbox/` and `brand-kit/`. Only put selected, metadata-stripped derivatives in site assets.

Routes are `/`, `/parking-rates/`, `/monthly-parking/`, `/location/`, `/contact/`, and `/privacy/`, with a custom 404 for missing pages.

## Hosting and rollback

Use the [Cloudflare Pages runbook](docs/DEPLOYMENT.md) after the local and preview gates pass. Use the Next.js (Static HTML Export) preset, repo root, `npm run build`, `out` and `NODE_VERSION=22.23.4`. After launch, roll back using the previous Cloudflare Pages deployment if needed, then revert the change in Git through a PR. See [QA results](docs/QA_REPORT.md) for current blockers and evidence.

## Copyright

© [Md Anisur Rahman Chowdhury](https://marcbd.com/).
