## Problem Statement

The repository currently automates the publishing of the `beast-ui` package, but the documentation (`apps/docs`) is only built locally. It needs to be hosted on GitHub Pages so users can view the documentation online. Furthermore, the documentation deployment should be decoupled from the package release, allowing documentation to be published independently when only docs change, but also correctly published when the package itself changes.

## Solution

Configure a new GitHub Actions workflow specifically for deploying the `apps/docs` Vite application to GitHub Pages. This workflow will be triggered via path filtering (when files in `apps/docs` or `packages` change) and manual dispatch. It will use the modern direct-deploy approach (`actions/upload-pages-artifact` and `actions/deploy-pages`) instead of maintaining a legacy `gh-pages` branch. The Vite configuration will be updated to accept a dynamic base path via an environment variable to ensure static assets load correctly from the GitHub Pages subpath.

## User Stories

1. As a maintainer, I want the documentation to automatically deploy when I merge changes to the `apps/docs` directory into `main`, so that the live site stays up-to-date with my documentation updates.
2. As a maintainer, I want the documentation to automatically deploy when I release changes to the core packages, so that the live documentation matches the latest package release.
3. As a maintainer, I want to be able to manually trigger a documentation deployment from the GitHub Actions tab, so that I can force an update if necessary.
4. As a maintainer, I want the deployment process to avoid creating clutter in my git history (no orphan `gh-pages` branches), so that the repository remains clean.
5. As a developer running the docs locally, I want the local dev server (`npm run dev`) to continue serving from the root path (`/`), so that my local development workflow is uninterrupted.
6. As a user reading the live docs, I want all assets, styles, and scripts to load correctly from the GitHub Pages URL, so that the documentation site functions as expected.

## Implementation Decisions

- **Workflow File**: A new workflow will be created at `.github/workflows/docs.yml`.
- **Triggers**: The workflow will trigger on `workflow_dispatch` and `push` to `main` with path filters (`apps/docs/**`, `packages/**`, `.github/workflows/docs.yml`).
- **Deployment Mechanism**: Use `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`.
- **Base Path Configuration**: Update the Vite configuration in `apps/docs/vite.config.ts` to read the base path from an environment variable (`process.env.VITE_BASE_PATH || '/'`).
- **Environment Variables**: The GitHub Action will pass `VITE_BASE_PATH=/${{ github.event.repository.name }}/` during the build step.

## Testing Decisions

- **Testing Principles**: We only test the final output (the generated assets and the workflow execution).
- **Local Build Seam**: Test the Vite configuration by running `VITE_BASE_PATH=/beast-ui/ pnpm build` locally in `apps/docs` and verifying the paths in `dist/index.html`.
- **CI Workflow Seam**: Verify the GitHub Actions deployment by pushing to `main` and checking the Actions tab for a successful run of the `Deploy Docs` workflow and validating the live site.

## Out of Scope

- Setting up a custom domain for GitHub Pages (we will use the default `*.github.io` URL).
- Modifying the existing package release workflow (`release.yml`).
- Adding semantic versioning or Changesets support specifically for the docs application.

## Further Notes

None.
