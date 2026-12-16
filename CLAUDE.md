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

### Design screenshots

- Serve `design/` locally (`python3 -I -m http.server`) and capture at 1440 px wide with headless Chrome, or with the T3 preview browser for interactive states such as tabs.
- Attach them when creating or editing the issue: `gh issue create/edit --attach './file.png#Alt text'` (GitHub's API can't upload images otherwise).
