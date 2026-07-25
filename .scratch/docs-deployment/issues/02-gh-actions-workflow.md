# 02 — Create Docs Deployment Workflow

**What to build:** A new GitHub Actions workflow that automatically builds the Vite app and deploys it directly to GitHub Pages. It triggers manually or on changes to the documentation or packages.

**Blocked by:** 01 — Update Vite Base Path Configuration

**Status:** done

- [x] `.github/workflows/docs.yml` is created
- [x] Workflow triggers on `workflow_dispatch` and `push` to `main` with paths `apps/docs/**`, `packages/**`, and `.github/workflows/docs.yml`.
- [x] Workflow uses `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`.
- [x] Workflow sets `VITE_BASE_PATH` to `/${{ github.event.repository.name }}/` during the build step.
