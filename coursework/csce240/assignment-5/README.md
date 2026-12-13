# CSCE 240 · A polymorphic question hierarchy

The source files at this directory's top level are the original submission plus the newly supplied instructor dependencies. Original student code is unchanged.

- `instructor/` preserves all uploaded tests, expected output, makefiles, and starter templates, including empty files. These are separate from the completed student implementations.
- `reviewed/` contains corrected variants and the support files needed to build them. All reviewed `.cc` and `.h` files pass cpplint 2.0.2 using `--repository=. --root=.` from this directory's `reviewed/` folder, without disabled check categories.
- The portfolio's guided demo continues to follow the original source. `cpp-review.html` shows reviewed variants and measured checks.

Reviewed changes: Uses independently owned answer arrays, deep copying, and allocate-before-replace updates. RAII releases partially created arrays if allocation fails.

Run `python tests/verify_cpp.py --report /tmp/cpp-quality.json` from the repository root after installing cpplint 2.0.2. The verifier combines the instructor files with reviewed implementations only inside temporary directories, then runs the supplied sample tests, sanitizer scenarios, and array-ownership probes. See the report for scope and limitations; universal memory-leak freedom or optimality is not claimed.
