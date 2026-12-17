# Movly

Movly (working title) is a marketplace for people moving out of or within Bali. Sellers put everything they own on one garage-sale page with their move-out date; buyers who are moving in find it, meet the seller, pay directly and take things home. See the [product vision](docs/product/vision.md), the [features](docs/product/features.md) and the [architecture](docs/architecture.md).

## Stack

- [Turborepo](https://turborepo.com) monorepo with [pnpm](https://pnpm.io) workspaces
- [Next.js](https://nextjs.org) (App Router) with React and TypeScript in `apps/web`
- [Tailwind CSS](https://tailwindcss.com); [shadcn/ui](https://ui.shadcn.com) for UI components
- [Convex](https://convex.dev) as the backend (database, queries, mutations) in `packages/backend`
- [Vercel](https://vercel.com) for preview and production deployments

| Workspace                    | Purpose                            |
| ---------------------------- | ---------------------------------- |
| `apps/web`                   | Next.js web app                    |
| `packages/backend`           | Convex backend, shared by all apps |
| `packages/ui`                | Web UI components and styles       |
| `packages/eslint-config`     | Shared ESLint configuration        |
| `packages/typescript-config` | Shared `tsconfig` bases            |

Code that a future mobile app would also need goes in a shared package; see the [architecture](docs/architecture.md).

## Setup

Prerequisites: Node.js 24 (see `.nvmrc`) and pnpm 11 (via [Corepack](https://nodejs.org/api/corepack.html) or a standalone install), plus a [Convex](https://convex.dev) account.

1. Install dependencies:

   ```bash
   nvm use
   pnpm install
   ```

2. Create or link a Convex dev deployment. This logs you in, writes `CONVEX_DEPLOYMENT` and `CONVEX_URL` to `packages/backend/.env.local` and pushes the schema:

   ```bash
   pnpm --filter @repo/backend setup
   ```

3. Point the web app at that deployment by creating `apps/web/.env.local` with the `CONVEX_URL` value from step 2:

   ```bash
   NEXT_PUBLIC_CONVEX_URL=https://<your-deployment>.convex.cloud
   ```

4. Start everything:

   ```bash
   pnpm dev
   ```

   The web app runs on [http://localhost:3000](http://localhost:3000); `convex dev` watches `packages/backend/convex` and pushes changes to your dev deployment.

## Scripts

Run from the repository root; Turborepo runs them in every workspace that defines them.

| Script             | What it does                                     |
| ------------------ | ------------------------------------------------ |
| `pnpm dev`         | Starts the Next.js dev server and `convex dev`   |
| `pnpm build`       | Builds the web app                               |
| `pnpm lint`        | Lints all workspaces (no warnings allowed)       |
| `pnpm check-types` | Type-checks all workspaces                       |
| `pnpm format`      | Formats `ts`, `tsx` and `md` files with Prettier |

To run a script in one workspace only, use a filter, e.g. `pnpm --filter web dev`.

## Deployment

Vercel builds every pull request, `develop` and `main`, and deploys the web app and the Convex backend together.

| Branch         | Vercel environment | Purpose                          |
| -------------- | ------------------ | -------------------------------- |
| `main`         | Production         | The live app                     |
| `develop`      | Preview            | Latest merged state              |
| Feature branch | Preview            | Preview URL for the pull request |

### Build command

The build command is set in the Vercel dashboard (**Project Settings → Build & Development Settings**), not in the repository. The project's root directory is `apps/web`. If you change the command there, update it here too:

```bash
pnpm -w exec turbo run lint check-types && pnpm --filter @repo/backend exec convex deploy --cmd-url-env-var-name NEXT_PUBLIC_CONVEX_URL --cmd 'pnpm -w run build --filter=web'
```

1. Lint and type-check run in all workspaces.
2. `convex deploy` builds the web app with the URL of the target Convex deployment.
3. If the build succeeds, it pushes the schema and functions to that deployment.
4. Vercel publishes the web app.

If a step fails, the following steps don't run and the `Vercel` check fails. The check is required for merging into `develop` and `main`.

### Environment variables

- `CONVEX_DEPLOY_KEY` is the only Convex variable needed in Vercel. It decides which Convex deployment a build deploys to, so each environment has its own key. Keys are created in the Convex dashboard and never committed.
- `NEXT_PUBLIC_CONVEX_URL` is set by `convex deploy` during the build and becomes part of the built app. Don't set it in Vercel, and don't promote a preview to production without rebuilding: it would keep using the preview's backend.
- Variables used by Convex functions are set in the Convex dashboard, per deployment.

### Schema changes

- Convex rejects a push if existing documents don't match the new schema. For breaking changes, add the new field as optional, migrate the existing documents, then make it required or remove the old field in a later release.
- The web app is built before the new functions are pushed, so a page can't call a new query while it's being prerendered.
- The backend goes live shortly before the web app, so functions must stay compatible with the previous version of the app.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how work is planned and delivered, including the Definition of Done.
