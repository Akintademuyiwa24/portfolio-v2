# portfolio-v2

A version 2 of my portfolio website.

Built with Next.js (App Router), TypeScript, and Tailwind CSS. It's a single-page portfolio with anchor navigation, structured so a blog can be added at `/blog` later without reworking the layout.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands: `npm run build`, `npm start`, `npm run lint`.

## Making it yours

All site copy, projects, experience, skills, and links live in [`lib/content.ts`](lib/content.ts). The content was brought over from the v1 site at `~/Olumuyiwa/my-website`; the profile photo is in `public/profile.jpg`. Search for `TODO` there and in `app/layout.tsx` to replace the remaining placeholders (email and deployment URL).

Set `NEXT_PUBLIC_SITE_URL` in your deployment environment so metadata uses the real domain. The old OG image at `~/Olumuyiwa/my-website/my-website/public/og-image.png` was not copied — add an `app/opengraph-image.png` when you have a final one.

## Adding the blog later

1. Create `app/blog/page.tsx` for the index and `app/blog/[slug]/page.tsx` for posts (Next.js 16 passes `params` as a Promise).
2. Add `{ label: "Writing", href: "/blog" }` to `navItems` in `lib/content.ts` — `SiteHeader` will pick it up automatically.
3. If posts are MDX, see the bundled guide at `node_modules/next/dist/docs/01-app/02-guides/mdx.md`.
