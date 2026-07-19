# AGENTS.md — Fretwise

## How to use this document

This file is both the product brief and the repository-level instruction set for coding agents.

When requirements conflict, use this priority:

1. The user's current request.
2. The current milestone and explicit scope boundaries in this file.
3. Preservation of verified V3 behavior.
4. The recommended architecture and later roadmap phases.

The architecture tree and example data shapes are targets, not requirements to create empty files or abstractions before they are needed. Prefer the smallest reviewable change that advances the current milestone.

Before changing code:

- Read this file and `README.md` if it exists.
- Inspect the relevant V3 implementation and current tests.
- Check the current milestone and "Future scope (explicitly deferred)."
- Do not edit `fretwise_guitar_theory_app_v3.html`; retain it as the behavioral reference.

If the prototype, this document, and a test disagree, do not silently choose one. Preserve the prototype unless the current task explicitly changes behavior, and document the discrepancy in the change or ask for clarification when it materially affects the product.

## Project overview

Fretwise is an open-source, browser-based guitar learning platform.

The project began as a single self-contained HTML prototype designed to teach beginner guitarists transferable music theory through an interactive guitar fretboard. The current prototype is functional and should be treated as the product specification and behavioral reference for the initial refactor.

The long-term goal is to expand Fretwise into a complete guitar-learning platform containing:

- Fretboard note learning and recall exercises
- Interval lessons and trainers
- Scale lessons and trainers
- Chord construction lessons and trainers
- Rhythm and timing exercises
- Guitar chord diagrams and fingering guidance
- Structured music-theory tutorials
- Ear-training exercises
- Practice plans and progress tracking
- Responsive, accessible UI
- Offline-friendly functionality
- GitHub Pages deployment
- Open-source contribution workflows

The application should teach theory in a way that is useful on guitar while remaining transferable to piano, bass, voice, composition, and general musical understanding.

## Current prototype

The current working prototype is:

`fretwise_guitar_theory_app_v3.html`

It is a single HTML file containing HTML, CSS, vanilla JavaScript, Web Audio API sound generation, interactive fretboard rendering, and learner/trainer modes.

It currently has no build step and no external dependencies.

At the start of the first refactor, the repository contains only this instruction file and the V3 prototype. `README.md`, package metadata, tests, and GitHub configuration are Phase 1 deliverables, so their absence before that work is not an error.

### Fretboard orientation

The fretboard is displayed as a guitarist sees it while holding the instrument:

1. High `e` string at the top
2. `B`
3. `G`
4. `D`
5. `A`
6. Low `E` string at the bottom

The current fretboard displays open strings and frets 1–12.

## Existing features

### Fretboard learner

- Show every note.
- Show natural notes only.
- Hide all notes and reveal a note by clicking its fret.
- Click a note to hear its pitch.

### Fretboard trainer

The fretboard begins empty.

The user:

1. Selects a note from the note-button panel.
2. Selects one or more fret positions where they believe the note occurs.
3. Receives immediate correct or incorrect feedback.
4. Can continue assigning as many positions as desired.
5. Can reset the full board.

Correct answers remain marked. Incorrect answers display the actual note.

### Interval learner

The user selects a starting note on the fretboard and then selects an interval.

The application shows:

- The resulting pitch class
- All matching fretboard locations
- Full interval name
- Semitone distance
- Musical function
- Common use
- General sound character

Supported intervals:

- Unison
- Minor second
- Major second
- Minor third
- Major third
- Perfect fourth
- Tritone
- Perfect fifth
- Minor sixth
- Major sixth
- Minor seventh
- Major seventh
- Octave

### Interval trainer

The app generates a random root and interval. The user selects any fret containing the correct resulting pitch class.

Equivalent positions on different strings are accepted.

### Scale learner

The user selects a root and scale type.

The app displays:

- Scale name
- Scale-degree formula
- Constituent notes
- Matching fretboard positions
- Distinct root highlighting
- Ascending audio playback

Supported scales:

- Major
- Natural minor
- Major pentatonic
- Minor pentatonic
- Blues

### Scale trainer

The app generates a random root and scale.

The user must select each scale tone in ascending order.

Rules:

- The root is selected first.
- Any valid fret containing the expected pitch class is accepted.
- Correct selections advance the exercise.
- Incorrect selections give immediate feedback.
- The exercise can be reset or regenerated.

### Chord learner

