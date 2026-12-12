// Nothing an imported document holds vanishes without a report (#187, pandoc-mapper part 3b): where
// the old mapper lost words in silence (the 3a review's B1 to B4) — the blocks and words of a table's
// cells, a figure's caption and the blocks beside its image, the markup and raw content of a
// citation's prefix, a metadata field given as several paragraphs — every word is on the page the
// import makes, and each loss is reported in its row's words, exactly the rows each input takes.
//
// The inputs are mine (fixtures/import-readback/losses/), read through their stored Pandoc trees, so
// this runs with no Pandoc; the read-back guard holds the same inputs to the read-back law.

import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INTERCHANGE } from '@enscribejs/ehtml/interchange';
import { convertPandoc } from '../src/pandoc-import.js';
import { renderArticleTreeFile } from '../src/render-document.js';
import { FIXTURES_DIR, TREE_SUFFIX } from './make-pandoc-trees.mjs';

const DIR = join(FIXTURES_DIR, 'import-readback', 'losses');
const message = (id) => INTERCHANGE.pandoc.import.find((r) => r.id === id).message;

const CASES = [
  {
    source: 'b1-cell-blocks.md',
    what: "a table's cells: a heading, a code block, a list, a line block, raw HTML, a link, a span, an image, a citation",
    words: ['Golf heading', 'hotel code', 'india juliet', 'kilo line lima line', 'november', 'oscar', 'papa words', '(Probe, 2024)'],
    rows: ['table-cell-blocks', 'table-widths', 'image-inline', 'span'],
  },
  {
    source: 'b2-figure.html',
    what: "a figure's caption of two paragraphs, and a paragraph beside its image",
    words: ['Victor caption one.', 'Whiskey caption two.', 'Uniform words in the figure.'],
    rows: ['figure-other-blocks'],
  },
  {
    source: 'b3-cite-prefix.md',
    what: "a citation's prefix holding a link, raw HTML and a note",
    words: ['see romeo Probe, 2024, p. 4', 'cf. A yankee note. Other, 2023'],
    rows: ['cite-markup'],
  },
  {
    source: 'b4-meta-blocks.md',
    what: 'a title given as two paragraphs, and a date given as a list',
    words: ['First paragraph of the zulu title Second paragraph of the zulu title', 'alpha date bravo date'],
    rows: ['meta-title-blocks', 'meta-date-blocks'],
  },
];

export function run_tests() {
  for (const c of CASES) {
    const ast = JSON.parse(readFileSync(join(DIR, c.source + TREE_SUFFIX), 'utf8')).tree;
    const reports = [];
    const tree = convertPandoc(ast, { onDropped: (m) => reports.push(m) });
    const html = String(renderArticleTreeFile(tree, { assetsDir: DIR })).replace(/\s+/g, ' ');
    for (const w of c.words) assert.ok(html.includes(w), `${c.source} (${c.what}): "${w}" is not on the page`);
    assert.deepEqual([...new Set(reports)].sort(), c.rows.map(message).sort(),
      `${c.source} (${c.what}): the run reports exactly the rows ${c.rows.join(', ')} — got ${JSON.stringify(reports)}`);
    console.log(`PASS: import-losses — ${c.what}: every word on the page, each loss reported (${c.rows.join(', ')})`);
  }
}
