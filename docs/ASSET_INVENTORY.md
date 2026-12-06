# Asset inventory

The owner supplied 24 artwork designs in SVG and PNG plus 14 single-page print PDFs. Reviewed the complete PNG contact sheet, the PDF inventory, the brand notes and the selected publication SVGs. Brand-kit artwork that contains business details, signage, office templates or print items stays local.

The media inbox contains 20 facility photographs and one MP4. Reviewed all photos on a contact sheet and inspected both exterior views at larger resolution. The original 47.69-second H.264/AAC video remains local. A verified FFmpeg binary decoded it; selected frames from the complete recording and the published edit were reviewed. The public edit has no audio and omits the later footage near vehicles and the booth.

| Public or build input | Owner source | Processing and placement |
|---|---|---|
| `public/brand/logo.svg` | Primary logo, design 01 | Owner SVG wordmark for white backgrounds. |
| `public/brand/logo-white.svg` | White transparent logo, design 05 | Owner SVG wordmark for dark backgrounds. |
| `public/favicon.svg` | Transparent logo icon, design 03 | Owner SVG favicon. |
| `src/assets/media/garage-front.webp` | `WhatsApp Image 2026-12-05 at 5.09.40 PM (1).jpeg` | Cropped the right edge containing a person, blurred potential vehicle identifiers and distant people, reduced to 1,800 px wide, encoded WebP without source metadata. Hero and first gallery view. |
| `src/assets/media/garage-exterior.webp` | Photo 15 in filename sort, exterior | Normalized orientation, reduced to 1,800 px wide, obscured people and vehicle details in the entrance band, encoded WebP without source metadata. Gallery. |
| `src/assets/media/upper-deck.webp` | Photo 2 in filename sort, open deck | Normalized orientation, reduced to 1,080 px wide, encoded WebP without source metadata. Gallery. |
| `src/assets/media/parking-level.webp` | Photo 8 in filename sort, interior level | Normalized orientation, reduced to 1,080 px wide, encoded WebP without source metadata. Gallery. |
| `public/og-image.png` | Sanitized exterior and owner white wordmark | 1,200 × 630 PNG for link previews. |
| `public/walkthrough/garage-walkthrough.mp4` | `WhatsApp Video 2026-12-05 at 5.09.30 PM.mp4` | 14.92-second selected deck/interior clip, 832 × 464 H.264 video only, fast-start MP4, source metadata removed. |
| `public/walkthrough/garage-walkthrough.webm` | Same selected, silent edit | VP9 fallback for browser playback. |
| `public/walkthrough/garage-walkthrough.webp` | Frame from selected deck footage | Local poster displayed before play. |

The Next.js build generates responsive AVIF and WebP variants. The hero is eager with high fetch priority; gallery images are lazy-loaded. Video loads only after a visitor selects its gallery item and explicitly presses play. Owner media rights and the sanitized selections remain subject to launch sign-off. No raw media or account material is in the site's asset directories.
