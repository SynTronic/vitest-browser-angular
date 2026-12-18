---
'vitest-browser-angular': patch
---

fix: type-check the values given to `inputs`

`render()` now checks the value, or the signal of it, given to each public signal input: `input()`, `input.required()`, `model()` and inputs with a `transform`. Before, most components accepted anything, and one with an `input<unknown>()` rejected its other inputs.

Tests that compiled before can now show type errors:

- a wrong value, or one whose type is wider than the input's, such as `string` for `'s' | 'l'`
- for a generic component, an object literal or a callback written for a more specific type. Name the type to fix it: `render(ListComponent<User>, { inputs })`

Aliases, `@Input()` properties and inputs of host directives are accepted unchecked, and so is a misspelt name.
