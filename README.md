# T Rock Roofing &amp; Contracting (Demo Rebuild)

> The Rolex of Roofing, reimagined: a premium, AI-media-rich demo site for T Rock Roofing &amp; Contracting, serving Dallas to Fort Worth.

**Live demo:** https://t-rock-roofing.vercel.app (goes live after deploy)

## What this is

A premium concept rebuild of T Rock Roofing &amp; Contracting's website, built to show how a heritage North Texas roofer could present itself online: editorial black, a single bright-red signature, and a high-contrast serif voice that matches the brand's "Rolex of Roofing" positioning and its multi-generational, 65-year craft story.

This is a **demo concept, not the company's live site.** People and team imagery is AI-generated and labeled as such; real Google reviews are shown and linked to the live Google profile.

## Features

| Feature | Detail |
|---|---|
| Multi-page site | Home, About, Services, Team, Projects, Reviews, Service Areas, Contact |
| Live-look Google Reviews | Real 4.9 / 650 rating and real review text, linked to the company's Google profile |
| Certifications marquee | The brand's real published certifications, accreditations, and manufacturer training |
| AI inspection assistant | Guided modal: issue, address, urgency, insurance, photo, contact, with urgent-flag routing |
| Instant estimate | Roof size and material picker returns a ballpark range, then books an inspection |
| 3D roof and damage map | Tappable damage hotspots plus a luxury-material color selector |
| Storm, hail and insurance funnel | Post-storm flow with full insurance-claim help |
| Before / after slider | Draggable comparison plus a tagged project gallery |
| AI team showcase | Roles and named project managers, clearly labeled as AI/demo imagery |
| Fully responsive | Mobile-first, iOS and Android tuned (safe-area, 44px tap targets, no zoom-on-focus) |
| SEO + AEO | Per-page titles, descriptions, canonicals, Open Graph and Twitter cards, plus RoofingContractor, FAQPage, and BreadcrumbList JSON-LD |

No YouTube embeds are used: the real brand publishes no YouTube channel, so the five-video media target is met with the project's AI video assets.

## Tech

- Static HTML, CSS, and JavaScript. No build step, no framework.
- Google Fonts: **Playfair Display** (display) and **Mulish** (body).
- Deploys on Vercel as a zero-config static site (`index.html` at repo root).

## Project structure

```
.
|- index.html          # Home
|- about.html          # Story, heritage, Operation Mutt22, guarantee
|- services.html       # Residential, commercial, specialty, restoration
|- team.html           # Leadership + named project managers
|- projects.html       # Gallery, before/after, video showcase
|- reviews.html        # Full Google reviews wall
|- areas.html          # North Texas service areas + map
|- contact.html        # Contact + complimentary inspection
|- robots.txt
|- sitemap.xml
|- favicon.png
|- assets/
|  |- site.css         # Shared styles (black + red, Playfair / Mulish)
|  |- site.js          # Nav, modals, estimate, 3D hotspots, reviews carousel
|- media/              # AI + real imagery and video (logo, hero, team, gallery, 3D, map)
```

## Run locally

Open `index.html` by double-click, or serve the folder:

```bash
npx serve .
```

## Deploy

Vercel static, zero config. Point Vercel at this repo; `index.html` at the root deploys with no build settings.

## Brand

- **Palette:** near-black `#111114`, true black `#000000`, bright red `#E11414`, deep red `#B00E0E`, warm off-white surface `#F6F3F2`.
- **Type:** Playfair Display (high-contrast serif, prestige differentiator) + Mulish (clean humanist body).
- **Radius scale:** `0`, `8px`, `14px`, `999px`.

## Integrity / demo disclaimer

This is a demo concept rebuild, **not** T Rock Roofing's live website. AI-generated imagery is labeled in the footer of every page and marked for replacement with real staff photos before any live use. Real customer reviews are displayed verbatim and linked to the company's Google profile. Where a detail is unconfirmed (for example financing availability), it is marked for verification rather than asserted.
