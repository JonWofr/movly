# Contributing

How work on Movly is planned and delivered. These rules apply to everyone, humans and agents alike.

## Before you start

- **Product:** what Movly is and what's in scope: [docs/product/vision.md](docs/product/vision.md), [docs/product/features.md](docs/product/features.md).
- **Sources of truth:** the design (`design/`) comes first; the product docs are the fallback where the design doesn't say anything; a later decision recorded in a GitHub issue overrides both. Details: [docs/product/README.md](docs/product/README.md).
- **Architecture:** web now, Android and iOS (Expo / React Native) later; reusable code goes in shared packages. Details: [docs/architecture.md](docs/architecture.md).

Check new tickets and code against the product scope (for example: no services, real estate or unrelated classifieds).

## Project management

Work is tracked as GitHub issues in [Project #10 "Movly"](https://github.com/users/JonWofr/projects/10).

### Planning

- Plan top-down: an **epic** first, then any **cross-cutting setup tasks**, then **stories**.
- Stories are **end-to-end feature slices**: backend, UI and tests for one user-visible feature in one story. Don't split features into backend-first and frontend-later tickets.
- When several stories of an epic show or use the same entity (e.g. garage sales, items), plan an **enabler task** before them. It creates the entity with every field those stories need, plus realistic sample data. The stories are blocked by it and use the data without changing the database.
- Queries, indexes and UI stay in the stories, so they remain end-to-end slices.
- Fields that need a product decision first belong to the epic that decides them.

### Issue types and labels

| Label   | Use for                                               |
| ------- | ----------------------------------------------------- |
| `epic`  | Large feature grouping several stories (parent issue) |
| `story` | User-visible value                                    |
| `task`  | Technical enabler work                                |
| `chore` | Maintenance, docs, tooling; no behaviour change       |
| `bug`   | Something isn't working                               |

Add one or more `area: frontend | backend | infra | design` labels. Docs-only issues also get `documentation`. The issue forms on GitHub apply the type label automatically.

### Issue bodies

- **Story:** "As a … I want … so that …" · Acceptance criteria · Out of scope · Design.
  - Write acceptance criteria in user terms, checkable in the browser.
  - Describe user value only. Implementation details (routes, components, breakpoints, data model, queries) are left to whoever implements the story.
  - Shared quality requirements belong in the [Definition of Done](#definition-of-done), not in each story.
- **Task / chore:** Goal · Why · Scope / Out of scope · Acceptance criteria. May be technical.
- **Epic:** Goal · Scope · Out of scope · Design.

### Design references

- Link the screen by permalink: `https://github.com/JonWofr/movly/blob/<sha>/design/<Screen>-v5.dc.html`.
- Attach screenshots of the relevant section to the issue, taken when the issue is created. Never commit screenshots to the repo.
- If an issue deliberately deviates from the design, say so in a note on the issue.

### Linking

- Every child issue is a native **sub-issue** of its epic.
- Dependencies are native **"blocked by"** relationships.
- Workflow and documentation issues that aren't feature work have no parent epic.

### Project #10 fields

Add every issue to the project and set:

- **Status:** Backlog → Ready → In Progress → In Review → Done. Move issues along as work proceeds.
- **Priority:** P0 / P1 / P2.
- **Points:** story points, Fibonacci 1, 2, 3, 5, 8, 13. Split anything bigger than 13. Epics and issues closed as not planned get no points. Never estimate in time.
- **Iteration:** two-week sprints, planned by the project owner.

Issues that are no longer needed are closed as **not planned**, with a comment explaining why.

## Definition of Done

An issue is done when **all** of the following are true. It applies to every issue in addition to its own acceptance criteria. Items marked _UI_ apply only to changes that affect the user interface.

- [ ] The issue's acceptance criteria are met
- [ ] _UI:_ Matches the design (or the deviations noted in the issue)
- [ ] _UI:_ Works at Tailwind's default breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536) and is usable down to 360 px wide
- [ ] _UI:_ Keyboard accessible with visible focus; text and controls meet WCAG AA contrast
- [ ] Lint, type-check and build pass (the Vercel check is green)
- [ ] _UI:_ Checked on the PR's preview deployment
- [ ] Merged into `develop` via a pull request whose description contains `Closes #<issue>`

Issues don't repeat these points; they only list what is specific to them.

## Delivery

### Branches and commits

- Branch from an up-to-date `develop`: `<type>/<issue#>-<slug>`, e.g. `feat/12-departures-board`.
- Never commit or push directly to `develop` or `main`.
- Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <summary>`.
  - Scopes: `web`, `backend`, `ui`, `design`. Leave the scope out for repo-wide changes.
  - `style` means code formatting, not CSS.
- **One PR = one commit type.** If an issue needs two, split it.

| Issue type | Usual commit type                                                         |
| ---------- | ------------------------------------------------------------------------- |
| `epic`     | none (its children have commits)                                          |
| `story`    | `feat`                                                                    |
| `bug`      | `fix`                                                                     |
| `task`     | whatever the change is: `feat`, `ci`, `build`, `refactor`, `test`, `docs` |
| `chore`    | `chore` (or `docs` / `build` if more precise)                             |

### Pull requests

- Open PRs against `develop`. The description contains `Closes #<n>`; the PR template includes the Definition of Done checklist.
- PRs are **squash-merged** into `develop`; the PR title becomes the commit message.
- Releases: `develop` → `main` via a release PR, merged with a **merge commit** (never squash).
- Address review comments with new commits.

### Quality gate

The Vercel build runs lint, type-check and build for every PR, and its check must pass before merging. Details: [Deployment](README.md#deployment).

## Working with @claude on GitHub

The project owner can hand an issue to Claude by commenting `@claude` on it, for example `@claude please implement this`. Claude then works in a GitHub Actions job ([`claude.yml`](.github/workflows/claude.yml)), reports progress in a comment and opens a PR against `develop`. To request changes, mention `@claude` in a comment or review on the PR; Claude pushes to the same branch.

- Only the project owner can start a run, and other people's comments aren't passed to Claude. The issue text is, so read issues opened by others before mentioning `@claude` on them.
- A new issue with `@claude` in its title or body also starts a run.
- The branch type comes from the issue's label: `bug` → `fix`, `chore` → `chore`, everything else → `feat`. For tasks it can therefore differ from the commit type; the PR title is what counts.
- Claude can't update Project #10 or change files in `.github/workflows`.
- A run stops after 60 minutes. Work that hasn't been pushed by then is lost.
- Changes to the workflow only take effect once they're merged into `develop`.
