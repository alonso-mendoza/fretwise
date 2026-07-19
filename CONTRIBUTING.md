# Contributing to Fretwise

Thanks for helping make music theory more approachable and useful on guitar.

## Before starting

1. Read `AGENTS.md`, especially the current milestone and deferred scope.
2. Open or reference an issue for changes that alter behavior or expand scope.
3. Keep the V3 prototype unchanged; it is the initial behavioral reference.
4. Prefer small, focused branches and changes.

## Development

```sh
npm install
npm run dev
```

Before opening a pull request:

```sh
npm run typecheck
npm test
npm run build
```

Also check the changed views at desktop and mobile widths, confirm keyboard operation, and inspect the browser console during normal use.

## Code guidelines

- Keep theory definitions in `src/theory/`, independent of the DOM and guitar-specific presentation where practical.
- Reuse the shared fretboard component.
- Compare pitch classes for fretboard equivalence and retain written spelling for learner-facing theory output.
- Add or update tests for theory and validation changes.
- Use native browser APIs when they adequately solve the problem.
- Preserve static GitHub Pages compatibility.
- Do not add media unless its license permits redistribution and its attribution is recorded in `THIRD_PARTY_NOTICES.md`.

Suggested commit messages:

```text
feat: add generated chord diagrams
fix: accept equivalent interval positions
refactor: extract fretboard renderer
test: cover major-scale generation
docs: explain local development
```
