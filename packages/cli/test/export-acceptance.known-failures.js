// Known failures of the export's acceptance run (export-acceptance.mjs; #536, notes/specs/interchange.md,
// "Accepted"): the (document, format) pairs whose export Quarto or LaTeX does not accept, each with the
// classes that block it. judgeRegistry holds the list to the run: a listed pair that is accepted fails,
// and an unlisted one that is not fails, so the list only shrinks.

// CLASSES: the root of each kind of failure, and who removes it.
export const CLASSES = {};

// KNOWN_FAILURES: document (repo-relative) → format → the classes that block it.
export const KNOWN_FAILURES = {};
