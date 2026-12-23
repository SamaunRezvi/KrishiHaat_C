![KrishiHaat animated banner: a 3D farm island with a paddy field, mango trees, a harvest basket and a delivery van, beside the four order steps](docs/readme-hero.svg)

<div align="center">

# KrishiHaat Client

[![Live site](https://img.shields.io/badge/Live_site-1F6B43?style=for-the-badge&logo=vercel&logoColor=white)](https://krishihaat-phi.vercel.app)
[![Live API](https://img.shields.io/badge/Live_API-0B2A1C?style=for-the-badge&logo=render&logoColor=white)](https://krishihaat-s.onrender.com/api/health)
[![Server repository](https://img.shields.io/badge/Server_repo-0B2A1C?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SamaunRezvi/KrishiHaat_S)
[![Demo accounts](https://img.shields.io/badge/Demo_accounts-F5B53F?style=for-the-badge&logoColor=0B2A1C)](#demo-accounts)
[![3D tour](https://img.shields.io/badge/3D_tour-F5B53F?style=for-the-badge&logoColor=0B2A1C)](#a-tour-of-the-farm-in-3d)

## Pay for the harvest before it is picked

**VERIFIED FARMER GROUPS** · **PRE-ORDER IN KG** · **SSLCOMMERZ PAYMENTS** · **GEMINI AI HELP** · **BANGLA AND ENGLISH**

[![Next.js, React, TypeScript, Tailwind CSS, MongoDB, Vercel](https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,mongodb,vercel&theme=dark)](https://skillicons.dev)

</div>

Front end for KrishiHaat, a farm-to-home harvest pre-order platform for Bangladesh. Verified farmer groups (operators) post an upcoming harvest, buyers pre-order kilograms and pay online with SSLCommerz, and an admin manages crops, operator verification and platform analytics.

In Bangladesh, mango, lychee, aromatic rice, honey and river fish often pass through three or four middlemen before they reach a city buyer. Pre-orders let the farmer know the demand and get paid before the harvest, and let the buyer get fresh, traceable produce at a fair price.

- Live site: https://krishihaat-phi.vercel.app
- Live API: https://krishihaat-s.onrender.com/api (health check at `/api/health`)
- REST API repository: [KrishiHaat_S](https://github.com/SamaunRezvi/KrishiHaat_S)

## A tour of the farm in 3D

<div align="center">

![A real 3D render of the KrishiHaat farm turning slowly: paddy field, river with a boat, mango trees, farmhouse, harvest basket, delivery van and crates of mango](docs/readme-3d-tour.webp)

</div>

The farm above is a real 3D scene built with Three.js and rendered frame by frame: the golden paddy, the river with its boat, the mango trees, the harvest basket that is also the KrishiHaat mark, and the green van that carries the order to the buyer. The four floating pins stand for the four steps of an order.

## Three roles, one harvest

| Role | What they do |
| :-- | :-- |
| **User (buyer)** | Browses open batches, pre-orders kilograms, pays with SSLCommerz, tracks orders, downloads an invoice, rates a delivered batch and asks the AI assistant |
| **Operator (farmer group)** | Registers with a farm name, waits for admin approval, posts harvest batches, sees the buyer list of each batch and moves a batch from open to dispatched to delivered, or cancels it |
| **Admin** | Manages crops, verifies operators, promotes or removes admins, deletes unused accounts and finished batches, watches all batches, transactions and analytics |

## From harvest to doorstep

```mermaid
sequenceDiagram
    participant Buyer
    participant Client as KrishiHaat site
    participant API as KrishiHaat API
    participant SSL as SSLCommerz
    participant Operator

    Buyer->>Client: Choose a batch and enter the kg
    Client->>API: POST /api/orders (Bearer token)
    API->>API: Check the rules and work out the total
    API->>SSL: Start the payment
    SSL-->>Buyer: Payment page
    Buyer->>SSL: Pay
    SSL->>API: Success callback
    API->>SSL: Validate amount and transaction id
    API->>API: Take the kg off the batch in one atomic update
    API-->>Operator: Notice: new pre-order
    API-->>Client: Redirect to the success page
    Operator->>API: Mark dispatched, then delivered
    API-->>Buyer: Notice at every step
```

```mermaid
stateDiagram-v2
    [*] --> Open: Verified operator posts a batch
    Open --> Dispatched: Harvest is picked
    Open --> Cancelled: Flood or storm, paid orders become Refund Pending
    Dispatched --> Delivered: Buyers receive the order
    Delivered --> [*]
    Cancelled --> [*]
```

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
- No admin sign up exists. An admin can promote an existing buyer account to admin, or remove admin access from another admin, on the Users page.
- Notification bell in the navbar and dashboard: payment, new order, dispatch, delivery, cancellation, review and verification notices. Each notice goes only to the account and role it was meant for.
- Profile dropdown with the role badge, dashboard, profile, account and password, and sign out. Passwords can be changed from the profile page.
- Public pages: home (hero slideshow of real photos, live stats, how it works, featured batches), batches with server side search, category and district filters, sort and 9 per page pagination (filters live in the URL), batch details with a countdown, progress bar and live price summary, about, AI assistant and a custom 404.
- Buyer dashboard: orders with status filter, payment history, invoice download (PDF), rating and review after delivery.
- Operator dashboard: statistics, add and edit batches (with AI description and price help), batch status buttons with confirmation, buyer list per batch.
- Admin dashboard: platform analytics with a revenue chart, crops, users and operator verification, all batches and all transactions.
- Toasts for every action, confirmation modals (shadcn/ui Dialog), loading skeletons, empty states and a responsive layout from small phones to wide screens.
- Bangla and English toggle, dark and light mode. Bangla text uses Noto Serif Bengali and English uses Times New Roman.

## AI features

The browser calls the KrishiHaat API only. The Gemini key stays on the server.

- Harvest Assistant chat that recommends real open batches.
- Write with AI and price suggestion in the Add Batch form.
- Storage and recipe tips on the batch details page.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run seed                 # demo accounts
npm run dev
```

Seed the batches, orders and payments from the server repository afterwards (`npm run seed` there).

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests for validation, formatting and translations |
| `npm run seed` | Create the demo accounts (needs `.env.local`; the admin is created only when `SEED_ADMIN_PASSWORD` is set) |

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
- `docs`: the README banner and the 3D tour

## npm packages

`next`, `react`, `react-dom`, `better-auth`, `mongodb`, `motion`, `sonner`, `lucide-react`, `recharts`, `jspdf`, `jsonwebtoken`, `clsx`, `class-variance-authority`, `tailwind-merge`, `radix-ui`, `tw-animate-css`, `tailwindcss`, `@tailwindcss/postcss`, `typescript`, `eslint`, `tsx`.

The README banner and 3D tour were rendered with `three` outside the app; it is not a dependency of the site.
