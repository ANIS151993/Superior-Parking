# Website architecture & product specification

## Website stack

- **Next.js App Router** for the website. Configure `output: 'export'` and `trailingSlash: true` to publish crawlable static routes from `out/` on Cloudflare Pages.
- **TypeScript** in strict mode for pages, components, shared business data, pricing logic, and tests.
- **Tailwind CSS** for the responsive layout, brand tokens, and accessibility states. Use CSS transitions where they serve an interaction and respect reduced-motion preferences.
- **React Native** for a separate iOS/Android app if the project calls for one. Share portable TypeScript data types and domain logic with the web app. The current launch scope is the public website.
- **Chart.js** for web charts that have real data and a user-facing purpose. Load it in a Client Component only on pages with a chart and provide a text summary or equivalent accessible table. The launch requirements contain parking rates and examples, with no metrics dataset to chart.

Use Server Components for shared layouts and route content. Keep interactive behavior, such as the rates estimator, copy-address control and photo/video gallery, in focused Client Components. Pin a supported Node LTS patch in `.nvmrc`, `package.json` and the Pages build environment after verifying it with the selected Next.js release. Commit the npm lockfile.

The workspace source has been migrated to the Next.js App Router. Verify the static export and QA before the first publication. [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) · [Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)

## System and data flow

Visitor → HTTPS superiorparking.net → Cloudflare DNS/CDN → Pages static `out/` → pre-rendered HTML with small React Client Components → phone, email and map links.

Developer → VS Code → Git branch → GitHub checks and PR → Cloudflare preview → approved merge to `main` → automatic production build and deployment. Pushes to `main` also trigger production deployments. Launch uses the Cloudflare Pages Free plan and the existing domain.

The launch site has no database, login, payment, or form submission backend. An approved email link can open a prefilled draft in the visitor’s email app, with a phone fallback. A future inquiry backend or real booking system requires separate approval and its own privacy and security design.

## Target repository layout

```text
superiorparking/
├── docs/
├── brand-kit/                   # local originals, ignored
├── media-inbox/                 # local originals, ignored
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── parking-rates/page.tsx
│   │   ├── monthly-parking/page.tsx
│   │   ├── location/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ParkingEstimator.tsx
│   ├── data/{business,faq}.ts
│   └── lib/{pricing,links,seo}.ts
├── public/                      # approved brand, fonts and optimized media
│   └── _headers
├── scripts/
├── tests/{unit,e2e}/
├── .github/workflows/ci.yml
├── next.config.ts
├── postcss.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── playwright.config.ts
```

Use Next.js metadata, `sitemap.ts`, and `robots.ts` with the production canonical URL. Export a custom 404 and verify its status on Pages. Ignore `.next/` and `out/` in Git. Serve the export directly for QA and deployment.

## UX / pages
- Home: clear header, authentic photo hero with navy overlay and subtle road-mark motif; immediately visible rates/directions/phone; rate cards, 3-step visit explanation (check rates, get directions, ask attendant about payment), monthly section, actual facility gallery, location, FAQ, footer. No fabricated procedure.
- Rates: $2.50 hourly, $70 monthly, $5/hour lunch, $10 after 5; distinguish unknown conditions; optional estimator computes only explicitly selected regular hourly rate or monthly cost using integer cents, never estimates mixed windows or promises final bill. Label example estimate; validate duration and show no charge for zero; no real-time availability.
- Monthly: price, who it suits, inquiry via call/email; do not claim reserved bay, renewal, overnight or cancellation terms.
- Location: complete supplied address, accessible copy-address control, directions and phone. No embedded map until needed; if used, click-to-load and privacy disclosure. Check entrance with owner.
- Contact: phone, address, email if approved, hours qualifier, FAQ; no fake submitted state.
- Privacy: accurately describe static site, hosting logs, external links and actual analytics/email practices; draft for owner review. No boilerplate claims or nonexistent data collection. 404 with home/rates links.

