# MNB Info

## Run the project

MNB Info is a standalone Next.js App Router site using React and Tailwind CSS v4.

Use the Node version listed in `.mise.toml` (`>=24.22.3` or `>=26.13.1`):

```sh
pnpm install
pnpm dev
# Production build / serve:
pnpm build
pnpm start
```

## Project structure

- `src/app/(frontend)/`: homepage, blog, article details, topic index and
  categories, About, Contact, Privacy Policy, Disclaimer, and sitemap.
- `src/app/robots.ts`: robots.txt route.
- `src/components/`: masthead, menus, search, artwork, cards, shared sections,
  and forms.
- `src/data/articles.ts`: supplied article previews and topic taxonomy.
- `src/app/(frontend)/submission-actions.ts`: validated server-side form
  handlers (optional `CONTACT_WEBHOOK_URL` / `NEWSLETTER_WEBHOOK_URL`).
- `src/lib/`: metadata and form validation helpers.
- `public/editorial/`: article artwork.

## Publish and maintain

- In `src/data/articles.ts`, add the verified date (`YYYY-MM-DD`), byline, and
  actual article sections. Reading time is calculated from the article text.
  Preview URLs are marked `noindex` and excluded from the sitemap until they have
  a date and body. Set `featured: true` on genuinely published articles.
- Author profile links to `https://x.com/Anvayeem` via `authorProfileUrl` in
  `src/components/Editorial.tsx` (also used as the default footer X link). Add
  the remaining public profile URLs via `NEXT_PUBLIC_MNB_YOUTUBE`,
  `NEXT_PUBLIC_MNB_LINKEDIN`, and `NEXT_PUBLIC_MNB_TELEGRAM`. Override the X link
  with `NEXT_PUBLIC_MNB_X` if needed.
- Set `NEXT_PUBLIC_SITE_URL` to your production origin (e.g. your Hostinger
  domain) so canonical URLs, sitemap, and Open Graph links resolve correctly.
- Set `CONTACT_WEBHOOK_URL` and/or `NEWSLETTER_WEBHOOK_URL` to connect the
  contact and newsletter forms to an external webhook or form service.
- Optional analytics: set `NEXT_PUBLIC_GA_ID` to enable Google Analytics.

## Heading and title guidelines

- **One `<h1>` per page:** Signals the core subject and search intent. Keep it
  concise (under ~60 characters) and natural—avoid generic labels or logos.
- **Multiple `<h2>` sections:** Use `<h2>` for major page or article sections
  with secondary/long-tail keywords where they fit naturally.
- **No skipped levels:** Follow `<h1>` → `<h2>` → `<h3>`. In `src/data/articles.ts`,
  add nested headings via `section.subsections` (rendered as `<h3>`).
- **Style with CSS, not heading tags:** Navbar logos, footer labels, eyebrows,
  and the article table-of-contents label use `<span>`/`<p>` styled with CSS.
- **Separate `<title>` from `<h1>`:** Use the optional `seoTitle` field on
  articles (and `pageMetadata` on pages) to tailor the search-result `<title>`
  independently of the on-page `<h1>`.
