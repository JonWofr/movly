# Contributing

How work on Movly is planned and delivered is described in [CLAUDE.md](CLAUDE.md) (project management and delivery sections). It applies to humans and agents alike.

## Definition of Done

An issue is done when **all** of the following are true. It applies to every issue in addition to its own acceptance criteria. Items marked _UI_ apply only to changes that affect the user interface.

- [ ] The issue's acceptance criteria are met
- [ ] _UI:_ Matches the design (or the deviations noted in the issue)
- [ ] _UI:_ Works at Tailwind's default breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536) and is usable down to 360 px wide
- [ ] _UI:_ Keyboard accessible with visible focus; text and controls meet WCAG AA contrast
- [ ] Lint, type-check and build pass (the Vercel check is green; until it exists, run `pnpm lint`, `pnpm check-types` and `pnpm build` locally)
- [ ] _UI:_ Checked on the PR's preview deployment
- [ ] Merged into `develop` via a pull request whose description contains `Closes #<issue>`

Stories and tasks don't repeat these points; they only list what is specific to them.
