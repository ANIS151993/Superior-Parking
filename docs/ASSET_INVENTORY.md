# Asset inventory

The owner supplied 24 artwork designs in SVG and PNG plus 14 single-page print PDFs. Reviewed the complete PNG contact sheet, the PDF inventory, the brand notes and the selected publication SVGs. Brand-kit artwork that contains business details, signage, office templates or print items stays local.

The media inbox contains 20 facility photographs and one MP4. Reviewed all photos on a contact sheet and inspected the exterior at larger resolution. The MP4 metadata identifies a 47.69-second H.264/AAC file of 8,178,915 bytes. Frame and audio review remain pending because Chromium could not launch and the available FFmpeg build cannot decode this MP4. The video stays local.

| Public or build input | Owner source | Processing and placement |
|---|---|---|
| `public/brand/logo.svg` | Primary logo, design 01 | Owner SVG wordmark for white backgrounds. |
| `public/brand/logo-white.svg` | White transparent logo, design 05 | Owner SVG wordmark for dark backgrounds. |
| `public/favicon.svg` | Transparent logo icon, design 03 | Owner SVG favicon. |
| `src/assets/media/garage-exterior.webp` | Photo 15 in filename sort, exterior | Normalized orientation, reduced to 1,800 px wide, obscured people and vehicle details in the entrance band, encoded WebP without source metadata. Hero and gallery. |
| `src/assets/media/upper-deck.webp` | Photo 2 in filename sort, open deck | Normalized orientation, reduced to 1,080 px wide, encoded WebP without source metadata. Gallery. |
| `src/assets/media/parking-level.webp` | Photo 8 in filename sort, interior level | Normalized orientation, reduced to 1,080 px wide, encoded WebP without source metadata. Gallery. |
| `public/og-image.png` | Sanitized exterior and owner white wordmark | 1,200 × 630 PNG for link previews. |

For the Next.js migration, carry forward the approved WebP source files and generate responsive AVIF and WebP variants during the build. Serve the variants from the static export. Keep the hero eager with high fetch priority and gallery images lazy-loaded. Owner media rights and the sanitized photo selection remain subject to launch sign-off. No raw media or account material is in the site's asset directories.
