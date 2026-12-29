# Architecture

How the Movly codebase is organised and how it's meant to grow.

## Platforms

- **Web (now):** Next.js app in `apps/web`.
- **Mobile (later):** Android and iOS apps built with Expo / React Native.

The mobile app is one of the main reasons this is a monorepo: code that both apps need lives in shared packages and is written once.

## Rule: reusable code lives in shared packages

Anything that the web app and a future mobile app could both use belongs in a shared package under `packages/`, not inside an app. For example:

- data types and validation
- domain logic, such as how urgent a sale is or how much time is left
- formatting, such as Rupiah prices and dates
- search filter definitions (types of place, categories, conditions, transport)
- the Convex backend (queries, mutations, schema)
- design token values

Apps (`apps/*`) contain only what is specific to their platform: routing, screens, platform UI components and wiring.

When in doubt, ask: _"Would the mobile app need this too?"_ If yes, put it in a package.

## UI and design tokens

- The web UI is built with **shadcn/ui** (Tailwind CSS). shadcn/ui renders browser elements, so its components **can't be reused in React Native**. The mobile app gets its own components.
- What _is_ shared between platforms are the **design tokens**: colours, fonts, radii and so on.
- Token values live in **one dedicated file of plain CSS variables** (hex colours, rem/px sizes; no web-only functions such as `color-mix()` or `calc()`), separate from component and global styles. The web app's styles import it.
- How the mobile app consumes these tokens (for example via NativeWind, or a TypeScript file generated from the CSS) is decided when the mobile app is started.

## Loading data in the web app

Preload Convex queries on the server wherever possible, so a page's first HTML already contains its data and doesn't flash loading placeholders:

- The page (a Server Component) fetches with `preloadQuery` from `convex/nextjs` and passes the result to client components, which read it with `usePreloadedQuery` and stay live from there. See [Convex: Next.js server rendering](https://docs.convex.dev/client/nextjs/app-router/server-rendering).
- Call `await connection()` from `next/server` first, so the page is rendered per request instead of once at build time.
- Queries whose arguments change on the client (e.g. a moving "now") can't use `usePreloadedQuery` directly; start from the preloaded result and arguments, as `useEndingSoonest` in `apps/web` does.
- Use a plain `useQuery` with a loading state only where preloading isn't possible, e.g. data that depends on client-only state.

## Workspace map

| Workspace                    | Purpose                                                         |
| ---------------------------- | --------------------------------------------------------------- |
| `apps/web`                   | Next.js web app                                                 |
| `packages/backend`           | Convex backend (schema, queries, mutations), shared by all apps |
| `packages/ui`                | Web UI components (shadcn/ui) and web styles                    |
| `packages/domain`            | Domain logic and formatting shared by all apps (no UI)          |
| `packages/eslint-config`     | Shared ESLint configuration                                     |
| `packages/typescript-config` | Shared TypeScript configuration                                 |
| `design/`                    | Exported design screens (not a workspace)                       |
| `docs/`                      | Product and architecture documentation                          |

Add new packages when they're first needed (for example, a package for shared domain logic or design tokens), and update this table.
