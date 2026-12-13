# Ceily Green · Portfolio

A responsive, dependency-free portfolio for GitHub Pages, built with semantic HTML, CSS, and vanilla JavaScript.

## Preview locally

Run `python -m http.server 8000` from this directory, then open http://localhost:8000. No installation or build step is needed.

## Content

- `index.html`: portfolio, experience, education, and coursework.
- `csce240.html` and `coursework.css`: five C++ assignment summaries, accessible source previews, and individual file downloads.
- `coursework/csce240/`: 16 original C++ source/header files, organized by assignment with availability notes.
- `styles.css`: responsive layouts, visual design, reduced-motion and print styles.
- `script.js`: course filters, mobile navigation, section highlighting, scroll reveals, and copy-email interaction. Content and links remain accessible without JavaScript.
- `resume.html`: accessible web resume including upcoming roles.
- The existing `files/resume.pdf` is preserved in GitHub but is not linked from this redesign. The newly supplied PDF is not included in this change.
- Existing CSCE 190 files and images remain available at their original URLs.

## Add coursework

CSCE 240 contains the five supplied assignments, with source bytes and original attribution preserved. Program 3 references a missing `p3compares.h`; Assignment 4 references a missing `p4functions.h`. No replacement headers or drivers have been invented. The coursework page describes what was included without claiming the samples are complete or production-ready.

CSCE 146 still needs Java/DSA source files. Replace its “Code samples will be added here” paragraph when those are available. `JavaCode` remains under CSCE 145 because the original site identifies it as Algorithmic Design I.

## Update experience

The Wordification role and Lima One Capital Summer 2027 internship are marked as upcoming. Update their status, dates, and descriptions when the work begins. The site links to the updated HTML resume. Publish a revised PDF only when you intend to share the full document publicly.

## Publishing

Serve the repository root with GitHub Pages. No package manager, external font, framework, or runtime service is required.
