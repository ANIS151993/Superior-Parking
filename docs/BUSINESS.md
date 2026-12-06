# Business source of truth
Updated 2026-12-05 from owner-supplied Google Business screenshot and original rate note.

| Field | Value | Status |
|---|---|---|
| Name | Superior Parking | supplied |
| Category | Parking garage | latest Google profile |
| Address | 1415 18th St, Suites 318, Bakersfield, CA 93301 | profile; verify that this is the customer vehicle entrance, not just office |
| Website | https://superiorparking.net/ | purchased domain; deployment not verified |
| Phone | (661) 302-1268 | supplied |
| Email | superiorparkingusa@gmail.com | existing account; confirm monitored for inquiries |
| Hours | 9:00 AM–11:30 PM | latest profile; days not shown |
| Weekly days | Monday–Saturday; Sunday closed | earlier note only; provisional |
| Monthly | $70/month | earlier rate note |
| Regular hourly | $2.50/hour | earlier rate note |
| Lunch | $5/hour | time window unknown |
| After 5 PM | $10 | charging unit and end time unknown |
| Time zone | America/Los_Angeles | Bakersfield |
| Google profile | verification processing, not publicly visible | screenshot only, not live status |

Do not publish unconfirmed weekly schedule as settled. Until resolved, website shows “Call for current hours” (may display the latest time range with a confirmation qualifier); rate cards show provided figures with a call-to-confirm note, no invented lunch window or evening unit. No availability guarantee, no 24/7 access, security, CCTV, EV charging, covered parking, accessible bays, refunds, online reservations, or payment methods unless verified. No fake reviews, staff, photos, ratings or review link. Do not invent info@superiorparking.net; domain purchase does not create mailboxes. Prefer call/directions and a plain email link. Use Google Maps search URL with encoded address, not a fabricated place ID. If entrance differs, distinguish office and entrance. Keep all business values in src/data/business.ts, with confirmation flags and rate cents. Do not expose Google account recovery details or private assets.

Suggested hero: “Parking made simple in Downtown Bakersfield.” Subhead: “Hourly, daily and monthly parking options. Find rates, get directions or call to ask about a monthly space.” Primary CTA: View parking rates. Secondary: Get directions. Monthly CTA: Call about monthly parking. Never label an inquiry as a confirmed booking.

The Next.js migration uses these same supplied business facts and confirmation rules. Parking rates may be listed as prices. Any future Chart.js chart requires confirmed source data.
