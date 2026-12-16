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
