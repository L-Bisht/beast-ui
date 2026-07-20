# 01 — Rename App & Update Workspace

**What to build:** The `playground` app is successfully renamed to `docs` across the workspace and `package.json`. Running `pnpm dev` inside `apps/docs` starts a functioning barebones Vite application.

**Blocked by:** None — can start immediately.

**Status:** done

- [x] The folder `apps/playground` is renamed to `apps/docs`.
- [x] The `name` in `apps/docs/package.json` is updated from `"playground"` to `"docs"`.
- [x] Any workspace configurations referencing `playground` are updated.
- [x] Running `pnpm --filter docs dev` successfully boots the app without errors.
