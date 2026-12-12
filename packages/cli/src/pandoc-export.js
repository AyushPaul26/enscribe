// Pandoc bridge for `enscribe export` (#536; notes/specs/interchange.md, "Export through Pandoc's
// tree"): an Enscribe document's canonical tree becomes Pandoc's tree by the export rows of the
// disposition tables, and Pandoc's own writer writes the file.

import { VOCABULARY } from '@enscribejs/ehtml';

// ─── The canonical tree, as the tables' selectors see it ────────────────────
//
// What a selector sees of a node of the canonical tree: the one statement of it, for the exporter,
// which takes rows by it, and for the guard of the disposition tables, which reads every export row's
// `from` (and an import row's `to`) in the canonical tree by it. The importer states Pandoc's side
// (`pandocView`).

// How the canonical tree writes four constructs as Markdown nodes, by design: a paragraph is a
// <p> (elements/p.md), a list and its items are <list> and <li> (notes/specs/lists.md: <list>
// lowers to a Markdown list at the gate), and a comment is an `html` node. Permanent.
const CANONICAL_MDAST = { paragraph: 'p', list: 'list', listItem: 'li', html: 'comment' };

// TEMPORARY: Markdown nodes the gate does not yet make into the element they stand for. Each
// entry names the issue that removes it, and a probe; the guard fails when the gate rewrites the
// probe's node, so the entry is deleted then (Ariel's ruling on the dispositions-table note).
export const GATE_GAPS = [
  { type: 'code', element: 'code-block', issue: '#480', probe: 'Alpha.\n\n```python\nx = 1\n```\n\nBravo.\n' },
  { type: 'blockquote', element: 'blockquote', issue: '#480', probe: '> A quotation.\n' },
  { type: 'thematicBreak', element: 'hr', issue: '#480', probe: 'Alpha.\n\n---\n\nBravo.\n' },
  { type: 'break', element: 'br', issue: '#481', probe: 'Alpha  \nbravo.\n' },
];
const MDAST_ELEMENT = { ...CANONICAL_MDAST, ...Object.fromEntries(GATE_GAPS.map((g) => [g.type, g.element])) };

/** What a selector sees of a canonical tree node: its name, classes and attributes (null: no construct). */
export function enscribeView(node) {
  if (node?.type === 'enscribeTag') {
    const attrs = new Map();
    for (const [k, v] of Object.entries(node.kwargs ?? {})) attrs.set(k, String(v));
    for (const [k, v] of Object.entries(node.booleans ?? {})) attrs.set(k, String(v));
    const names = (VOCABULARY[node.tagname]?.enscribe_attributes?.positional ?? []).map((p) => p.name);
    (node.positional ?? []).forEach((v, i) => { if (names[i]) attrs.set(names[i], String(v)); });
    if (node.id) attrs.set('id', String(node.id));
    return { name: node.tagname, classes: node.classes ?? [], attrs };
  }
  const name = MDAST_ELEMENT[node?.type];
  if (!name) return null;
  const attrs = new Map();
  for (const [k, v] of Object.entries(node)) if (['string', 'number', 'boolean'].includes(typeof v) && k !== 'type' && k !== 'value') attrs.set(k, String(v));
  // A list's `marker=` is kept as its style (notes/specs/lists.md): read it back as the attribute.
  const marker = /list-style-type:\s*([\w-]+)/.exec(node.data?.hProperties?.style ?? '');
  if (node.type === 'list' && marker) attrs.set('marker', marker[1]);
  return { name, classes: [], attrs };
}
