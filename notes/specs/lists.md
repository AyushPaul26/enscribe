# Lists — `<list>` / `<li>`  (marker model, HTML-shaped eHTML)

## Shape
Lists work like sections: a marker, then content after it. `<li>` marks an item; the
item's content is everything after `<li>` until the next item marker, a nested `<list>`,
or `</list>`. No pipe, no wrapper — items aren't bounded by `>`. That is what makes
nesting clean.

Authoring: `<list>` / `<li>`. eHTML: HTML (`ul` / `ol` / `li`). Render: identity.

## Item markers — three registers, one eHTML
- Canonical: `<li>`
- Sigil: `<->` or `<*>`  (interchangeable, like markdown's two bullet chars)
- Markdown: `-` or `*`
All mark an item the same way.

## Item content
Runs after the marker until the next marker / nested `<list>` / `</list>`. It can be
multiple paragraphs — they follow the normal paragraph rules and need no indentation.

**The marker is only the marker.** What follows it on its line (after the spaces) is read as
that line would be read on its own. So the item's first paragraph is a paragraph like any
other: a line directly under it continues it (`shorthand-syntax.md`, "A tag that sits in a line
of text"), and a tag opened on the marker's line holds it open across lines ("A tag holds its
paragraph open"). A block may begin right after the marker: `<li> > a quote` is a quote,
`` <li> ``` `` opens a code fence, and `<li> - x` is an empty item followed by the item `x`, as
`- x` on a line of its own inside a `<list>` is (§"Item markers").

**Where an item ends.** A line that begins with a marker starts the next item — a tag still
open in the item's paragraph is unclosed there and flagged in its own item, as in a Markdown
list item — unless a block begun in the item still owns its lines (a code fence, an HTML block,
a nested `<list>`, a tag that begins its own line), whose line it then is.
(Ruled 2026-12-12, #484: a forgotten `>` costs one item, not the rest of the list, and the two
spellings of one list give one page.)
A single-paragraph item stays bare while a multi-paragraph item wraps: this is the
**tight/loose** content-model state (`<item>` carries `contains: [inline, block]`),
defined in `notes/specs/shape-tokens.md` §"Content model and single-paragraph wrapping".

## Recognition
Markers are recognized only at flow position — a marker begins a line. An inline
`<-` / `->` in prose (R's `x <- y`, an arrow) is never claimed. A marker is read as
Markdown's `-` is: as a container that opens at the start of a line (after at most three
spaces) and holds the item's lines, so it is claimed ahead of every block construct and
the HTML tag name `li` is no collision here. A marker outside a `<list>` has no item to attach to and renders
literally (an unknown tag).

## `<list {args}>` container
- Explicit `</list>` close.
- Ordered vs unordered is the element: `<list>` → `ul`; `<list ordered>` → `ol`.
- `marker=` sets CSS `list-style-type`, passed straight through (decimal, lower-roman,
  upper-alpha, disc, …). `start=N`, `reversed` on ordered lists. Unknown → default + flag.

## Nesting
A `<list>…</list>` inside an item. The nested list belongs to that item; the next outer
`<li>` resumes the outer list.

## eHTML / export
Lowers to `ul`/`ol` + `li` (render is identity). JATS export translates to
`<list list-type>` / `<list-item>`.

## Round-trip
`<list>`/`<li>` ↔ eHTML ↔ sigil markers, lossless. Markdown `-`/`*` is the lossy register.

## Strict-mode
- `off`: `<li>`, `<->`/`<*>`, and `-`/`*` all author.
- `sigil`: `<li>` and `<->`/`<*>`; markdown off + flagged.
- `canonical`: only `<li>`; sigil + markdown off + flagged.