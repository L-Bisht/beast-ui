# 01 — Update Vite Base Path Configuration

**What to build:** The Vite configuration in `apps/docs` is updated to consume the `VITE_BASE_PATH` environment variable. This ensures the local build correctly prefixes all static asset URLs in the generated HTML when the variable is provided, without breaking local development.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] `apps/docs/vite.config.ts` has `base` set to `process.env.VITE_BASE_PATH || '/'`
- [ ] Running `VITE_BASE_PATH=/beast-ui/ pnpm build` locally in `apps/docs` results in assets correctly prefixed with `/beast-ui/` in `dist/index.html`.
