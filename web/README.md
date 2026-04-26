# Aiimers Dance & Yoga Studio — Next.js site

Mobile-first marketing site for **Aiimers Dance & Yoga Studio** (Hathoj, Jaipur): parallax hero, services, timetable, testimonials, gallery + lightbox, WhatsApp lead form, LocalBusiness JSON-LD, and `sitemap.xml` / `robots.txt`.

## Scripts

| Command   | Description           |
| --------- | --------------------- |
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build      |
| `npm start` | Serve production build |
| `npm run lint` | ESLint                 |

## Local SEO

- Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to your live domain (canonical + OG + schema).
- Replace demo Unsplash images with your own assets when you launch.

## Windows note

If the project path contains `&`, use the provided npm scripts (they call Next through `node` directly). If `npm install` postinstall scripts fail, use:

```powershell
npm install --ignore-scripts
```
