# 04 — API Auto-Generation & Tab Navigation

**What to build:** The complete API reference experience. `vite-plugin-react-docgen-typescript` is integrated. The component page gains a `ComponentTabs` navigation header to switch to `/components/alert/api`, which renders the auto-generated prop data inside the new `ApiTable` component.

**Blocked by:** 02 — Docs Layout & Basic Routing Setup

**Status:** ready-for-agent

- [ ] The `vite-plugin-react-docgen-typescript` (or equivalent) is configured in `apps/docs/vite.config.ts`.
- [ ] A `ComponentTabs` component is created and placed at the top of the component route to toggle between the visual Docs and the API reference.
- [ ] A new route `/components/:name/api` is established.
- [ ] An `ApiTable` component is built to ingest the docgen JSON and render the prop types, descriptions, and default values in a tabular format.
- [ ] Vitest integration tests verify the `ApiTable` correctly parses and renders the expected structure.
