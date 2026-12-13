// An address in text is a link (notes/specs/idioms.md, "An address in text is a link"; #487).
//
// What an author types and what the page shows, one case per line of the rule:
//   - a link's words hold no link: an address the reader finds in the words of a link is words.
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
}
