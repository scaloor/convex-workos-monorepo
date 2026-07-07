# convex-workos-monorepo

A Bun workspace template for a Convex + WorkOS SaaS monorepo with two TanStack Router web apps and one Expo React Native app.

## Stack

- **Runtime/package manager:** Bun workspaces
- **Task runner:** Turborepo
- **Backend:** Convex in `packages/backend`
- **Auth:** WorkOS AuthKit JWT validation configured in Convex
- **Web apps:** Vite + React + TanStack Router in `apps/web` and `apps/admin`
- **Mobile app:** Expo + React Native in `apps/mobile`
- **Shared UI:** `packages/ui`

## Repo layout

```txt
apps/
  web/       # customer-facing TanStack Router app
  admin/     # admin TanStack Router app
  mobile/    # Expo React Native app
packages/
  backend/   # Convex schema/functions/auth config
  ui/        # shared cross-platform UI primitives
```

## Getting started

```sh
bun install
cp .env.example .env
bun run dev:backend
bun run dev:web
bun run dev:admin
bun run dev:mobile
```

Run checks:

```sh
bun run typecheck
bun run build
```

## WorkOS + Convex notes

`packages/backend/convex/auth.config.ts` configures Convex to trust WorkOS JWTs using `WORKOS_CLIENT_ID`.

For production apps, wire your web/mobile WorkOS session token into `ConvexProviderWithAuth`. The scaffold keeps the UI simple and leaves that token bridge as the first product-specific integration point.
