# Implementation decisions

- The handoff directory contains an empty, read-only `.git` mount. Git initialization failed without changing the supplied files. The GitHub connector reports a private repository with default branch `main` and size 0. Shell access to GitHub fails DNS resolution. Repository history will need verification before any push.
- Build sequence: curate owner media, centralize supplied facts, implement seven static routes and progressive enhancements, verify the static output and browser interactions, then prepare the Pages handoff.
- The rate sign and promotional art can imply settled terms. The website uses the business source of truth and displays call-to-confirm wording. The listed street address is a navigation reference with an entrance confirmation prompt. Email is gated pending confirmation that the inbox is monitored.
- Keep the public experience focused on getting directions, comparing rates and calling the business. Use native disclosures and static imagery, with React reserved for the estimate on the rates page.
- Navigation uses native mobile disclosure and sticky phone/directions links. The rates page alone loads the estimator, which uses integer cents and limits inputs to whole hours or months under the supported example rates.
- Cloudflare Pages and the existing apex domain remain the deployment targets. Validate `/sitemap.xml` and the CSP against the Next.js `out/` export.
- Verify and pin a supported Node LTS patch when selecting the Next.js release. The earlier Astro configuration pinned Node 22.23.4, which was unavailable for full local QA.
- Kept video local pending decoding and a privacy, audio and rights review. The owner should confirm the selected sanitized photo rights before launch.
- The README and site footer show the owner’s copyright name and link it to `https://marcbd.com/`.
- The owner updated the website stack to Next.js, React Native, TypeScript, Chart.js and Tailwind CSS. The web deliverable uses Next.js with TypeScript and Tailwind CSS. React Native is the choice for a separate native app, and Chart.js is the choice for web charts backed by real data.
- The source now uses the Next.js App Router static export. The historical Astro QA remains the migration baseline. Next.js inline resources use per-page CSP hashes, with frame restrictions sent by Cloudflare Pages. No paid services were added.
