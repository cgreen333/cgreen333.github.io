# Ceily Green · Portfolio

A responsive, dependency-free portfolio for GitHub Pages, built with semantic HTML, CSS, and vanilla JavaScript.

## Preview locally

Run `python -m http.server 8000` from this directory, then open http://localhost:8000. No installation or build step is needed.

## Design

The interface uses Catppuccin Mocha colors with pink and lavender accents, inspired by [Nuforms’ Catppuccin Linux desktop](https://nuforms.com/catppuccin-linux-theme/). `theme.css` is the shared final stylesheet on every page. It defines the palette, rounded desktop panels, terminal-style title bars, code colors, diagram colors, responsive adjustments, and print overrides. The design does not depend on third-party fonts, wallpapers, or remote scripts.

## Content

- `index.html`: portfolio, experience, education, and coursework.
- `csce240.html` and `coursework.css`: five C++ assignment summaries, accessible source previews, and individual file downloads.
- `coursework/csce240/`: 16 original C++ source/header files, organized by assignment with availability notes.
- `styles.css`: responsive layouts, visual design, reduced-motion and print styles.
- `script.js`: course filters, mobile navigation, section highlighting, scroll reveals, and copy-email interaction. Content and links remain accessible without JavaScript.
- `resume.html`: accessible web resume including upcoming roles.
- The existing `files/resume.pdf` is preserved in GitHub but is not linked from this redesign. The newly supplied PDF is not included in this change.
- Existing CSCE 190 files and images remain available at their original URLs.

## Interactive coursework

- `csce145.html`: the 11 uploaded Java projects, labeled CSCE 145 as specified with the uploads. Original Java filenames, contents, and attribution are preserved under `coursework/csce145/` (34 files).
- `csce240.html`: five C++ assignments and 16 original source/header files.
- `lab.html`, `lab.css`, `lab-ui.js`: a shared interactive workspace for all 16 assignments, with editable bounded inputs, play/pause and speed controls, source-file selection, forward/backward steps, a scrubbable timeline, breakpoints on traced statements, variable and call-stack inspection, console copying, and original source downloads.
- `lab-data.js`: assignment metadata, supported input defaults, and original source text. Keep this synchronized with source files when updating coursework.
- `lab-guides.js`: plain-language instructions for all 16 labs, field formats and limits, examples to try, and explanations of console output. Helper text is associated with inputs using `aria-describedby`. The console includes a result explanation based on the completed run.
- `lab-engine.js`: deterministic JavaScript models of selected operations in the supplied source. It does not execute, compile, or debug arbitrary Java/C++. Highlighted statements may group operations as described in each snapshot. State is displayed after each selected statement. Console entries are either output from that selected path or explicitly labeled demo-driver output; they are not presented as complete original-program transcripts.

Visualizations include linked nodes, a robot board and FIFO command queue, directed graph and adjacency matrix, heap tree and level-order array, shape/fruit search trees, recursive triangle cutouts, merge buffers, dynamic Height arrays, and independent copied answer arrays.

The Java process scheduler demo preserves its source behavior: the first process is both current and queued. Heap scheduling demos use simultaneous t=0 arrivals and positive integer durations; they do not recreate randomized simulator drivers. The shape-tree demo exercises rectangles; fruit demos cover insertion/traversal. The C++ function demos use a small demo driver. Program 3’s missing `p3compares.h` and Assignment 4’s missing `p4functions.h` are documented; no replacement headers or drivers are published as original coursework. Runtime demonstrations are browser models and do not imply these partial uploads build as complete standalone programs.

CSCE 146 is not inferred from these uploads: the user identifies this Java batch as CSCE 145. The older JavaCode repository remains available in the archive.

## Update experience

The Wordification role and Lima One Capital Summer 2027 internship are marked as upcoming. Update their status, dates, and descriptions when the work begins. The site links to the updated HTML resume. Publish a revised PDF only when you intend to share the full document publicly.

## Validation

Run the dependency-free checks with Node.js:

```sh
node tests/lab-engine.test.cjs
node tests/lab-ui.test.cjs
node tests/lab-integrity.test.cjs
```

Engine checks exercise all 16 defaults, supported alternate paths, graph cycles/disconnected vertices, heap scheduling ties, stable merges, list removals, invalid inputs, original-source line mappings, and randomized base conversion/array removal. UI checks use a small DOM test double to cover event wiring, playback, timeline, breakpoints, input rebuilds, error handling, all 16 sets of input/output instructions, accessible field helpers, completed-result explanations, and text safety. Integrity checks keep catalog source text synchronized with downloadable files and verify local links and fragment identifiers. These are not a substitute for visual browser checks.

Additional development checks compiled all 11 Java projects in temporary directories, renaming copied files such as `MinHeap (1).java` to their declared public-class filename only in those temporary directories. Ten representative Java scenarios were compared with native execution, alongside C++ base conversion and closest-prime function checks. Original downloadable filenames and bytes remain unchanged. Browser rendering could not be verified in this environment because Chromium is incomplete and browser downloads are blocked.

## Publishing

Serve the repository root with GitHub Pages. No package manager, external font, framework, or runtime service is required.
