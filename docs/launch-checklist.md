# Portfolio launch checklist

Step-by-step path from the current local build to a public portfolio, and the record of what has
already been verified locally. Only measured numbers appear here; re-measure on the production URL
after the first Vercel deploy and update the table with those numbers.

**Status today:** built, verified on a local production build (`next start -p 3100`), not deployed.
No public domain has been chosen. The homepage still notes LOCATE is local-first with public
deployment pending; the case study itself is a visual tour with no deployment status callout —
nothing here changes that until [`locate-publish-checklist.md`](locate-publish-checklist.md)
reaches phase 7.

---

## 1. Verified locally (done)

Run against the final production build served at `http://localhost:3100`:

- [x] `npx tsc --noEmit` — exit 0.
- [x] `npx eslint` — exit 0.
- [x] `npm run build` — 8 static pages generated, exit 0.
- [x] Route/status check — `/`, `/work/locate`, `/resume`, `/resume.pdf`, `/sitemap.xml`,
      `/robots.txt`, `/opengraph-image`, `/icon.svg` all 200 with the expected content type;
      `/about`, `/lab` and `/work/motion-lab` return 404 and are absent from the header, footer,
      sitemap and every page link.
- [x] Internal links and anchors across all three pages resolve (including `#overview`, `#tour`,
      `#how-it-works`, `#stack` on `/work/locate`).
- [x] `og:title` / `og:description` / `og:image` and `twitter:card` / `twitter:image` present on
      every route; every page has one `h1` and a canonical URL.
- [x] Responsive overflow check at 1440, 1024, 768 and 360 px — no horizontal scroll on any page.
- [x] Homepage + shell (dark navy + teal): `body` and page canvas are `#0f172a`; the shared
      header/footer are hidden on `/` and `/work/locate` and present on `/resume` and the 404
      page; all four homepage sections `#about`, `#experience`, `#work`, `#contact` resolve; the
      LOCATE project thumbnail loads through `next/image`; focus-visible outlines on dark surfaces
      are teal; the cursor spotlight is hidden on coarse pointers and skipped under reduced motion.
- [x] Homepage content: exactly two Experience entries (LOCATE and INVIA); the university entry is
      removed; the INVIA entry uses “Front-End Developer” and describes the automated ERP and
      dashboard for small businesses, the dashboard tracking equity, stock, cash flow and profit,
      pages built from scratch, reworked dashboard pages and components, most of the onboarding
      flow, the AI invoice chatbot and TanStack Query against REST APIs, with tech pills; the
      About section stays on `/` with the short first-person copy; “Resume” is plain English
      everywhere (no accented “Résumé”); the Work section shows LOCATE only and links to
      `/work/locate#tour`; no link points to `/about`, `/lab` or `/work/motion-lab`; the toolkit
      pills list TanStack Query and not Framer Motion.
- [x] Case study (`/work/locate`): matches the homepage's two-column sidebar design — same
      `max-w-7xl` shell, sticky left sidebar (back link, “Case study · Flagship project” eyebrow,
      LOCATE title, subtitle, intro, scroll-spy nav for Overview / Product tour / How it works /
      Technologies and the socials + Resume row), teal cursor spotlight, numbered section headings
      (`01. Overview` … `04. Technologies`) and the same slate/teal typography. The “The product
      runs locally” callout is removed and the page has no local-build wording; the walkthrough
      chrome reads “Recorded walkthrough”. The Overview section holds the summary, Role / Timeline
      / Frontend / Backend meta and inline “See the product” / “Tech stack” links; the remaining
      sections hold the 85 s chaptered walkthrough, 15 screenshots across three screenshot tab
      groups, six “How it works” bullets and the tech stack. There are no EngineeringCards,
      tables, code blocks, schemas or deep-dive sections. Both “Back to homepage” links (sidebar
      and teal footer button) go to `/`. The Motion & Interaction Lab (`/lab`, `/work/motion-lab`,
      its component, screenshots and docs) remains removed, along with the `framer-motion`
      dependency. A 180-check Chrome pass (routes, content, tabs, anchors, scroll-spy, overflow,
      print fit, mobile menu, console/network health) passed with no console errors, page errors or
      failed resource loads.
