# Content and asset recovery

All eleven requested URLs were checked using the Internet Archive availability API, then their returned captures were downloaded with the `id_` replay modifier. Capture dates and URLs are recorded in `content/archive-captures.json`; original titles, visible text, and discovered image URLs are retained in `content/recovered-content.json`. These files are recovery references, not rendered content.

| Route | Newest available capture returned by API |
| --- | --- |
| / | 2026-08-12 15:32:38 UTC |
| /about/ | 2026-06-06 10:30:34 UTC |
| /services/ | 2026-08-12 14:30:40 UTC |
| /contact/ | 2025-07-14 15:04:43 UTC |
| /service/tamil-wedding/ | 2026-06-06 10:33:29 UTC |
| /service/muslim-wedding/ | 2026-07-20 07:20:47 UTC |
| /service/engagement/ | 2026-06-06 11:43:45 UTC |
| /service/bespoke-wedding/ | 2026-08-12 15:29:55 UTC |
| /service/destination-wedding/ | 2026-07-20 06:09:58 UTC |
| /service/luxury-wedding-planners/ | 2026-07-20 06:52:22 UTC |
| /blog/ | 2026-07-20 07:44:39 UTC |

The HTML captures contain page content, menus, contact details, original article titles and image locations. The wildcard/CDX endpoint failed; the availability API succeeded. These are the newest available captures reported by that API, not an independently exhaustive capture history. Original WordPress counters were incomplete (zero/blank); no statistics, awards, prices or experience counts have been reproduced. Copy was condensed and adapted using the user's verified details and recovered page descriptions. Original SEO page titles are preserved in the recovery reference; public metadata is newly written.

## Editable content

Edit `content/site.ts` for contact details, navigation, service descriptions, planning steps, FAQs, testimonials and new journal guides. The two testimonials are verbatim quotes with names as displayed on the recovered homepage; no new client names or testimonials were generated. The original blog listing was recovered, but full original articles were not retrieved. Three clearly new editorial planning guides replace the blog card content and have their own routes. About mission and vision are concise adaptations rather than verbatim claims.

## Images

The user-supplied `AmazingWeddings_Logo.svg` is copied to `public/logo.svg`. Original photography URLs were discovered, but selected archive image replay requests returned 404; the availability API had no captures for the alternative homepage photographs checked. Direct origin requests could not resolve, and the WordPress image cache returned 400. No WordPress/Wayback assets are hotlinked at runtime.

Local illustrative Unsplash photographs are used instead. They are not represented as Amazing Weddings projects or clients:

- `public/images/indian-wedding.jpg`: https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9 — Indian bridal portrait.
- `public/images/details.jpg`: https://images.unsplash.com/photo-1519225421980-715cb0215aed — floral table settings.
- `public/images/flowers.jpg`: https://images.unsplash.com/photo-1523438885200-e635ba2c371e — outdoor floral ceremony setting.
- `public/images/celebration.jpg`: https://images.unsplash.com/photo-1519741497674-611481863552 — couple and bouquet.

Replace these files or the image names in `content/site.ts` with approved portfolio imagery when available. The generated monogram favicon replaces the starter Next.js favicon.

## Form behaviour

There is no email backend in the original project. Browser validation checks required name, email, phone, celebration and message fields. A successful submission prepares a `mailto:` draft and displays an explicit success state explaining nothing has been sent or stored on a server. The user must open their email app and send it. No third-party form service or invented delivery confirmation is used.
