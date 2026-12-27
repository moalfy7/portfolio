# LOCATE publish checklist

The portfolio currently describes LOCATE as **running locally, not publicly deployed**, with source
shared on request. That is true today. This checklist is the path from that state to a public demo
and public repositories — in the order that keeps secrets and claims safe.

Do the phases in order. Do not update the portfolio to say “live demo” until phase 7 passes.

---

## Phase 0 — Decide the deployment shape

- [ ] Frontend hosting: **Vercel** (Next.js 16 project, root = the frontend repo).
- [ ] Backend hosting: a Python host that runs Uvicorn workers (Render / Railway / Fly.io or
      similar). Pick one region close to the database.
- [ ] PostgreSQL: a managed instance (Neon / Supabase / Railway). Note the connection string and
      whether SSL is required — `psycopg2-binary` is already the driver.
- [ ] Auth: a **separate Clerk instance for the demo** (test instance is acceptable for a demo,
      production instance preferred). Do not reuse the local development instance's keys.
- [ ] Demo policy: decide whether the admin demo account is **read-only** or points at a
      **separate demo database** that is periodically reset from the seed script.

## Phase 1 — Security before anything becomes public

- [ ] Rotate Clerk keys for the local instance too if it was ever shared; create fresh keys for
      the demo instance. Update local `.env.local` / `.env`.
- [ ] Confirm `.env`, `.env.local` and any `.env.*` (other than `.env.example`) are ignored in
      **both** LOCATE repositories.
- [ ] Scan history for committed secrets before pushing: for example
      `git log --all -p -- .env .env.local` and a secret scanner such as `gitleaks detect`.
      If anything is found, rotate the keys, purge history (git filter-repo / BFG) and re-check.
- [ ] Check tracked files: `git ls-files | Select-String env` should show only `.env.example`.
- [ ] Add a `.env.example` to the **frontend** repo if it still lacks one (the standard Clerk keys
      plus optional `BACKEND_URL`). Never commit values.
- [ ] Confirm no screenshots, videos, READMEs or seed data contain keys, dashboard screens, real
      customer data or personal data.
- [ ] Treat the local demo emails/passwords as disposable. Create new credentials for the public
      demo and keep them out of git.
- [ ] Backend env reviewed: `ADMIN_EMAILS` contains only the demo admin, `CORS_ORIGINS` lists only
      the deployed frontend origin (and localhost only if needed), `RATE_LIMIT_PER_MINUTE` and
      `SHIPPING_FEE` set deliberately.

## Phase 2 — Database and backend

- [ ] Provision PostgreSQL; create the database and a dedicated user.
- [ ] Set backend environment variables on the host:

  | Variable | Value |
  | --- | --- |
  | `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_HOST` / `POSTGRES_PORT` / `POSTGRES_DB` | Managed database credentials |
  | `CLERK_DOMAIN` | Demo Clerk instance domain (JWKS source) |
  | `CORS_ORIGINS` | `https://<project>.vercel.app` |
  | `ADMIN_EMAILS` | Demo admin email(s) only |
  | `RATE_LIMIT_PER_MINUTE` | Chosen limit (e.g. 300) |
  | `SHIPPING_FEE` | Chosen flat COD fee in EGP |

- [ ] Start the API with Uvicorn workers (for example `uvicorn src.app.main:app --host 0.0.0.0
      --port $PORT`). The startup `lifespan` applies schema creation, idempotent upgrades, index
      creation, FK repair and SKU backfills.
- [ ] Confirm the service is reachable over HTTPS and `/docs` loads (or disable docs in a demo if
      you prefer — decide and note it).
- [ ] Known limits to plan around, not bugs to hide:
  - Rate limiting is **in-memory per process** — it resets on restart and is not shared across
    replicas or instances.
  - Product images are stored as **base64 data URLs** in the database (Pexels photos from the
    seed, uploads from brands). Expect a larger database and heavier responses than object storage.
  - Migrations run at startup instead of Alembic; a slow migration delays every worker start.
- [ ] Run the seed script once the demo users exist (phase 4). Use a host-mounted or one-off shell
      with `LOCATE_BACKEND_DIR` pointing at the deployed backend checkout (or a local clone
      configured with the production `POSTGRES_*` values).

## Phase 3 — Frontend on Vercel

- [ ] Import the frontend repo into Vercel (framework preset: Next.js; no output override needed).
- [ ] Set environment variables in Vercel:

  | Variable | Value |
  | --- | --- |
  | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Demo Clerk publishable key |
  | `CLERK_SECRET_KEY` | Demo Clerk secret key |
  | `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/sign-in` |
  | `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | `/sign-up` |
  | `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` | `/` |
  | `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL` | `/` |
  | `BACKEND_URL` | `https://<backend-host>` |

- [ ] Deploy and confirm `https://<project>.vercel.app/api/<public-endpoint>` reaches FastAPI
      through the `/api/*` rewrite (the browser stays same-origin, so CORS is not involved).
- [ ] Confirm `next/image` can load product and banner images from the backend host (the remote
      pattern is derived from `BACKEND_URL` in `next.config.ts`).
- [ ] Link the Vercel project to the portfolio's analytics if desired; LOCATE does not need its own
      analytics for the demo.

