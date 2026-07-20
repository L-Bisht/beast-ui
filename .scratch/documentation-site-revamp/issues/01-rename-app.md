# 01 — Rename App & Update Workspace

**What to build:** The `playground` app is successfully renamed to `docs` across the workspace and `package.json`. Running `pnpm dev` inside `apps/docs` starts a functioning barebones Vite application.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] The folder `apps/playground` is renamed to `apps/docs`.
- [ ] The `name` in `apps/docs/package.json` is updated from `"playground"` to `"docs"`.
- [ ] Any workspace configurations referencing `playground` are updated.
- [ ] Running `pnpm --filter docs dev` successfully boots the app without errors.
