# SAM'DEPOT PAIDHA

Multi-branch drinks depot management dashboard for Paidha, Uganda. Built with Next.js App Router, TypeScript, Tailwind CSS, Supabase, and Recharts.

## Current project status

This repository includes Supabase email/password sign-in, profile-based session gating, role-filtered navigation, live branch and inventory reads, owner branch creation, and a basic cash POS screen. Apply both migrations in timestamp order. The role-access migration additionally scopes branch rows, cashier sales and activities, blocks outside users from depot data, and withholds drink buying cost from authenticated table reads (owner/manager costs are available through the guarded `drink_costs` view). The POS calls an atomic database transaction for stock validation, receipt allocation, debt/empty-crate accounting, and audit logging. Dashboard sales KPIs/charts and recent activity remain sample presentation data. Staff account provisioning, complete drink CRUD, outside activity submission, deliveries, reports/exports, and end-to-end operational verification remain incomplete. Do not use it to run real depot operations until those workflows are implemented and reviewed.

The schema provides the requested core entities, role scaffolding, branch scoping helpers, generated balances, append-only activity tables, indexes, photo storage bucket, and atomic POS RPC. Security policies should be reviewed and exercised against a real Supabase project before production use. Branch/outside passwords must be managed through Supabase Auth; the legacy hash columns exist for migration compatibility and should not store plaintext passwords.

## Local setup

Requirements: Node.js 20+, npm, and a Supabase project.

1. Copy `.env.example` to `.env.local` and set the Supabase project URL and anon key.
2. Install dependencies with `npm install`.
3. In Supabase SQL Editor, apply `supabase/migrations/202611220001_initial_schema.sql`, followed by `supabase/migrations/202611220002_role_access.sql`.
4. Create the first owner in Supabase Auth. Insert a matching `public.profiles` row with `role='owner'`; create staff Auth users and matching `profiles`/`branch_staff` rows with role and branch assignments. Use a secure administrative procedure and never expose the service role key in the browser.
5. Run `npm run dev` and open `http://localhost:3000`.

## Production deployment

- Push the repository to a private or public Git provider and import it into Vercel.
- Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` to Vercel environment variables.
- Apply migrations through Supabase CLI/CI after reviewing them. Configure Auth URL allowlists, email/password policies, MFA for owners, backups, and project-region settings.
- Add server-side Supabase clients and middleware before enabling sign-in. Add Edge Functions or server actions for privileged operations, receipt sequence allocation, atomic stock decrement, branch credentials, and audit logging. Never ship the service role key to the client.
- Configure custom domain, HTTPS, monitoring, retention, and restore tests. Vercel/Supabase credentials and domain ownership are required for an actual deployment.

## Architecture

- `src/app/page.tsx`: responsive dashboard, live branch and inventory reads, branch creation, and basic cash POS.
- `src/app/login/page.tsx`, `middleware.ts`: Supabase sign-in and session gating.
- `src/lib/supabase.ts`: browser Supabase client.
- `src/app/globals.css`: locked visual palette and shared styles.
- `supabase/migrations/`: Postgres types, tables, indexes, RLS and Storage policies, and atomic `complete_sale` function.
- `.env.example`: public client configuration names only.

## Brand

SAM'DEPOT PAIDHA · Paidha Town, Paidha, Zombo District, Uganda  
Original Drinks at Best Prices in Paidha - Pay on Delivery  
WhatsApp: +256 766 337 253 / +256 745 413 098 · etechsolutionsugltd@gmail.com

© 2026 SAM'DEPOT PAIDHA - Paidha | Developed by E-Tech Solution Company
