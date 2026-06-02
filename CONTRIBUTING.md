# Contributing to DiObral Marketplace

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#pull-request-checklist)
[![Issues Welcome](https://img.shields.io/badge/Issues-welcome-blue?style=flat-square)](#reporting-issues)
[![Lint](https://img.shields.io/badge/Lint-Oxlint-000000?style=flat-square)](https://oxc.rs/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

Thanks for helping! Keep changes small, focused and easy to review.

> [!IMPORTANT]
> This is the **frontend only**. Run the [DiObral Server](https://github.com/BazilSuhail/DiObral-Server/) on `http://localhost:3000` to test real data.

---

## Quick Start

```bash
git clone https://github.com/<your-username>/DiObral-Online-Marketplace.git
cd DiObral-Online-Marketplace
bun install
bun run dev
```

---

## Workflow

1. **Open an issue** first for anything bigger than a small fix.
2. **Fork** the repo and create a branch from `main`.
3. **Make the change**, keeping it to one topic.
4. **Run the checks** (see below).
5. **Open a pull request** and fill in the checklist.

### Branch names

| Type | Example |
|------|---------|
| Feature | `feat/wishlist-toggle` |
| Bug fix | `fix/cart-total-rounding` |
| Docs | `docs/readme-setup` |
| Refactor | `refactor/checkout-steps` |

### Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(cart): add quantity stepper to cart modal
fix(checkout): keep shipping form values on error
docs(readme): update setup steps
```

---

## Code Rules

- **Follow the existing structure.** Components go in `src/components/<area>/`, pages in `src/pages/<page>/`, Zustand stores in `src/store/`, API hooks in `src/api/`.
- **Use the shared helpers.** Fetch data with `useApiQuery` and `useApiMutation`, not raw `fetch` calls.
- **Style with Tailwind.** Reuse the existing tokens and classes before adding new ones.
- **No new dependencies** without opening an issue first.
- **Keep it accessible.** Use semantic elements, labels for inputs, and visible focus states.
- **Respect reduced motion.** New animations must honour `prefers-reduced-motion`.
- **Never commit secrets.** Keep `.env` local.

> [!WARNING]
> Never commit `.env` files, API keys or Stripe secrets. If you do, rotate the key straight away.

---

## Checks Before You Open a PR

```bash
bun run lint     # must pass with no new warnings
bun run build    # must build without errors
```

> [!NOTE]
> UI changes should include a short screen recording or screenshots, before and after.

---

## Pull Request Checklist

- [ ] The change is focused on one topic
- [ ] `bun run lint` passes
- [ ] `bun run build` passes
- [ ] Commit messages follow Conventional Commits
- [ ] UI changes include screenshots or a recording
- [ ] No secrets, `.env` files or unrelated files are included

---

## Reporting Issues

Include:

- What you expected and what happened
- Steps to reproduce
- Browser, OS and screen size (for UI bugs)
- Console errors, if any

---

## License

By contributing, you agree that your work is released under the [MIT License](LICENSE).
