// An address in text is a link (notes/specs/idioms.md, "An address in text is a link"; #487).
//
// What an author types and what the page shows, one case per line of the rule:
//   - a link's words hold no link: an address the reader finds in the words of a link is words;
//   - an <email> shows its address as a mailto: link, however the field is written;
//   - it is read once, as the text is read: a backslash before the character that makes it an
//     address keeps it as words;
//   - a link with no words shows its address (an email's without mailto:);
//   - the words of a link that shows its own address are shown as typed: typography leaves them;
//   - Markdown's link syntax is not read: a bracket never changes whether an address is a link, and
//     a Markdown link's characters show as typed, with an address in them a link like any other.
import assert from 'node:assert';
import { buildEnscribePipeline } from '../src/interpreter/index.js';

const render = (src) =>
  String(buildEnscribePipeline({ embedResources: false, dslMode: 'skip' }).processSync(src));

/** The number of <a …> elements in a page. */
const links = (html) => (html.match(/<a[\s>]/g) ?? []).length;

export function run() {
  // ── A link's words hold no link ────────────────────────────────────────────
  {
    const html = render('Alpha <a https://example.org/page | https://example.org/page> charlie.');
    assert.ok(
      html.includes('<p>Alpha <a href="https://example.org/page">https://example.org/page</a> charlie.</p>'),
      `an address that is a link's words is words, so the link is one link: ${html}`,
    );
    console.log('PASS: <a URL | URL> is one link');
  }
  {
    const html = render('See <a https://example.org/guide | the guide at https://example.org/guide> now.');
    assert.strictEqual(links(html), 1, `an address among a link's words is words: ${html}`);
    assert.ok(html.includes('>the guide at https://example.org/guide</a>'), html);
    console.log('PASS: an address among a link\'s words is words');
  }
  {
    const html = render('See <a https://example.org/guide | **https://example.org/guide**> now.');
    assert.strictEqual(links(html), 1, `an address in bold inside a link's words is words: ${html}`);
    assert.ok(html.includes('<b>https://example.org/guide</b>'), html);
    console.log('PASS: an address at any depth of a link\'s words is words');
  }
  {
    // Outside a link, the same address is a link.
    const html = render('See **https://example.org/guide** now.');
    assert.ok(html.includes('<b><a href="https://example.org/guide">https://example.org/guide</a></b>'), html);
    console.log('PASS: an address in bold, outside a link, is a link');
  }
  for (const note of ['<note | see https://example.org/note and jg@note.example>', '<^ see https://example.org/note and jg@note.example>']) {
    // A note typed in a link's words is not the link's words: its words are shown in the notes, where
    // an address is a link as anywhere.
    const html = render(`Linked <a https://example.org/outer | words${note}> end.`);
    assert.ok(html.includes('see <a href="https://example.org/note">https://example.org/note</a> and <a href="mailto:jg@note.example">jg@note.example</a>'),
      `${note} inside a link's words keeps its addresses as links: ${html}`);
  }
  console.log('PASS: a note typed in a link\'s words is not the link\'s words');

  // ── An email shows its address as a link, however the field is written ──────
  {
    const LINKED = '<email><a href="mailto:jg@gombe.example">jg@gombe.example</a></email>';
    const asLine = render('<meta>\n<author>\n<name | Jane Goodall>\n<email | jg@gombe.example>\n</author>\n</meta>\n\nText.');
    const asAttribute = render('<meta>\n<author name="Jane Goodall" email=jg@gombe.example />\n</meta>\n\nText.');
    assert.ok(asLine.includes(LINKED), `an <email> line shows a mailto: link to its address: ${asLine}`);
    assert.ok(asAttribute.includes(LINKED), `email= on <author> shows the same link: ${asAttribute}`);
    assert.strictEqual(asLine, asAttribute, 'the two spellings of the field render the same page');
    console.log('PASS: <email | …> and email=… show the same mailto: link');
  }
  {
    // The link is the element's own: an address typed in its words is not a second link.
    const html = render('<author>\n<name | Jane Goodall>\n<email | jg@gombe.example>\n</author>');
    assert.strictEqual(links(html), 1, `one link: ${html}`);
    console.log('PASS: an <email> holds one link');
  }
  {
    const html = render('<author>\n<name | Jane Goodall>\n<email | >\n</author>');
    assert.ok(!/mailto:/.test(html), `an <email> with no words links nowhere: ${html}`);
    console.log('PASS: an <email> with no words links nowhere');
  }

  // ── Read once, as the text is read: an escape keeps an address as words ───────
  for (const [typed, shown] of [
    ['One https\\://example.org link.', 'One https://example.org link.'],
    ['Two www\\.example.org link.', 'Two www.example.org link.'],
    ['Three jg\\@gombe.example link.', 'Three jg@gombe.example link.'],
  ]) {
    const html = render(typed);
    assert.ok(html.includes(`<p>${shown}</p>`), `${typed} shows its address as words: ${html}`);
    assert.strictEqual(links(html), 0, `${typed} is not a link: ${html}`);
  }
  console.log('PASS: a backslash before ":", "." after www or "@" keeps an address as words');

  // ── A link with no words shows its address ──────────────────────────────────
  for (const typed of ['see <a https://example.org/page> here.', 'see <a https://example.org/page /> here.', 'see <a href=https://example.org/page /> here.']) {
    const html = render(typed);
    assert.ok(html.includes('<p>see <a href="https://example.org/page">https://example.org/page</a> here.</p>'),
      `${typed} shows its address, and the space after it stays: ${html}`);
  }
  {
    const html = render('Write <a mailto:jg@gombe.example> now.');
    assert.ok(html.includes('<p>Write <a href="mailto:jg@gombe.example">jg@gombe.example</a> now.</p>'), html);
  }
  {
    // A link with no target has nothing to show: it is left as it is.
    const html = render('see <a #anchor-here /> here.');
    assert.ok(/<a id="anchor-here"><\/a>/.test(html), `an anchor with no href stays empty: ${html}`);
  }
  console.log('PASS: a link with no words shows its address (an email without mailto:)');

  // ── An address's own characters are shown as typed ──────────────────────────
  {
    const html = render('Wait -- see https://example.com/a--b "now".');
    assert.ok(html.includes('<a href="https://example.com/a--b">https://example.com/a--b</a>'),
      `an address in text keeps its two hyphens: ${html}`);
    assert.ok(html.includes('Wait – see') && html.includes('“now”'), `the sentence around it is still set: ${html}`);
  }
  for (const typed of ['<a https://example.com/a--b>', '<a https://example.com/a--b | https://example.com/a--b>']) {
    const html = render(`See ${typed} now.`);
    assert.ok(html.includes('>https://example.com/a--b</a>'), `${typed} shows its address as typed: ${html}`);
  }
  {
    const html = render('<author>\n<name | Jane Goodall>\n<email | jane--g@example.org>\n</author>');
    assert.ok(html.includes('<a href="mailto:jane--g@example.org">jane--g@example.org</a>'), `an <email> keeps its address as typed: ${html}`);
  }
  {
    // A link whose words are not its address is set like any words.
    const html = render('See <a https://example.com/a--b | the a--b page> now.');
    assert.ok(html.includes('>the a–b page</a>'), `words that are not the address are set: ${html}`);
  }
  console.log('PASS: the words of a link that shows its own address are shown as typed');

  // ── Markdown's link syntax is not read ──────────────────────────────────────
  {
    const html = render('As shown [Smith 2020; https://example.org/page].');
    assert.ok(html.includes('<p>As shown [Smith 2020; <a href="https://example.org/page">https://example.org/page</a>].</p>'),
      `an address inside square brackets is a link: ${html}`);
  }
  {
    const html = render('See [the guide](https://example.org/guide) here.');
    assert.ok(html.includes('<p>See [the guide](<a href="https://example.org/guide">https://example.org/guide</a>) here.</p>'),
      `a Markdown link shows its characters as typed, its address a link: ${html}`);
  }
  {
    const html = render('See [the guide][g] here.\n\n[g]: https://example.org/guide');
    assert.ok(html.includes('<p>See [the guide][g] here.</p>'), `a reference link shows as typed: ${html}`);
    assert.ok(html.includes('<p>[g]: <a href="https://example.org/guide">https://example.org/guide</a></p>'),
      `its definition line shows as typed, its address a link: ${html}`);
  }
  console.log('PASS: Markdown\'s link syntax is not read; an address in it is a link like any other');

  // ── Every link the reader makes is an address, and becomes <a> ────────────────
  {
    const html = render('Alpha www.example.com charlie.');
    assert.ok(html.includes('<p>Alpha <a href="http://www.example.com">www.example.com</a> charlie.</p>'),
      `a www. address is a link showing what was typed: ${html}`);
  }
  {
    const html = render('Write to jg@gombe.example today.');
    assert.ok(html.includes('<p>Write to <a href="mailto:jg@gombe.example">jg@gombe.example</a> today.</p>'), html);
  }
  {
    // Where an address starts is GitHub's reading (idioms.md): an email address does not follow a
    // character an email address can hold, `_` among them, so in `_…_` it is words (as written with
    // `*…*` it is a link). Enscribe's own reading of where an address starts and ends is left for
    // later ("Found while building autolinks").
    const html = render('A _jg@gombe.example_ and *jg@gombe.example* here.');
    assert.ok(html.includes('<p>A <i>jg@gombe.example</i> and <i><a href="mailto:jg@gombe.example">jg@gombe.example</a></i> here.</p>'), html);
  }
  console.log('PASS: www. and email addresses are links showing what was typed');
}
