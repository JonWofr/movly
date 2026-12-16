# Movly

## Product context

Movly (working title) is a marketplace for people moving out of or within Bali to sell their household as one **garage sale**, and for people moving in to furnish their new place from those sales. Second-hand goods only.

- Product vision and scope: [docs/product/vision.md](docs/product/vision.md)
- Features, fast actions and personas: [docs/product/features.md](docs/product/features.md)

Sources of truth, in order:

1. **Design** (`design/`) is the primary source for what the product looks like and how it behaves.
2. **Product docs** (`docs/product/`) are the fallback where the design doesn't say anything.

If they conflict, the design wins, unless a later decision recorded in a GitHub issue says otherwise. If it's unclear which applies, ask instead of guessing.

Check new tickets and code against the product scope (for example: no services, real estate or unrelated classifieds).

## Architecture

Web app now (Next.js), Android and iOS apps later (Expo / React Native). Details: [docs/architecture.md](docs/architecture.md).

- Keep reusable code platform-independent and in shared packages (`packages/*`), not in an app: types, domain logic, formatting, filters, backend, design token values.
- shadcn/ui is web-only; share design tokens, not components.

## Project management

Work is tracked as GitHub issues in [Project #10 "Movly"](https://github.com/users/JonWofr/projects/10).

### Planning

- Plan top-down: an **epic** first, then any **cross-cutting setup tasks**, then **stories**.
- Stories are **end-to-end feature slices**: backend, UI and tests for one user-visible feature in one story. Don't split features into backend-first and frontend-later tickets.
- Draft **one ticket at a time** and show it to the user. Create it only after the user approves the full scope.
- Changes to an existing ticket also need the user's approval first.

### Issue types and labels

| Label   | Use for                                               |
| ------- | ----------------------------------------------------- |
| `epic`  | Large feature grouping several stories (parent issue) |
| `story` | User-visible value                                    |
| `task`  | Technical enabler work                                |
| `chore` | Maintenance, docs, tooling; no behaviour change       |
| `bug`   | Something isn't working                               |

Add one or more `area: frontend | backend | infra | design` labels. Docs-only issues also get `documentation`.

### Issue bodies

- **Story:** "As a … I want … so that …" · Acceptance criteria · Out of scope · Design.
  - Write acceptance criteria in user terms, checkable in the browser.
  - Describe user value only. Implementation details (routes, components, breakpoints, data model, queries) are left to whoever implements the story.
  - Shared quality requirements (responsive, accessible, build passes) belong in the Definition of Done, not in each story.
- **Task / chore:** Goal · Why · Scope / Out of scope · Acceptance criteria. May be technical.
- **Epic:** Goal · Scope · Out of scope · Design.

### Design references

- Link the screen by permalink: `https://github.com/JonWofr/movly/blob/<sha>/design/<Screen>-v5.dc.html`.
- Attach screenshots of the relevant section, taken when the ticket is created, with `gh issue create/edit --attach './file.png#Alt text'`. Never commit screenshots to the repo.
- To take screenshots, serve `design/` locally (`python3 -I -m http.server`) and capture it at 1440 px wide with headless Chrome or the T3 preview browser (needed for interactive states such as tabs).
- If a ticket deliberately deviates from the design, say so in a note on the ticket.

### Linking

- Every child ticket is a native **sub-issue** of its epic.
- Dependencies are native **"blocked by"** relationships.
- Workflow and documentation issues that aren't feature work have no parent epic.

### Project #10 fields

Add every issue to the project and set:

- **Status:** Backlog → Ready → In Progress → In Review → Done. Move issues along as work proceeds.
- **Priority:** P0 / P1 / P2.
- **Points:** story points, Fibonacci 1, 2, 3, 5, 8, 13. Split anything bigger than 13. Epics and issues closed as not planned get no points. Never estimate in time.
- **Iteration:** set by the user only. Don't assign sprints or comment on sprint capacity.

Tickets that are no longer needed are closed as **not planned**, with a comment explaining why.

### Definition of Done

The Definition of Done is defined once in `CONTRIBUTING.md` (added in #13). Don't repeat it in issues.

## Delivery

### Branches and commits

- Branch from an up-to-date `develop`: `<type>/<issue#>-<slug>`, e.g. `feat/12-departures-board`.
- Never commit or push directly to `develop` or `main`.
- Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <summary>`.
  - Scopes: `web`, `backend`, `ui`, `design`. Leave the scope out for repo-wide changes.
  - `style` means code formatting, not CSS.
- **One PR = one commit type.** If a ticket needs two, split it.

| Issue type | Usual commit type                                                         |
| ---------- | ------------------------------------------------------------------------- |
| `epic`     | none (its children have commits)                                          |
| `story`    | `feat`                                                                    |
| `bug`      | `fix`                                                                     |
| `task`     | whatever the change is: `feat`, `ci`, `build`, `refactor`, `test`, `docs` |
| `chore`    | `chore` (or `docs` / `build` if more precise)                             |

### Pull requests

- Open PRs against `develop`. The description contains `Closes #<n>`.
- PRs are **squash-merged** into `develop`; the PR title becomes the commit message.
- Releases: `develop` → `main` via a release PR, merged with a **merge commit** (never squash).
- The user reviews and merges. Address review comments with new commits and reply to each comment.

### Quality gate

The Vercel build runs lint, type-check and build for every PR (set up in #6). There are no GitHub Actions for now.
