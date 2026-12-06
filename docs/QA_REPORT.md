# QA report

2026-12-05, local workspace. The results below document the existing Astro implementation. The owner has since selected Next.js, TypeScript and Tailwind CSS for the web migration, React Native for native apps, and Chart.js for charts. The source migration is complete. Results for the new export are recorded below. Production-pinned build verification, browser QA and deployment remain pending.

## Observed results for the Astro baseline

| Check | Exit | Result |
|---|---:|---|
| Lockfile generation, online / offline | 1 / 1 | Registry DNS failed with `EAI_AGAIN`. Offline cache lacked Astro package metadata, starting with `@astrojs/check` (`ENOTCACHED`). No lockfile was generated. |
| `npm ci` | 1 | npm requires a lockfile (`EUSAGE`). |
| `npm run check`, `npm run lint`, `npm test`, `npm run build` | 127 each | Required dependency binaries unavailable. |
| `npm run dev`, `npm run preview` | 127 each | Astro unavailable. No rendered site could be served. |
| `npm run test:e2e` | 1 | `@playwright/test` unresolved. Independently, cached Chromium could not launch under the workspace sandbox (`sandbox_host_linux.cc`, operation not permitted). |
| `npm run check:assets` | 1 | `dist` unavailable. |
| `node scripts/check-assets.mjs --source-only` | 0 | 13 source and public files passed size, privacy-path, metadata marker and SVG checks where applicable. |
| `node tests/build-output.test.mjs` | 0 | Two repeatable tests passed for CSP hash generation and the sitemap alias. They cover browser newline normalization and distinguish script `src` from `data-src`. Built pages and browser enforcement remain pending. |
| Online dependency audit | 1 | `npm audit` requires a lockfile (`ENOLOCK`). |
| Offline Lighthouse command | 1 | Package not in npm cache. |
| Source-only TypeScript checks with cached TypeScript 5.9.3 | 0 | Strict type check of business data and shared logic passed. Independently syntax-parsed 25 source templates and modules, including browser script blocks. Astro-specific type/compile checks remain pending. |
| Unit assertions using cached TypeScript transpilation and Node 22.13.1 test API | 0 | All 11 pricing, link and configuration cases passed. Vitest remains unverified. |
| `git init -b main` | nonzero | Workspace `.git` is read-only. Git reports no repository. No staged files or commit. |
| Initial staging preflight in a disposable local copy | 0 | Staged the 63 site and documentation files. Git ignored private-directory and dotenv placeholders. Fixed whitespace in the font notice and confirmed the staged diff check passed. A targeted credential-pattern scan found no matches. No commit was created. |
| `git ls-remote` | 128 | GitHub DNS unavailable from shell. Connector metadata reports private repository, size 0 and default branch `main`. GitHub CLI unavailable. |

Reviewed owner artwork and photos as local contact sheets and verified the video container metadata. Browser screenshots, zoom, touch, screen-reader checks, browser contrast, axe, both engines, loaded media, site security, and Lighthouse metrics remain pending. No metrics or page screenshots were captured. The browser suite covers all routes, 404, key actions, metadata, overflow at 360/390/768/1024/1440 pixels, keyboard/reduced motion, JavaScript-disabled core navigation, axe, CSP and the estimator.

## Release gates for the Next.js export

1. In a workspace with registry access, a browser runner and writable Git metadata, migrate the site, install the Node LTS patch supported by the selected Next.js version and pin it consistently. Run the checks in the architecture spec against `out/`, including verification of the actual exported CSP, sitemap and 404. Confirm all dependency versions/licenses, review the lockfile and dependency audit, check browser screenshots, and measure Lighthouse mobile performance, accessibility, best practices and SEO. Manually inspect screen-reader announcements, 200% zoom and touch behavior.
2. Inspect the initial staged diff for secrets/owner material and confirm remote history before preparing a commit. Use browser-based GitHub authorization only as needed.
3. Get approval for the first push, connect Cloudflare Pages through Git, and verify a preview's status codes, responsive assets, links, CSP, canonical, sitemap and index controls. Review visible business facts and the privacy draft with the owner.
4. Confirm hours and days, the vehicle entrance, lunch window and evening charging terms, email monitoring and photo rights. Get production approval before any production push, merge or DNS change. Verify HTTPS, DNS, redirects and live pages once authorized.

