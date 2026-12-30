# MNB Info

## Run the project

The connected Figma Make backend changed the scaffold from Vite to Next.js. The
site uses React, Next.js App Router, Tailwind CSS v4, and managed Payload storage.

Use the Node version listed in `.mise.toml`. In the connected Make workspace,
the preview starts automatically. In a compatible workspace with the managed
Payload runtime provisioned, the npm script equivalents are:

```sh
npm install
npm run dev
# Production build / serve:
npm run build
npm start
```

The repository lockfile uses pnpm. A standalone checkout without the managed
backend cannot store submissions; use the connected Make workspace for live
forms. Do not copy platform credentials into local files.

## Project structure

- `src/app/(frontend)/`: homepage, blog, article details, topic index and
  categories, About, Contact, Privacy Policy, Disclaimer, sitemap and robots.
- `src/components/`: masthead, menus, search, artwork, cards, shared sections
  and forms.
- `src/data/articles.ts`: supplied article previews and topic taxonomy.
- `src/collections/Submissions.ts`: staff-only contact and newsletter records.
- `src/app/(frontend)/submission-actions.ts`: validated server-side form writes.
- `src/lib/`: metadata and form validation helpers.
- `public/editorial/`: compressed article artwork.

## Publish and maintain

- In the article data file, add the verified date (`YYYY-MM-DD`), byline,
  and actual article sections. Reading time is calculated from the article text.
  Preview URLs are marked `noindex` and excluded from the sitemap until they have
  a date and body. Set `featured: true` on genuinely published articles. Republish
  after source changes.
- Author profile links to `https://x.com/Anvayeem` via `authorProfileUrl` in
  `src/components/Editorial.tsx` (also used as the default footer X link). Add
  the remaining public profile URLs via `NEXT_PUBLIC_MNB_YOUTUBE`,
  `NEXT_PUBLIC_MNB_LINKEDIN`, and `NEXT_PUBLIC_MNB_TELEGRAM`. Override the X link
  with `NEXT_PUBLIC_MNB_X` if needed.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical public origin if it differs from
  the Make-provided URL. Review the privacy and disclaimer copy before launch.
- Editors can review submissions in Payload Admin under **Audience**. Storage
  handles the contact inbox and signup list; it does not send notifications or
  newsletter campaigns.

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
