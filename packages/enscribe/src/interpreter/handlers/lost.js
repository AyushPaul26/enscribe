// The loss mark, <lost> (packages/ehtml/elements/lost.md; #187 item 15): where an import could not
// bring something across, the imported document holds <lost what=… | words> at that spot. It is
// rendered as the import's flag, in the ??…?? marker family of the parse and tag errors:
//
//   <span class="import-error">??import: WHAT — WORDS (source line N)??</span>
//
// The words are the mark's content (the row's message an importer wrote, or what the author left).
// The same flag on the page whether it comes from the import directly or from the .emd it wrote.

import { extractPlainText } from '../lib/ast-helpers.js';

export function lostHandler(_state, node) {
  const what = node.kwargs?.what ?? '(unknown)';
  const words = Array.isArray(node.content) ? extractPlainText(node.content) : String(node.content ?? '').trim();
  const line = node.kwargs?.line;
  const text = `??import: ${what}${words ? ` — ${words}` : ''}${line ? ` (source line ${line})` : ''}??`;
  // `what` and `line` as the vocabulary maps them (elements/lost.md): data-what, data-source-line.
  const properties = { className: ['import-error'], dataWhat: what };
  if (line) properties.dataSourceLine = line;
  const el = {
    type: 'element',
    tagName: 'span',
    properties,
    // data.verbatim: the words are the importer's, as written; smart typography must not curl them.
    children: [{ type: 'text', value: text, data: { verbatim: true } }],
  };
  if (node.position) el.position = node.position;
  return el;
}
