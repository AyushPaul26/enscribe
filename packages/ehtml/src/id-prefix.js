// The prefix of an element's id (the `id_prefix` field, packages/ehtml/SPEC.md), read from the
// vocabulary: the one statement of which prefix an element's id takes, so that a reference resolves
// and prints the element's word. A converter that gives an element an id reads it here.

import { VOCABULARY } from './data.js';

/**
 * The prefix an id of `element` is written with (`eqn` for `display-math`, `fig` for `fig` and its
 * alias `figure`), or null when the element declares none. Where the prefix depends on one attribute
 * (a book part's `type`), `attributes` gives that attribute's value; a value the field does not name
 * has no prefix.
 *
 * @param {string} element - a vocabulary name, or an alias of one
 * @param {Record<string, string>} [attributes]
 * @returns {string | null}
 */
export function idPrefixOf(element, attributes = {}) {
  const field = VOCABULARY[element]?.id_prefix;
  if (field === undefined) return null;
  if (typeof field === 'string') return field;
  const [[name, byValue]] = Object.entries(field);
  return byValue[attributes[name]] ?? null;
}