## Phase 4 — Demo accounts and data

- [ ] In the demo Clerk instance create real users:

  | Role | Suggested email | Notes |
  | --- | --- | --- |
  | Customer | `shopper.demo@…` | Full storefront access |
  | Brand | `atlas.demo@…` | Approved brand (Atlas Studio) |
  | Admin | `admin.demo@…` | Must match `ADMIN_EMAILS`; prefer read-only or a resettable demo DB |

- [ ] Sign in once as each account against the deployed app so the API creates the user, brand
      profile and `/me` sync; complete brand onboarding if needed.
- [ ] Run `seed_locate_data.py` against the demo database (see
      [`locate/demo-runbook.md`](locate/demo-runbook.md) for prerequisites). The script's demo
      emails currently use `+clerk_test@example.com` — either create exactly those users in a
      Clerk test instance or adjust the email map in the script for the demo accounts.
- [ ] Verify the seeded volume matches what the portfolio says (the capture build: 4 approved
      brands, 24 products, 179 variants, 20 orders, 1 pending brand).
- [ ] Decide how the demo is reset (scheduled re-seed, manual run, or wiping non-seeded activity).
- [ ] Restrict the admin demo account: read-only enforcement or a separate demo database. Do not
      hand out an admin account that can destroy a shared database without a reset path.

## Phase 5 — Portfolio copy, links and media

- [ ] Update `app/work/locate/page.tsx` and `content/work/locate.mdx`:
  - [ ] Overview section in `app/work/locate/page.tsx`: add the live demo link, demo accounts and
        any reset schedule (there is no status callout to replace).
  - [ ] `#tour` intro in `content/work/locate.mdx`: if screenshots or video are re-captured after
        deployment, update the text and media files.
  - [ ] `#how-it-works` / `#stack`: add the live links, demo credentials, and only **measured**
        Lighthouse results for `/` and the deployed storefront.
- [ ] Update the LOCATE sidebar CTA links and metadata in `app/work/locate/page.tsx` if needed
      (live demo / GitHub links).
- [ ] Update the homepage (`app/page.tsx`): flagship card CTAs and status, project links to the
      public repos (if they are public), and the proof strip if anything changed.
- [ ] Update the `LOCATE` result section in `docs/linkedin.md` and `docs/github-profile-README.md`,
      and the resume bullets if the deployment adds a URL or changes facts. Regenerate
      `public/resume.pdf` afterwards.
- [ ] If the public demo requires demo credentials, display them in the case study (for example
      near `#how-it-works`) — never in the page metadata.
- [ ] Only after this phase is true: remove the “pending deployment” wording from the portfolio
      and the footer “Source on request” notes.

## Phase 6 — Public repositories

- [ ] Add a `LICENSE` to both repos (or keep them private with a clear “source on request” note —
      decide, don't leave it ambiguous).
- [ ] Frontend README: overview, screenshots, architecture, local setup (including the Clerk env
      keys), demo link, link to the backend repo and the portfolio case study.
- [ ] Backend README: API overview, data model, auth/RBAC explanation, env table, how to run,
      seed instructions (link to the portfolio's runbook or mirror it), link to the frontend repo.
- [ ] Add repository description and topics (for example `nextjs`, `fastapi`, `postgresql`,
      `typescript`, `e-commerce`, `clerk`).
- [ ] Push both repos and confirm the default branches do not include `.env*` files or history
      containing secrets.
- [ ] Pin the three repos on the GitHub profile: LOCATE frontend, LOCATE backend, portfolio.
- [ ] Replace any “source on request” copy in the portfolio with the repo links.

## Phase 7 — Verification before announcing

- [ ] Sign in as each of the three demo accounts on the deployed app (not just locally) and
      complete the main flow for each:
  - [ ] Customer: browse → filter/search → product variants → add to cart → cart drawer → checkout
        with a saved address → order appears in order history → cancel a pending line/order.
  - [ ] Brand: KPI overview loads → products list → edit variant/stock → analytics charts for
        7/30/90 days → CSV export.
  - [ ] Admin: brand approval/rejection on the pending brand → activity log entry appears.
- [ ] Switch EN ↔ AR and confirm the layout flips RTL and persists.
- [ ] Confirm the admin demo account is read-only or isolated as decided in phase 0.
- [ ] Confirm 429 responses include `Retry-After` when the rate limit is hit (only if tested).
- [ ] If the UI changed since capture: re-capture the affected screenshots in `public/screenshots/`
      and re-record the walkthrough, then update the chapter timings and `length` prop in
      `content/work/locate.mdx`.
- [ ] Run Lighthouse against the deployed storefront and record only measured scores.
- [ ] Check every link on `/`, `/work/locate`, `/resume` once more (live demo, repos, credentials).
- [ ] Publish the portfolio change and re-check Open Graph previews for LinkedIn/GitHub.

## If deployment is blocked

Keeping the current state is a valid outcome: LOCATE stays described as local-first, with the real
screenshots, the 85-second walkthrough and source access on request. Do **not** add dead demo or
repository links, placeholder credentials, or “live” claims to fill the gap. Revisit this checklist
when hosting and Clerk access are available.
