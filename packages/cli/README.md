# @enscribejs/cli

The `enscribe` command-line tool — a thin layer over the Enscribe pipelines for
rendering documents to HTML, exchanging JATS XML, and rewriting source between
authoring registers. It adds no capability the library does not already have; it
is a convenient command-line front end.

## Install

```bash
npm install -g @enscribejs/cli
```

This puts an `enscribe` command on your PATH. (Without a global install, run it
via `npx @enscribejs/cli …`.)

## Commands

### `enscribe render`

Render an `.emd` file to HTML. The default output is a **complete, styled,
standalone HTML page** — doctype, a `<title>` derived from the document, and the
default stylesheet inlined — that opens and reads on its own. Use `--fragment`
for the bare eHTML fragment when embedding in a larger page.

```bash
enscribe render paper.emd                 # standalone HTML page to stdout
enscribe render paper.emd -o paper.html   # to a file
enscribe render paper.emd --fragment      # bare eHTML fragment (no doctype/head/CSS)
enscribe render paper.emd --css house.css # link YOUR stylesheet instead of inlining the default
enscribe render --emit-css > enscribe.css # print the default stylesheet and exit (no input needed)
enscribe render paper.emd --no-embed      # link fonts / KaTeX CSS from CDNs
enscribe render paper.emd --dsl-mode live-link
```

