# KarobarLink — landing page (v2)

The KarobarLink landing page, rebuilt from scratch: a nationwide home-services and skilled-workforce marketplace, live in Islamabad and Rawalpindi.

- **Stack:** Vite + vanilla HTML/CSS/JS, with no framework runtime (about 3.5 KB of JS gzipped).
- **Brand:** the palette from karobarlink.com (`#0D47A1` blue, `#082C63` navy, `#FB8C00` orange, `#2E7D32` green) and Plus Jakarta Sans (self-hosted).
- **Images:** the WebP photos in `public/images` are self-hosted and resized to fit, so nothing is hotlinked. All UI previews are built in HTML/CSS.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run check    # post-build check: local assets, #anchors, img alt/size, no placeholder links
npm run preview  # serve dist/
```

## Deploy (Cloudflare Pages)

| Setting | Value |
|---|---|
| Framework preset | None (or Vite) |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20+ |

`public/_headers` sets the cache headers and `noindex` for the preview. Delete the `X-Robots-Tag` line, and the `robots` meta tag in `index.html`, when the site goes live on the real domain.

## Where to change things

`src/config.js` is the single source for:

- `links.book`, `links.worker`, `links.business` set where every CTA hands off to.
- `whatsapp` holds the number in international format (e.g. `923001234567`). While it is empty, every WhatsApp button stays hidden. Once you add a number, the WhatsApp buttons appear, including "Book on WhatsApp" in the booking sheet.
- `SERVICES` holds the starting prices and durations shown in the booking sheet.
- `CITIES` holds each city's live or launch status.
- `LIVE_AREAS` lists the Islamabad sectors and Rawalpindi areas that the sector checker accepts.

## Page structure

1. Sticky glass navbar: Services, How it works, Cities, For workers, plus **Join as a worker** and **Book a service**
2. Editorial hero with a quick service/city booking bar, a rating card, a live job card and a trust strip
3. Reviews with verified-job tags, and a stats strip
4. Popular services: 6 priced trade cards plus 8 more trades, each opening the booking sheet pre-filled
5. Why KarobarLink: 4 value pillars and a comparison table against an unverified local contractor
6. How it works: 3 steps, each with a UI preview
7. Nationwide rollout: Islamabad and Rawalpindi live, Lahore and Karachi next, Faisalabad, Peshawar, Multan and Sialkot coming soon, a sector checker, and "notify me in my city"
8. Worker recruitment banner (90% share, free to join, job alerts, wallet payouts)
9. Business band
10. FAQ in three tabs (homeowners, workers, business), then the final CTA and footer

The anchors from the first preview still work: `#services`, `#reviews`, `#how`, `#workers`, `#business`, `#areas`, `#faq`, plus `#cities`.

## Photo credits (Unsplash License)

| File | Unsplash photo ID |
|---|---|
| hero-electrical | photo-1758101755915-462eddc23f57 |
| svc-electrician | photo-1621905251189-08b45d6a269e |
| svc-plumber | photo-1749532125405-70950966b0e5 |
| svc-ac | photo-1757219525975-03b5984bc6e8 |
| svc-cctv | photo-1765121689322-6befc57dc8db |
| svc-carpenter | photo-1659930087003-2d64e33181f7 |
| svc-painter | photo-1693985120993-e9b203ce7631 |
| city-islamabad | photo-1608020932658-d0e19a69580b |
| city-rawalpindi | photo-1617129926580-44e96bf7d0dc |
| city-lahore | photo-1603491656337-3b491147917c |
| city-karachi | photo-1611068661807-c850d6a24f62 |
| home-interior | photo-1618221195710-dd6b41faaea6 |
| worker-craft | photo-1779031242515-205111711b23 |
