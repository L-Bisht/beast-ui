# 03 — Interactive Demo & Visual Component Docs

**What to build:** The Side-by-Side `<Demo>` component. The `/components/alert` route now displays a fully rendered Alert component wrapped in the `<Demo>`, where clicking "Show Code" reveals the prism-highlighted source code.

**Blocked by:** 02 — Docs Layout & Basic Routing Setup

**Status:** ready-for-agent

- [ ] A `<Demo>` React component is created that renders children (the component preview) on one side and a collapsible source code block on the other (using Variant C from the prototype).
- [ ] The `prism-react-renderer` is integrated into the `<Demo>` component to format the source code.
- [ ] A sample Alert component is rendered on the `/components/alert` route inside the `<Demo>` wrapper to verify it works visually and interactively.
- [ ] Playwright E2E tests confirm that the "Show Code" button toggles the code block visibility.