- [x] Screenshot lightbox: clicking a LOCATE screenshot opens a modal dialog that covers most of the
      viewport (image fitted to the viewport with its aspect ratio) over a fixed dimmed, blurred
      slate backdrop. Clicking anywhere outside the picture (backdrop, caption or label) closes it,
      as do Escape and the close button; clicks inside the image or toolbar keep it open. Zoom
      buttons step 100% → 150% → 200% → 250% → 300% with `−` / `+` keys and reset via `0`,
      double-click toggles 100% ↔ 200%, and the zoomed image scrolls inside a centred frame with no
      overflow at 100%. Focus moves to the close button, stays trapped in the dialog and returns to
      the trigger on close; body scroll is locked while open. A 30-check desktop + 390 px Chrome
      pass (open/close, outside clicks, zoom controls, keyboard, double-click, scroll position,
      focus trap/restore, loaded image, console health) passed with no errors.
- [x] `/resume` remains light with the dark header/footer; its footer note links to the LOCATE
      case study only.
- [x] Mobile menu at 360 px (on `/resume`, where the shared header is shown): opens with
      `aria-expanded="true"`, locks body scroll, lists Work and Resume (no About or Lab), closes on
      Escape with focus returned to the button and closes on navigation. On `/work/locate` the
      shared header/footer are absent and the sidebar in-page nav is hidden below `lg`.
- [x] Keyboard: first Tab shows the skip link and moves focus to `#main`; LOCATE screenshot tabs
      work with click and arrow keys and swap the image; tab-panel images load after scrolling into
      view; the LOCATE sidebar nav marks the active section with `aria-current="location"`; the
      “Back to homepage” button navigates to `/`.
- [x] Walkthrough video: loads the real 84.8 s 1280×720 MP4 with poster and plays.
- [x] 404 page: unknown routes return 404 with “Back home”, the LOCATE case study link and no lab
      button or lab links.
- [x] Resume: `npm run resume:pdf` verifies `.no-print` chrome is hidden, the sheet fits one A4
      page (`695 × 845` px inside a `695 × 1032` px page box) and `public/resume.pdf` is one page
      (123,968 bytes). Content matches the supplied resume: contact header, 6 INVIA bullets, 5
      LOCATE project bullets, 4 skill groups and education.

### Measured Lighthouse results

Lighthouse 13.9.1 (Node CLI), mobile default preset, categories performance / accessibility /
best-practices / SEO, run against the local production build at `http://localhost:3100`. Three
consecutive runs per route; the table shows the **median** of the three runs and the range of the
performance score. Local timings vary between runs (simulated throttling on a local machine, CPU
spikes), so treat these as local baselines, not production guarantees.

| Route | Performance (3 runs) | Median perf | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100, 100, 100 | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 39 ms | 0 | 0.8 s |
| `/work/locate` | 100, 100, 100 | 100 | 100 | 100 | 100 | 0.9 s | 0.9 s | 34 ms | 0 | 0.9 s |
| `/resume` | 100, 100, 100 | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 62 ms | 0 | 0.8 s |

Measured after redesigning the LOCATE case study on the homepage's sidebar shell and adding the
screenshot lightbox, on the final local production build (27 December 2026).

Notes:

- Accessibility, best practices and SEO measured 100 on every route in every run; CLS was 0 on
  every run.
- All three routes measured median performance 100 (every run 100). Median TBT ranged from 34 to
  62 ms and median LCP was 0.8–0.9 s.
- All medians are local baselines. Re-measure on the production URL and replace these numbers
  before treating them as stable.
- LOCATE itself has no Lighthouse scores: it has no public deployment yet. Do not quote any until
  it does.

---

## 2. Pre-deploy (owner actions)

- [ ] Decide the production domain (for example `mohanadalfy.com` or a `*.vercel.app` URL). Note it
      without a trailing slash.
- [ ] In Vercel, set `NEXT_PUBLIC_SITE_URL` to that origin for Production (and Preview if wanted;
      previews can fall back to localhost or use the preview URL).
- [ ] If you want the portfolio URL on the resume, add it to the header of `app/resume/page.tsx`,
      run `npm run resume:pdf` with a server on port 3100, and commit the refreshed
      `public/resume.pdf`. Only add it once the URL actually resolves.
