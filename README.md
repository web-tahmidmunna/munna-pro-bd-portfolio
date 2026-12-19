# Tahmid Islam Munna — Portfolio

Personal portfolio for **Munna**, Growth Partner & Digital Strategist.

**Stack:** Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide

## Edit content

All the text on the site lives in one file:

```
src/content/site.ts
```

| Export         | What it controls                                              |
| -------------- | ------------------------------------------------------------- |
| `profile`      | Name, title, tagline, location, email, hero stats, site URL   |
| `journey`      | Roadmap levels. Set `current: true` on the highlighted level  |
| `projects`     | Project cards. Add `url` to make a card a link                |
| `certificates` | Achievements list (name, issuer, year)                        |
| `skills`       | Skill chips                                                   |
| `socials`      | Footer icon links                                             |
| `contact`      | Contact heading and footer year                               |

Add, remove or reorder entries and the layout adapts. Counts such as "09 certificates" are worked out automatically.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build (static HTML goes to `out/`):

```bash
npm run build
npm start            # serves ./out on http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repo. Vercel detects Next.js. Keep the default settings.
3. Click **Deploy**.
4. Optional: in **Project → Settings → Domains**, add a custom domain. Then update `profile.siteUrl` in `src/content/site.ts` so canonical and Open Graph URLs match.

Or use the CLI: `npx vercel` for a preview, then `npx vercel --prod`.

## Structure

```
src/
  app/
    layout.tsx            # fonts, SEO metadata, no-flash theme script, JSON-LD
    page.tsx              # section order
    globals.css           # design tokens (light/dark), utilities
    opengraph-image.tsx   # generated 1200×630 social preview
    icon.svg, robots.ts, sitemap.ts
  components/             # nav, hero, journey, projects, achievements, contact
  content/site.ts         # ← all editable content
```

## Notes

- Theme: follows the system setting first. Once a visitor uses the toggle, their choice is saved in `localStorage`. An inline script applies the theme before first paint, so the wrong theme never flashes.
- Motion: respects `prefers-reduced-motion`. When it is on, the journey path is shown fully drawn and transforms are turned off.
- No images, video or extra runtime libraries beyond Framer Motion.
