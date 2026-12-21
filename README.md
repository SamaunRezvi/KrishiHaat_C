# KrishiHaat client

Next.js (App Router) front end for KrishiHaat. It talks to the Express API in `../server` and hosts BetterAuth (login, register, Google login) with the MongoDB adapter.

## Scripts

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run seed` | Create the demo accounts (needs `.env.local`) |

## Environment

Copy `.env.example` to `.env.local` and fill in the values. Server-only values (MongoDB, BetterAuth secret, JWT secret, Google keys) never reach the browser. Only `NEXT_PUBLIC_*` values do.

## How the API token works

After login the browser asks the local `/api/token` route for a one hour JWT that contains only the user's email. `src/lib/api.ts` caches it and sends it as `Authorization: Bearer <token>`. The Express API checks the token and then reads the role from the database, so a role is never trusted from the client.

## Folders

- `src/app/(public)`: pages with the navbar and footer
- `src/app/dashboard`: role based dashboards with the sidebar layout
- `src/components`: shared UI, dashboard pieces and home sections
- `src/lib`: API client, auth setup, types and helpers
- `src/i18n`: English and Bangla text for the main public pages
