// Makes the stored Pandoc trees that the import read-back guard (import-readback.test.js, #187)
// imports, so that the guard runs on a machine with no Pandoc.
//
// Each Pandoc source under packages/cli/test/fixtures has the tree Pandoc printed for it
// stored beside it, as `<source>.pandoc.json`:
//
//   { "pandoc": <version>, "from": <Pandoc reader>, "source-sha256": <hash of the source>,
//     "tree": <Pandoc's JSON, unchanged> }
//
// A tree read with a reader the importer ships (the Quarto table's, `quarto.lua-smart`) also records
// the hash of the reader's file, "reader-sha256", so that the guards fail on a tree the reader, changed
// since, no longer makes, whether or not the machine has Pandoc (interchange.md, "A reader the
// importer ships").
//
// The tree is made by the importer's own runPandoc, so it is what `enscribe import` gets.
//
//   node packages/cli/test/make-pandoc-trees.mjs <source>... [--from <reader>]
//       makes the tree of each source, read with --from, else with the reader `import` picks;
//   node packages/cli/test/make-pandoc-trees.mjs --rows
//       makes the trees of the table of Pandoc's tree (below);
//   node packages/cli/test/make-pandoc-trees.mjs
//       remakes every stored tree, each with the reader written in it, and the table's.
//
// THE TABLE OF PANDOC'S TREE (packages/ehtml/interchange/pandoc.yaml, #187 slice 3). Each row's
// example, in its frame, is made into a tree the same way, and stored in one file beside the guard
// that runs the rows, interchange-pandoc-trees.json: one record for each row whose frame a reader
// reads (`row <id>`), and one for each such frame with nothing in it (`frame <name>`), which the
// guard compares a row's output with. The record's hash is the hash of the framed example.
// A table that extends Pandoc's (the Quarto table) has its own rows' trees there too, read with its
// `reader` and keyed with its name first (`quarto row <id>`, `quarto frame <name>`); the rows it
// inherits are the table of Pandoc's tree's (notes/specs/interchange.md, "`extends`").
//
// The guard reads the trees through the helpers exported here, so what a stored tree is, and
// how one is made, is stated once.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { INTERCHANGE } from '@enscribejs/ehtml/interchange';
import { runPandoc, detectFormat, pandocVersion, shippedReader } from '../src/pandoc-import.js';

// The version of the Pandoc on this machine (`3.10`), or null when there is none: read by the
// importer's one call to Pandoc (#538), and passed on to the guard.
export { pandocVersion };

export const TREE_SUFFIX = '.pandoc.json';
export const FIXTURES_DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');

export function sourceSha256(source) {
  return createHash('sha256').update(readFileSync(source)).digest('hex');
}

/** The hash of a text (a framed example of the table of Pandoc's tree). */
export function textSha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

/** The hash of the file of a reader the importer ships, for a reader named so; null for any other. */
export function readerSha256(from) {
  const file = shippedReader(from);
  return file ? sourceSha256(file) : null;
}

/** The record's field for the reader's hash, where the reader is one the importer ships. */
const readerField = (from) => {
  const hash = readerSha256(from);
  return hash ? { 'reader-sha256': hash } : {};
};

/** The stored-tree record of `source`, made now. Needs Pandoc. */
export function makeTree(source, from) {
  return {
    'pandoc': pandocVersion(),
    'from': from,
    ...readerField(from),
    'source-sha256': sourceSha256(source),
    'tree': runPandoc(resolve(source), from),
  };
}

/** The text of a stored-tree file. Indented, so that a remade tree shows as a readable diff. */
export function treeText(record) {
  return JSON.stringify(record, null, 1) + '\n';
}

/** Every file under `dir` whose name `keep` accepts: the paths, sorted. */
export function filesUnder(dir, keep) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...filesUnder(abs, keep));
    else if (keep(entry.name)) out.push(abs);
  }
  return out.sort();
}

/** Every stored tree under `dir`: the paths of the `.pandoc.json` files, sorted. */
export function storedTrees(dir = FIXTURES_DIR) {
  return filesUnder(dir, (name) => name.endsWith(TREE_SUFFIX));
}

// ─── the table of Pandoc's tree ───────────────────────────────────────────────

/** The stored trees of the table's rows, beside the guard that runs them. */
export const ROW_TREES_PATH = join(dirname(fileURLToPath(import.meta.url)), 'interchange-pandoc-trees.json');

/** A picture of one pixel, which an example names (the rows' `probe.png`, the JATS rows' `elephant.png`). */
export const PROBE_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
/** The probe's bibliography, which the frame `cited` names. */
const PROBE_BIB = '@article{probe2024, title={A Probe}, author={Probe, Ada}, journal={Probes}, year={2024}}\n@article{other2023, title={Another Probe}, author={Other, Bea}, journal={Probes}, year={2023}}\n';
/**
 * The files the rows of the table of Pandoc's tree name beside their example, written into `dir`: the
 * guards run an example's tree there, as `enscribe import` runs beside its source.
 */
