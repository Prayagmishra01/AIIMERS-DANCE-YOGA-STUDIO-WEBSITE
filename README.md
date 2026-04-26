# Aiimers Dance & Yoga Studio — website

The Next.js project lives in the **`web`** folder (this parent folder name contains `&`, which can confuse some Windows `cmd` wrappers when running `npm` scripts).

## Quick start

```powershell
cd web
npm install --ignore-scripts
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```powershell
cd web
npm run build
npm start
```

`package.json` runs Next via `node ./node_modules/next/dist/bin/next …` so builds work even when the full path includes `&`.

## Environment

Set your canonical URL for SEO and Open Graph:

```env
# web/.env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If unset, metadata falls back to `http://localhost:3000`.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Framer Motion, Lucide icons, Yet Another React Lightbox
- WhatsApp lead capture (no backend)