- [ ] Confirm `.env.local` (if you created one) is not tracked: `git status --short` must not list
      it. Only `.env.example` is committed.
- [ ] Optional: add a `LICENSE` before making the repository public (see README).

## 3. Deploy to Vercel

- [ ] Push this repository to GitHub (private or public — the site is static and contains no
      secrets; make it public if you want the source to be part of the portfolio).
- [ ] Import the repository in Vercel. Framework preset: Next.js. Build command `next build`, output
      and install defaults are fine. Node.js 20+.
- [ ] Add the `NEXT_PUBLIC_SITE_URL` environment variable from section 2, then deploy.
- [ ] Attach the custom domain if one was chosen and wait for DNS + certificate to be ready.
- [ ] Redeploy if the variable was added after the first build — `NEXT_PUBLIC_*` values are inlined
      at build time.

## 4. Post-deploy verification

- [ ] Every route returns 200 on the production URL:
      `/`, `/work/locate`, `/resume`, `/resume.pdf`,
      `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`; `/about`, `/lab` and
      `/work/motion-lab` return 404.
- [ ] View source on `/` and `/work/locate`: canonical, `og:url`, `og:image` and `twitter:image`
      point at the production origin (not `localhost:3100`).
- [ ] `/sitemap.xml` and `/robots.txt` contain the production origin.
- [ ] `/opengraph-image` renders the 1200×630 card; paste the home URL and `/work/locate` into
      LinkedIn's Post Inspector and GitHub's social preview checker to bust caches after changing
      metadata.
- [ ] **Vercel Analytics:** open the project's Analytics tab and enable Web Analytics if prompts
      appear. The `<Analytics />` component is only mounted when `process.env.VERCEL === "1"`, so
      local builds never request `/_vercel/insights`, and real visits are counted only after
      enabling it in the dashboard.
- [ ] Run Lighthouse (mobile, all four categories) against the production URL three times per
      route, replace the table in section 1 with those production numbers (or add a production
      table alongside the local baseline), and keep only measured values.
- [ ] Repeat the smoke checks on the live site: 360 px mobile menu, skip link, screenshot tabs and
      lightbox, video playback, resume download, Back to homepage button.
- [ ] Open the site on a real phone (iOS Safari and Android Chrome if possible) and confirm the
      layout, tap targets and video controls.

## 5. Sync resume, GitHub profile and LinkedIn

- [ ] Replace every `YOUR-PORTFOLIO-URL` placeholder in
      [`linkedin.md`](linkedin.md) and [`github-profile-README.md`](github-profile-README.md) with
      the live origin (no trailing slash).
- [ ] Publish the GitHub profile README to the `moalfy7/moalfy7` repository.
- [ ] Update LinkedIn: headline, About, Featured links (portfolio, LOCATE case study, resume
      PDF), Experience, Skills. Re-check the checklists at the bottom of `linkedin.md`.
- [ ] Decide whether the portfolio repository itself is pinned next to the LOCATE repos.
- [ ] Keep the "runs locally / source on request" wording for LOCATE until
      `locate-publish-checklist.md` phase 7 passes; then follow its phase 5 to update the
      portfolio, both copy docs and the resume together.

## 6. Open verification items

- [ ] **Manual screen-reader pass:** NVDA on Windows (Chrome and Firefox) and VoiceOver on macOS/iOS
      through `/`, `/work/locate`, `/resume`. Automated audits (Lighthouse/axe) are at 100,
      but they do not replace a real reader. Check in particular: header menu open/close
      announcements, the screenshot tabs and the video chapter list.
- [ ] **Zoom and text spacing:** view `/` and `/work/locate` at 200% zoom and 320 px width to
      confirm no clipped text.
- [ ] **Optional Playwright suite:** the verification scripts used during development live outside
      the repository. If the project grows, move the route/overflow/interaction checks into a
      committed `tests/` folder with a `test:e2e` script so they run in CI.

## 7. Known limits (not blocking launch)

- LOCATE has no public demo or public repository yet; the homepage still notes that status and the
  case study shows real captures instead. See [`locate-publish-checklist.md`](locate-publish-checklist.md).
- Analytics data is empty until the site is on Vercel and Web Analytics is enabled.
- Lighthouse scores above are from `next start` on a local machine; production numbers will differ
  and should be measured, not assumed.