export function writeRowProbeFiles(dir) {
  writeFileSync(join(dir, 'probe.bib'), PROBE_BIB);
  writeFileSync(join(dir, 'probe.png'), PROBE_PNG);
}

/**
 * The Pandoc reader that reads a frame of a table that reads Pandoc's tree (notes/specs/interchange.md,
 * "The table of Pandoc's tree"): `html` is read by Pandoc's HTML reader; `tree` by none, since it is
 * Pandoc's tree itself; every other frame by the table's `reader`, else by Pandoc's Markdown reader.
 */
export function readerOfFrame(frame, table = INTERCHANGE.pandoc) {
  if (frame === 'tree') return null;
  return frame === 'html' ? 'html' : table.reader ?? 'markdown';
}

/** The tables that read Pandoc's tree: the table of Pandoc's tree, and each table that extends it. */
export function pandocTables() {
  return Object.values(INTERCHANGE).filter((t) => t.format === 'pandoc' || t.extends === 'pandoc');
}

/** A table's own rows: for a table that extends another, those it does not inherit. */
export const ownRows = (table) => (table.import ?? []).filter((r) => !r.inherited);

/** The key of a stored tree of a table's row (`row`) or bare frame (`frame`): the table's name first, but for Pandoc's. */
export function rowTreeKey(table, kind, name) {
  return `${table.format === 'pandoc' ? '' : `${table.format} `}${kind} ${name}`;
}

/** A row's example in its frame (or the bare frame, with `example` empty). */
export function framedPandocExample(table, frame, example) {
  return table.frames.import[frame].replace('{example}', () => example);
}

/** What the table's stored trees are made from: `{ key, text, reader }`, for each row and frame a reader reads. */
export function rowTreeJobs(table = INTERCHANGE.pandoc) {
  const jobs = [];
  // A table with no import frames of its own (one that only writes, so far) has no bare frame to read.
  for (const frame of Object.keys(table.frames?.import ?? {})) {
    const reader = readerOfFrame(frame, table);
    if (reader) jobs.push({ key: rowTreeKey(table, 'frame', frame), text: framedPandocExample(table, frame, ''), reader });
  }
  for (const row of ownRows(table)) {
    const reader = readerOfFrame(row.frame, table);
    if (reader) jobs.push({ key: rowTreeKey(table, 'row', row.id), text: framedPandocExample(table, row.frame, row.example), reader });
  }
  return jobs;
}

/** The stored-tree record of a framed example, made now, through the one call to Pandoc. Needs Pandoc. */
export function makeTextTree(text, reader) {
  const dir = mkdtempSync(join(tmpdir(), 'enscribe-pandoc-row-'));
  try {
    const file = join(dir, reader === 'html' ? 'probe.html' : 'probe.md');
    writeFileSync(file, text);
    return { 'pandoc': pandocVersion(), 'from': reader, ...readerField(reader), 'source-sha256': textSha256(text), 'tree': runPandoc(file, reader) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** The stored trees of the table of Pandoc's tree, as they are written to ROW_TREES_PATH. */
export function readRowTrees() {
  return JSON.parse(readFileSync(ROW_TREES_PATH, 'utf8'));
}

function makeRowTrees() {
  const out = {};
  for (const table of pandocTables()) for (const { key, text, reader } of rowTreeJobs(table)) out[key] = makeTextTree(text, reader);
  writeFileSync(ROW_TREES_PATH, JSON.stringify(out, null, 1) + '\n');
  console.log(`${ROW_TREES_PATH}  (${Object.keys(out).length} trees, pandoc ${pandocVersion()})`);
}

function main(args) {
  if (args.length === 1 && args[0] === '--rows') { makeRowTrees(); return; }
  const at = args.indexOf('--from');
  if (at >= 0 && !args[at + 1]) throw new Error('--from needs a Pandoc reader (e.g. markdown)');
  const from = at >= 0 ? args[at + 1] : undefined;
  const sources = at >= 0 ? [...args.slice(0, at), ...args.slice(at + 2)] : args;
  const jobs = sources.length > 0
    ? sources.map((source) => ({ source, from: from ?? detectFormat(source) }))
    : storedTrees().map((tree) => ({
      source: tree.slice(0, -TREE_SUFFIX.length),
      from: JSON.parse(readFileSync(tree, 'utf8')).from,
    }));
  for (const { source, from: reader } of jobs) {
    writeFileSync(source + TREE_SUFFIX, treeText(makeTree(source, reader)));
    console.log(`${source}${TREE_SUFFIX}  (pandoc ${pandocVersion()}, -f ${reader})`);
  }
  if (sources.length === 0) makeRowTrees();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(`make-pandoc-trees: ${err?.message ?? err}`);
    process.exit(1);
  }
}
