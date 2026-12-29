# Movly

Movly (working title) is a marketplace for people moving out of or within Bali to sell their household as one **garage sale**, and for people moving in to furnish their new place from those sales. Second-hand goods only.

The shared rules for everyone, humans and agents, are in `CONTRIBUTING.md` (product and architecture pointers, project management, Definition of Done, delivery):

@CONTRIBUTING.md

## Additional rules for Claude

### Working with the user

- The user is the product owner. Draft **one ticket at a time** and show it to the user; create it only after the user approves the full scope. Changes to an existing ticket also need the user's approval first.
- Don't assign iterations or comment on sprint capacity; sprint planning is the user's job.
- If the design and the product docs conflict and it's unclear which applies, ask instead of guessing.
- The user reviews and merges PRs. Reply to each review comment after addressing it.
- The user and Claude share one GitHub account, so PRs need no approvals.

### Architecture reminders

- Before putting code in `apps/web`, ask: would the future mobile app need this too? If yes, it belongs in a shared package (see `docs/architecture.md`).
- shadcn/ui is web-only; share design tokens, not components.

### Implementing the design

- Use Tailwind's default utility classes. Round the design's sizes (spacing, font sizes, line heights, widths, radii, icon sizes) to the nearest step instead of copying them exactly: no arbitrary values such as `text-[19px]` or `max-w-[1240px]`.
- The same applies to colours: use the variables in `packages/ui/src/styles/tokens.css`. If the design uses a colour that has no variable, use the variable with the closest value and deviate from the design (e.g. `#4A5058` → `muted-foreground`). No hex values in classes.
- Use Lucide icons (`lucide-react`, the icon library set in `components.json`) instead of copying the design's SVGs. Pick the closest icon, size it with Tailwind's default steps (e.g. `size-4`, `size-5`) and keep Lucide's default stroke width. Brand artwork such as the logo stays an SVG asset.
- These roundings and icon substitutions don't need a deviation note on the issue.

### Design screenshots

- Serve `design/` locally (`python3 -I -m http.server`) and capture at 1440 px wide with headless Chrome, or with the T3 preview browser for interactive states such as tabs.
- Attach them when creating or editing the issue: `gh issue create/edit --attach './file.png#Alt text'` (GitHub's API can't upload images otherwise).