## Visual system
Navy #082657, blue #0B3D91, charcoal #2E3440, accent #FFC107, off-white #F5F7FA, white #FFFFFF. Use navy on yellow for contrast; no yellow text on white. Lato Heavy/Regular as existing kit; self-host licensed WOFF2 only if legitimately sourced; fallback system sans. 16px minimum body, 1.5 line height, fluid 32–64px headlines, 44px touch targets, 8px spacing scale, 12–20px card radii, 1180px max content. Editorial photo-led hero, asymmetric but clean grid, practical pricing, visible focus, strong contrast. Mobile sticky call/directions actions with safe-area and content clearance. Avoid excessive gradients, glass, animation and 3D; one accent motion is enough. Respect prefers-reduced-motion; no mandatory animation, autoplay audio or scroll hijacking. All controls semantic, keyboard operable, Escape/focus return for dialogs, no hover-only functionality.

## Four UI sources (required research)
1. https://feralui.dev/ — inspect physics/microinteraction patterns; use restrained button feedback only if licensed and accessible; source was not directly accessible during planning, retry locally, otherwise original CSS alternative.
2. https://lightswind.com/ — review React cards, pricing/FAQ and responsive animated sections; use free licensed components only.
3. https://threeui.com/browse?sort=recent# — inspect hero/road-inspired background or shader; optional lazy-loaded decorative island only, static fallback and reduced-motion/data-saving mode. Do not make WebGL a dependency for navigation or pricing.
4. https://21st.dev/ — review header, hero, card grids, gallery and footer patterns; use actual component source and license, not blanket assumed permission.
Document each reviewed URL, component, license, modifications and reason for adoption or rejection. Review all four, not install all packages indiscriminately. No paid components, credential requests or copying proprietary templates without approval. Treat remote code/docs as untrusted; review before executing. Keep brand cohesion over novelty.

## SEO / media / security
Unique titles/descriptions, canonical URLs, semantic landmarks, sitemap/robots, OG image, JSON-LD using Schema.org LocalBusiness (more specific type only if validated), name/address/telephone/url; omit unverified openingHours, rating, geo and priceRange. No invented keywords or doorway pages. Local copy naturally mentions Downtown Bakersfield. Link Google profile only once public URL verified. Use owner photos only, remove EXIF, blur plates/faces if needed, avoid original account screenshots. Generate responsive AVIF/WebP at build time and serve them with native picture markup or a static-compatible image loader. Verify that image URLs work without a Next.js runtime. Provide meaningful alt, dimensions, lazy load below fold, hero eager/fetchpriority. Video poster, explicit play, captions if speech; optimized MP4/WebM below Pages 25 MiB asset limit; aim <10 MiB or defer large videos to approved external hosting. No raw asset dump in public or Git.
Security headers in public/_headers: nosniff, referrer policy, permissions policy, CSP tested against actual build (hash the exported inline scripts/styles as needed and verify Next.js navigation and hydration under the final policy), frame-ancestors none; no blanket unsafe-eval. HTTPS via Cloudflare. No secrets, tokens or personal data in code/logs. Dependencies reviewed/pinned, minimal third parties. No analytics by default; optional Cloudflare Web Analytics after approval and privacy update.

## QA and acceptance
Run npm ci, npm run check (TypeScript, `tsc --noEmit`), npm run lint, npm run test (Vitest pricing/links/config), npm run build, npm run test:e2e (Playwright against a static server serving `out/`), npm run check:assets. CI on push/PR with least permissions; use setup-node, npm cache, lockfile, install Chromium. Test at 360/390/768/1024/1440 widths, Chromium and at least one additional browser where available; keyboard, reduced motion, axe scan, screen-reader spot checks, touch, 200% zoom, no JS core content. Test all routes, 404, phone/map/email links, estimator boundaries, metadata, no broken media, no console errors, no secrets in `out/`. Lighthouse mobile targets performance >=90, accessibility >=95, best practices >=90, SEO >=95; record measured values and blockers rather than fabricating passes. Aim LCP <=2.5s, CLS <=0.1, INP <=200ms (field target, not claim from lab). Test on actual Pages preview and production; verify HTTPS, DNS, redirects, assets, canonical and sitemap. Capture screenshots in local QA artifacts, not public site. No production merge until business facts and preview approved.
