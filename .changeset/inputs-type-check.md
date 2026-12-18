---
'vitest-browser-angular': patch
---

fix: type-check the values given to `inputs`

`render()` now checks the value, or the signal of it, given to each `input()`, `input.required()` and `model()`. Before, most components accepted anything, and one with an `input<unknown>()` rejected its other inputs.

A wrong value that compiled before is now a type error. Aliases, `@Input()` properties and inputs of host directives are still accepted unchecked.
