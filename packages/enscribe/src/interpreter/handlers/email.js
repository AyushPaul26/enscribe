// <email> handler (#487) — an email shows its address as a mailto: link, however the field is
// written: an <email> line, `email=` on <author> (the gate lifts it to the same element), or an
// <email> read from JATS. The document holds only the address; the link is made here, when the
// page is rendered, from the element's words (packages/ehtml/elements/email.md).
//
// The link is the element's own. An address the reader found in its words is already words
// (the gate: a link's words hold no link), so the words are wrapped once. Words that hold a link
// of their own are left as they are, so no link is put inside a link; no words, no link. The link
// shows the address, so its words keep their characters as typed (keepAddressAsTyped, a.js).

import { schemaDispatch } from '../interpret-plugin.js';
import { extractPlainText } from '../lib/ast-helpers.js';
import { keepAddressAsTyped } from './a.js';

export function emailHandler(state, node, vocab) {
  const el = schemaDispatch(state, node, vocab);
  const words = extractPlainText(el.children ?? []);
  if (!words || holdsLink(el)) return el;
  const href = words.startsWith('mailto:') ? words : `mailto:${words}`;
  const link = { type: 'element', tagName: 'a', properties: { href }, children: el.children };
  keepAddressAsTyped(link);
  el.children = [link];
  return el;
}

/** Whether a hast element holds an <a> at any depth. */
function holdsLink(el) {
  return (el.children ?? []).some((c) => c.type === 'element' && (c.tagName === 'a' || holdsLink(c)));
}
