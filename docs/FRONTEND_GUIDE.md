# tea-care Frontend Guide

## Conventions

- Read-only data lives in each feature `data.ts` file and must be typed.
- Mutations and CRUD stubs live in each feature `actions.ts` and must include `"use server"`.
- Feature types live under `types/` and are exported from `types/index.ts`.
- Feature UI components live in `components/` and are scoped to that feature only.
- Shared UI elements live in `components/ui`, `components/layout`, and `components/shared`.

## Server vs Client Components

- Default to Server Components in the `app/` directory.
- Add `"use client"` only when hooks, state, or browser APIs are required.
- Keep Client Components leaf-level when possible to minimize client bundles.

## Tailwind Rules

- Keep `app/globals.css` minimal with only Tailwind directives.
- Prefer utility classes in JSX over custom CSS.
- Use clear focus styles on interactive elements.

## Accessibility Checklist

- Use semantic elements and labels for inputs.
- Provide `aria-label` for icon-only controls.
- Ensure focus-visible ring styles on interactive elements.

## Adding a New Feature

1. Create a new folder under `app/(protected)/<feature>`.
2. Add `page.tsx`, `data.ts`, and `actions.ts` with typed stubs.
3. Add `types/` and `components/` if the feature needs them.
4. Link the feature in `components/layout/Sidebar.tsx`.
5. Update `docs/ROUTES.md` with the new route.

## ESLint & Prettier Setup

This project uses:

- **ESLint** (Flat Config, ESLint v10+)
- **Next.js 16 rules** via `@next/eslint-plugin-next`
- **Core Web Vitals** rules enabled
- **TypeScript recommended** rules
- **Prettier** for formatting

Lint configuration lives in:

eslint.config.mjs

# Prettier and ESLint Configuration Guide

## Prettier Configuration

Prettier settings are stored in:

- `.prettierrc`

## After Cloning the Project

Run the following command to install dependencies:

```bash
npm install
```

This will install ESLint, Prettier, and all required dependencies.

## Available Scripts

| Script                 | What it does                                                     |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run lint`         | Runs ESLint. Fails on any error or warning (`--max-warnings=0`). |
| `npm run lint:fix`     | Auto-fixes all fixable lint issues.                              |
| `npm run format`       | Formats the entire project with Prettier.                        |
| `npm run format:check` | Checks formatting without writing files (CI-friendly).           |

## Editor Setup (Cursor / VSCode)

To enable real-time linting and auto-format on save, install these extensions:

- **ESLint** — [dbaeumer.vscode-eslint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- **Prettier - Code formatter** — [esbenp.prettier-vscode](https://marketplace.visualstudio.com/items?itemName=esbenp.prettierode)

This repository includes workspace settings in `.vscode/settings.json`, which enable:

- Format on save
- ESLint auto-fix on save
- Live lint errors while typing

If you use another editor, rely on the npm scripts above.

## Important Notes

- `next lint` was removed in Next.js 16 — use `eslint .` directly instead.
- `.eslintrc.*` files are deprecated — this project uses flat config (`eslint.config.mjs`).
- Do not add `.eslintignore`; ignore patterns are defined inside the flat config file.

## Team Rules

- Always run `npm run lint` before pushing.
- Prefer `npm run lint:fix` instead of manually fixing style issues.
- Never disable ESLint rules without team discussion.
- Keep formatting consistent with Prettier — do not manually reformat code.

## Finalize Your Changes

After editing, verify that the file renders correctly (headings, code fences, tables). Then stage and commit:

```bash
git add docs/FRONTEND_GUIDE.md
git commit -m "docs: add ESLint + Prettier usage to frontend guide"
git push
```
