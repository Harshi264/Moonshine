# The Little Cozy Moonshine — Storefront & Studio Admin

Next.js 16 (App Router, React 19, Tailwind v4) frontend for the Moonshine shop. All data comes from the NestJS API in `moonshine-backend`; this app has no server code or database of its own.

## Run it

```bash
cp .env.example .env.local
npm install
npm run dev
```

| Variable | Purpose | Local value |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Backend base URL including `/api/v1` | `http://localhost:4000/api/v1` |
| `NEXT_PUBLIC_APP_URL` | Public site URL for metadata and the sitemap | `http://localhost:3000` |

Start the backend first (see `moonshine-backend/README.md`). Its CORS allow-list must include this site's origin.

## Layout

```text
src/
  app/
    (shop)/            storefront routes, wrapped in Navbar, Footer and the shop providers
    admin/login/       admin sign-in
    admin/(console)/   admin pages, wrapped in AdminShell + AdminGuard
  components/
    ui/                design-system primitives (Button, Card, Input, Modal, Table, ...)
    shop/              storefront building blocks (Navbar, ProductCard, ProductGrid, ...)
    admin/             console shell, guard, nav, PageHeader, StatCard
  context/             toasts, store settings, cart, wishlist, customer and admin auth
  hooks/               useQuery, dialog focus trap
  lib/api/             typed API client: client.ts (fetch, envelope, token refresh) + shop, auth, account, admin
  types/api.ts         request and response types matching the backend DTOs
```

## How data flows

- Every call goes through `src/lib/api/*`. `client.ts` unwraps the `{ success, data, meta }` envelope, throws `ApiError` with the backend's `code` and `message`, attaches the right bearer token and refreshes it once when it expires.
- Pages read data with `useQuery(key, loader)`, which returns `{ data, error, loading, reload, setData }`.
- Sessions for customers and admins are kept apart in local storage (`moonshine.customer.session`, `moonshine.admin.session`). Cart and wishlist also live in local storage; prices and stock are always confirmed by the server quote at checkout.
- Customers sign in with a one-time code sent to their email or phone. Admins sign in with email and password; the console hides sections their role can't use.

## Design system

Tokens and primitives follow HypeKyte (`hypekyte-business/DESIGN.md`): warm cream canvas, ink text, coral-pink primary, mint for success, Playfair Display headings and Inter body. Use the token classes from `src/app/globals.css` (`bg-surface`, `text-foreground-muted`, `bg-coral`, ...) and the primitives in `src/components/ui`. No raw hex values in components.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server on :3000 |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
