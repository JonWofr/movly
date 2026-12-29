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
| `packages/domain`            | Domain logic shared by all apps    |
| `packages/eslint-config`     | Shared ESLint configuration        |
| `packages/typescript-config` | Shared `tsconfig` bases            |

Code that a future mobile app would also need goes in a shared package; see the [architecture](docs/architecture.md).

## Setup

Prerequisites: Node.js 24 (see `.nvmrc`) and pnpm 11 (via [Corepack](https://nodejs.org/api/corepack.html) or a standalone install). You don't need a Convex account.

1. Install dependencies:

   ```bash
   nvm use
   pnpm install
   ```

2. Set up a local Convex backend. Choose **Start without an account** when asked. This writes the deployment to `packages/backend/.env.local`, pushes the schema and adds the [sample data](#sample-data):

   ```bash
   pnpm --filter @repo/backend run setup
   ```

   If you're logged in to the Convex CLI, log out first with `pnpm --filter @repo/backend exec convex logout`. Without a login or a deploy key, you can't deploy to the hosted environments by accident; Vercel does that. The login applies to your whole machine, not just this project.

3. Point the web app at the local backend. This copies the `CONVEX_URL` from step 2 to `apps/web/.env.local` as `NEXT_PUBLIC_CONVEX_URL`, replacing the file:

   ```bash
   sed 's/^CONVEX_URL=/NEXT_PUBLIC_CONVEX_URL=/; /^NEXT_PUBLIC_/!d' packages/backend/.env.local > apps/web/.env.local
   ```

   The port can differ between machines. If the web app can't reach the backend, check that both files contain the same URL.

4. Start everything:

   ```bash
   pnpm dev
   ```

   The web app runs on [http://localhost:3000](http://localhost:3000); `convex dev` runs the local backend, watches `packages/backend/convex` and pushes changes to it. The backend only runs while `convex dev` is running; its data is kept in `packages/backend/.convex`. If a schema change no longer matches your local data, clear the affected tables in the dashboard.

   To see the local data, open the dashboard while `pnpm dev` is running:

   ```bash
   pnpm --filter @repo/backend exec convex dashboard
   ```

## Sample data

The sample data has 14 garage sales with all their items, defined in `packages/backend/convex/model/sampleSales.ts`. The first eight are the ones on the landing page design; the others end later, so there are upcoming sales for about two weeks after seeding.

- **Reseed by hand:** once the sample sales have ended, or to reset them, run this while `pnpm dev` is running. It restarts all countdowns from now, updates the existing sales instead of adding copies and replaces their items, so you can run it any number of times:

  ```bash
  pnpm --filter @repo/backend run sample-data
  ```

- **Hosted deployments:** a preview deployment gets the sample data when it's created (see [Build command](#build-command)). The development and production deployments don't get it automatically. To add or reset it there, or on an older preview, run the internal function `sampleData:refresh` from the deployment's Convex dashboard (**Functions**).

## Scripts

Run from the repository root; Turborepo runs them in every workspace that defines them.

| Script              | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `pnpm dev`          | Starts the Next.js dev server and `convex dev`     |
| `pnpm build`        | Builds the web app                                 |
| `pnpm lint`         | Lints all workspaces (no warnings allowed)         |
| `pnpm check-types`  | Type-checks all workspaces                         |
| `pnpm format`       | Formats all files with Prettier                    |
| `pnpm format:check` | Lists files that aren't formatted, changes nothing |

To run a script in one workspace only, use a filter, e.g. `pnpm --filter web dev`.

### Formatting

Prettier's settings live in `.prettierrc.json` (Prettier's defaults, with single quotes), so `pnpm format`, `prettier <file>` and format-on-save in your editor all give the same result without extra flags. Generated files, `design/` and build output are listed in `.prettierignore` and never reformatted. Run `pnpm format` before you commit; `pnpm format:check` shows what would change.

## Deployment

Vercel builds every pull request, `develop` and `main`, and deploys the web app and the Convex backend together.

| Where          | Vercel environment | Convex deployment                                                     |
| -------------- | ------------------ | --------------------------------------------------------------------- |
| `main`         | Production         | Production                                                            |
| `develop`      | Preview            | Development (hosted)                                                  |
| Feature branch | Preview            | Preview deployment per branch; temporary, starts with the sample data |
| Your machine   | none               | Local, see [Setup](#setup)                                            |

### Build command

The build command is set in the Vercel dashboard (**Project Settings → Build & Development Settings**), not in the repository. The project's root directory is `apps/web`. If you change the command there, update it here too:

```bash
pnpm -w exec turbo run lint check-types && pnpm --filter @repo/backend exec convex deploy --cmd-url-env-var-name NEXT_PUBLIC_CONVEX_URL --preview-run sampleData:refresh --cmd 'pnpm -w run build --filter=web'
```

1. Lint and type-check run in all workspaces.
2. `convex deploy` builds the web app with the URL of the target Convex deployment.
3. If the build succeeds, it pushes the schema and functions to that deployment.
4. On a branch's first build, when its preview deployment is new, it adds the [sample data](#sample-data).
5. Vercel publishes the web app.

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
