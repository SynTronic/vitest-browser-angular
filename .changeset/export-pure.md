---
'vitest-browser-angular': minor
---

feat: export `vitest-browser-angular/pure`, which gives `render` without adding it to Vitest's `page` and without registering a cleanup before each test

Also removes the `vitest-browser-angular/setup-zoneless` export. It pointed at a file that no release contained, so importing it always failed.
