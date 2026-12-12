// The Quarto reader (notes/specs/interchange.md, "The Quarto reader"; #187 slice 7, #636): the pre-pass
// before Pandoc's Markdown reader for the two text patterns it cannot read, a code cell's fence and a
// shortcode. The Quarto table names it as its reader (`quarto.lua-smart`), and the importer ships it
// (src/readers/quarto.lua; "A reader the importer ships").
//
// Each case runs the reader through the one call to Pandoc (runPandoc), on an input of its own under
// test/quarto-reader/ (not under fixtures/, where every importable file must have a stored tree). With
// no Pandoc on PATH the cases that need it are skipped, and one line says how many.
import assert from 'node:assert';
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { INTERCHANGE } from '@enscribejs/ehtml/interchange';
import { runPandoc, detectFormat, shippedReader, pandocVersion, hasPandoc } from '../src/pandoc-import.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUTS = join(__dirname, 'quarto-reader');
const READER = INTERCHANGE.quarto.reader;
const quiet = () => {};

/** Pandoc's tree of an input, read with `reader` (the Quarto table's, unless another is given). */
const read = (name, reader = READER, onMessage = quiet) => runPandoc(join(INPUTS, name), reader, { onMessage });

/** Every node of Pandoc's tree whose kind is `t`, in document order. */
function nodes(tree, t) {
  const out = [];
  (function walk(x) {
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (!x || typeof x !== 'object') return;
    if (x.t === t) out.push(x);
    for (const v of Object.values(x)) if (v && typeof v === 'object') walk(v);
  })(tree);
  return out;
}
const codeBlocks = (tree) => nodes(tree, 'CodeBlock').map((n) => ({ classes: n.c[0][1], attrs: n.c[0][2], text: n.c[1] }));
const words = (tree) => nodes(tree, 'Str').map((n) => n.c);

