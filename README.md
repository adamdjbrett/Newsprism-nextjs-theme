# Newsprism Eleventy Port

Eleventy 3.1.5 ESM port of `spurtcms/Newsprism-nextjs-theme` using Nunjucks and Luxon.

## Credit

Original theme: `spurtcms/Newsprism-nextjs-theme` (Next.js).
This repository is an Eleventy port.

## Stack

- Eleventy `3.1.5`
- ESM config (`eleventy.config.js`)
- Nunjucks templates
- Luxon date formatting
- SpurtCMS GraphQL data loader with fallback sample content
- Global site config in `_data/site.json`

## Scripts

```bash
npm install
npm run dev
npm run build
```

## Routes

- `/` Home
- `/news/` All stories
- `/news/:slug/` Story details
- `/news/category/:categorySlug/` Category pages
- `/feed.xml`
- `/sitemap.xml`
- `/humans.txt`

## SpurtCMS Configuration

Set these in `.env`:

```bash
NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_THEME_BASEURL="https://your-graphql-endpoint"
NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_THEME_TOKEN="your-token"
NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_APIKEY="your-api-key"
# or NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_DEFAULT_APIKEY
```

If API requests fail during build, `_data/newsData.js` automatically falls back to local sample data so the site still builds.
