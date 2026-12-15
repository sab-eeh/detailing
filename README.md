# Vincent On Point Detailing

Public website, online booking and owner dashboard for Vincent On Point Detailing — mobile auto detailing in Orange County, CA.

- **Demo URL:** https://vincent-on-point-detailing.vercel.app (set in `src/lib/brand.ts` → `siteUrl`)

- **Stack:** TanStack Start (React 19, file-based routing, server functions), Tailwind CSS 4, Supabase (Postgres + Auth), Motion.
- **Hosting:** Vercel (`vercel.json`). Any other host works with a Node server build.

## Run locally

```sh
bun install        # or: npm install
bun run dev        # http://localhost:8080
```

Create `.env` with your Supabase project values:

```sh
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable/anon key>
SUPABASE_URL=https://<project>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<publishable/anon key>
SUPABASE_SERVICE_ROLE_KEY=<service role key>   # server only, never VITE_-prefixed
# Optional: show "Continue with Google" once Google is enabled in Supabase Auth → Providers
VITE_AUTH_GOOGLE=true
```

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `bun run dev`   | Dev server with hot reload        |
| `bun run build` | Production build (Vercel or Node) |
| `bun run test`  | Unit tests (Vitest)               |
| `bun run lint`  | ESLint                            |

## Where things live

| Path                               | Purpose                                          |
| ---------------------------------- | ------------------------------------------------ |
| `src/routes/index.tsx`             | Home page                                        |
| `src/routes/book.tsx`              | Online booking (`components/site/booking`)       |
| `src/routes/auth.tsx`              | Sign in, create account, reset password          |
| `src/routes/account.tsx`           | Signed-in customers without dashboard access     |
| `src/routes/_authenticated/admin*` | Owner dashboard (staff role required)            |
| `src/lib/public.functions.ts`      | Public server functions: catalog, slots, booking |
| `src/lib/brand.ts`                 | Business name, logo, Instagram, location         |
| `drizzle/migrations`               | Database schema and RLS policies                 |

## Accounts and access

Dashboard data is protected by row-level security: only users with the `admin` row in `public.user_roles` can read or change business records. Anyone can create an account, but new accounts land on `/account` until an existing admin grants the role:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where email = 'owner@example.com';
```

For password reset emails, add `https://<your-domain>/reset-password` to Supabase Auth → URL Configuration → Redirect URLs.

## Before taking real customers

- Public booking spans several inserts; add rate limiting / bot protection and a transactional booking function before heavy traffic.
- The dashboard header has demo tools (Run demo, Reset demo) while `BRAND.demoMode` is `true`. Set it to `false` for a live business.
- Booking requests are saved as `requested`; no confirmation email or SMS is sent yet.