export function run_tests() {
  const version = pandocVersion?.() ?? (hasPandoc() ? 'unknown version' : null);
  const failures = [];
  const passed = [];
  let skipped = 0;
  const check = (name, needsPandoc, body) => {
    if (needsPandoc && !version) { skipped++; return; }
    try {
      const note = body();
      passed.push(note ? `${name} (${note})` : name);
    } catch (e) {
      failures.push(`${name}: ${e?.message ?? e}`);
    }
  };

  check('the Quarto table reads with the reader the importer ships, found by its file name alone', false, () => {
    assert.equal(READER, 'quarto.lua-smart', 'the Quarto table\'s reader');
    assert.equal(detectFormat('paper.qmd'), READER);
    assert.equal(detectFormat('paper.Rmd'), READER, 'an R Markdown file is read by the same reader');
    assert.equal(shippedReader('quarto.lua-smart'), join(__dirname, '..', 'src', 'readers', 'quarto.lua'), 'the name is the shipped file');
    assert.equal(shippedReader('./quarto.lua'), null, 'a name with a folder is the caller\'s');
    assert.equal(shippedReader('no-such-reader.lua'), null, 'a name the importer ships no file of is not one of its readers');
    assert.equal(shippedReader('markdown-smart'), null, 'a reader that is not a file is not one');
  });

  check('a file with no cell and no shortcode gives exactly the tree markdown-smart gives', true, () => {
    for (const name of ['plain.qmd', 'not-cells.qmd', 'in-comment.qmd', 'in-example.qmd']) {
      assert.deepEqual(read(name), read(name, 'markdown-smart'), `${name}: the same tree`);
    }
    return 'four inputs: headings and their ids, quotation marks, a link to a heading, fences, raw content, a note; what is not a cell; a cell\'s fence in a comment and in a code block';
  });

  check('a cell is a code block: its language, the class cell, its options as written, its text as typed', true, () => {
    const blocks = codeBlocks(read('cells.qmd'));
    const want = [
      { classes: ['r', 'cell'], attrs: [], text: 'x <- c(1, 2, 3)\nmean(x)' },
      { classes: ['python', 'cell'], attrs: [], text: '#| label: fig-wave\n#| echo: false\ncounts = [3, 1, 4]\n\n# Totals for each site\n*head, tail = counts\nnote = """\n$a + b$ stays as typed\n"""' },
      { classes: ['r', 'cell'], attrs: [['options', 'setup, echo=FALSE']], text: 'library(stats)' },
      { classes: ['r', 'cell'], attrs: [['options', 'include=FALSE']], text: 'y <- 2' },
      { classes: ['python', 'cell'], attrs: [], text: 'md = """\n```\nnot a fence of the document\n```\n"""' },
      { classes: ['r', 'cell'], attrs: [], text: 'z <- 3' },
      { classes: ['R', 'cell'], attrs: [], text: 'w <- 4' },
    ];
    assert.deepEqual(blocks, want, 'each cell, as written');
    return '7 cells: a blank line and lines that start with #, * and $; header options; a comma after the language; an inner fence; in a list item; a capital; a space before the brace';
  });

  check('a shortcode is a span classed shortcode, as written; an escaped one is its text; in code and in an address, as typed', true, () => {
    const tree = read('shortcodes.qmd');
    const spans = nodes(tree, 'Span').filter((s) => s.c[0][1].includes('shortcode'));
    const written = spans.map((s) => nodes(s.c[1], 'Str').map((x) => x.c).join(' '));
    assert.deepEqual(written, ['{{< meta title >}}', '{{< kbd Ctrl-C >}}', '{{< pagebreak >}}'], 'three shortcodes in running text, each as written');
    assert.ok(words(tree).includes('{{<') && words(tree).join(' ').includes('{{< meta title >}}'), 'the escaped shortcode is its text, {{< … >}}');
    assert.equal(codeBlocks(tree)[0].text, 'print("{{< meta title >}}")', 'in code, as typed');
    const [link] = nodes(tree, 'Link');
    assert.equal(link.c[2][0], '{{< meta guide-url >}}', 'in a link\'s address, as typed');
  });

  check('a word of the author\'s that looks like a placeholder arrives as typed', true, () => {
    const tree = read('placeholder-words.qmd');
    const typed = words(tree).join(' ');
    for (const w of ['enscribecell1e,', 'enscribecellq,', 'enscribeshortcode2e', 'enscribeshortcodeq.', 'enscribeshortcode1e.']) assert.ok(typed.includes(w), `"${w}" as typed: ${typed}`);
    assert.equal(nodes(tree, 'Code')[0].c[1], 'enscribecell1e', 'in inline code, as typed');
    assert.deepEqual(codeBlocks(tree), [{ classes: ['r', 'cell'], attrs: [], text: 'x <- 1 # enscribecell1e' }], 'the cell is a cell, its text as typed');
    assert.equal(nodes(tree, 'Span').filter((s) => s.c[0][1].includes('shortcode')).length, 1, 'the shortcode is one');
  });

  check('a cell\'s fence in an HTML comment, or in a code block that shows Markdown, arrives as typed', true, () => {
    const [comment] = nodes(read('in-comment.qmd'), 'RawBlock');
    assert.equal(comment.c[1], '<!--\n```{r}\nx <- 1\n```\n-->', 'the comment, as typed');
    const [example] = codeBlocks(read('in-example.qmd'));
    assert.deepEqual(example, { classes: ['markdown'], attrs: [], text: 'A cell, shown:\n\n```{r}\nx <- 1\n```' }, 'the example, as typed, not a cell');
  });

  check('Windows line endings: a cell is read as with Unix line endings', true, () => {
    const dir = mkdtempSync(join(tmpdir(), 'enscribe-quarto-crlf-'));
    try {
      const crlf = join(dir, 'crlf.qmd');
      writeFileSync(crlf, readFileSync(join(INPUTS, 'lf.qmd'), 'utf8').replace(/\n/g, '\r\n'));
      const tree = runPandoc(crlf, READER, { onMessage: quiet });
      assert.deepEqual(tree, read('lf.qmd'), 'the same tree');
      assert.deepEqual(codeBlocks(tree), [{ classes: ['r', 'cell'], attrs: [['options', 'setup, echo=FALSE']], text: 'x <- 1\n\n# A comment' }]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  check('a warning of Pandoc\'s names the line, and the file where Pandoc takes named text', true, () => {
    const said = [];
    read('warn.qmd', READER, (m) => said.push(m.text));
    assert.equal(said.length, 1, `one warning: ${said.join(' | ')}`);
    assert.match(said[0], /Duplicate note reference '1' at (warn\.qmd )?line 5 column 1/, said[0]);
    // Pandoc 3.10 takes text under a name; 3.6.3 takes only its own sources, and is given the text alone
    // (measured on both). LIFESPAN: the second branch, until Enscribe requires a Pandoc that takes it.
    const [major, minor] = String(version).split('.').map(Number);
    if (major > 3 || (major === 3 && minor >= 10)) { assert.ok(said[0].includes('at warn.qmd line 5'), `names the file: ${said[0]}`); return `Pandoc ${version}: the file and the line`; }
    return `Pandoc ${version} takes no named text: the line, under the file's name in the run's report`;
  });

  check('the reader writes no file', true, () => {
    const before = readdirSync(INPUTS).sort();
    for (const name of before) if (name.endsWith('.qmd')) read(name);
    assert.deepEqual(readdirSync(INPUTS).sort(), before, 'the folder holds what it held');
  });

  check('a reader of one\'s own with the same file name, given with its folder, is the caller\'s', true, () => {
    const dir = mkdtempSync(join(tmpdir(), 'enscribe-own-reader-'));
    try {
      copyFileSync(join(__dirname, 'pandoc-call', 'reader', 'lines-reader.lua'), join(dir, 'quarto.lua'));
      const own = runPandoc(join(INPUTS, 'lf.qmd'), relative(process.cwd(), join(dir, 'quarto.lua')), { onMessage: quiet });
      assert.ok(nodes(own, 'CodeBlock').length === 0 && nodes(own, 'Para').length > 3, 'the caller\'s reader read it: each line a paragraph');
      const ours = runPandoc(join(INPUTS, 'lf.qmd'), 'quarto.lua', { onMessage: quiet });
      assert.equal(nodes(ours, 'CodeBlock').length, 1, 'the file name alone is the importer\'s reader');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  for (const name of passed) console.log(`PASS: quarto-reader — ${name}`);
  if (skipped) console.log(`SKIP: quarto-reader — ${skipped} cases skipped (no Pandoc on PATH)`);
  assert.equal(failures.length, 0, `quarto-reader: ${failures.length} case(s) failed:\n${failures.map((f) => `  - ${f}`).join('\n')}`);
}