On the continuation, npm, Node download and GitHub DNS lookups still failed. Both cached Chromium variants failed directly on denied socket operations. The workspace Git mount remained read-only. No preview URL, commit SHA, production deployment or DNS change exists from this session.

Added the owner's copyright link to the shared footer and README. Verified both destinations at source and added a browser assertion for all six navigable routes. Browser execution is still pending.

GitHub connector access was reconfirmed. The local credential document was excluded in Git ignore rules and in the deployment asset path check. Verified the ignore rule in a disposable Git repository without copying the credential document. The token was not used for authentication. Shell access to GitHub and npm remains blocked by DNS, and the project Git directory remains read-only.

The offline source review rendered seven temporary HTML fixtures from the Astro templates using cached TypeScript and React. Checked one main landmark and H1 per route, unique titles, 181 link references, 21 local image references and the owner copyright target on all seven routes. Inspected a desktop PDF sample in WeasyPrint and made the photo, overlay and hero text stacking order explicit. The print renderer has incomplete support for this site's CSS, so the sample is not a browser QA result. The Astro build still exits 127 because Astro is unavailable in the workspace.

Cloudflare setup attempt, 2026-12-06 03:16 UTC. The supplied log reports a failure at repository checkout/root resolution, before the build command ran. The GitHub connector confirmed that `main` points to the starter README commit `b7c1cdf` and the repo currently reports public visibility. The Next.js application and its root package manifest have not been pushed. For the intended deployment, leave the Pages root setting blank and use `out` only for the build output directory.

## Next.js migration verification

| Check | Result |
|---|---|
| Offline Next.js build in an isolated copy | Cached Next.js 16.2.4 compiled, type-checked, generated all static routes and wrote `out/`. The isolated copy used cached Sharp 0.34.5 and Node 25.6.1. These versions served local verification only. |
| Compiled HTML and sitemap | Verified canonical links, distinct page titles, landmarks, all six sitemap URLs, robots file, copyright links and custom 404 noindex. |
| Assets and CSP | Checked 161 source, public and exported assets, including responsive image references. The initial combined CSP exceeded Pages’ header line limit. Each HTML document now carries a meta policy with its own hashes, while Pages serves frame protection in the HTTP header. The finalization tests passed. |
| Pricing and business assertions | All 11 assertions passed in the offline Node harness. Vitest itself still needs an install. |
| Production-pinned installation and build | Manifest pins Next.js 16.5.0, Sharp 0.35.5 and Node 22.23.4. npm registry DNS blocked lockfile creation and dependency installation. `npm ci` requires the missing lockfile. Production build, lint and dependency audit remain pending. |
| Serving and browser QA | The local preview received `listen EPERM` on loopback, and the cached browser runner has a sandbox restriction. HTTP status, interaction, accessibility, Lighthouse and CSP enforcement in a browser remain pending. |

No website commit was pushed and no deployment or DNS change was requested. The previous Astro source files were retained in a temporary local migration backup outside the project tree.

Continuation checks passed for ESLint in an isolated copy with cached dependencies, the two build-output tests and the static preview fixture. The preview request handler served nine real export paths in process, covering six pages, robots, sitemap and the 404 fallback. The fixture also verified slash redirects preserve query strings and that malformed or out-of-root paths are rejected. A disposable Git index checked 70 source and documentation files with no whitespace errors and verified private-file ignore rules. The project still has no lockfile because npm DNS fails, and its Git metadata remains read-only. Browser, listening HTTP server and production-pinned dependency checks remain pending.

The owner confirmed `npm ping` returned PONG in their desktop WSL terminal in the project directory. The managed Codex shell separately returned `EAI_AGAIN` for npm and GitHub and still saw a read-only project `.git`. Running dependency installation in the owner terminal is the available path to generating the shared lockfile and testing the pinned build.

The owner successfully activated Node 22.23.4. The host npm 10.9.9 log shows the known Arborist `loadPeerSet` null `edgesOut` crash during lockfile resolution. The repository now pins npm 11.9.0, and CI invokes it for clean installs. A managed-shell offline retry with npm 11.9.0 failed because required registry metadata was absent from the accessible cache. Host retry with npm 11.9.0 and the production build remain pending.