The user selects a root and chord quality.

The app displays:

- Chord name
- Interval formula
- Constituent notes
- Matching chord-tone positions
- Root highlighting
- Audio playback

Supported chord qualities (implemented in the current prototype):

- Major
- Minor
- Diminished
- Augmented
- Suspended second
- Suspended fourth
- Dominant seventh
- Major seventh
- Minor seventh

Half-diminished seventh (m7♭5, formula `1–♭3–♭5–♭7`, semitones `[0,3,6,10]`) is described in earlier drafts of this document as already supported, but it is **not** present in the v3 prototype's chord data. Add it during Phase 2 alongside the other chord definitions rather than assuming it already exists.

### Chord trainer

The app generates a random chord.

The user selects one fret for each distinct pitch class in the chord.

Rules:

- Duplicate pitch classes do not count as additional chord tones.
- The answer is submitted with a Check button.
- Correct and incorrect selected notes receive distinct feedback.
- The exercise can be reset or regenerated.

### Rhythm lab

The current rhythm section includes:

- Adjustable metronome
- Visual beat indicator
- BPM control
- Eighth-note pattern builder
- Eight positions labelled `1 & 2 & 3 & 4 &`
- Toggleable active beats
- Pattern playback
- Clear-pattern control

This is intentionally basic for v1. Standard-notation rhythm reading, syncopation, and polyrhythm exercises are **not** in scope yet; see "Future scope (explicitly deferred)" below before adding them.

## Product principles

### Fretboard first

Music-theory concepts should be connected to physical fretboard locations whenever appropriate.

### Learn and train

Each major topic should ideally include:

- A learner mode for explanation and exploration
- A trainer mode for active recall and assessment

### Transferable theory

Do not teach only memorized guitar shapes.

Explain:

- Note names
- Intervals
- Scale degrees
- Chord formulas
- Harmonic function
- Rhythm
- Relationships that transfer to other instruments

Stating that theory is transferable is not the same as demonstrating it. A concrete way to make this real — a simple piano-keyboard diagram shown alongside the fretboard for the same interval, scale, or chord — is deferred to "Future scope" below rather than promised for v1, but the theory data model (Phase 2) should stay instrument-agnostic so this remains possible later.

### Immediate feedback

Exercises should clearly indicate:

- Correct answer
- Incorrect answer
- Expected answer or useful hint
- Current progress within the exercise

### Multiple valid fretboard locations

When an exercise asks for a pitch class rather than a specific fingering, all equivalent fretboard locations should be accepted.

### Progressive disclosure

Keep the interface approachable for beginners. Advanced explanations may use expandable panels, tooltips, or separate lessons.

### Data-driven theory

Music-theory definitions such as notes, intervals, scales, chords, and tunings must live in named data structures, not be scattered through UI code.

## Target architecture

Refactor the prototype into a modular static application using HTML, CSS, and JavaScript modules.

Do not introduce React solely for the sake of using a framework.

Target structure (create directories and files as their responsibilities are implemented):

```text
fretwise/
├── .github/
│   └── workflows/
│       └── ci.yml
├── index.html
├── 404.html
├── AGENTS.md
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── THIRD_PARTY_NOTICES.md
├── package.json
├── vite.config.js
├── jsconfig.json
├── public/
│   ├── favicon.svg
│   ├── icons/
│   ├── images/
│   │   ├── chords/
│   │   └── lessons/
│   └── audio/
├── src/
│   ├── main.js
│   ├── router.js
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── fretboard.css
│   ├── components/
│   │   ├── fretboard.js
│   │   ├── note-selector.js
│   │   ├── exercise-controls.js
│   │   ├── feedback-panel.js
│   │   ├── metronome.js
│   │   └── navigation.js
│   ├── theory/
│   │   ├── notes.js
│   │   ├── intervals.js
│   │   ├── scales.js
│   │   ├── chords.js
│   │   ├── tunings.js
│   │   └── theory-utils.js
│   ├── exercises/
│   │   ├── fretboard-trainer.js
│   │   ├── interval-trainer.js
│   │   ├── scale-trainer.js
│   │   ├── chord-trainer.js
│   │   └── session.js
│   ├── pages/
│   │   ├── home.js
│   │   ├── fretboard.js
│   │   ├── intervals.js
│   │   ├── scales.js
│   │   ├── chords.js
│   │   └── rhythm.js
│   ├── audio/
│   │   ├── audio-engine.js
│   │   └── metronome-engine.js
│   ├── state/
│   │   ├── app-state.js
│   │   └── progress-store.js
│   └── content/
│       ├── lessons/
│       └── glossary.js
└── tests/
    ├── theory-utils.test.js
    ├── intervals.test.js
    ├── scales.test.js
    ├── chords.test.js
    ├── fretboard.test.js
    └── exercises/
        ├── fretboard-trainer.test.js
        ├── interval-trainer.test.js
        ├── scale-trainer.test.js
        └── chord-trainer.test.js
```

