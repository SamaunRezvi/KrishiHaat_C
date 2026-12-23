# KrishiHaat Client

Front end for KrishiHaat, a farm-to-home harvest pre-order platform for Bangladesh. Verified farmer groups (operators) post an upcoming harvest, buyers pre-order kilograms and pay online with SSLCommerz, and an admin manages crops, operator verification and platform analytics.

In Bangladesh, mango, lychee, aromatic rice, honey and river fish often pass through three or four middlemen before they reach a city buyer. Pre-orders let the farmer know the demand and get paid before the harvest, and let the buyer get fresh, traceable produce at a fair price.

The REST API lives in the companion repository, [KrishiHaat_S](https://github.com/SamaunRezvi/KrishiHaat_S).

- Live site: https://krishihaat-phi.vercel.app
- Live API: https://krishihaat-s.onrender.com/api (health check at `/api/health`)

## Demo accounts

Created by `npm run seed` in this repository. Testing only.

| Role | Email | Password |
| :-- | :-- | :-- |
| Operator (verified) | karim@krishihaat.com | Karim@123 |
| Operator (verified) | rahima@krishihaat.com | Rahima@123 |
| Operator (not verified) | matin@krishihaat.com | Matin@123 |
| User (buyer) | buyer@krishihaat.com | Buyer@123 |
| User (buyer) | buyer2@krishihaat.com | Buyer@123 |

The admin login is not listed here because an admin has full control of the platform. It is shared privately with reviewers.

Pay with the SSLCommerz sandbox test cards or mobile banking test numbers.

## Key features

- Three roles (User, Operator, Admin) with role based dashboards. Private routes are guarded by `src/proxy.ts` and again on the server, and a reload keeps a logged-in user on the same page.
- BetterAuth with the MongoDB adapter: email and password login plus Google login. Google sign in always creates a buyer (User) account. Farmer groups register as operators with the form and can post batches only after an admin approves them.
- No admin sign up exists. An admin can promote an existing buyer account to admin from the Users page.
- Notification bell in the navbar and dashboard: payment, new order, dispatch, delivery, cancellation, review and verification notices. Each notice goes only to the account and role it was meant for.
- Public pages: home (hero, live stats, how it works, featured batches), batches with server side search, category and district filters, sort and 9 per page pagination (filters live in the URL), batch details with a countdown, progress bar and live price summary, about, AI assistant and a custom 404.
- Buyer dashboard: orders with status filter, payment history, invoice download (PDF), rating and review after delivery.
- Operator dashboard: statistics, add and edit batches (with AI description and price help), batch status buttons with confirmation, buyer list per batch.
- Admin dashboard: platform analytics with a revenue chart, crops, users and operator verification, all batches and all transactions.
- Toasts for every action, confirmation modals (shadcn/ui Dialog), loading skeletons, empty states and a responsive layout.
- Bangla and English toggle, dark and light mode.

## AI features

The browser calls the KrishiHaat API only. The Gemini key stays on the server.

- Harvest Assistant chat that recommends real open batches.
- Write with AI and price suggestion in the Add Batch form.
- Storage and recipe tips on the batch details page.

## Scripts

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests for validation, formatting and translations |
| `npm run seed` | Create the demo accounts (needs `.env.local`; the admin is created only when `SEED_ADMIN_PASSWORD` is set) |

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run seed                 # demo accounts
npm run dev
```

Seed the batches, orders and payments from the server repository afterwards (`npm run seed` there).

## Environment variables

See `.env.example`. Server-only values (MongoDB, BetterAuth secret, JWT secret, Google keys) never reach the browser; only `NEXT_PUBLIC_*` values do. `JWT_SECRET` must match the server's.

## How the API token works

After login the browser asks the local `/api/token` route for a one hour JWT that holds only the user's email. `src/lib/api.ts` caches it and sends it as `Authorization: Bearer <token>`. The server verifies it and reads the role from the database, so a role is never trusted from the client.

## Deploying on Vercel

Import the repository as a Next.js project and set the variables from `.env.example`:

- `NEXT_PUBLIC_API_URL`: the deployed server URL plus `/api`.
- `NEXT_PUBLIC_APP_URL` and `BETTER_AUTH_URL`: this site's URL.
- `TRUSTED_ORIGINS`: this site's URL (BetterAuth trusted origins).
- `MONGODB_URI`, `BETTER_AUTH_SECRET`, `JWT_SECRET`, and the Google and ImgBB keys.

Add this site's URL to `CLIENT_URL` on the server too, so CORS allows it.

## Folders

- `src/app/(public)`: pages with the navbar and footer
- `src/app/dashboard`: role based dashboards with the sidebar layout
- `src/components`: shared UI, dashboard pieces and home sections
- `src/lib`: API client, auth setup, types and helpers
- `src/i18n`: English and Bangla text

## npm packages

`next`, `react`, `react-dom`, `better-auth`, `mongodb`, `motion`, `sonner`, `lucide-react`, `recharts`, `jspdf`, `jsonwebtoken`, `clsx`, `class-variance-authority`, `tailwind-merge`, `radix-ui`, `tw-animate-css`, `tailwindcss`, `@tailwindcss/postcss`, `typescript`, `eslint`, `tsx`.