The host generated a lockfile and completed a clean install with npm 11.9.0. Next.js 16.5.0 compiled, then type checking found a missing browser-injected axe type. The optional runtime declaration fixed it. With the installed dependency set, `npm run check`, ESLint, 11 Vitest cases and both standalone QA test files passed under Node 22.23.4. The Next.js config now also scopes output tracing to the project root.

The host audit reported 10 findings. Updated the manifest to PostCSS 8.5.34, Vitest 4.1.12 and a scoped minimatch 11.0.8 override for the TypeScript lint parser. Regenerating the lockfile and checking the new audit require the networked host terminal. A managed-shell build retry failed because Next.js's captured TypeScript configuration subprocess returned empty output, although direct TypeScript checks and the owner's compilation worked. The final pinned build, updated audit and asset check are pending.

The owner verified the pinned build in the networked WSL terminal using Node 22.23.4, Next.js 16.5.0 and Vitest 4.1.12. Type checking, lint, 11 unit assertions, three Node tests, the static export and the 134-asset scan passed. Independently rechecked the generated HTML metadata, copyright, 404 and sitemap in this workspace. The renewed audit reported one underlying low-severity advisory on minimatch 11.0.8, propagated across seven lint-tree entries. Updated the scoped override to the vendor’s patched 11.0.10 release. The final lockfile refresh, audit and browser suite remain pending.

The next WSL dependency install reported zero vulnerabilities, and lint passed with minimatch 11.0.10. The first full Playwright run passed 20 of 34 checks across Chromium and Firefox. Its 12 axe checks were blocked when the test attempted inline script injection under the site CSP, and two estimator tests used a text-label selector even though both browser snapshots exposed a combobox named Rate. Changed the test to serve axe through an intercepted same-origin script request and query the estimator by its combobox role and accessible name. Production markup and policy were not changed. Reviewed the Chromium desktop and mobile screenshots from the first run. TypeScript, ESLint and the 134-asset scan passed after the test changes. The updated browser suite remains pending.

Final local browser rerun in the owner's WSL terminal passed all 34 Playwright tests across Chromium and Firefox (1.5 minutes). Axe, responsive overflow, keyboard, no-JavaScript navigation, estimator, copy-address, 404, discovery files and CSP checks passed. The final `npm audit` reported zero vulnerabilities. Independently rechecked the 134-asset export and verified minimatch 11.0.10 in the lockfile. GitHub `main` still points to starter README commit `b7c1cdf`, and the repository reports public visibility. The managed workspace still cannot write Git metadata. No website push, preview deployment or DNS change has been made. Manual assistive-technology checks, Lighthouse measurements and owner launch sign-off remain pending.

The owner created website commit `19c060a825af227d1ad1e199b7673476e554af09` as a descendant of the starter commit `b7c1cdf`, then pushed `preview/superior-parking`. The GitHub connector verified the remote commit and 71 changed files. GitHub Actions run 47607675123 started. No Cloudflare preview URL or deployment result has been verified yet. No production merge or DNS change was made.

The Cloudflare retry at 04:21 UTC failed during checkout or root-directory resolution, before running npm. Verified that preview commit `19c060a` contains both `package.json` and `next.config.ts` at the repository root. Inspect the failed deployment's branch, commit and saved Root directory. The workflow for this commit passed install, TypeScript, lint, unit tests, production build and the asset check. It failed installing Playwright browsers because `ubuntu-latest` resolved to Ubuntu 26.04, unsupported by Playwright 1.58.2. Pinned CI to Ubuntu 24.04, the supported distribution used by the local browser install. New CI and Pages results are pending.

The 04:25 UTC Cloudflare attempt passed root resolution and reached `npm run build`, but checkout had no `/opt/buildhome/repo/package.json`. The deployment log did not include a branch or commit. GitHub still showed `main` at the README-only starter commit and the website manifest present at the root of `preview/superior-parking` commit `19c060a`. Verify the deployment branch and use the preview branch for the next run. The corrected CI runner had not yet been pushed at this check.

