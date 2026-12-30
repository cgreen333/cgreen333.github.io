# Ceily Green · Portfolio

A responsive, dependency-free portfolio for GitHub Pages, built with semantic HTML, CSS, and vanilla JavaScript.

## Preview locally

Run `python -m http.server 8000` from this directory, then open http://localhost:8000. No installation or build step is needed.

## Multi-number conversion demo

The base-conversion lab accepts 1–8 comma-separated `value:base` pairs, such as `1011:2,77:8,-101:2`. Each entry can have a different base. The trace models the original program's repeated input loop, `choice` flag, conversion count, strict maximum comparison, first-wins tie handling, and final largest-entry summary. Invalid digits or bases stop the program without printing a maximum summary, matching the source.

Run `python tests/base-conversion-native.test.py` to compare 41 example/randomized input sets against the original C++ executable. The examples cover mixed bases, all-negative values, ties, zero, invalid input, and different maximum positions. No original or reviewed C++ source is changed.

## Design

The interface uses Catppuccin Mocha colors with pink and lavender accents, inspired by [Nuforms’ Catppuccin Linux desktop](https://nuforms.com/catppuccin-linux-theme/). `theme.css` is the shared final stylesheet on every page. It defines the palette, rounded desktop panels, terminal-style title bars, code colors, diagram colors, responsive adjustments, and print overrides. The design does not depend on third-party fonts, wallpapers, or remote scripts. Page copy is kept short; longer usage notes, source lists, complexity details, and verification scope are collapsed by default. Wordification links to the supplied [project demo](https://wordification.scholastechnology.com/), with the role still marked upcoming.

## Content

- `index.html`: portfolio, experience, education, and coursework.
- `csce240.html` and `coursework.css`: five C++ assignment summaries, accessible source previews, and individual file downloads.
- `coursework/csce240/`: 16 untouched student source/header files, three supplied instructor dependencies at assignment roots, 70 instructor files in separate folders, and 19 reviewed source/header variants.
- `cpp-review.html` and `cpp-quality.json`: reviewed code, scoped quality claims, and reproducible verification results.
- `styles.css`: responsive layouts, visual design, reduced-motion and print styles.
- `script.js`: combined topic search and language filters, mobile navigation, section highlighting, scroll reveals, and copy-email interaction. Content and links remain accessible without JavaScript.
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

The Java process scheduler demo preserves its source behavior: the first process is both current and queued. Heap scheduling demos use simultaneous t=0 arrivals and positive integer durations; they do not recreate randomized simulator drivers. The shape-tree demo exercises rectangles; fruit demos cover insertion/traversal. The C++ function demos use a small demo driver. The supplied Program 3 comparison files and Assignment 4 `p4functions.h` now complete the dependencies. Instructor tests, expected output, makefiles, and starter templates are preserved separately under each `instructor/` folder. Runtime demonstrations remain browser models of the original submissions, with a visible link to the separately reviewed code. None of the original student implementations are replaced.

CSCE 146 is not inferred from these uploads: the user identifies this Java batch as CSCE 145. The older JavaCode repository remains available in the archive.

## Update experience

The Wordification role and Lima One Capital Summer 2027 internship are marked as upcoming. Update their status, dates, and descriptions when the work begins. The site links to the updated HTML resume. Publish a revised PDF only when you intend to share the full document publicly.

## Python calculus notebooks

`python-calculus.html` features the three supplied PDF notebook exports: u-substitution (Lab 03), partial fractions (Lab 04), and improper integrals (Lab 06). The page documents actual libraries and methods, provides PDF links and native browser previews, and displays verified companion-code output. The homepage includes the Python collection alongside Java and C++ in the searchable lab gallery.

Public PDFs under `coursework/python-calculus/` omit browser-print footers containing local filesystem paths and clear metadata. Image-based Lab 06 is rasterized at 126 dpi and compressed for web delivery. Original uploaded PDFs remain unchanged. The public copies were visually inspected, and their page counts and hashes are recorded in `pdf-manifest.json`.

The three `lab_*_companion.py` files recreate selected worked examples from the PDF exports; they are explicitly not presented as recovered original `.py` files or complete notebook source. Lab 06's companion also uses SymPy's `lambdify`, NumPy samples, and Matplotlib to make the featured plot. The plot shows 0–10 while the symbolic calculation evaluates the limit to infinity.

Run `python tests/python-calculus.test.py` after installing `sympy numpy matplotlib pymupdf` to verify symbolic results, derivative/limit checks, numerical values, plot generation, published outputs, and PDF copies. Browser examples remain the 16 Java/C++ guided simulations; the Python page provides actual runnable local scripts and PDF coursework.

## Reviewed C++ quality

The user authorized corrected versions alongside untouched originals. `reviewed/` folders contain those variants; the original student code, supplied tests, and instructor starter code retain their original bytes. Starter files with the same names as completed implementations stay under `instructor/` and never overwrite the original coursework.

All 19 reviewed `.cc`/`.h` files (including copied instructor support dependencies) pass cpplint 2.0.2, using `--repository=. --root=.` inside each reviewed assignment. These flags define the standalone header root; no categories are disabled. The claim applies to reviewed variants, not to every original student or instructor file.

Program 3 uses `std::rotate` to eliminate the original out-of-bounds read and avoid repeated whole-array shifts. Replacement checks the provided character-buffer capacity. The Height driver uses RAII array ownership during growth and early exits, with stable library sorting. Multiple-choice questions own their arrays with `std::unique_ptr`, retain deep-copy semantics, and allocate replacement storage before replacing existing choices. Both avoid abandoned owned arrays when allocations fail.

The verification report records 27 passing supplied test targets, eight passing AddressSanitizer/UndefinedBehaviorSanitizer scenarios, and six successful explicit-array ownership probes covering normal execution and injected allocation failures. LeakSanitizer is unavailable under this host’s ptrace tracing; sanitizer runs set `detect_leaks=0`. Ownership probes track `new[]`/`delete[]`, not every possible allocation. The portfolio therefore describes verified ownership/cleanup practices rather than claiming universal leak freedom, security against data disclosure, or globally optimal algorithms.

To reproduce, install `cpplint==2.0.2`, then run:

```sh
python tests/verify_cpp.py --report /tmp/cpp-quality.json
```

The verifier needs Python, g++, and make. It copies fixtures and reviewed source into temporary directories. A standalone cpplint script can be supplied with `--cpplint /path/to/cpplint.py`. `coursework/csce240/source-manifest.json` records hashes of untouched original and instructor files; the report records reviewed source hashes.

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


## Portfolio browsing

The homepage leads with the independent ASCII project and marks Wordification as upcoming. The lab gallery links directly to all 16 Java/C++ simulations and the Python notebook collection. With JavaScript it initially shows six entries; language filters and topic search combine, and a clear action recovers from empty searches. Without JavaScript every entry is available. Original source collection pages and URLs remain available.

Labs place output immediately after inputs. Run program applies the current input; Explore steps prepares a trace and opens the execution controls. Closing execution details pauses playback. Source downloads, breakpoints, variables, and timeline controls remain available.

`portfolio.css` is the shared presentation layer loaded after the existing styles. It preserves the Catppuccin palette, reduces decorative window framing, provides responsive grids, and respects reduced-motion preferences.

Focused interaction checks:

```sh
node tests/course-cards.test.cjs
node tests/ascii-demo.test.cjs
node tests/lab-engine.test.cjs
node tests/lab-ui.test.cjs
```

The gallery and UI checks use DOM test doubles; they do not verify rendered layouts.
