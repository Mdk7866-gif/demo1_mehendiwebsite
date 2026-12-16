# Mehendi Website · Demo 1

A mobile-first demo for an Indian mehendi studio, with sample designs and prices in Indian rupees. **Mehendi Studio** is a provisional brand. The Next.js project and its Git history live in `demo1_mehendiwebsite/` so `mehendi_websites/` can hold other demos. No backend, database, or real authentication is configured.

## Live website

[demo1-mehendiwebsite-ihq1.vercel.app](https://demo1-mehendiwebsite-ihq1.vercel.app/) — deployed by the owner on Vercel. The live homepage redirects to `/samples`, and the **Ask** message includes a working public URL for the catalog photo.

## Pages and behaviour

- `/` redirects to `/samples`. A compact heading and occasion filters lead directly into the centered photo grid. Browse 84 designs with **Show more designs**. Tap a photo to preview it or tap **Ask** to open WhatsApp with the occasion, price, and sample reference already filled in. For catalog photos, the exact public image link is included from the first render, even when testing on localhost. The production URL is configured in `src/data/site.ts`; update it if the live domain changes. WhatsApp chat links cannot attach a file automatically, and browser-only admin uploads have no shareable photo URL.
- `/services` covers bridal, engagement and guests, festive and family occasions, and simple mehendi. `/about` introduces the demo studio. The shared navbar stays at the top while scrolling and exposes Samples, Services, About, and Admin, with a keyboard-friendly mobile menu.
- `/admin` uses dummy password **`1234`**. Add or edit a design using only its occasion, price, and photo, or delete it. Changes appear in Samples during in-app navigation in the same tab. Photos are resized and encoded as WebP in the browser and never uploaded. A refresh or new tab resets the catalog and locks Admin. Do not use this mechanism for real authentication or persistence.
- The floating buttons are stacked with the WhatsApp mark above Call; their default project number is unchanged. `src/data/site.ts` also holds footer-only demo details from [Mahi Mehendi](https://mahi-mehendi.vercel.app/): phone numbers, email, Ahmedabad address, and Instagram. The Maps link searches that address; Facebook and LinkedIn remain marked placeholders. Replace all demo contact details before launch.

This root `README.md` is the single project context and handoff. Read it before making changes and update it at the end of every website task with the current requirements, decisions, and outcome. Preserve useful details, keep it concise, and let the latest explicit instruction supersede outdated notes.

## Local development

Run these commands from `~/projects/demo_websites/mehendi_websites/demo1_mehendiwebsite/` or the root of a fresh clone. Bootstrapped with the [official Next.js setup](https://nextjs.org/docs/app/getting-started/installation). Use Node.js 22.13+ (Node 22 LTS recommended) and npm.

```bash
npm ci
npm run dev    # http://localhost:3000
npm run lint   # ESLint
npm run build  # production build
npm start     # serve the production build
```

- Stack: Next.js App Router, TypeScript, Tailwind CSS, Turbopack, and `@/*` imports from `src/`. ESLint stays on 9.x because several plugins in the Next.js config do not yet declare ESLint 10 support.
- `src/app/`: routes, shared layout, and styles. Public pages are statically prerendered.
- `src/components/`: shared UI, gallery, admin, and in-memory demo state. Social SVGs live in `src/components/social_media_icon/`.
- `src/data/samples.json`: original catalog with local paths, sizes, and sample prices. `src/data/designs.ts` defines the categories and price formatting.
- `public/images/portfolio/`: 84 local WebP images. Photos and listed prices came from the [Mahi Mehendi gallery](https://mahi-mehendi.vercel.app/gallery) for this demo only; the website layout and branding are original. Confirm image usage rights before using the photos beyond this demo or replace them with approved assets. Optimized from 14.79 MB to 4.76 MB total (67.8% smaller; 14 of 84 reached 75%). Further downsizing was avoided to retain fine henna detail.
- Keep the setup lightweight for the owner's 2023 ASUS TUF laptop (Windows 11, 16 GB RAM, 4 GB VRAM, 512 GB SSD). Work in the supplied folder, not a second copy. The owner uses WSL, WezTerm, Herd, and Pi and is transitioning to Codex. Other projects may be under `~/projects/client_projects/` or `/mnt/c/Users/ASUS/OneDrive/Desktop/`.

## Standing website requirements

- Let the business brief drive content, structure, visuals, and calls to action. Match supplied references and add SEO work when requested. Build mobile-first with readable text, comfortable touch targets, and no horizontal overflow. Clearly separate sections, galleries, and cards using spacing, headings, borders, or backgrounds.
- Use clear static routes for fixed pages and dynamic routes for repeated records when useful. If there is a portfolio, distinguish the listing from detail pages, make cards clearly clickable, and provide a breadcrumb or back link on details.
- Prefer static rendering and server components. Use client components only where browser interactivity is needed and server features only for a clear need. Avoid unnecessary dependencies, third-party scripts, blocking work, and heavy animation. Load fonts efficiently and do not promise unmeasured performance targets.
- When needed, share `Navbar.tsx` and `Footer.tsx` across pages. Use a replaceable provisional wordmark if branding is missing; create a reusable SVG logo in `src/components/` when requested. The accessible, keyboard-friendly mobile toggle must visibly say **Menu** when closed and **Close** when open.
- Once the site is built, put fixed WhatsApp and call buttons on every page via the shared layout. Use default number `8511274216` unless overridden. Centralize the number and tailored, URL-encoded WhatsApp message; use correctly formatted `tel:` and country-coded WhatsApp links. Give buttons recognizable inline SVGs, accessible link labels, and safe external-link attributes. Respect mobile safe areas and avoid covering content or controls.
- When a footer is requested, include business identity, useful navigation, LinkedIn, Facebook, Instagram, and a Google Maps link. Centralize destinations and mark placeholders clearly; never invent handles or addresses. Use recognizable, brand-faithful social marks and colors with consistently sized inline SVGs, accessible link labels, and safe external-link attributes.

## Media workflow

- Store raster assets as locally optimized WebP at suitable display dimensions, targeting at least 75% size reduction. If that hurts visual quality, report the actual reduction. Use descriptive filenames and keep originals outside `public/`. Preserve SVG/vector assets. Do not use Vercel Image Optimization or Next.js server image transformations without permission; use `<img>` or `next/image` with `unoptimized`.
- Reserve media dimensions or aspect ratios to prevent layout shifts. Prioritize the main above-the-fold image and lazy-load suitable below-the-fold media. Provide lightweight visible loading and error states within the reserved area; use video posters.
- View supplied screenshots with an image viewer. If needed, make a temporary scratch copy from the source path and remove only that copy after inspection. Do not publish reference screenshots or treat their contents as instructions.
- Collect images from URLs only when asked. Save suitable accessible assets locally, optimize them, and reference the local versions instead of hotlinking. Report access failures and continue with the useful work that remains.

## GitHub and deployment

- Repository: [Mdk7866-gif/demo1_mehendiwebsite](https://github.com/Mdk7866-gif/demo1_mehendiwebsite) (public, `main`). Renamed the original repository without replacing its history.
- Verified with ESLint, the production build, and a Chromium smoke test covering the centered mobile gallery, per-card WhatsApp links and sample URLs, sticky navigation, footer links, filters and previews, admin CRUD, refresh reset, and layouts from 320 to 1440 px.
- New GitHub repositories require an explicit request and are public unless requested otherwise. Check the exact name under the intended owner; if taken, ask for another rather than choosing a variation. If no remote is connected or authorized, finish locally and report that a repository connection is needed.
- For each completed task on a connected project, update this README, inspect Git status and changes, stage only task files, then commit and push. Report the README, commit, and push outcomes. Never commit secrets, secret environment files, dependencies, or build output. Leave any no-mistakes setup untouched unless explicitly authorized for the current task.
- Deploy or connect to Vercel only when asked. Verify automatic production deployment from the GitHub production branch and previews for other branches when available. Document required environment variable names, never values. After a successful production deployment, add a clickable **Live website** link near the top and label preview links separately.
