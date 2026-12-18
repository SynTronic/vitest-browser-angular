---
'vitest-browser-angular': patch
---

fix: keep the `getBy*` queries and a component's `locator` working after the rendered text changes

`render()` now adds a test id (`data-testid` by default) to the base element and to the component's host element when they have none.

With `withRouting` only the base element gets one, so the `getBy*` queries are fixed there, but the `locator` of a routed component can still stop matching when the component's text changes.