Vite is recommended as the initial development server and build tool because it keeps a vanilla JavaScript project simple while providing modules, fast local development, optimized builds, and an easy path to a future framework if one becomes useful.

## Refactoring roadmap

Phases describe dependency order, not necessarily one pull request per phase. A milestone may combine adjacent phases when its acceptance criteria say so, but later-phase requirements do not become part of an earlier milestone implicitly.

### Phase 1 — Repository and build

1. Add the current V3 prototype unchanged as a reference.
2. Initialize Git if needed. Creating or publishing a GitHub repository requires explicit user authorization and an agreed repository owner/name.
3. Add `README.md`, `AGENTS.md`, `.gitignore`, `THIRD_PARTY_NOTICES.md`, and an open-source license.
4. Create a Vite-powered vanilla JavaScript app.
5. Confirm local development and production builds.
6. Configure GitHub Pages deployment.
7. Add a GitHub Actions workflow (`.github/workflows/ci.yml`) that runs tests and the production build on every pull request, and deploys `main` to GitHub Pages on merge. Manual-only deployment is not acceptable once the project accepts outside contributions.

### Phase 2 — Extract theory data

Move these into separate modules:

- Chromatic notes
- Standard tuning
- Interval definitions
- Scale definitions
- Chord definitions (including half-diminished seventh, which is documented but not yet implemented — see "Chord learner" above)
- Note and pitch-class utilities
- Frequency calculation

While extracting this data, make the enharmonic-spelling decision now rather than deferring it, since retrofitting spelling into already-tested pitch-class-only logic is expensive:

- Model notes as `{ pitchClass, letter, accidental, displayName }` (see "Music-theory model" below) instead of raw sharp-only strings, even if the UI does not yet expose flats everywhere.
- Scope spelling to the 15 conventional major key signatures and their relative minor keys (30 named keys total, from 7 flats through 7 sharps), using single accidentals only. Double sharps, double flats, and theoretical keys are explicitly out of scope (see "Future scope").
- Add `jsconfig.json` with `checkJs` enabled and JSDoc type annotations on the theory modules. This gives lightweight type-checking for the note/interval/scale/chord shapes without introducing a TypeScript build step.

Add unit tests before changing behavior further.

### Phase 3 — Extract the fretboard

Create one reusable fretboard component.

Suggested configuration:

```js
{
  tuning,
  fretCount,
  displayMode,
  highlightedPitchClasses,
  rootPitchClass,
  selectedCells,
  disabledCells,
  onCellClick
}
```

Do not maintain separate copied fretboard implementations for each page.

String-order convention: the `tuning` array in the fretboard component is ordered high-to-low (`e, B, G, D, A, E`), matching the visual layout. The chord-diagram data shape (see "Chord diagrams and images" below) instead uses the conventional low-to-high order (`E, A, D, G, B, e`). These two orderings are **not interchangeable**. Document this explicitly wherever both structures are used, and add a small conversion utility in `theory/tunings.js` rather than re-deriving the reversal ad hoc.

### Phase 4 — Extract exercise logic

Separate exercise state and validation from DOM rendering.

Each trainer should expose predictable functions such as:

```js
createQuestion()
submitSelection()
validateAnswer()
resetExercise()
getHint()
```

A single random question with no memory of past attempts is not enough to build retention. Wrap each trainer in a shared session model (`exercises/session.js`) that tracks, at minimum:

```js
{
  roundsCompleted,
  correctCount,
  incorrectCount,
  currentStreak,
  difficultyTier
}
```

`difficultyTier` should start by restricting the question space (e.g. fewer frets, only natural notes, only the most common scales/chords) and widen as the learner answers correctly, rather than always drawing uniformly from the full space. Cover this state machine with unit tests in `tests/exercises/`, in addition to the DOM-facing behavior.