GitHub Actions run 47608666063 for `abff553` completed successfully. The 04:33 UTC Cloudflare log still shows a checkout without root `package.json` and omits the branch and SHA. The next diagnostic is a new Cloudflare deployment explicitly targeting `preview/superior-parking`, rather than retrying the earlier deployment. Production approval and DNS changes remain pending.

After the owner removed the old Pages project, GitHub no longer resolved the preview branch name, although its verified commit `abff553` and successful CI remained available. Restored the same preview branch at that exact commit and verified the ref through GitHub. During fresh Pages setup, use that branch for the initial pages.dev build, with no custom domain. Keep the GitHub main branch and DNS pending owner sign-off.

The fresh Pages build log at 04:47 UTC explicitly checked out `b7c1cdf` (Initial commit), which is the README-only starter. The repo-root strategy, Node 22.23.4 selection, and explicit npm 11 install command ran as configured. npm rejected the starter snapshot because no lockfile exists there. The website remains on `preview/superior-parking`; the next attempt must target that branch's verified commit.

The 05:00 UTC Cloudflare log confirms a successful pages.dev deployment. The temporary command fetched and checked out `abff553`, installed the lockfile with npm 11.9.0, built all static routes on Node 22.23.4 and uploaded 95 files with one valid headers rule. Cloudflare reported “Your site was deployed.” The outer deployment checkout still indicates `b7c1cdf`, so record `abff553` as the actual site source. The public URL, live HTTPS checks and launch sign-off remain pending. Replace the pinned review build command after approving the launch and putting the verified website on `main`, so normal Git updates deploy automatically.

Verified the live Cloudflare review deployment at https://d526ebdb.superior-parking.pages.dev/ over HTTPS. All six routes and both discovery files returned 200, and an unknown route returned the custom 404. All 40 linked JavaScript, CSS and image assets returned 200. Checked the production canonicals, sitemap, copyright and phone links, directions link, preview noindex, frame protection, nosniff and per-page CSP. The connected GitHub account opened draft PR #2 against `main` at `abff553`. It has not been merged. Live browser/Lighthouse measurements and production approval are still pending.

## Interactive gallery revision

The user selected the front-view JPEG and garage MP4 for a more visual website. Added a cropped/sanitized front hero photo, four-photo gallery, touch/keyboard selection, native photo enlargement with Escape and focus return, and a 14.92-second silent deck/interior walkthrough in MP4 and WebM with a poster. Reviewed contact sheets of the complete source video and the entire public edit. The public edit omits the later footage near vehicles and the booth. The video loads only after selection and requires an explicit play action.

On the managed host, `npm run check`, `npm run lint`, and `npm test` passed (11 Vitest assertions and two Node test files). The pinned Next.js 16.5.0 build encountered the existing managed-workspace TypeScript subprocess parse failure before compilation. A disposable copy of the same source built successfully with locally cached Next.js 16.2.4, exported all ten static pages, and passed `scripts/finalize-output.mjs` plus a 206-asset scan. An isolated Firefox check against that export verified gallery selection, image loading, photo dialog, video playback, no JavaScript errors and no horizontal overflow at 390 px. This check used an intercepted local static URL because the managed sandbox cannot bind a listening socket; it does not replace a full pinned-version Playwright run or a Cloudflare preview check.

The previously deployed `d526ebdb` preview uses commit `abff553` and does not yet include this gallery revision. The Cloudflare review build command fetches that exact old SHA. Its source must be updated to a new reviewed commit before the revised preview can appear. Production merge and domain changes remain pending launch approval.

GitHub Actions on gallery commit `c102e6e` passed install, type checks, lint, unit tests, the pinned Next.js 16.5.0 production build, asset scan and Playwright browser installation. The first browser run passed 34 of 38 tests. Four metadata/accessibility cases timed out because their image loop tried to scroll the enlarged photo inside a closed dialog. Updated that loop to inspect images visible in the page; the dialog has a separate interaction test. A CI rerun for this correction is pending.

The corrected gallery commit `a19caa8` passed both GitHub push and pull-request workflows. These completed the pinned install, TypeScript, lint, unit, production build, exported asset checks, and all 38 Chromium/Firefox browser tests. The Cloudflare preview still needs its pinned source SHA changed from `abff553` to this reviewed revision before the new design appears. The public domain and `main` remain untouched.
