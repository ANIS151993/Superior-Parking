# Owner-only setup and deployment

These settings apply to the Next.js static export. Verify the build and get owner approval before the first website push.

## 1. Local workspace
Open VS Code on the intended project folder. Extract this package there (AGENTS.md at root). Place original photos/videos in media-inbox, not public. brand-kit stays local. Install Git, Node LTS, GitHub CLI if missing; Codex may do routine setup with normal permissions. Sign into Codex extension using your account. Open CODEX_MASTER_PROMPT.md and paste its entire contents into Codex. Do not execute npm commands in an unrelated repo.

## 2. GitHub authentication (only if needed)
Repository https://github.com/ANIS151993/Superior-Parking currently reports public visibility and default branch `main`. The GitHub connector verified that the initial commit contains only the starter README. Confirm repository visibility before any website push. Codex checks git status, git remote -v, git ls-remote and gh auth status. On Windows use Git Credential Manager or run `gh auth login --hostname github.com --git-protocol https --web`, then `gh auth setup-git` if needed. You complete browser login/2FA. No PAT needed if this works. If token is truly necessary, go to https://github.com/settings/personal-access-tokens/new and choose fine-grained token, owner ANIS151993, only Superior-Parking, short expiration, Contents read/write, Metadata read; Pull requests read/write only if opening PRs via API; Workflows write only if required to modify CI workflows. Enter in credential manager/secure CLI prompt, never chat, source files, remote URL, screenshots or committed .env. Revoke if exposed. No Cloudflare API token required for native Git integration.

Codex should preserve existing files; if repository is empty, initialize main locally and make a tested initial commit. If no initial main exists, first push requires owner approval; after it exists use feature branches and PRs. Never force push or overwrite remote history. Suggested commands after checks: `git remote add origin https://github.com/ANIS151993/Superior-Parking.git` (only if absent); `git push -u origin main` (initial only); subsequent `git switch -c feat/website` and `git push -u origin feat/website`. If remote already has history, clone/fetch and reconcile safely; no destructive resets. Review diff and CI. GitHub Actions CI validates, Cloudflare Git app deploys, no duplicate deployment workflow.

## 3. Cloudflare Pages (owner)
1. Sign in at https://dash.cloudflare.com/ and select account containing superiorparking.net. Ensure domain zone active and Cloudflare authoritative nameservers. Do not change unrelated DNS/MX/TXT records.
2. Workers & Pages → Create application/project → Pages → Connect to Git (labels may vary). If dashboard offers Workers first, explicitly find Pages; if unavailable stop and discuss alternative.
3. Authorize Cloudflare GitHub app, select **Only select repositories** → Superior-Parking. Complete GitHub authorization in browser. Choose ANIS151993/Superior-Parking.
4. Settings: project name superior-parking (if available); production branch main; preset **Next.js (Static HTML Export)**, build command `npm run build` (invokes `next build`), output `out`, root blank or repository root. Set `NODE_VERSION` to the supported LTS patch pinned by the migrated project in `.nvmrc` and `package.json`. Verify it in local and Pages logs. Use the npm lockfile and keep secrets out of the static build.
5. Deploy only after local tests and initial push approved. Check build logs and the actual assigned pages.dev URL. Feature branch pushes create previews; preview URLs may be publicly accessible despite private GitHub repo, so enable Cloudflare Access for previews if needed and never deploy sensitive material. Review preview before merge. Use noindex preview response header/Cloudflare rule if supported, test it does not affect production.

### Current review build

The Git-linked Pages project currently checks out the README-only `main` branch before running its build command. For the review environment, the owner configured the command to fetch the latest `preview/superior-parking` branch into `.cf-preview`, install with npm 11.9.0, build there, and copy that export to root `out/`. Keep the fetch target as the **branch**, not a commit SHA. The output directory is `out`; the root directory is blank. The preview branch alias is `https://preview-superior-parking.superior-parking.pages.dev/`. A preview-only push on 2026-12-06 updated that alias automatically. This temporary setup must be replaced at launch: after approved merge into `main`, use `npx --yes npm@11.9.0 ci && npm run build` directly on the checkout and verify a subsequent `main` push publishes that exact commit. Do not attach the custom domain or merge without owner approval.

## 4. Custom domain
In Pages project → Custom domains → Set up a custom domain → superiorparking.net → follow verification and DNS prompts. Add www.superiorparking.net only if wanted; attach then use Cloudflare redirect rule to canonical https://superiorparking.net preserving path/query. Do not manually create a CNAME before registering domain in Pages. Resolve conflicting records only after owner review. Wait for dashboard Active and certificate issuance, then test HTTPS on both hosts. Redirect production pages.dev hostname to apex per official guide if desired, avoiding preview hosts. Verify no redirect loops, no mixed content, correct canonical. Preserve mail records. Do not assume domain already resolves to Pages.

## 5. Launch gate
Verify that `next build` creates `out/` and that all exported routes, the custom 404, sitemap, robots file, responsive images and Pages security headers work on a test deployment.

Owner confirms business schedule (days and hours), location of vehicle entrance, pricing units/lunch window, monitored email, real media rights and privacy text. Review preview and QA, approve merge/deployment. After launch confirm homepage/rates/contact/404, sitemap.xml, robots.txt, HTTPS, mobile call/directions. Submit sitemap in Google Search Console after domain ownership verification (DNS TXT only if prompted). Google Business screenshot shows verification pending; once publicly visible, check website link and business details. Do not create duplicate profile or fabricate reviews.

## 6. Maintenance and rollback
Use the owner’s GitHub repository and Cloudflare Pages Free plan. The site requires no paid hosting, database or service subscription. Registration and renewal for the existing custom domain are separate from hosting. Keep automatic production deployments enabled so pushes to `main` from VS Code build and publish the site. Push a feature branch for a preview and merge it to `main` when ready to publish.
Edit src/data/business.ts, tests and relevant assets, use branch/PR, review Pages preview, merge main. For failed deploy inspect logs; roll back to last known-good production deployment using Pages dashboard if available and revert the offending commit via PR. Never rewrite main history. Keep dependency updates reviewed and backups of source assets outside Git. Record actual deployment URL, commit SHA and QA results in docs/QA_REPORT.md.

Official references (checked 2026-12-05):
- https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
- https://nextjs.org/docs/app/guides/static-exports
- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/
- https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
- https://developers.openai.com/learn/codex