### Phase 5 — Add structured lesson content

Lesson data should be independent of page markup.

Suggested shape:

```js
{
  id,
  title,
  level,
  prerequisites,
  objectives,
  explanation,
  examples,
  exercises,
  images,
  relatedConcepts
}
```

### Phase 6 — Progress and personalization

Use `localStorage` initially for:

- Completed lessons
- Exercise scores
- Current streak
- Preferred notation
- Left-handed or right-handed orientation
- Audio settings
- Metronome settings

Wrap storage access in a small abstraction so a cloud account system can be added later. Include a `schemaVersion` field in the stored payload from the start, and write a migration path (or safe reset) for when the shape changes — silently misreading old progress data is worse than losing it.

## UI and UX requirements

### Navigation

Use concise labels:

- Fretboard
  - Learn
  - Train
- Intervals
  - Learn
  - Train
- Scales
  - Learn
  - Train
- Chords
  - Learn
  - Train
- Rhythm
  - Lab

### Fretboard

- High `e` string appears at the top by default.
- The full 12-fret board should fit on a normal desktop viewport where practical.
- Avoid unnecessary horizontal scrolling.
- Related controls and feedback belong in the same card as the fretboard.
- The fretboard must remain usable on smaller screens.
- Root, correct, incorrect, selected, and inactive states must be distinct.
- Do not communicate correctness through color alone.

### Accessibility

Required accessible behavior:

- Keyboard-accessible fret buttons and controls
- Visible focus states
- Adequate color contrast
- Semantic labels
- ARIA labels where needed
- Reduced-motion support
- Screen-reader feedback for exercise results
- No audio-only instructions

### Responsive behavior

Support desktop, tablet, and mobile.

On small screens, a horizontally scrollable fretboard is acceptable if instructions and controls remain immediately visible.

## Music-theory model

The current MVP models 12 pitch classes:

```js
[
  "C", "C♯", "D", "D♯", "E", "F",
  "F♯", "G", "G♯", "A", "A♯", "B"
]
```

This sharp-only array describes the prototype and may remain as a compatibility/display fallback, but new theory logic must not rely on it as the sole note model.

The Phase 2 model must distinguish pitch class from written spelling.

Examples:

- `C♯` and `D♭` may share a pitch class but have different theoretical functions.
- F major should display B♭ rather than A♯.
- E♭ major should display E♭, F, G, A♭, B♭, C, D.
- C diminished should display C–E♭–G♭.

Required minimum representation:

```js
{
  pitchClass: 1,
  letter: "D",
  accidental: "flat",
  displayName: "D♭"
}
```

Model invariants:

- `pitchClass` is an integer from 0 through 11, with C = 0.
- `letter` is one of A through G.
- `accidental` is `"flat"`, `"natural"`, or `"sharp"` within the current scope.
- `displayName` is derived presentation data, not the identity used for comparison or arithmetic.
- Spelling functions accept key or harmonic context; a pitch class alone is insufficient to choose between enharmonic names.
- Diatonic scales use each letter name once in order. Chord spelling follows the letter distances implied by its formula.
- Fretboard matching and exercise equivalence compare pitch classes, while learner-facing theory output preserves the chosen spelling.

Implement spelling during Phase 2, before scales, chords, and their tests become coupled to display strings or pitch-class-only output. Pitch-class arithmetic may use integers internally; public theory results that represent written notes must retain spelling metadata.

**Scope boundary:** support the 15 conventional major key signatures and their relative minor keys (30 named keys total, up to 7 sharps or 7 flats) using single accidentals only. Double sharps, double flats, and purely theoretical key spellings (for example, F♭ major) are intentionally excluded, not merely postponed. When a requested chord spelling would require a double accidental, return a documented in-scope enharmonic spelling or an explicit unsupported result rather than emitting a theoretically misleading note name.

## Future scope (explicitly deferred)

These ideas fit Fretwise's long-term vision but are **not** part of the current roadmap. Listing them here prevents scope creep during Phases 1–6 while keeping them visible for later planning:

- **Modes** (Dorian, Phrygian, Lydian, Mixolydian, Locrian, and harmonic/melodic minor and their modes). Major pentatonic and blues already imply modal thinking, so a dedicated modes lesson is a natural later addition, but it is not required for the initial refactor.
- **Diatonic chords and functional harmony** (building I–ii–iii–IV–V–vi–vii° from a scale, Roman-numeral analysis, cadences). "Harmonic function" remains a stated teaching goal above, but no trainer or data model for it exists yet.
- **A keyboard-transfer view.** A piano-keyboard diagram alongside the fretboard for the same interval/scale/chord, to make "transferable theory" concrete rather than aspirational.
- **Expanded rhythm content.** Standard-notation rhythm reading, syncopation, and polyrhythm exercises beyond the current metronome and 8th-note grid.
- **Extended/altered chords** (9ths, 11ths, 13ths, altered dominants) and chord inversions/voicings beyond root position.
- **Frets beyond 12** (up to 15/22/24) for advanced repertoire and soloing.
- **Double-accidental or theoretical key spellings** — intentionally excluded (see the scope boundary above), not merely postponed.

Do not build these without first updating this document and confirming they fit the current phase.

## Chord diagrams and images

Prefer generated chord diagrams over manually maintained raster images.

A chord-diagram component should support:

- Fretted, open, and muted strings
- Fret number
- Finger number
- Barre information
- Root-note highlighting
- Left-handed rendering
- Alternative voicings
- Accessible text descriptions

Possible data shape:

```js
{
  id: "c-major-open",
  chord: "C",
  position: 1,
  frets: [null, 3, 2, 0, 1, 0],
  fingers: [null, 3, 2, null, 1, null],
  muted: [true, false, false, false, false, false],
  barre: null
}
```

The `frets`, `fingers`, and `muted` arrays are ordered low-to-high (`E, A, D, G, B, e`), the conventional order for chord diagrams. This is the **opposite** of the fretboard component's high-to-low `tuning` order (see Phase 3). Do not assume the two arrays can be zipped together without reversing one of them.

Chord diagrams teach a specific practical fingering; the chord learner/trainer teaches the abstract pitch-class formula anywhere on the neck. These are complementary, not redundant — once both exist, the chord learner should link out to one or more matching chord diagrams so learners can connect the theory to a playable shape.

SVG is preferred for diagrams because it is sharp, themeable, and accessible.

Use images for hand position, posture, picking, strumming, and lesson illustrations. Only use media with a compatible license, and record attribution in `THIRD_PARTY_NOTICES.md`.

## Audio roadmap

The current oscillator-based Web Audio implementation is suitable for feedback but does not sound like a real guitar.

Suggested progression:

1. Keep oscillators for the metronome and simple pitch feedback.
2. Add openly licensed guitar samples.
3. Preload only the samples needed.
4. Map samples across pitches with limited pitch shifting.
5. Add separate volume settings.
6. Add attack and release envelopes.
7. Require user interaction before audio starts.
8. Provide visual equivalents for all audio feedback.

Avoid adding large audio assets without considering loading time and repository size. Lazy-load per-page audio and lesson assets via Vite's code-splitting rather than bundling everything into the initial load, and record the source and license of every sample in `THIRD_PARTY_NOTICES.md`.

## Testing expectations

Use unit tests for pure theory and validation logic.

### Fretboard tests

- Open-string notes
- Notes at each fret
- Twelfth-fret octave equivalence
- High-e-at-top rendering order
- Alternate tuning support when introduced

### Interval tests

- Modulo-12 wrapping
- Every interval from every root
- Octave behavior

### Scale tests

- Correct pitch classes
- Correct ascending sequence
- Root wrapping near B
- Formula-to-note mapping

### Chord tests

- Correct pitch classes
- Duplicate selected pitch classes
- Exact-set validation
- Seventh chord handling
- Half-diminished seventh handling once implemented

### Exercise/session tests

- `createQuestion`/`validateAnswer`/`resetExercise` behavior for each trainer, independent of DOM rendering
- Difficulty-tier progression and regression on correct/incorrect answers
- Streak and score tracking across a full session

### Browser tests

Later, add tests for:

- Completing trainer exercises
- Resetting exercises
- Navigation
- Progress persistence
- Keyboard interaction

Vitest is suitable for unit tests. Playwright is suitable for browser-level tests.

## Git conventions

Recommended branches:

- `main`: stable and deployable
- Short-lived branches such as:
  - `feature/chord-diagrams`
  - `feature/interval-ear-training`
  - `fix/mobile-fretboard-overflow`

Recommended commit style:

