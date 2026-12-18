---
'vitest-browser-angular': minor
---

feat: export `vitest-browser-angular/pure`, which gives `render` and `cleanup` without the automatic cleanup before each test

Also removes the `vitest-browser-angular/setup-zoneless` export. It pointed at a file that no release contained, so importing it always failed.