Options: `-o, --output <file>`, `--fragment` (emit the bare eHTML fragment — no
doctype/head/stylesheet), `--css <path-or-url>` (link the given stylesheet from
`<head>` instead of inlining the default), `--emit-css` (print the default
stylesheet and exit), `--title <text>` (override the derived page title),
`--embed` (default) / `--no-embed`,
`--dsl-mode <skip|live-link|live-inline|static>`, `--toc` (a table-of-contents
sidebar — for a book it is the left chapter rail of the reading interface;
`--toc=auto` shows it only past three sections), `--theme
<default|modern|compact|tufte>` (inject a theme's token overrides),
`--chapter-nav` (opt into the single-chapter PAGING view for a book with
`--toc`; default off — the book renders as one scrolling document with
chapter-navigation chrome), `--quiet`.

### `enscribe export-jats`

Export an `.emd` file to JATS 1.3 Archiving and Interchange XML (BITS 2.0 for
books).

```bash
enscribe export-jats paper.emd                # XML to stdout
enscribe export-jats paper.emd -o paper.xml   # XML to a file
```

### `enscribe export`

Export an `.emd` file to Quarto (`.qmd`) or LaTeX (`.tex`) through
[pandoc](https://pandoc.org): the document becomes pandoc's tree, by the rows of
the table of pandoc's tree, and pandoc's own writer writes the file.

```bash
enscribe export paper.emd --to quarto -o paper.qmd
enscribe export paper.emd --to latex -o paper.tex
enscribe export paper.emd --to latex          # LaTeX to stdout
```

What does not translate is reported in plain words, each once with its count;
the docs page "What translates" lists every construct and what it becomes. The
same two limits as `import` apply (`--pandoc-time`, `--pandoc-memory`).
**Requires Pandoc 3.10 or later on `PATH`.** A document holding a construct the export does
not write yet stops with one line naming it, and nothing is written.

Beside the output the export writes what the output names: the document's
libraries as one BibTeX file (`paper.bib`, which LaTeX's output cites with
biblatex), and the pictures the document holds, in a folder (`paper-media/`). It
replaces a `.bib` only if it wrote it; a `.bib` it did not write stops the export
with one line.

### `enscribe lift`

Rewrite a document that mixes markdown idioms (`# Title`, `**bold**`), sigil
shorthands (`<# Title #>`), and canonical tags into equivalent source in
canonical form (`<section | Title>`, `<b | bold>`).

```bash
enscribe lift paper.emd                  # canonical source to stdout
enscribe lift paper.emd -o canonical.emd # to a file
```

The output re-parses to the same document (round-trip fidelity) for common
documents. `enscribe lift --help` says which forms are not written as named tags.

### `enscribe lower`

The reverse of `lift`: rewrite canonical (or mixed) source toward the shorter
authoring registers. By default it lowers sections to sigil shorthands
(`<section | Title>` → `<# Title #>`); with `--markdown` it additionally emits
markdown idioms (`## Title`, `**bold**`, `*italic*`, `~~strike~~`) wherever they
are lossless.

```bash
enscribe lower paper.emd              # toward sigil shorthands
enscribe lower paper.emd --markdown   # toward markdown idioms where lossless
```

A construct that carries attributes a register can't express stays in the fuller
form — e.g. an id-bearing section keeps a sigil (`<# #sec:intro | Title #>`) even
under `--markdown`, because a markdown heading cannot carry the id.

Like `lift`, `lower` parses through the same `strict-mode`-aware path, so a
`sigil`/`canonical` document's literal markdown and sigils stay literal across the
round-trip.

### `enscribe import-jats`

Import a JATS XML article into Enscribe — a **complete, styled standalone HTML
page** by default (the same standalone document `render` emits, so `--fragment`,
`--css`, `--emit-css`, and `--title` apply), or canonical `.emd` source with
`--emd`.

```bash
enscribe import-jats paper.xml                 # → HTML on stdout
enscribe import-jats paper.xml -o paper.html   # → HTML to a file
enscribe import-jats paper.xml --emd           # → canonical .emd source
```

Import is **incremental and deliberately lossy** (JATS's vocabulary is far larger
than eHTML's). Today it maps document structure (article/front/body/sections,
paragraphs, lists, block quotes), inline formatting (bold, italic, underline,
strike, monospace, super/subscript, links), citations & bibliography
(`<xref ref-type="bibr">` → `<cite>`, `<ref-list>` → a BibTeX `<library>` plus a
`<bibliography>`), math (`<inline-formula>`/`<disp-formula>` from `<tex-math>`
or MathML), figures, tables, cross-references, and footnotes (`<fig>`,
`<table-wrap>` → CSV, `<xref>` → `<ref>`, inlined `<fn>` → `<note>`), and the
theorem family, DSL blocks, and code listings (`<statement>` → theorem/lemma/…,
a DSL `<fig><preformat>` → `<mermaid>`/`<abc>`, `<preformat>` → code). Reader-facing
apparatus (keywords, acknowledgments, funding, appendices, glossary) is preserved
as readable content; pure publishing metadata (journal-meta, article-ids,
permissions, page positioning) is dropped silently; anything unfamiliar warns
once. See the `jats-import` module
([`@enscribejs/cli/jats-import`](./src/jats-import/index.js)) for the current
mapping.

### `enscribe import`

Import LaTeX, Quarto, DOCX — anything [pandoc](https://pandoc.org) reads — into
Enscribe: a **complete, styled standalone HTML page** by default (the standalone
flags `--fragment`, `--css`, `--emit-css`, and `--title` apply, as for `render`),
or canonical `.emd` source with `--emd`.

```bash
enscribe import paper.tex -o paper.html     # LaTeX → HTML
enscribe import paper.tex --emd -o paper.emd
enscribe import slides.qmd -o slides.html   # Quarto
enscribe import report.docx -o report.html  # DOCX
enscribe import notes.rst --from rst        # override format detection
```

Enscribe runs pandoc on the input, in the input's folder (so `\input` and
`\include` resolve as LaTeX resolves them) and under a time and a memory limit
(`--pandoc-time <seconds>`, default 120; `--pandoc-memory <size>`, default `2g`),
because some inputs make pandoc read without end. It converts pandoc's AST to
Enscribe — sections, inline formatting, math, figures, tables (CSV for simple,
raw HTML for spanning), lists, and footnotes. A `.qmd` or `.Rmd` file is read as
Quarto reads it: Pandoc's Markdown reader, after a pre-pass for code cells and
shortcodes. Each code cell (` ```{r} `, ` ```{python} `, ` ```{r setup, echo=FALSE} `)
becomes a listing of its code, its `#|` lines included, with its header's options
kept for export; nothing runs, and the run says so once. Inline expressions
(`` `r mean(x)` ``) and shortcodes (`{{< meta title >}}`) are kept as typed, and
reported. A line holding only `{{< include _part.qmd >}}` is replaced by that file's
text, as Quarto does, and the run names the files; the split into files is not kept.
**Requires Pandoc 3.10 or later on `PATH`**;
if it's missing or older you get one line and a pointer to <https://pandoc.org/installing.html>. The
format is detected from the extension (`.tex .qmd .Rmd .md .docx .rst .adoc .org …`),
overridable with `--from`. A `.qmd` or `.Rmd` is read with Quarto's own conventions,
from the Quarto table: `@fig-x` and its kin become cross-references, Quarto's labels
become Enscribe's (`fig-river` is `fig:river`), an equation's `{#eq-x}` label is its
id, only labelled equations, figures and tables are numbered, and references print
Quarto's words ("Figure 1"). Citations resolve from the files the document's
`bibliography` field names: each is written as a `<library src>` naming the file
(with `--emd`, at a path from the folder the `.emd` is written to), and a named
file that does not exist is said once. A picture the document names that is not
there is said, one line for each. A Word, OpenDocument, EPUB or RTF file holds its
pictures inside it, and so does a notebook what its cells printed; the import does
not write them out ([#677](https://github.com/enscribejs/enscribe/issues/677)), so
the run says that each was not brought over. A `.tex` is read with LaTeX's own conventions,
from the LaTeX table: each `\label` is renamed by the element it names (`eq:newton`
on an equation is `eqn:newton`); `\ref`, `\eqref`, `\autoref` and `\cref` become
references, `\ref` printing the number after the word the author typed; displays are
numbered as LaTeX numbers them, by environment; theorems and proofs keep their kind,
label and title; an article's sections are numbered; and `\appendix` makes the sections
after it appendices. LaTeX's typesetting commands are not carried, and each loss is
reported: what Pandoc's reader leaves out of its tree (a command it skips, a file it
cannot find) is said once for each command or file, with its lines, the preamble's
settings and the packages are counted in one line each, and the body's comments are
counted with their lines. The page "What translates" lists every row.

### Help and version

```bash
enscribe --help
enscribe render --help
enscribe --version
```

## Exit codes

`0` on success, `1` on error (missing input, unknown command, unreadable file).
