# Astro website

Read relevant sections of `../psicomariamorales-platform/docs/issue-workflow.md` once per task. If unavailable, use the [private guide](https://github.com/Nerconer/psicomariamorales-platform/blob/develop/docs/issue-workflow.md) or tell David if access fails. Use the shared private queue even for website-only work. Keep private details and issue identifiers out of public branches, commits and PRs.

- Pages and public slugs → `src/pages/`. Shared views → `src/views/`. Metadata → `src/layouts/Layout.astro`.
- Practice data → `src/data/practice.ts`, `src/consts.ts`. Development injection → `scripts/preview-rates.mjs`.
- Visitor-facing text, blog, metadata, alt text and URLs → Spanish and Catalan (`/ca/`). Read [content guidelines](docs/content-guidelines.md) before writing or editing copy. Preserve Maria's words and argument.
- Use natural language in all writing. Use English for code, comments, technical docs, internal filenames, branches and analytics events. Business documents in `docs/` stay local, in Spanish with English filenames.
- Use English Conventional Commits unless explicitly instructed otherwise. Explain what changed and why. Never include AI or provider attribution.

Run `npm ci`, `npm run check` and `npm run build` with Node 24. Check workflow triggers before pushing. Merges to `develop` deploy to Cloudflare development. Merges to `main` publish production on GitHub Pages.
