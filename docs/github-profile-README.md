# GitHub profile README copy

The block below is written for the public profile repository `moalfy7/moalfy7` (`README.md` on the
default branch). Paste it only after this portfolio is deployed: replace every
`YOUR-PORTFOLIO-URL` with the live Vercel URL (no trailing slash). Nothing else references a
project that is not available yet — LOCATE is described as local-first with source access on
request, matching the portfolio.

After LOCATE is published (see [`locate-publish-checklist.md`](locate-publish-checklist.md)),
update the LOCATE status lines with the live demo and repository links, and pin these three
repositories on the profile:

1. LOCATE — frontend (Next.js 16)
2. LOCATE — backend (FastAPI + PostgreSQL)
3. `portfolio` — this site

---

````markdown
# Mohanad Alfy

**Full-stack engineer focused on frontend** — I build fast, accessible commerce interfaces, and the APIs and databases behind them.

Based in Cairo, Egypt. Currently building **LOCATE**, a multi-brand fashion marketplace, and open to frontend / full-stack roles and contract work.

## Flagship project: LOCATE

A multi-brand fashion marketplace for Egypt with three role-based portals in one Next.js 16 app and a FastAPI + PostgreSQL API underneath.

- **Storefront:** catalog search, filters and load-more, variant-level stock, cart and wishlist, cash-on-delivery checkout, order history, English/Arabic with RTL switching.
- **Brand dashboard:** product CRUD with variants and media, Shopify CSV import, order fulfilment, sales analytics and CSV export.
- **Admin console:** brand and product moderation, user management, categories and requests, activity logs.
- **Backend:** 63 REST route handlers across 7 routers, a 15-table PostgreSQL schema, Clerk RS256 JWT verification with cached JWKS and server-side admin allowlisting, guarded stock updates that prevent overselling, and SQL analytics using `date_trunc` and window functions.

Status: the production-style build runs locally with seeded demo data. It is not publicly deployed yet — the case study (real screenshots and an 85-second walkthrough) is on my portfolio, and source access is available on request.

Case study → [YOUR-PORTFOLIO-URL/work/locate](https://YOUR-PORTFOLIO-URL/work/locate)

## Stack I reach for

TypeScript · React · Next.js (App Router) · Tailwind CSS · TanStack Query · Python · FastAPI · SQLAlchemy · PostgreSQL · Clerk

## Portfolio

[YOUR-PORTFOLIO-URL](https://YOUR-PORTFOLIO-URL) — case study and resume.

## Contact

- Email: [mohanadelalfy@gmail.com](mailto:mohanadelalfy@gmail.com)
- LinkedIn: [mohanad-alfy-949157325](https://www.linkedin.com/in/mohanad-alfy-949157325/)
````

---

## Notes before publishing the profile repo

- The profile repo must be **public** and named exactly `moalfy7` to render on the profile.
- Create the repository first, push the README, then pin the three repositories.
- While LOCATE is still private there is nothing else to pin — pin `portfolio` and the two LOCATE
  repos only once they are published, so no pinned link is a 404.
- The copy makes no claims about commit streaks, contributions or activity; keep it that way.
