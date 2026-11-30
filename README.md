# Vaibhavi Mithraa M — personal portfolio

A responsive, cinematic editorial portfolio using **React + Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, local shadcn/ui-compatible Button/Input primitives, and **GSAP ScrollTrigger**.

## Run locally

Requires Node.js 22+ (developed with Node 24).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run build
```

Next builds a static site in `out/`. Deploy that directory to a static host (Vercel, Cloudflare Pages, Netlify, or another HTTPS static server); root-relative paths assume the domain root. Run `python3 -m http.server 3000 --directory out` to preview the export. On Vercel use the Next.js preset or static output directory `out`.

## Structure

- `app/page.tsx` — portrait-led homepage with modular sections.
- `app/[slug]/page.tsx` — statically generated service, story, journey, ventures, work, media, ideas, contact and policy pages.
- `src/content.ts` — centralized, typed, editable editorial content and configuration.
- `src/components/ui/` — locally owned shadcn-style primitives using Radix Slot, CVA and Tailwind.
- `src/components/motion.tsx` — deferred GSAP + ScrollTrigger entrance motion, reduced-motion support and cleanup.
- `public/images/` — responsive WebP renditions of the supplied portrait.
- `app/globals.css` — responsive custom visual system.
- `components.json` — shadcn CLI configuration for adding additional components.

## Performance approach

Static server-rendered pages; no runtime database or API required; responsive WebP images; self-hosted fonts; only interactive sections hydrate; GSAP loads asynchronously; no loading screen, blocking video, external font requests or scroll hijacking. SVG editorial motifs are lightweight and are not project evidence. Real Core Web Vitals and Lighthouse scores should be measured after deploying under representative mobile/network conditions.

## Review / production handover

The supplied consolidated brief is an internal founder-review document. The website intentionally omits unverified employer/partner claims, logos, dates, metrics, named film credits, testimonials, confidential projects and missing contact details. Venture scopes and editorial copy are labeled proposed/draft. The original internal PDF and inspiration artwork are not distributed in public assets.

**This is a functional review-ready front-end, not a live lead-generation or CMS deployment.** The source content module is the editing interface today; a headless CMS, verified case-study records, project images, actual press/film assets and secure backend need owner sign-off and integration.

Before launch:

1. Verify name, title, copy, venture spelling, contact details, portrait rights, proof and all public assets.
2. Connect your chosen CMS with private drafts and published-only queries. Replace review notes only when approval is complete.
3. Configure `profile.inquiryEndpoint` with a properly secured HTTPS JSON endpoint. Implement server validation, rate limiting, abuse prevention, consent recording, restricted CRM routing, retention and error monitoring. Never embed secrets in client code. By default the form makes an explicitly local downloadable JSON draft, and sends nothing.
4. Approve legal notices and analytics consent; configure privacy contact, legal entity and domain. The legal pages are drafts, not legal advice.
5. Set `profile.review=false` after sign-off. Update robots.txt and add a sitemap with the approved canonical production origin. Add approved Person JSON-LD, social links and canonical metadata.
6. Connect real case studies, press, event archives, genuine artwork and verified territory data only when supplied.
7. Test mobile performance in production, keyboard navigation and screen reader experience before public launch.

The website's design is inspired by the provided editorial reference but is independently composed around the actual founder portrait and film/IP positioning.
