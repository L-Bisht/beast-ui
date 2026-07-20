# 02 — Docs Layout & Basic Routing Setup

**What to build:** The core UI shell. A user can navigate to `/components/alert`, which renders a new `DocsLayout` containing a sidebar navigation menu and placeholder content for the alert component.

**Blocked by:** 01 — Rename App & Update Workspace

**Status:** ready-for-agent

- [ ] A `DocsLayout` React component is created and styled, featuring a global sidebar navigation and a main content area.
- [ ] The `react-router-dom` setup in `App.tsx` is updated to route `/components/:name` to a component details page wrapped in the `DocsLayout`.
- [ ] Navigating to `/components/alert` successfully displays the sidebar and the specific route content without crashing.
