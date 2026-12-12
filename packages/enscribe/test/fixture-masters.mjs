// The fixture corpora's one answer to "which .emd files are a master's children" (#620).
//
// A master's children are exactly the files the assembler reads when it assembles that master — the
// loader is the discovery, so a section file named inside a chapter file, or an included file, at any
// depth, counts as a child and never as a standalone fixture (nor, when it names files itself, as a
// master of its own). Shared by render-fixtures.js (a child gets no standalone golden) and
// render-parity.test.js (a child is parity-checked inside its master, not on its own).

import { readFileSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { buildEnscribePipeline, assembleMasterDocument, hasMasterSrcEntries } from '../src/interpreter/index.js';

const proc = buildEnscribePipeline({});

/** Whether `.emd` source text is a master: its parse carries a src entry (the structural gate, #426). */
export function isMasterSource(src) {
  return hasMasterSrcEntries(proc.parse(src));
}

/**
 * Every file the assembler reads for the masters among `emdPaths` (absolute paths), as absolute
 * paths. Each master is assembled the way the command line assembles it: paths resolved against the
 * master's folder, the master's own name at the head of the include chain.
 * @param {string[]} emdPaths
 * @returns {Set<string>}
 */
export function consumedChildren(emdPaths) {
  const consumed = new Set();
  for (const p of emdPaths) {
    const src = readFileSync(p, 'utf8');
    if (!isMasterSource(src)) continue;
    const dir = dirname(p);
    assembleMasterDocument({
      source: src,
      parse: (s) => proc.parse(s),
      resolve: (rel) => join(dir, rel),
      readFile: (file) => {
        const text = readFileSync(file, 'utf8');
        consumed.add(file);
        return text;
      },
      selfSrc: basename(p),
    });
  }
  return consumed;
}
