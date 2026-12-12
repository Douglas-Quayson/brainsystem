# GOMOA WEST STEM QUIZ (GWSQ)

Production-oriented platform foundation for an academic STEM competition ecosystem serving Junior High Schools in Ghana.

## Current milestone

The first implementation milestone contains a premium responsive public homepage and establishes the design system and route structure for the broader GWSQ ecosystem.

## Configuration

Copy `.env.example` to `.env.local` and add only credentials that have been issued and approved. Never commit real secrets.

## Development

```sh
npm install
npm run dev
```

## Database setup

The initial PostgreSQL/Supabase migration is at `supabase/migrations/202612120001_gwsq_foundation.sql`.

1. Create a Supabase project.
2. Open the Supabase SQL editor.
3. Run the migration.
4. Configure `.env.local` using `.env.example`.
5. Replace demonstration registration storage with authenticated Supabase operations before production use.

The current registration journey is an explicitly labelled frontend demonstration; it does not call Supabase or process a real payment.

## Provisional values

Competition dates, fees, team limits, schools, sponsors, awards and contact details are demonstration placeholders until verified by the organising committee.

## Authentication and organisation accounts

1. Run both Supabase migrations, including `202612120002_tenant_accounts.sql`.
2. Enable Google as an authentication provider in Supabase.
3. Add `http://localhost:3000/auth/callback` and the production domain callback URL to Supabase redirect URLs.
4. Assign super-administrator users only by an approved server-side role procedure; never grant platform roles from the browser.
5. Organisation dashboards are isolated by tenant membership. Super administrators receive audit and oversight visibility through platform role helpers.

## Free Supabase connection

1. Create a free project at Supabase.
2. In the SQL Editor, run migrations in order:
   - `202612120001_gwsq_foundation.sql`
   - `202612120002_tenant_accounts.sql`
   - `202612120003_website_settings.sql`
3. Copy the project URL and anonymous key into `.env.local`.
4. Enable Google in Supabase Authentication > Providers.
5. Add `http://localhost:3000/auth/callback` and the production callback URL.
6. Restart Next.js after changing environment variables.

The platform will automatically fall back to clearly labelled demonstration mode until both environment variables are configured.
