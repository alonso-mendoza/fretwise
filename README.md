# Fretwise

Fretwise is a browser-based, fretboard-first guitar learning app. It connects note locations to transferable music theory through learner and trainer modes for fretboard notes, intervals, scales, chords, and rhythm.

The application is built with vanilla JavaScript modules, Vite, Web Audio, and Vitest. It has no runtime framework or backend and remains deployable as a static GitHub Pages site.

## Requirements

- Node.js 20.19 or newer
- npm 10 or newer

## Local development

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Audio starts only after a user interaction, as required by browser autoplay policies.

On Windows systems where PowerShell script execution blocks `npm.ps1`, use `npm.cmd` or run the commands through Command Prompt:

```powershell
npm.cmd run dev
```

## Verification

```sh
npm run typecheck
npm test
npm run build
```

- `typecheck` applies TypeScript's `checkJs` analysis to the JavaScript and JSDoc types.
- `test` runs the pure theory and fretboard unit tests once.
- `build` writes the production site to `dist/`.

To inspect the production build locally:

```sh
npm run preview
```

## Architecture

- `src/theory/` contains instrument-agnostic notes, intervals, scales, chords, tuning, spelling, and pitch utilities.
- `src/components/fretboard.js` is the single interactive fretboard implementation used by every learner and trainer.
- `src/audio/` contains oscillator-based Web Audio feedback.
- `src/styles/` separates design tokens, base rules, layout, controls, and fretboard presentation.
- `src/main.js` currently coordinates the V3-compatible page behaviors.
- `tests/` covers note spelling, pitch calculation, intervals, scales, chords, tuning, and fretboard ordering.
- `fretwise_guitar_theory_app_v3.html` is the unchanged behavioral reference for the initial refactor.

The fretboard tuning order is high-to-low (`e, B, G, D, A, E`) because it matches the displayed player view. Chord-diagram arrays use the opposite, conventional low-to-high order; use `toChordDiagramOrder()` rather than reversing them ad hoc.

See [AGENTS.md](AGENTS.md) for the product specification, architecture roadmap, theory scope, and contribution constraints.

## Theory spelling scope

Pitch-class arithmetic is separate from displayed notation. Written notes retain pitch class, letter, accidental, and display name. The current model supports the 15 conventional major key signatures and their relative natural-minor keys using naturals, single sharps, and single flats. Double accidentals and theoretical keys are out of scope.

The current UI retains the prototype's sharp-based root selector for behavioral compatibility; the underlying theory functions and tests support contextual flat and sharp spelling.

## GitHub Pages

The Vite base path is `/fretwise/`, for a project repository named `fretwise`. The workflow in `.github/workflows/ci.yml`:

- runs type checks, tests, and the production build for pull requests;
- repeats verification for pushes to `main`;
- deploys the verified `dist/` artifact to GitHub Pages on `main`.

Before the first deployment, set the repository's Pages source to **GitHub Actions**. If the repository name changes, update `base` in `vite.config.js`.

## Accessibility

All fret positions and controls are keyboard operable. Exercise feedback is announced through live regions and uses symbols and text in addition to color. The layout provides visible focus styles, reduced-motion handling, and horizontally scrollable fretboards on small screens.

## License

Fretwise is available under the [MIT License](LICENSE).