```text
feat: add generated chord diagrams
fix: accept equivalent interval positions
refactor: extract fretboard renderer
test: cover major-scale generation
docs: explain local development
```

Before merging:

- Run tests
- Run the production build
- Check mobile and desktop layouts
- Check keyboard navigation
- Confirm GitHub Pages asset paths
- Update documentation

## GitHub Pages constraints

Fretwise must remain deployable as a static site.

GitHub Pages supports static HTML, CSS, JavaScript, images, audio, and other static assets. It does not provide a traditional application server.

Therefore:

- Core features must run in the browser.
- `localStorage` is acceptable.
- Web Audio is acceptable.
- Secrets must never be placed in frontend code.
- Client-side routing needs deliberate handling.
- Hash-based routing or simple page-state navigation is safer initially than history-based SPA routes.

For a Vite project site, configure the repository base path:

```js
import { defineConfig } from "vite";

export default defineConfig({
  base: "/fretwise/"
});
```

For a user site repository named `<username>.github.io`, the base is normally `/`.

## Definition of done for the full initial refactor

The full initial refactor through Phase 4 is complete when:

- The app runs through a local development server.
- A production build succeeds.
- The GitHub Actions workflow passes and GitHub Pages deployment succeeds automatically on merge.
- Current V3 behavior is preserved.
- The fretboard is reusable.
- Theory data lives in separate modules, including enharmonic-aware note spelling within the documented scope boundary.
- Trainer validation is separated from rendering, and each trainer participates in the shared session/difficulty model.
- Core theory utilities and exercise/session logic have tests.
- Desktop and mobile layouts work.
- `README.md` explains setup, development, testing, and deployment.
- No console errors occur during normal use.

## Working rules for coding agents

When modifying this project:

1. Read this file and `README.md` when it exists.
2. Inspect the current implementation before proposing a rewrite.
3. Preserve V3 behavior unless the task explicitly changes it.
4. Prefer small, reviewable changes.
5. Avoid dependencies when native browser APIs are adequate.
6. Separate theory logic, exercise logic, and UI rendering.
7. Add or update tests for theory or validation changes.
8. Do not add a backend unless a requirement genuinely needs one.
9. Preserve GitHub Pages compatibility.
10. Document important architectural decisions.
11. Never use copyrighted diagrams, lesson images, or audio without a compatible license.
12. Treat accessibility and responsive design as requirements.
13. Check "Future scope (explicitly deferred)" before adding features not yet in the roadmap; update this document first if scope genuinely needs to expand.
14. Do not commit, push, create a remote repository, or change repository settings unless the user explicitly requests that external action.
15. Run the narrowest relevant tests while iterating, then run the full test suite and production build before handing off a completed implementation milestone.
16. Preserve unrelated user changes and never replace the prototype reference with generated output.

## Current milestone — first implementation slice

Convert `fretwise_guitar_theory_app_v3.html` into a Vite-powered vanilla JavaScript project while retaining the prototype unchanged as a reference.

This milestone includes:

- Preserve all current functionality and visual behavior.
- Extract music-theory constants and utilities, including the enharmonic-aware note model within the documented scope.
- Add half-diminished seventh to the extracted chord definitions.
- Create one reusable fretboard component used by all current learner and trainer views.
- Add Vitest coverage for note-at-fret, interval calculation, scale generation, chord generation, enharmonic spelling, twelfth-fret octave equivalence, and high-e-at-top rendering order.
- Add `jsconfig.json` with `checkJs` enabled and JSDoc types for theory modules.
- Add `README.md`, the package scripts, license and notices files, and other Phase 1 repository essentials.
- Configure the Vite production build for the `/fretwise/` GitHub Pages project path.
- Add a GitHub Actions workflow that tests and builds pull requests and deploys `main` to GitHub Pages after successful verification.
- Verify the unit tests and production build locally.

This milestone does **not** include the Phase 4 shared session/difficulty model, structured lessons, progress persistence, chord diagrams, sampled guitar audio, or browser-level Playwright tests. Exercise logic may be separated where necessary to reuse the fretboard cleanly, but the full trainer/session refactor belongs to the next milestone.

Do not add React or a backend.

The milestone is complete when the Vite app preserves the V3 experience, all current views use the reusable fretboard, required theory modules and tests are in place, `npm test` and `npm run build` pass, the layout remains usable on desktop and mobile, keyboard operation has been checked, and normal use produces no console errors.
