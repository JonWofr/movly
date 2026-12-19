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

## Data model

The Convex schema is in `packages/backend/convex/schema.ts`. The allowed values of each field, and helpers for the values that are calculated, are in `packages/backend/convex/model/garageSales.ts`, so apps can build filters and labels from the same lists.

### Garage sale (`garageSales`)

| Field            | Type                                                                     | Notes                                                     |
| ---------------- | ------------------------------------------------------------------------ | --------------------------------------------------------- |
| `title`          | string                                                                   |                                                           |
| `area`           | string                                                                   | Short area name, e.g. "Jimbaran"                          |
| `endsAt`         | timestamp (ms)                                                           | When the sale ends                                        |
| `wholeSalePrice` | number                                                                   | Price for all _available_ items together, in whole Rupiah |
| `placeType`      | `homestay` \| `guesthouse` \| `villa` \| `apartment` \| `house` \| `kos` |                                                           |
| `placeSize`      | string                                                                   | e.g. "Studio", "1 bedroom", "3 bedrooms", "1 room"        |
| `moveType`       | `leaving_bali` \| `moving_within_bali`                                   |                                                           |
| `moveOutDate`    | string `YYYY-MM-DD`                                                      | Calendar date in Bali; separate from `endsAt`             |
| `sampleKey`      | string, optional                                                         | Only on sample sales, see the README                      |

### Item (`items`)

Every item belongs to one garage sale.

| Field          | Type                                                                                                                   | Notes                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `garageSaleId` | ID of a garage sale                                                                                                    |                                                  |
| `name`         | string                                                                                                                 |                                                  |
| `price`        | number                                                                                                                 | Whole Rupiah                                     |
| `category`     | `furniture` \| `electronics` \| `home_appliances` \| `kitchen` \| `household` \| `sports` \| `other`                   | The landing page's category list                 |
| `condition`    | `new` \| `like_new` \| `good` \| `fair`                                                                                |                                                  |
| `transport`    | `scooter` \| `car` \| `pickup_truck`                                                                                   | The smallest vehicle the item fits on            |
| `itemType`     | `desk` \| `chair` \| `monitor` \| `sofa` \| `table` \| `bed` \| `shelf` \| `lamp` \| `plant` \| `fan` \| `fridge` \| … | Picks the placeholder picture until photos exist |
| `status`       | `available` \| `reserved` \| `sold`                                                                                    |                                                  |

### Calculated, not stored

These are derived from the fields above whenever they're needed, so they can't get out of date:

- **Item count:** all items of a sale, including sold ones.
- **Items sold:** items with status `sold`.
- **Savings:** how much less the whole-sale price is than the available items bought one by one, in whole percent (`savingsPercent`). Reserved and sold items don't count.
- **Time left:** `endsAt` minus now (`timeLeft`).

## Workspace map

| Workspace                    | Purpose                                                         |
| ---------------------------- | --------------------------------------------------------------- |
| `apps/web`                   | Next.js web app                                                 |
| `packages/backend`           | Convex backend (schema, queries, mutations), shared by all apps |
| `packages/ui`                | Web UI components (shadcn/ui) and web styles                    |
| `packages/eslint-config`     | Shared ESLint configuration                                     |
| `packages/typescript-config` | Shared TypeScript configuration                                 |
| `design/`                    | Exported design screens (not a workspace)                       |
| `docs/`                      | Product and architecture documentation                          |

Add new packages when they're first needed (for example, a package for shared domain logic or design tokens), and update this table.
