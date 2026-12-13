// GENERATED — do not edit.
// Regenerated from `packages/ehtml/interchange/*.yaml` by
// `packages/ehtml/build/generate-data-module.js`, the generator of data.js, under the
// same freshness check. The disposition tables of notes/specs/interchange.md: per
// format, every row of both lists, each selector as written and parsed (`selectors`),
// and, for a table that `extends` another, the rows it inherits (`inherited`); and what the
// forms of a selector test (`meetsSelector`, `excludeEachOther`; src/selector.js), and how
// rows combine on one node (`loadRows` and its parts; src/rows.js).
//
// Imported as `@enscribejs/ehtml/interchange`; the package's main entry does not
// import it, so the browser bundle does not carry it.

export { meetsSelector, excludeEachOther } from './selector.js';
export { loadRows, rowDecides, valueTests, isMainRow, namedRows, ENSCRIBE_SIDE } from './rows.js';

const deepFreeze = (value) => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const v of Object.values(value)) deepFreeze(v);
  }
  return value;
};

export const INTERCHANGE = deepFreeze({
    "jats": {
      "format": "jats",
      "name": "JATS 1.3 (articles) and BITS 2.0 (books)",
      "frames": {
        "export": {
          "body": "<meta type=article>\n<title | Probe>\n</meta>\n\n{example}\n",
          "meta": "<meta type=article>\n<title | Probe>\n{example}\n</meta>\n\nAlpha bravo.\n",
          "book": "<meta type=book>\n<title | Probe Book>\n</meta>\n\n{example}\n",
          "whole": "{example}",
        },
        "import": {
          "journal": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n{example}\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>Alpha bravo.</p>\n  </body>\n</article>\n",
          "pre": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n    <article-meta>\n{example}\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>Alpha bravo.</p>\n  </body>\n</article>\n",
          "title": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n{example}\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>Alpha bravo.</p>\n  </body>\n</article>\n",
          "meta": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n{example}\n    </article-meta>\n  </front>\n  <body>\n    <p>Alpha bravo.</p>\n  </body>\n</article>\n",
          "body": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n{example}\n  </body>\n</article>\n",
          "back": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>Alpha bravo.</p>\n  </body>\n  <back>\n{example}\n  </back>\n</article>\n",
          "floats": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>Alpha bravo.</p>\n  </body>\n{example}\n</article>\n",
          "whole": "{example}",
        },
      },
      "choices": {
        "author-name": {
          "default": "string-name",
          "options": {
            "string-name": {
              "description": "the name whole, in `<string-name>`",
              "writes": "string-name",
              "selectors": {
                "writes": {
                  "name": "string-name",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "name": {
              "description": "the name split into `<surname>` and `<given-names>`, in `<name>`",
              "writes": "name",
              "selectors": {
                "writes": {
                  "name": "name",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
          },
        },
        "affiliation": {
          "default": "inside",
          "options": {
            "inside": {
              "description": "`<aff>` inside the author's `<contrib>`",
              "writes": "aff",
              "selectors": {
                "writes": {
                  "name": "aff",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "linked": {
              "description": "`<aff id>` beside the contributors, linked from each `<contrib>` by `<xref ref-type=\"aff\">`",
              "writes": "xref[ref-type=aff]",
              "selectors": {
                "writes": {
                  "name": "xref",
                  "classes": [],
                  "attrs": [
                    {
                      "name": "ref-type",
                      "op": "=",
                      "value": "aff",
                    },
                  ],
                },
              },
            },
          },
        },
        "math": {
          "default": "tex",
          "options": {
            "tex": {
              "description": "TeX, in `<tex-math>`",
              "writes": "tex-math",
              "selectors": {
                "writes": {
                  "name": "tex-math",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "mathml": {
              "description": "MathML",
              "writes": "mml:math",
              "selectors": {
                "writes": {
                  "name": "mml:math",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "both": {
              "description": "TeX and MathML, in `<alternatives>`",
              "writes": "alternatives",
              "selectors": {
                "writes": {
                  "name": "alternatives",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
          },
        },
        "margin-notes": {
          "default": "boxed-text",
          "options": {
            "boxed-text": {
              "description": "an inline `<boxed-text content-type=\"marginnote\">` where the note stands",
              "writes": "boxed-text[content-type=marginnote]",
              "selectors": {
                "writes": {
                  "name": "boxed-text",
                  "classes": [],
                  "attrs": [
                    {
                      "name": "content-type",
                      "op": "=",
                      "value": "marginnote",
                    },
                  ],
                },
              },
            },
            "fn": {
              "description": "an ordinary footnote: `<fn>` in the back, and an `<xref ref-type=\"fn\">` where the note stands",
              "writes": "fn",
              "selectors": {
                "writes": {
                  "name": "fn",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
          },
        },
        "citation-form": {
          "default": "element-citation",
          "options": {
            "element-citation": {
              "description": "a structured `<element-citation>`",
              "writes": "element-citation",
              "selectors": {
                "writes": {
                  "name": "element-citation",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "mixed-citation": {
              "description": "a `<mixed-citation>` holding the formatted reference",
              "writes": "mixed-citation",
              "selectors": {
                "writes": {
                  "name": "mixed-citation",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
          },
        },
        "diagram": {
          "default": "source",
          "options": {
            "source": {
              "description": "the diagram's source, in `<preformat>`, in a `<fig>` marked with its engine",
              "writes": "preformat",
              "selectors": {
                "writes": {
                  "name": "preformat",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "graphic": {
              "description": "a rendered picture, in `<graphic>`",
              "writes": "graphic",
              "selectors": {
                "writes": {
                  "name": "graphic",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
            "both": {
              "description": "the picture and the source",
              "writes": "graphic",
              "selectors": {
                "writes": {
                  "name": "graphic",
                  "classes": [],
                  "attrs": [],
                },
              },
            },
          },
        },
      },
      "export": [
        {
          "id": "a",
          "from": "a",
          "example": "See <a https://example.org/docs | the documentation> now.",
          "disposition": "maps",
          "to": "ext-link",
          "back": "a",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "ext-link",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "a-internal",
          "from": "a[href^=#]",
          "example": "<section #sec:one | One>\n\nText.\n\n<section | Two>\n\nSee <a href=#sec:one | section one> now.",
          "disposition": "maps",
          "to": "xref",
          "back": "a",
          "round-trip": "maps",
          "note": "JATS's `<xref>` needs no `ref-type`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "href",
                  "op": "^=",
                  "value": "#",
                },
              ],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "a-bare",
          "from": "a",
          "variant": "a URL with no text",
          "example": "See <a https://example.org/docs> now.",
          "disposition": "maps",
          "to": "ext-link",
          "back": "a",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "ext-link",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abbr",
          "from": "abbr",
          "example": "The <abbr title=\"Document Object Model\" | DOM> is an API.",
          "disposition": "maps",
          "to": "abbrev",
          "back": "abbr",
          "round-trip": "maps",
          "note": "JATS has `<abbrev>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "abbr",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "abbrev",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "abbr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "b",
          "from": "b",
          "example": "Alpha <b | bold> bravo.",
          "disposition": "maps",
          "to": "bold",
          "back": "b",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "bold",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "b-md",
          "from": "b",
          "variant": "written as the Markdown idiom `**…**`",
          "example": "Alpha **strong** bravo.",
          "disposition": "maps",
          "to": "bold",
          "back": "b",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "bold",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "b-type",
          "from": "b[type=keyword]",
          "example": "The keyword <b type=keyword | recursion> is fundamental.",
          "disposition": "degrades",
          "to": "bold",
          "message": "The `type` of `<b>` is not written.",
          "back": "b",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "keyword",
                },
              ],
            },
            "to": {
              "name": "bold",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "em",
          "from": "em",
          "example": "Alpha <em | emphasized> bravo.",
          "disposition": "maps",
          "to": "italic",
          "back": "i",
          "round-trip": "degrades",
          "note": "JATS has one `<italic>` for `<em>` and `<i>`, so `<i>` comes back (ruled 2026-12-11: maps on export, no warning; a loss on the round trip).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "em",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "italic",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "i",
          "from": "i",
          "example": "Alpha <i | italic> bravo.",
          "disposition": "maps",
          "to": "italic",
          "back": "i",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "italic",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "i-md",
          "from": "i",
          "variant": "written as the Markdown idiom `*…*`",
          "example": "Alpha *emphasized* bravo.",
          "disposition": "maps",
          "to": "italic",
          "back": "i",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "italic",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "i-type",
          "from": "i[type=taxonomic]",
          "example": "The species is <i type=taxonomic | Loxodonta africana>.",
          "disposition": "degrades",
          "to": "italic",
          "message": "The `type` of `<i>` is not written.",
          "back": "i",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "taxonomic",
                },
              ],
            },
            "to": {
              "name": "italic",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "kbd",
          "from": "kbd",
          "example": "Press <kbd | Ctrl+C> to copy.",
          "disposition": "degrades",
          "to": "text",
          "message": "`<kbd>` is not written; its words are kept.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "kbd",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "lost",
          "from": "lost",
          "example": "Alpha <lost what=RawInline(html) | probe words of a loss> bravo.",
          "disposition": "degrades",
          "to": "text",
          "message": "A loss mark (`<lost>`) is not written as a mark; its words are written as text.",
          "back": "text",
          "round-trip": "degrades",
          "note": "JATS has no loss mark. The exporter writes the mark's words in the running text, and does not say so yet (#496).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lost",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "output",
          "from": "output",
          "example": "The function returns <output | 42> for the test input.",
          "disposition": "degrades",
          "to": "text",
          "message": "`<output>` is not written; its words are kept.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "output",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "q",
          "from": "q",
          "example": "She said <q | hello> in passing.",
          "disposition": "degrades",
          "to": "text",
          "message": "`<q>` is not written, and no quotation marks are added; its words are kept.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "s",
          "from": "s",
          "example": "The price is <s | fifty> now forty.",
          "disposition": "maps",
          "to": "strike",
          "back": "s",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "strike",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "s-md",
          "from": "s",
          "variant": "written as the Markdown idiom `~~…~~`",
          "example": "Alpha ~~struck~~ bravo.",
          "disposition": "maps",
          "to": "strike",
          "back": "s",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "strike",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "samp",
          "from": "samp",
          "example": "The command prints <samp | Hello, world!> to stdout.",
          "disposition": "degrades",
          "to": "text",
          "message": "`<samp>` is not written; its words are kept.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "samp",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "strong",
          "from": "strong",
          "example": "Alpha <strong | strongly emphasized> bravo.",
          "disposition": "maps",
          "to": "bold",
          "back": "b",
          "round-trip": "degrades",
          "note": "JATS has one `<bold>` for `<strong>` and `<b>`, so `<b>` comes back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "strong",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "bold",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub",
          "from": "sub",
          "example": "Water is H<sub | 2>O.",
          "disposition": "maps",
          "to": "sub",
          "back": "sub",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sup",
          "from": "sup",
          "example": "The 1<sup | st> edition.",
          "disposition": "maps",
          "to": "sup",
          "back": "sup",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "term",
          "from": "term",
          "example": "An <term | eigenvector> is a non-zero vector.",
          "disposition": "maps",
          "to": "named-content[content-type=term]",
          "back": "term",
          "round-trip": "maps",
          "note": "The vocabulary gives `<named-content>`; a term is `<named-content content-type=\"term\">`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "term",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "named-content",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "term",
                },
              ],
            },
            "back": {
              "name": "term",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "u",
          "from": "u",
          "example": "Alpha <u | underlined> bravo.",
          "disposition": "maps",
          "to": "underline",
          "back": "u",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "underline",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "u-type",
          "from": "u[type=misspelling]",
          "example": "The author wrote <u type=misspelling | recieve> in the original.",
          "disposition": "degrades",
          "to": "underline",
          "message": "The `type` of `<u>` is not written.",
          "back": "u",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "u",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "misspelling",
                },
              ],
            },
            "to": {
              "name": "underline",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "var",
          "from": "var",
          "example": "The function takes a parameter <var | n>.",
          "disposition": "degrades",
          "to": "text",
          "message": "`<var>` is not written; its words are kept.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "var",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-code",
          "from": "inline-code",
          "example": "The function is `factorial`.",
          "disposition": "maps",
          "to": "monospace",
          "back": "inline-code",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "monospace",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-code-sigil",
          "from": "inline-code",
          "variant": "the sigil, with a space inside each edge",
          "example": "Assign with <` x = 1 `> at the top.",
          "disposition": "maps",
          "to": "monospace",
          "back": "inline-code",
          "round-trip": "maps",
          "note": "The spaces inside the sigil are written into `<monospace>`, and come back inside the sigil.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "monospace",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code",
          "from": "code",
          "example": "Alpha <code>x = 1</code> bravo.",
          "disposition": "maps",
          "to": "monospace",
          "back": "inline-code",
          "round-trip": "degrades",
          "note": "It comes back as inline code, in the sigil, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "monospace",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block",
          "from": "code-block",
          "example": "Alpha.\n\n<code-block python>\nprint(\"hello, world\")\nprint(2)\n</code-block>\n\nBravo.",
          "disposition": "maps",
          "to": "code",
          "back": "code-block",
          "round-trip": "maps",
          "note": "JATS has `<code>`, with its `language`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block-sigil",
          "from": "code-block",
          "variant": "written as the sigil, with a language",
          "example": "Alpha.\n\n<``` python | print(\"hello, world\")\nprint(2) ```>\n\nBravo.",
          "disposition": "maps",
          "to": "code",
          "back": "code-block",
          "round-trip": "maps",
          "note": "As `code-block`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block-caption",
          "from": "code-block",
          "variant": "with an id and a caption",
          "example": "<code-block #code:hello python caption=\"Hello\">\nprint(\"hello\")\n</code-block>",
          "disposition": "degrades",
          "to": "code[id]",
          "message": "The caption of a code block is not written: JATS's `<code>` has none.",
          "limit": "format",
          "back": "code-block",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block-fence",
          "from": "code-block",
          "variant": "written as a Markdown fence",
          "example": "Alpha.\n\n```python\nprint(\"hello, world\")\nprint(2)\n```\n\nBravo.",
          "disposition": "maps",
          "to": "code",
          "back": "code-block",
          "round-trip": "maps",
          "note": "A fence is a code block written in Markdown; it goes as `code-block` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "title",
          "from": "title",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "article-title",
          "back": "title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "title-inline",
          "from": "title",
          "variant": "holding inline formatting",
          "frame": "whole",
          "example": "<meta type=article>\n<title | The <i | Loxodonta> genome>\n</meta>\n\nAlpha bravo.\n",
          "disposition": "maps",
          "to": "article-title",
          "back": "title",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-title",
          "from": "article-title",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "article-title",
          "back": "article-title",
          "round-trip": "maps",
          "note": "Made from `<title>` by the pipeline.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "subtitle",
          "from": "subtitle",
          "frame": "meta",
          "example": "<subtitle | A Multi-Year Field Study>",
          "disposition": "maps",
          "to": "subtitle",
          "back": "subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-subtitle",
          "from": "article-subtitle",
          "frame": "meta",
          "example": "<subtitle | A Multi-Year Field Study>",
          "disposition": "maps",
          "to": "subtitle",
          "back": "article-subtitle",
          "round-trip": "maps",
          "note": "Made from `<subtitle>` by the pipeline.",
          "selectors": {
            "from": {
              "name": "article-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author",
          "from": "author",
          "frame": "meta",
          "example": "<author | Jane Goodall>",
          "disposition": "choice",
          "choice": "author-name",
          "to": "contrib[contrib-type=author]",
          "back": "author",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-type",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author-structured",
          "from": "author",
          "variant": "with a `<name>` child",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n</author>",
          "disposition": "choice",
          "choice": "author-name",
          "to": "contrib[contrib-type=author]",
          "back": "author",
          "round-trip": "degrades",
          "note": "It comes back as the string form, with no `<name>` child.",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-type",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author-corresponding",
          "from": "author[corresponding=true]",
          "frame": "meta",
          "example": "<author +corresponding | Jane Goodall>",
          "disposition": "maps",
          "to": "contrib[corresp=yes]",
          "back": "author[corresponding=true]",
          "round-trip": "maps",
          "note": "JATS has `corresp=\"yes\"` on `<contrib>`.",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "corresponding",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "corresp",
                  "op": "=",
                  "value": "yes",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "corresponding",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "author-two",
          "from": "author",
          "variant": "two authors",
          "frame": "meta",
          "example": "<author | Jane Goodall>\n<author | David Attenborough>",
          "disposition": "maps",
          "to": "contrib[contrib-type=author]",
          "back": "author",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-type",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "name",
          "from": "name",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n</author>",
          "disposition": "choice",
          "choice": "author-name",
          "to": "string-name",
          "back": "author",
          "round-trip": "degrades",
          "note": "Its words come back as the content of `<author>`; the `<name>` element does not.",
          "selectors": {
            "from": {
              "name": "name",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "string-name",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "affiliation",
          "from": "affiliation",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<affiliation | Gombe Stream Research Centre>\n</author>",
          "disposition": "choice",
          "choice": "affiliation",
          "to": "aff",
          "back": "affiliation",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "affiliation",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "aff",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "affiliation",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "email",
          "from": "email",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<email | jane@example.org>\n</author>",
          "disposition": "maps",
          "to": "email",
          "back": "email",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "orcid",
          "from": "orcid",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<orcid | 0000-0002-1825-0097>\n</author>",
          "disposition": "maps",
          "to": "contrib-id[contrib-id-type=orcid]",
          "back": "orcid",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "orcid",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "contrib-id",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-id-type",
                  "op": "=",
                  "value": "orcid",
                },
              ],
            },
            "back": {
              "name": "orcid",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "editor",
          "from": "editor",
          "frame": "meta",
          "example": "<editor | The Editor>",
          "disposition": "maps",
          "to": "contrib[contrib-type=editor]",
          "back": "editor",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "editor",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-type",
                  "op": "=",
                  "value": "editor",
                },
              ],
            },
            "back": {
              "name": "editor",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "date",
          "from": "date",
          "frame": "meta",
          "example": "<date | 2024-03-15>",
          "disposition": "maps",
          "to": "pub-date",
          "back": "date",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "pub-date",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "date-type",
          "from": "date[type=submission]",
          "frame": "meta",
          "example": "<date type=submission | 2023-11-01>",
          "disposition": "maps",
          "to": "date[date-type=received]",
          "back": "date[type=submission]",
          "round-trip": "maps",
          "note": "JATS writes a submission date as `<date date-type=\"received\">` in `<history>`.",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "submission",
                },
              ],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "date-type",
                  "op": "=",
                  "value": "received",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "submission",
                },
              ],
            },
          },
        },
        {
          "id": "publication-date",
          "from": "publication-date",
          "frame": "meta",
          "example": "<publication-date | 2024-03-15>",
          "disposition": "maps",
          "to": "pub-date",
          "back": "date",
          "round-trip": "degrades",
          "note": "JATS splits a date into `<day>`, `<month>` and `<year>`.",
          "selectors": {
            "from": {
              "name": "publication-date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "pub-date",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "doi",
          "from": "doi",
          "frame": "meta",
          "example": "<doi | 10.1234/example.2024>",
          "disposition": "maps",
          "to": "article-id",
          "back": "doi",
          "round-trip": "maps",
          "note": "JATS writes it as `<article-id pub-id-type=\"doi\">`, before `<title-group>`.",
          "selectors": {
            "from": {
              "name": "doi",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-id",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "doi",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "keywords",
          "from": "keywords",
          "frame": "meta",
          "example": "<keywords | elephants, conservation, climate>",
          "disposition": "maps",
          "to": "kwd-group",
          "back": "keywords",
          "round-trip": "maps",
          "note": "JATS writes each keyword in a `<kwd>` of its own.",
          "selectors": {
            "from": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "kwd-group",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "keywords-kwarg",
          "from": "keywords",
          "variant": "written as a `keywords=` kwarg on `<meta>`",
          "frame": "whole",
          "example": "<meta type=article keywords=\"elephants, conservation\">\n<title | Probe>\n</meta>\n\nAlpha bravo.\n",
          "disposition": "maps",
          "to": "kwd-group",
          "back": "keywords",
          "round-trip": "maps",
          "note": "As for `<keywords>`.",
          "selectors": {
            "from": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "kwd-group",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "lang",
          "from": "lang",
          "frame": "meta",
          "example": "<lang | fr-CA>",
          "disposition": "maps",
          "to": "article[xml:lang=fr-CA]",
          "back": "lang",
          "round-trip": "maps",
          "note": "The language is the `xml:lang` of `<article>`.",
          "selectors": {
            "from": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article",
              "classes": [],
              "attrs": [
                {
                  "name": "xml:lang",
                  "op": "=",
                  "value": "fr-CA",
                },
              ],
            },
            "back": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "license",
          "from": "license",
          "frame": "meta",
          "example": "<license href=\"https://creativecommons.org/licenses/by/4.0/\" | CC BY 4.0>",
          "disposition": "maps",
          "to": "license",
          "back": "license",
          "round-trip": "maps",
          "note": "JATS has `<license xlink:href>` holding `<license-p>`, in `<permissions>`.",
          "selectors": {
            "from": {
              "name": "license",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "license",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "license",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "subject",
          "from": "subject",
          "frame": "meta",
          "example": "<subject | Ecology of large mammals>",
          "disposition": "maps",
          "to": "subject",
          "back": "subject",
          "round-trip": "maps",
          "note": "JATS writes it in `<article-categories><subj-group>`.",
          "selectors": {
            "from": {
              "name": "subject",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "subject",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "subject",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "version",
          "from": "version",
          "frame": "meta",
          "example": "<version | 1.0.0>",
          "disposition": "maps",
          "to": "article-version",
          "back": "version",
          "round-trip": "maps",
          "note": "JATS has `<article-version>`.",
          "selectors": {
            "from": {
              "name": "version",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-version",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "version",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract",
          "from": "abstract",
          "frame": "meta",
          "example": "<abstract | This paper presents new evidence about elephants.>",
          "disposition": "maps",
          "to": "abstract",
          "back": "abstract",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-body",
          "from": "abstract",
          "variant": "written outside `<meta>`",
          "example": "<abstract |\nThis paper presents new evidence about elephants.\n>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "abstract",
          "message": "An `<abstract>` outside `<meta>` is written in `<article-meta>`: JATS has no abstract in the body.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-structured",
          "from": "abstract[type=structured]",
          "example": "<abstract type=structured |\n**Background:** Populations have declined.\n\n**Methods:** We surveyed fifty sites.\n>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "abstract",
          "message": "A structured `<abstract>` outside `<meta>` is written in `<article-meta>`: JATS has no abstract in the body.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "structured",
                },
              ],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta",
          "from": "meta",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "article-meta",
          "back": "meta",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "config",
          "from": "config",
          "example": "<config number-sections />\n\n<section | One>\n\nText of one.",
          "disposition": "none",
          "message": "`<config>` is not written. Its settings act on the output (a numbered section gets a `<label>`), and are not kept.",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "config",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "config-book",
          "from": "config",
          "variant": "in a book with no other back matter",
          "frame": "book",
          "example": "<config number-sections />\n\n<chapter | Origins>\n\nText of the chapter.",
          "disposition": "none",
          "message": "`<config>` is not written. Its settings act on the output (a numbered chapter gets a `<label>`), and are not kept.",
          "round-trip": "none",
          "note": "A settings block is in no region (#578): the book has no `<book-back>` for it.",
          "selectors": {
            "from": {
              "name": "config",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article",
          "from": "article",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "article",
          "back": "article",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-tag-form",
          "from": "article",
          "variant": "written as `<article | Title>`",
          "frame": "whole",
          "example": "<article | Probe>\n<meta>\n<author | Jane Goodall>\n</meta>\n\nAlpha bravo.\n",
          "disposition": "maps",
          "to": "article",
          "back": "article",
          "round-trip": "degrades",
          "note": "It comes back in the `<meta type=article>` form.",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-untitled",
          "from": "article",
          "variant": "with no `<title>`",
          "frame": "whole",
          "example": "Alpha bravo.\n",
          "disposition": "maps",
          "to": "article-title",
          "back": "article",
          "round-trip": "degrades",
          "note": "It comes back with the title \"Untitled\". Other targets, which cannot be selected yet (`quarto-choices`): refuse the export, and say that the document has no title; or take the words of the first heading as the title.",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-front",
          "from": "article-front",
          "frame": "meta",
          "example": "<author | Jane Goodall>",
          "disposition": "maps",
          "to": "front",
          "back": "article-front",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "article-front",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "front",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-front",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-body",
          "from": "article-body",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "body",
          "back": "article-body",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "body",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-back",
          "from": "article-back",
          "example": "Alpha<note | A note.> bravo.",
          "disposition": "maps",
          "to": "back",
          "back": "article-back",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-back",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "back",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-back",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book",
          "from": "book",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "book",
          "back": "book",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-title",
          "from": "book-title",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "book-title",
          "back": "book-title",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-subtitle",
          "from": "book-subtitle",
          "frame": "whole",
          "example": "<meta type=book>\n<title | Probe Book>\n<subtitle | A Second Line>\n</meta>\n\n<chapter | Origins>\n\nContent of the chapter.\n",
          "disposition": "maps",
          "to": "subtitle",
          "back": "book-subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-front",
          "from": "book-front",
          "frame": "book",
          "example": "<preface | Preface>\n\nBefore the book.\n\n<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "front-matter",
          "back": "book-front",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-front",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "front-matter",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-front",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-body",
          "from": "book-body",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "book-body",
          "back": "book-body",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-body",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-body",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-body",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-back",
          "from": "book-back",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.\n\n<appendix | Notation>\n\nAfter the book.",
          "disposition": "maps",
          "to": "book-back",
          "back": "book-back",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-back",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-back",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-back",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part",
          "from": "book-part",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "book-part[book-part-type=chapter]",
          "back": "book-part",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "book-part-type",
                  "op": "=",
                  "value": "chapter",
                },
              ],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-part",
          "from": "book-part",
          "variant": "a part holding chapters",
          "frame": "book",
          "example": "<part | Part I>\n<chapter | First>\n\nContent one.\n\n<chapter | Second>\n\nContent two.",
          "disposition": "maps",
          "to": "book-part[book-part-type=part]",
          "back": "book-part",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "book-part-type",
                  "op": "=",
                  "value": "part",
                },
              ],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-appendix",
          "from": "book-part",
          "variant": "an appendix of a book",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent.\n\n<appendix | Notation>\n\nAfter the book.",
          "disposition": "maps",
          "to": "book-part[book-part-type=appendix]",
          "back": "book-part",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "book-part-type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-preface",
          "from": "book-part",
          "variant": "a preface",
          "frame": "book",
          "example": "<preface | Preface>\n\nBefore the book.\n\n<chapter | Origins>\n\nContent.",
          "disposition": "maps",
          "to": "preface",
          "back": "book-part",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "preface",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-foreword",
          "from": "book-part",
          "variant": "a foreword",
          "frame": "book",
          "example": "<foreword | Foreword>\n\nBy someone else.\n\n<chapter | Origins>\n\nContent.",
          "disposition": "maps",
          "to": "foreword",
          "back": "book-part",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "foreword",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-dedication",
          "from": "book-part",
          "variant": "a dedication",
          "frame": "book",
          "example": "<dedication | Dedication>\n\nTo the elephants.\n\n<chapter | Origins>\n\nContent.",
          "disposition": "maps",
          "to": "dedication",
          "back": "book-part",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "dedication",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-article-appendix",
          "from": "book-part",
          "variant": "an appendix of an article, with a reference to it",
          "example": "<section | Main>\n\nSee <ref @app:a>.\n\n<appendix #app:a | Extra>\n\nAppendix text.",
          "disposition": "maps",
          "to": "app",
          "back": "book-part",
          "round-trip": "maps",
          "note": "A reference to it is `<xref ref-type=\"app\">`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "app",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-file",
          "from": "book-part",
          "variant": "a chapter kept as its own file",
          "frame": "whole",
          "example": "<meta type=book-part title=\"First Chapter\" />\n\nSome words of the chapter.",
          "disposition": "maps",
          "to": "book-part-wrapper",
          "back": "book-part",
          "round-trip": "maps",
          "note": "BITS 2.0's root for a part exchanged alone: an empty `<book-meta/>`, then the part as in a book (#496).",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-part-wrapper",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-title",
          "from": "book-part-title",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "title",
          "back": "book-part-title",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-subtitle",
          "from": "book-part-subtitle",
          "frame": "book",
          "example": "<chapter | Origins>\n<book-part-subtitle | Where it began>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "subtitle",
          "back": "book-part-subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "book-part-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book-part-subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "nav",
          "from": "nav",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n<nav-group title=\"More\">\n<item | About>\nAbout text.\n</nav-group>\n</nav>\n",
          "disposition": "none",
          "limit": "format",
          "message": "A website has no JATS form: its export is refused.",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "nav",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "nav-group",
          "from": "nav-group",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n<nav-group title=\"More\">\n<item | About>\nAbout text.\n</nav-group>\n</nav>\n",
          "disposition": "none",
          "limit": "format",
          "message": "A website has no JATS form: its export is refused.",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "nav-group",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "item",
          "from": "item",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n<nav-group title=\"More\">\n<item | About>\nAbout text.\n</nav-group>\n</nav>\n",
          "disposition": "none",
          "limit": "format",
          "message": "A website has no JATS form: its export is refused.",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "item",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section",
          "from": "section",
          "example": "<section | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "sec",
          "back": "section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-id",
          "from": "section[id]",
          "example": "<section #sec:intro | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "sec[id]",
          "back": "section[id]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "sec",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "section-unnumbered",
          "from": "section[numbered=false]",
          "example": "<section -numbered | Acknowledgments>\n\nThanks.",
          "disposition": "maps",
          "to": "sec",
          "back": "section[numbered=false]",
          "round-trip": "maps",
          "note": "JATS writes an unnumbered section with no `<label>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "section-md",
          "from": "section",
          "variant": "written as a Markdown `#` heading",
          "example": "# Introduction\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "sec",
          "back": "section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-title",
          "from": "section-title",
          "example": "<section | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "title",
          "back": "section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-title-inline",
          "from": "section-title",
          "variant": "holding inline formatting and math",
          "example": "<section | The <i | Loxodonta> case of <$ x^2 $>>\n\nText.",
          "disposition": "maps",
          "to": "title",
          "back": "section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-subtitle",
          "from": "section-subtitle",
          "example": "<section | Methods>\n<section-subtitle | How we did it>\n\nText.",
          "disposition": "degrades",
          "to": "p",
          "message": "A section's subtitle is written as a paragraph at the top of the section.",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section",
          "from": "sub-section",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n\nSub-section content.",
          "disposition": "maps",
          "to": "sec",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-title",
          "from": "sub-section-title",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n\nSub-section content.",
          "disposition": "maps",
          "to": "title",
          "back": "sub-section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-subtitle",
          "from": "sub-section-subtitle",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n<sub-section-subtitle | With numbers>\n\nSub-section content.",
          "disposition": "degrades",
          "to": "p",
          "message": "A section's subtitle is written as a paragraph at the top of the section.",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section",
          "from": "sub-sub-section",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n\nDetailed methods.",
          "disposition": "maps",
          "to": "sec",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-title",
          "from": "sub-sub-section-title",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n\nDetailed methods.",
          "disposition": "maps",
          "to": "title",
          "back": "sub-sub-section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-sub-section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-subtitle",
          "from": "sub-sub-section-subtitle",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n<sub-sub-section-subtitle | Linear only>\n\nDetailed methods.",
          "disposition": "degrades",
          "to": "p",
          "message": "A section's subtitle is written as a paragraph at the top of the section.",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-math",
          "from": "inline-math",
          "example": "The identity <$ a^2 + b^2 = c^2 $> holds.",
          "disposition": "choice",
          "choice": "math",
          "to": "inline-formula",
          "back": "inline-math",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-math-md",
          "from": "inline-math",
          "variant": "written as Markdown `$…$`",
          "example": "The identity $a^2 + b^2 = c^2$ holds.",
          "disposition": "choice",
          "choice": "math",
          "to": "inline-formula",
          "back": "inline-math",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math",
          "from": "display-math",
          "example": "Alpha.\n\n<$$ \\sum_{i=1}^{n} x_i = X $$>\n\nBravo.",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-id",
          "from": "display-math",
          "variant": "with an id and a reference",
          "example": "<$$ #eqn:model | y = \\beta_0 + \\beta_1 x $$>\n\nAs shown in <ref @eqn:model>.",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula[id]",
          "back": "display-math[id]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "display-math-unnumbered",
          "from": "display-math[numbered=false]",
          "example": "Alpha.\n\n<$$ -numbered | a = b $$>\n\n<$$ c = d $$>\n\nBravo.",
          "disposition": "maps",
          "to": "disp-formula",
          "back": "display-math[numbered=false]",
          "round-trip": "maps",
          "note": "JATS writes an unnumbered equation with no `<label>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "math",
          "from": "math",
          "example": "Alpha.\n\n<math>\na = b\n</math>\n\nBravo.",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "`<math>` is an alias of `<display-math>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-align",
          "from": "display-math[environment=align]",
          "example": "<$$ align |\nx^2 + y^2 &= z^2 \\\\\na + b &= c\n$$>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "align",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-align-tag",
          "from": "display-math[environment=align]",
          "variant": "written as the `<align>` shorthand",
          "example": "<align>\nx^2 + y^2 &= z^2 \\\\\na + b &= c\n</align>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "align",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-cases",
          "from": "display-math[environment=cases]",
          "example": "<$$ cases |\nx^2 & \\text{if } x \\ge 0 \\\\\n-x^2 & \\text{if } x < 0\n$$>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "cases",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-cases-tag",
          "from": "display-math[environment=cases]",
          "variant": "written as the `<cases>` shorthand",
          "example": "<cases>\nx^2 & \\text{if } x \\ge 0 \\\\\n-x^2 & \\text{if } x < 0\n</cases>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "cases",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-eqnarray",
          "from": "display-math[environment=eqnarray]",
          "example": "<$$ eqnarray |\nf(x) &=& x^2 \\\\\ng(x) &=& 2x\n$$>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "eqnarray",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-eqnarray-tag",
          "from": "display-math[environment=eqnarray]",
          "variant": "written as the `<eqnarray>` shorthand",
          "example": "<eqnarray>\nf(x) &=& x^2 \\\\\ng(x) &=& 2x\n</eqnarray>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "eqnarray",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-matrix",
          "from": "display-math[environment=matrix]",
          "example": "<$$ matrix |\n1 & 2 \\\\\n3 & 4\n$$>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "matrix",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-matrix-tag",
          "from": "display-math[environment=matrix]",
          "variant": "written as the `<matrix>` shorthand",
          "example": "<matrix>\n1 & 2 \\\\\n3 & 4\n</matrix>",
          "disposition": "choice",
          "choice": "math",
          "to": "disp-formula",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The `environment` does not come back: `<tex-math>` holds the body set in that environment, and it comes back as a `<display-math>` holding that, which renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "=",
                  "value": "matrix",
                },
              ],
            },
            "to": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "p",
          "from": "p",
          "example": "A simple paragraph.",
          "disposition": "maps",
          "to": "p",
          "back": "p",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "p-tag",
          "from": "p.lead[id]",
          "example": "<p #p:one .lead | A simple paragraph.>",
          "disposition": "degrades",
          "to": "p[id]",
          "message": "The class of a paragraph is not written: JATS has no class.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "note": "JATS's `<p>` has an id.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [
                "lead",
              ],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aside",
          "from": "aside",
          "example": "<aside | A side note about the elephant.>",
          "disposition": "maps",
          "to": "boxed-text[content-type=aside]",
          "back": "aside",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "aside",
                },
              ],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aside-type-note",
          "from": "aside[type=note]",
          "example": "<aside type=note | Remember this.>",
          "disposition": "maps",
          "to": "boxed-text[content-type=note]",
          "back": "aside[type=note]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "note",
                },
              ],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "note",
                },
              ],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "note",
                },
              ],
            },
          },
        },
        {
          "id": "aside-type-warning",
          "from": "aside.important[type=warning]",
          "example": "<aside type=warning .important | Be careful here.>",
          "disposition": "degrades",
          "to": "boxed-text[content-type=warning]",
          "message": "The class of an `<aside>` is not written.",
          "back": "aside[type=warning]",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [
                "important",
              ],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "warning",
                },
              ],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "warning",
                },
              ],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "warning",
                },
              ],
            },
          },
        },
        {
          "id": "aside-title",
          "from": "aside",
          "variant": "with `title=` (lifted to a `<title>` child)",
          "example": "<aside title=\"Heads up\" | The body of the box.>",
          "disposition": "maps",
          "to": "boxed-text",
          "back": "aside",
          "round-trip": "maps",
          "note": "The title is written in `<caption><title>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aside-caption",
          "from": "aside",
          "variant": "with `caption=` (lifted to a `<caption>` child)",
          "example": "<aside caption=\"A boxed remark\" | The body of the box.>",
          "disposition": "maps",
          "to": "boxed-text",
          "back": "aside",
          "round-trip": "maps",
          "note": "JATS has `<caption>` on `<boxed-text>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aside-numbered",
          "from": "aside[numbered=true]",
          "example": "<aside #box:one +numbered caption=\"A boxed remark\" | The body of the box.>\n\nSee <ref @box:one>.",
          "disposition": "maps",
          "to": "boxed-text[id]",
          "back": "aside[numbered=true]",
          "round-trip": "maps",
          "note": "JATS has `ref-type=\"boxed-text\"`, and `<caption>` on `<boxed-text>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "aside-two-paragraphs",
          "from": "aside",
          "variant": "two paragraphs",
          "example": "<aside>\nFirst paragraph.\n\nSecond paragraph.\n</aside>",
          "disposition": "maps",
          "to": "boxed-text",
          "back": "aside",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote",
          "from": "blockquote",
          "example": "<blockquote | A short quotation.>",
          "disposition": "maps",
          "to": "disp-quote",
          "back": "blockquote",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote-two-paragraphs",
          "from": "blockquote",
          "variant": "two paragraphs, in the long form",
          "example": "<blockquote>\nFirst paragraph of the quotation.\n\nSecond paragraph.\n</blockquote>",
          "disposition": "maps",
          "to": "disp-quote",
          "back": "blockquote",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote-epigraph",
          "from": "blockquote[type=epigraph]",
          "example": "<blockquote type=epigraph | Not all those who wander are lost.>",
          "disposition": "degrades",
          "to": "disp-quote",
          "message": "The `type` of a block quotation is not written: an epigraph is written as `<disp-quote>`, not as `<epigraph>`.",
          "back": "blockquote",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "epigraph",
                },
              ],
            },
            "to": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote-md",
          "from": "blockquote",
          "variant": "written as a Markdown `>` quotation",
          "example": "> A short quotation.",
          "disposition": "maps",
          "to": "disp-quote",
          "back": "blockquote",
          "round-trip": "maps",
          "note": "A `>` quotation is a block quotation written in Markdown; it goes as `blockquote` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "quote",
          "from": "quote",
          "example": "<quote | A short quotation.>",
          "disposition": "maps",
          "to": "disp-quote",
          "back": "blockquote",
          "round-trip": "maps",
          "note": "The alias goes as `<blockquote>` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "quote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "quote-cite",
          "from": "quote[cite]",
          "example": "<quote cite=https://example.com/source |\nA longer quotation.\n\nIts second paragraph.\n>",
          "disposition": "degrades",
          "to": "disp-quote",
          "message": "The `cite` of a quotation is not written: JATS's `<disp-quote>` has no source address.",
          "limit": "format",
          "back": "blockquote",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "quote",
              "classes": [],
              "attrs": [
                {
                  "name": "cite",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "details",
          "from": "details",
          "example": "<details>\n<summary | More background>\nAdditional context for the curious reader.\n</details>",
          "disposition": "degrades",
          "to": "p",
          "message": "`<details>` is written as one paragraph, its summary and its body run together.",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "details",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "details-open",
          "from": "details[open=true]",
          "example": "<details +open>\n<summary | Always expanded>\nThis disclosure is expanded.\n</details>",
          "disposition": "degrades",
          "to": "p",
          "message": "`<details>` is written as one paragraph, its summary and its body run together.",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "details",
              "classes": [],
              "attrs": [
                {
                  "name": "open",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "summary",
          "from": "summary",
          "example": "<details>\n<summary | More background>\nAdditional context for the curious reader.\n</details>",
          "disposition": "degrades",
          "to": "text",
          "message": "`<summary>` is not written; its words begin the paragraph that `<details>` becomes.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "summary",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "hr",
          "from": "hr",
          "example": "Alpha.\n\n<hr />\n\nBravo.",
          "disposition": "maps",
          "to": "hr",
          "back": "hr",
          "round-trip": "maps",
          "note": "JATS 1.3 has `<hr>`, inside a paragraph.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "hr-type",
          "from": "hr[type=scene-break]",
          "example": "Alpha.\n\n<hr type=scene-break />\n\nBravo.",
          "disposition": "degrades",
          "to": "hr",
          "message": "The `type` of a thematic break is not written: JATS's `<hr>` has none.",
          "limit": "format",
          "back": "hr",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "scene-break",
                },
              ],
            },
            "to": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "hr-md",
          "from": "hr",
          "variant": "written as Markdown `---`",
          "example": "Alpha.\n\n---\n\nBravo.",
          "disposition": "maps",
          "to": "hr",
          "back": "hr",
          "round-trip": "maps",
          "note": "A `---` break is a thematic break written in Markdown; it goes as `hr` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "minipage",
          "from": "minipage",
          "example": "<minipage | Two panels side by side.>",
          "disposition": "maps",
          "to": "boxed-text",
          "back": "aside",
          "round-trip": "degrades",
          "note": "The vocabulary gives `<boxed-text>`. It comes back as an `<aside>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "minipage",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "minipage-figs",
          "from": "minipage",
          "variant": "holding two figures, with a caption",
          "example": "<minipage #mp:compare caption=\"Side-by-side comparison\" |\n<fig #fig:left src=elephant.png | Left panel.>\n\n<fig #fig:right src=elephant.png | Right panel.>\n>",
          "disposition": "maps",
          "to": "boxed-text",
          "back": "aside",
          "round-trip": "degrades",
          "note": "Its figures are written inside the `<boxed-text>`. It comes back as an `<aside>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "minipage",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "frame",
          "from": "frame",
          "example": "<frame | A short callout.>",
          "disposition": "maps",
          "to": "boxed-text",
          "back": "aside",
          "round-trip": "degrades",
          "note": "The vocabulary gives `<boxed-text>`. It comes back as an `<aside>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "frame",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "frame-type-title",
          "from": "frame[type=note]",
          "example": "<frame type=note title=\"Important\" |\nMake sure to read this carefully.\n>",
          "disposition": "maps",
          "to": "boxed-text[content-type=note]",
          "back": "aside",
          "round-trip": "degrades",
          "note": "As `frame`; its `type` is the box's `content-type`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "frame",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "note",
                },
              ],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "note",
                },
              ],
            },
            "back": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list",
          "from": "list",
          "example": "<list>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "maps",
          "to": "list[list-type=bullet]",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "bullet",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-md",
          "from": "list",
          "variant": "written as Markdown `-` bullets",
          "example": "- alpha\n- bravo",
          "disposition": "maps",
          "to": "list[list-type=bullet]",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "bullet",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-ordered",
          "from": "list[ordered=true]",
          "example": "1. alpha\n2. bravo",
          "disposition": "maps",
          "to": "list[list-type=order]",
          "back": "list[ordered=true]",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "order",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "list-start",
          "from": "list[ordered=true]",
          "variant": "starting at 3",
          "example": "3. alpha\n4. bravo\n5. charlie",
          "disposition": "degrades",
          "to": "list[list-type=order]",
          "message": "The start number of a list is not written.",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "order",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-marker",
          "from": "list",
          "variant": "with `marker=square`",
          "example": "<list marker=square>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "degrades",
          "to": "list[list-type=bullet]",
          "message": "The marker of a list is not written.",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "bullet",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-reversed",
          "from": "list[ordered=true]",
          "variant": "reversed",
          "example": "<list ordered reversed>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "degrades",
          "to": "list[list-type=order]",
          "message": "`reversed` is not written: the list counts up.",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "order",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-nested",
          "from": "list",
          "variant": "holding a list",
          "example": "<list>\n<li> alpha\n<list ordered>\n<li> inner one\n<li> inner two\n</list>\n<li> bravo\n</list>",
          "disposition": "maps",
          "to": "list",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-task",
          "from": "list",
          "variant": "a task list",
          "example": "- [ ] alpha open\n- [x] bravo done",
          "disposition": "degrades",
          "to": "list[list-type=bullet]",
          "message": "The boxes of a task list are not written.",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "bullet",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-item-paragraphs",
          "from": "list",
          "variant": "an item holding two paragraphs",
          "example": "<list>\n<li> alpha\n\nsecond paragraph of alpha\n<li> bravo\n</list>",
          "disposition": "maps",
          "to": "list-item",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list-item",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-item-holding-display-math",
          "from": "list",
          "variant": "an item holding display math",
          "example": "<list>\n<li> alpha\n\n<$$ x^2 $$>\n<li> bravo\n</list>",
          "disposition": "maps",
          "to": "list-item",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "note": "JATS holds a block in a list item, other than a list, inside a `<p>` (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list-item",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dl",
          "from": "dl",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n<dt | eHTML>\n<dd | The canonical vocabulary.>\n</dl>",
          "disposition": "maps",
          "to": "def-list",
          "back": "dl",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "def-list",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dl-two-definitions",
          "from": "dl",
          "variant": "a term with two definitions, one of them two paragraphs",
          "example": "<dl>\n<dt | enscribe>\n<dd | First meaning.>\n<dd>\nSecond meaning.\n\nIts second paragraph.\n</dd>\n</dl>",
          "disposition": "maps",
          "to": "def-list",
          "back": "dl",
          "round-trip": "maps",
          "note": "JATS's `<def-item>` holds more than one `<def>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "def-list",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dt",
          "from": "dt",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "term",
          "back": "dt",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dt",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "term",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dt",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dd",
          "from": "dd",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "def",
          "back": "dd",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "def",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dd-holding-list",
          "from": "dd",
          "variant": "a definition holding a list",
          "example": "<dl>\n<dt | enscribe>\n<dd>\nAn academic publishing system.\n\n- one\n- two\n</dd>\n</dl>",
          "disposition": "maps",
          "to": "def",
          "back": "dd",
          "round-trip": "maps",
          "note": "JATS holds a block in a definition inside a `<p>`: `<def>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "def",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "glossary",
          "from": "glossary",
          "example": "<glossary #project-terms>\n<glossary-entry>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</glossary-entry>\n</glossary>",
          "disposition": "maps",
          "to": "glossary",
          "back": "glossary",
          "round-trip": "maps",
          "note": "JATS has `<glossary>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "glossary-entry",
          "from": "glossary-entry",
          "example": "<glossary>\n<glossary-entry #term:enscribe>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</glossary-entry>\n</glossary>",
          "disposition": "maps",
          "to": "def-item[id]",
          "back": "glossary-entry",
          "round-trip": "maps",
          "note": "JATS's `<def-item>` has an id.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "glossary-entry",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "def-item",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "glossary-entry",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note",
          "from": "note",
          "example": "Some text<note | A substantive note about the text.> and more.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "An end note: `<fn>` in `<fn-group content-type=\"endnotes\">`, and an `<xref ref-type=\"fn\">` where it stands. The note's own `position` decides the element.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-foot",
          "from": "note[placement=foot]",
          "example": "A claim<note placement=foot | A footnote.> and more.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "In `<fn-group content-type=\"footnotes\">`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "placement",
                  "op": "=",
                  "value": "foot",
                },
              ],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-margin",
          "from": "note[position=margin]",
          "example": "A definition<note position=margin | A margin note.> and more.",
          "disposition": "choice",
          "choice": "margin-notes",
          "to": "boxed-text[content-type=marginnote]",
          "back": "note[position=margin]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
            "to": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "marginnote",
                },
              ],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
          },
        },
        {
          "id": "note-sigil",
          "from": "note",
          "variant": "written as the sigil `<^ … >`",
          "example": "A claim<^ A footnote written with the sigil.> and more.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-two",
          "from": "note",
          "variant": "two notes",
          "example": "First<note | Note one.> and second<note | Note two.> end.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-inline",
          "from": "note",
          "variant": "holding inline formatting and math",
          "example": "A claim<note | A note with <i | italic> and <$ x^2 $> inside.> and more.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-holding-list",
          "from": "note",
          "variant": "holding a list",
          "example": "Alpha, with a claim<note | First words.\n\n- one\n- two\n> and more words.\n\nOmega.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "JATS holds a block in a footnote inside a `<p>`: `<fn>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-holding-display-math",
          "from": "note",
          "variant": "holding display math",
          "example": "Alpha, with a claim<note | First words.\n\n<$$ x^2 + y^2 $$>> and more words.\n\nOmega.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "JATS holds a block in a footnote inside a `<p>`: `<fn>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-holding-table",
          "from": "note",
          "variant": "holding a table",
          "example": "Alpha, with a claim<note | First words.\n\n| a | b |\n|---|---|\n| 1 | 2 |\n> and more words.\n\nOmega.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "JATS holds a block in a footnote inside a `<p>`: `<fn>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-holding-figure",
          "from": "note",
          "variant": "holding a figure",
          "example": "Alpha, with a claim<note | First words.\n\n<fig src=a.png | A caption.>> and more words.\n\nOmega.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "JATS holds a block in a footnote inside a `<p>`: `<fn>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-holding-blockquote",
          "from": "note",
          "variant": "holding a quotation",
          "example": "Alpha, with a claim<note | First words.\n\n<blockquote | Quoted words.>> and more words.\n\nOmega.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "JATS holds a block in a footnote inside a `<p>`: `<fn>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-holding-code-block",
          "from": "note",
          "variant": "holding a code block",
          "example": "Alpha, with a claim<note | First words.\n\n<code-block python |\nprint(1)\n>> and more words.\n\nOmega.",
          "disposition": "maps",
          "to": "fn",
          "back": "note",
          "round-trip": "maps",
          "note": "JATS holds a block in a footnote inside a `<p>`: `<fn>` holds only paragraphs (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-list",
          "from": "note-list",
          "example": "Some text<note | A substantive note about the text.> and more.",
          "disposition": "maps",
          "to": "fn-group",
          "back": "note-list",
          "round-trip": "maps",
          "note": "Made from the notes by the pipeline.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note-list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn-group",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note-list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "endnotes",
          "from": "endnotes",
          "example": "Some text<note | A note.> and more.\n\n<endnotes />\n\nAfter the notes.",
          "disposition": "maps",
          "to": "fn-group",
          "back": "endnotes",
          "round-trip": "maps",
          "note": "JATS puts a group of notes in `<back>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "endnotes",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fn-group",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "endnotes",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "theorem",
          "from": "theorem",
          "example": "<theorem | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=theorem]",
          "back": "theorem",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "theorem",
                },
              ],
            },
            "back": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "lemma",
          "from": "lemma",
          "example": "<lemma | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=lemma]",
          "back": "lemma",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lemma",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "lemma",
                },
              ],
            },
            "back": {
              "name": "lemma",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "corollary",
          "from": "corollary",
          "example": "<corollary | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=corollary]",
          "back": "corollary",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "corollary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "corollary",
                },
              ],
            },
            "back": {
              "name": "corollary",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "proposition",
          "from": "proposition",
          "example": "<proposition | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=proposition]",
          "back": "proposition",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proposition",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "proposition",
                },
              ],
            },
            "back": {
              "name": "proposition",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "definition",
          "from": "definition",
          "example": "<definition | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=definition]",
          "back": "definition",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "definition",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "definition",
                },
              ],
            },
            "back": {
              "name": "definition",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "example",
          "from": "example",
          "example": "<example | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=example]",
          "back": "example",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "example",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "example",
                },
              ],
            },
            "back": {
              "name": "example",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "remark",
          "from": "remark",
          "example": "<remark | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement[content-type=remark]",
          "back": "remark",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "remark",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "remark",
                },
              ],
            },
            "back": {
              "name": "remark",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "proof",
          "from": "proof",
          "example": "<theorem | The sum of two even integers is even.>\n\n<proof>\nLet a and b be even. Then a + b is even.\n</proof>",
          "disposition": "maps",
          "to": "statement[content-type=proof]",
          "back": "proof",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proof",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "proof",
                },
              ],
            },
            "back": {
              "name": "proof",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "theorem-holding-display-math",
          "from": "theorem",
          "variant": "holding display math",
          "example": "<theorem>\nStated words.\n\n<$$ x^2 + y^2 $$>\n</theorem>",
          "disposition": "maps",
          "to": "statement[content-type=theorem]",
          "back": "theorem",
          "round-trip": "maps",
          "note": "JATS holds a block in a statement, other than a paragraph or a statement, inside a `<p>` (#591).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "theorem",
                },
              ],
            },
            "back": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "theorem-name",
          "from": "theorem[name]",
          "example": "<theorem name=\"Pythagoras\" | In a right triangle the squares add.>",
          "disposition": "maps",
          "to": "statement",
          "back": "theorem[name]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "proof-name",
          "from": "proof[name]",
          "example": "<proof name=\"of Theorem 1.2\">\nThe argument follows from the lemma.\n</proof>",
          "disposition": "maps",
          "to": "statement",
          "back": "proof[name]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proof",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "proof",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "theorem-id",
          "from": "theorem[id]",
          "example": "<theorem #thm:even | The sum of two even integers is even.>\n\nBy <ref @thm:even> we are done.",
          "disposition": "maps",
          "to": "statement[id]",
          "back": "theorem[id]",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "theorem-unnumbered",
          "from": "theorem[numbered=false]",
          "example": "<theorem -numbered | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "statement",
          "back": "theorem[numbered=false]",
          "round-trip": "maps",
          "note": "JATS writes an unnumbered statement with no `<label>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "statement",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "cite",
          "from": "cite",
          "example": "Supported by data <cite @goodall2024>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "maps",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-legacy",
          "from": "cite",
          "variant": "a bare key (the legacy form)",
          "example": "Supported by data <cite goodall2024>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "maps",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-two-keys",
          "from": "cite",
          "variant": "two keys",
          "example": "Sources agree <cite @goodall2024; @darwin1859>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "maps",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation. One `<xref>` names both works: its `rid` holds a list of ids.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-locator",
          "from": "cite",
          "variant": "with a locator",
          "example": "See <cite @goodall2024, p. 42> for details.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "degrades",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation. It has no attribute for a locator, only its text, so the locator does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-prefix",
          "from": "cite",
          "variant": "with a prefix and a page range",
          "example": "See also <cite cf. @goodall2024, pp. 42-45>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "degrades",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation. It has no attribute for a prefix or a locator, only its text, so neither comes back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-narrative",
          "from": "cite[style=narrative]",
          "example": "As <cite style=narrative @goodall2024> showed, the effect holds.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "degrades",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation. It has no attribute for a citation's `style`, only its text, so `style` does not come back, and the citation comes back in the parenthetical form.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "narrative",
                },
              ],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-suppress-author",
          "from": "cite[style=suppress-author]",
          "example": "Goodall showed this in <cite style=suppress-author @goodall2024>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "xref[ref-type=bibr]",
          "back": "cite",
          "round-trip": "degrades",
          "note": "JATS's `<xref ref-type=\"bibr\">` holds the formatted citation. It has no attribute for a citation's `style`, only its text, so `style` does not come back, and the citation comes back with its author.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "suppress-author",
                },
              ],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-unknown",
          "from": "cite",
          "variant": "a key that is not in the library",
          "example": "Supported by data <cite @nobody1999>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "degrades",
          "to": "italic[specific-use=cite-error]",
          "message": "A citation that does not resolve is written as its error marker, in italics.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "italic",
              "classes": [],
              "attrs": [
                {
                  "name": "specific-use",
                  "op": "=",
                  "value": "cite-error",
                },
              ],
            },
          },
        },
        {
          "id": "bibliography",
          "from": "bibliography",
          "example": "Supported by data <cite @goodall2024>.\n\n<bibliography />\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "choice",
          "choice": "citation-form",
          "to": "ref-list",
          "back": "bibliography",
          "round-trip": "degrades",
          "note": "It comes back with a library holding the cited entries only, under new keys. Other target, which cannot be selected yet (`quarto-choices`): every entry of the library, as the HTML render lists them.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "ref-list",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bibliography-auto",
          "from": "bibliography",
          "variant": "no marker: generated at the end",
          "example": "Supported by data <cite @goodall2024>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "choice",
          "choice": "citation-form",
          "to": "ref-list",
          "back": "bibliography",
          "round-trip": "degrades",
          "note": "Other target, which cannot be selected yet (`quarto-choices`): every entry of the library, as the HTML render lists them.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "ref-list",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bib-entry",
          "from": "bib-entry",
          "example": "Supported by data <cite @goodall2024>.\n\n<bibliography />\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "choice",
          "choice": "citation-form",
          "to": "ref",
          "back": "library",
          "round-trip": "degrades",
          "note": "Made from a cited library entry by the pipeline.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bib-entry",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "library",
          "from": "library",
          "example": "Alpha bravo.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "none",
          "message": "A library entry that is not cited is not written.",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "data",
          "from": "data",
          "example": "Alpha bravo.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {The Effect of Elephants on Climate},\n  journal = {Nature},\n  year = {2024}\n}\n@book{darwin1859,\n  author = {Darwin, Charles},\n  title = {On the Origin of Species},\n  publisher = {John Murray},\n  year = {1859}\n}\n</library>\n</data>",
          "disposition": "none",
          "message": "`<data>` is not written.",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "data",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dataset",
          "from": "dataset",
          "example": "<data>\n<dataset #sales csv>\nquarter,revenue\nQ1,100\nQ2,120\n</dataset>\n</data>\n\n<table src=\"@sales\" />",
          "disposition": "degrades",
          "to": "table",
          "message": "A dataset is not written as such; the table that shows it is written with its rows.",
          "back": "table",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dataset",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref",
          "from": "ref",
          "example": "<fig #fig:scatter src=elephant.png | A scatter plot.>\n\nSee <ref @fig:scatter> for details.",
          "disposition": "maps",
          "to": "xref[ref-type=fig]",
          "back": "ref",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "fig",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-section",
          "from": "ref",
          "variant": "to a section",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref @sec:intro>.",
          "disposition": "maps",
          "to": "xref[ref-type=sec]",
          "back": "ref",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "sec",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-table",
          "from": "ref",
          "variant": "to a table whose id has the `tab:` prefix",
          "example": "<table #tab:prices csv caption=\"Prices\">\nname,price\nfoo,1\n</table>\n\nSee <ref @tab:prices>.",
          "disposition": "maps",
          "to": "xref[ref-type=table]",
          "back": "ref",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "table",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-table-other-prefix",
          "from": "ref",
          "variant": "to a table whose id has another prefix",
          "example": "<table #tbl:prices csv caption=\"Prices\">\nname,price\nfoo,1\n</table>\n\nSee <ref @tbl:prices>.",
          "disposition": "maps",
          "to": "xref[ref-type=table]",
          "back": "ref",
          "round-trip": "maps",
          "note": "JATS has `ref-type=\"table\"`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "table",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-remark",
          "from": "ref",
          "variant": "to a remark (`rem:`)",
          "example": "<remark #rem:one | The converse does not hold.>\n\nBy <ref @rem:one> we stop.",
          "disposition": "maps",
          "to": "xref[ref-type=statement]",
          "back": "ref",
          "round-trip": "maps",
          "note": "JATS has `ref-type=\"statement\"`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "statement",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-box",
          "from": "ref",
          "variant": "to a numbered aside (`box:`)",
          "example": "<aside #box:one +numbered | The body of the box.>\n\nSee <ref @box:one>.",
          "disposition": "maps",
          "to": "xref[ref-type=boxed-text]",
          "back": "ref",
          "round-trip": "maps",
          "note": "JATS has `ref-type=\"boxed-text\"`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "boxed-text",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-code",
          "from": "ref",
          "variant": "to a code block (`code:`)",
          "example": "<code-block #code:hello python caption=\"Hello\">\nprint(\"hello\")\n</code-block>\n\nSee <ref @code:hello>.",
          "disposition": "maps",
          "to": "xref",
          "back": "ref",
          "round-trip": "maps",
          "note": "JATS's `<code>` has the id a reference points at.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-note",
          "from": "ref",
          "variant": "to a note (`note:`)",
          "example": "A claim<note #note:one | A note.> and more.\n\nSee <ref @note:one>.",
          "disposition": "maps",
          "to": "xref[ref-type=fn]",
          "back": "ref",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "fn",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-unresolved",
          "from": "ref",
          "variant": "to an id that does not exist",
          "example": "See <ref @eqn:missing> for details.",
          "disposition": "degrades",
          "to": "italic[specific-use=ref-error]",
          "message": "A reference that does not resolve is written as its error marker, in italics.",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "italic",
              "classes": [],
              "attrs": [
                {
                  "name": "specific-use",
                  "op": "=",
                  "value": "ref-error",
                },
              ],
            },
          },
        },
        {
          "id": "ref-format-number",
          "from": "ref[format=number]",
          "variant": "the number alone (`format=number`)",
          "example": "<fig #fig:scatter src=elephant.png | A scatter plot.>\n\nFigure <ref @fig:scatter format=number> shows the trend.",
          "disposition": "maps",
          "to": "xref[ref-type=fig]",
          "back": "ref",
          "round-trip": "degrades",
          "note": "The `<xref>` holds the number alone. JATS's `<xref>` has no attribute for the form of a reference, only its text, so `format` does not come back, and the reference reads \"Figure figure 1\".",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "number",
                },
              ],
            },
            "to": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "fig",
                },
              ],
            },
            "back": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig",
          "from": "fig",
          "example": "<fig src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "fig",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "figure",
          "from": "figure",
          "example": "<figure src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "fig",
          "back": "fig",
          "round-trip": "maps",
          "note": "`<figure>` is an alias of `<fig>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig-alt",
          "from": "fig[alt]",
          "example": "<fig #fig:elephant src=elephant.png alt=\"A photograph of an elephant\" | An adult African elephant.>",
          "disposition": "maps",
          "to": "fig[id]",
          "back": "fig[alt]",
          "round-trip": "maps",
          "note": "JATS has `<alt-text>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "alt",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "alt",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "fig-title",
          "from": "fig",
          "variant": "with a title and a caption",
          "example": "<fig src=elephant.png title=\"The elephant\" caption=\"An adult African elephant.\" />",
          "disposition": "maps",
          "to": "fig",
          "back": "fig",
          "round-trip": "maps",
          "note": "JATS has a title and a caption, in `<caption>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig-unnumbered",
          "from": "fig[numbered=false]",
          "example": "<fig -numbered src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "fig",
          "back": "fig[numbered=false]",
          "round-trip": "maps",
          "note": "JATS writes an unnumbered figure with no `<label>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "fig-no-caption",
          "from": "fig",
          "variant": "with no caption",
          "example": "<fig src=elephant.png />",
          "disposition": "maps",
          "to": "fig",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig-table",
          "from": "fig[type=table]",
          "example": "<fig #fig:rev type=table |\n<table>\n  <tr><th>Quarter</th><th>Revenue</th></tr>\n  <tr><td>Q1</td><td>100</td></tr>\n</table>\nQuarterly revenue.\n>",
          "disposition": "maps",
          "to": "fig",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "table",
                },
              ],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "caption",
          "from": "caption",
          "example": "<fig src=elephant.png>\n<caption | An adult African elephant.>\n</fig>",
          "disposition": "maps",
          "to": "caption",
          "back": "fig",
          "round-trip": "degrades",
          "note": "It comes back as the pipe caption of the `<fig>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "caption",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "caption",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "svg",
          "from": "svg",
          "example": "<svg #fig:circle viewBox=\"0 0 100 100\" caption=\"A simple circle\" |\n  <circle cx=\"50\" cy=\"50\" r=\"40\" />\n>",
          "disposition": "maps",
          "to": "graphic",
          "back": "fig",
          "round-trip": "degrades",
          "note": "It comes back as an image, a `<fig>` whose `src` is the data URI. Other target, which cannot be selected yet (`quarto-choices`): a `<graphic>` pointing at an SVG file written beside the XML.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "svg",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "graphic",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "svg-unnumbered",
          "from": "svg[numbered=false]",
          "example": "<svg -numbered viewBox=\"0 0 100 100\" width=200 height=200 |\n  <circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"blue\" />\n>",
          "disposition": "maps",
          "to": "graphic",
          "back": "fig",
          "round-trip": "degrades",
          "note": "It comes back as an image, and numbered. Other target, which cannot be selected yet (`quarto-choices`): a `<graphic>` pointing at an SVG file written beside the XML.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "svg",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "graphic",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "diagram",
          "from": "diagram",
          "example": "<diagram mermaid>\ngraph LR\n  A[Start] --> B{Decision}\n</diagram>",
          "disposition": "choice",
          "choice": "diagram",
          "to": "fig[specific-use=enscribe-dsl-mermaid]",
          "back": "diagram",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "diagram",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "specific-use",
                  "op": "=",
                  "value": "enscribe-dsl-mermaid",
                },
              ],
            },
            "back": {
              "name": "diagram",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "diagram-abc",
          "from": "diagram[engine=abc]",
          "example": "<diagram abc>\nX:1\nT:Scale\nK:C\nCDEFGABc\n</diagram>",
          "disposition": "choice",
          "choice": "diagram",
          "to": "fig[specific-use=enscribe-dsl-abc]",
          "back": "diagram",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "diagram",
              "classes": [],
              "attrs": [
                {
                  "name": "engine",
                  "op": "=",
                  "value": "abc",
                },
              ],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "specific-use",
                  "op": "=",
                  "value": "enscribe-dsl-abc",
                },
              ],
            },
            "back": {
              "name": "diagram",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table",
          "from": "table",
          "example": "<table #revenue>\n  <caption | Quarterly revenue>\n  <tr><th>Quarter</th><th>Revenue</th></tr>\n  <tr><td>Q1</td><td>100</td></tr>\n</table>",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table",
          "round-trip": "maps",
          "note": "JATS has `<caption>` and `<thead>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-md",
          "from": "table[format=md]",
          "variant": "a Markdown pipe table",
          "example": "| Name | Price |\n|------|-------|\n| foo  | 1     |\n| bar  | 2     |",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table",
          "round-trip": "maps",
          "note": "The `format` does not come back: JATS keeps a table's cells, not the form it was written in. The table renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "md",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-md-tag",
          "from": "table[format=md]",
          "variant": "written as `<table md>`",
          "example": "<table md |\n| Name | Price |\n|------|-------|\n| foo  | 1     |\n>",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table",
          "round-trip": "maps",
          "note": "The `format` does not come back: JATS keeps a table's cells, not the form it was written in. The table renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "md",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-csv",
          "from": "table[format=csv]",
          "example": "<table #tbl:prices csv caption=\"Prices\">\nname,price\nfoo,1\nbar,2\n</table>",
          "disposition": "maps",
          "to": "table-wrap[id]",
          "back": "table",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "csv",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-csv-sigil",
          "from": "table[format=csv]",
          "variant": "written as the `<csv | …>` shorthand",
          "example": "<csv | name,price\nfoo,1\nbar,2\n>",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "csv",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-tsv",
          "from": "table[format=tsv]",
          "example": "<table tsv>\nname\tprice\nfoo\t1\n</table>",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table",
          "round-trip": "maps",
          "note": "The `format` does not come back: JATS keeps a table's cells, not the form it was written in. The table renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tsv",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-parse-text",
          "from": "table[format=csv][parse-text=true]",
          "example": "<table csv +parse-text>\nname,note\nfoo,<b | bold> and <$ x^2 $>\n</table>",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table",
          "round-trip": "maps",
          "note": "`parse-text` does not come back: JATS keeps the cells as they were parsed, not how. The table renders the same.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "csv",
                },
                {
                  "name": "parse-text",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-unnumbered",
          "from": "table[numbered=false]",
          "example": "<table -numbered csv>\nname,price\nfoo,1\n</table>",
          "disposition": "maps",
          "to": "table-wrap",
          "back": "table[numbered=false]",
          "round-trip": "maps",
          "note": "JATS writes an unnumbered table with no `<label>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "br",
          "from": "br",
          "example": "Line one  \nline two.",
          "disposition": "none",
          "message": "A hard line break is not written: the two lines are joined.",
          "round-trip": "none",
          "vocabulary": "#481: a hard break has no vocabulary file; `<br />` becomes one",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "br",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "unknown-tag",
          "from": "span",
          "example": "Alpha <span class=\"hl\">bravo</span> charlie.",
          "disposition": "degrades",
          "to": "text",
          "message": "A tag the vocabulary does not hold is written as its words.",
          "back": "text",
          "round-trip": "degrades",
          "vocabulary": "not an element: a tag the vocabulary does not hold (`<span>` left it in #334)",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "span",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "comment",
          "from": "comment",
          "example": "Alpha.\n\n<!-- a comment -->\n\nBravo.",
          "disposition": "none",
          "message": "A comment is not written.",
          "round-trip": "none",
          "vocabulary": "not an element: an HTML comment, kept in the source and hidden on render",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
        },
      ],
      "import": [
        {
          "id": "title-group",
          "from": "title-group",
          "frame": "title",
          "example": "        <subtitle>A Second Line</subtitle>",
          "disposition": "maps",
          "to": "title",
          "selectors": {
            "from": {
              "name": "title-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "alt-title",
          "from": "alt-title",
          "frame": "title",
          "example": "        <alt-title alt-title-type=\"running-head\">Short title</alt-title>",
          "disposition": "none",
          "message": "An alternate title is not imported.",
          "selectors": {
            "from": {
              "name": "alt-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "trans-title-group",
          "from": "trans-title-group",
          "frame": "title",
          "example": "        <trans-title-group xml:lang=\"fr\"><trans-title>Sonde</trans-title></trans-title-group>",
          "disposition": "none",
          "message": "A translated title is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "trans-title-group",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "contrib",
          "from": "contrib",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "author",
          "note": "Written given names first, then the surname; the split is not kept.",
          "selectors": {
            "from": {
              "name": "contrib",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "contrib-string-name",
          "from": "contrib",
          "variant": "holding a `<string-name>`",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><string-name>Jane Goodall</string-name></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "author",
          "selectors": {
            "from": {
              "name": "contrib",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "contrib-collab",
          "from": "contrib",
          "variant": "holding a `<collab>`",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><collab>The Elephant Consortium</collab></contrib>\n      </contrib-group>",
          "disposition": "degrades",
          "to": "author",
          "message": "A group author is imported as an `<author>`, with nothing that says it is a group.",
          "selectors": {
            "from": {
              "name": "contrib",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "contrib-editor",
          "from": "contrib[contrib-type=editor]",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"editor\"><name><surname>Editor</surname><given-names>The</given-names></name></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "editor",
          "selectors": {
            "from": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-type",
                  "op": "=",
                  "value": "editor",
                },
              ],
            },
            "to": {
              "name": "editor",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "contrib-translator",
          "from": "contrib[contrib-type=translator]",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"translator\"><name><surname>Lator</surname><given-names>Trans</given-names></name></contrib>\n      </contrib-group>",
          "disposition": "degrades",
          "to": "author",
          "message": "A contributor who is not an author or an editor is imported as an author; the role is lost.",
          "selectors": {
            "from": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "contrib-type",
                  "op": "=",
                  "value": "translator",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "contrib-corresp",
          "from": "contrib[corresp=yes]",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\" corresp=\"yes\"><name><surname>Goodall</surname><given-names>Jane</given-names></name></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "author[corresponding=true]",
          "selectors": {
            "from": {
              "name": "contrib",
              "classes": [],
              "attrs": [
                {
                  "name": "corresp",
                  "op": "=",
                  "value": "yes",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "corresponding",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "contrib-id",
          "from": "contrib-id",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><contrib-id contrib-id-type=\"orcid\">0000-0002-1825-0097</contrib-id><name><surname>Goodall</surname><given-names>Jane</given-names></name></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "orcid",
          "selectors": {
            "from": {
              "name": "contrib-id",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "orcid",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "email-in-contrib",
          "from": "email",
          "variant": "inside a `<contrib>`",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name><email>jane@example.org</email></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "email",
          "selectors": {
            "from": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aff",
          "from": "aff",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name><aff>Gombe Stream Research Centre</aff></contrib>\n      </contrib-group>",
          "disposition": "maps",
          "to": "affiliation",
          "note": "An `<aff>` inside a `<contrib>`.",
          "selectors": {
            "from": {
              "name": "aff",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "affiliation",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aff-linked",
          "from": "aff",
          "variant": "at article-meta level, linked by `<xref ref-type=\"aff\">`",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name><xref ref-type=\"aff\" rid=\"aff1\">1</xref></contrib>\n      </contrib-group>\n      <aff id=\"aff1\"><label>1</label>Gombe Stream Research Centre</aff>",
          "disposition": "maps",
          "to": "affiliation",
          "note": "Ruled 2026-12-11: not publishing metadata, since the vocabulary has `<affiliation>`.",
          "selectors": {
            "from": {
              "name": "aff",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "affiliation",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bio",
          "from": "bio",
          "frame": "meta",
          "example": "      <contrib-group>\n        <contrib contrib-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name><bio><p>Jane studies chimpanzees.</p></bio></contrib>\n      </contrib-group>",
          "disposition": "none",
          "message": "A biography is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "bio",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author-notes",
          "from": "author-notes",
          "frame": "meta",
          "example": "      <author-notes>\n        <corresp id=\"cor1\">Correspondence: jane@example.org</corresp>\n        <fn fn-type=\"con\"><p>Both authors contributed equally.</p></fn>\n      </author-notes>",
          "disposition": "degrades",
          "to": "section",
          "message": "Author notes are imported as a section at the end of the body, with no link from a note to its author.",
          "selectors": {
            "from": {
              "name": "author-notes",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "pub-date",
          "from": "pub-date",
          "frame": "meta",
          "example": "      <pub-date publication-format=\"electronic\" date-type=\"pub\"><day>15</day><month>03</month><year>2024</year></pub-date>",
          "disposition": "maps",
          "to": "date",
          "note": "Its `date-type` and `publication-format` are not kept.",
          "selectors": {
            "from": {
              "name": "pub-date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "pub-date-second",
          "from": "pub-date",
          "variant": "a second `<pub-date>`",
          "frame": "meta",
          "example": "      <pub-date publication-format=\"electronic\" date-type=\"pub\"><day>15</day><month>03</month><year>2024</year></pub-date>\n      <pub-date publication-format=\"print\" date-type=\"collection\"><year>2025</year></pub-date>",
          "disposition": "none",
          "message": "Only the first `<pub-date>` is imported.",
          "selectors": {
            "from": {
              "name": "pub-date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "pub-date-string",
          "from": "pub-date",
          "variant": "holding a `<string-date>`",
          "frame": "meta",
          "example": "      <pub-date><string-date>Spring 2024</string-date></pub-date>",
          "disposition": "maps",
          "to": "date",
          "selectors": {
            "from": {
              "name": "pub-date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "history",
          "from": "history",
          "frame": "meta",
          "example": "      <history>\n        <date date-type=\"received\"><day>01</day><month>11</month><year>2023</year></date>\n      </history>",
          "disposition": "maps",
          "to": "date[type=submission]",
          "note": "The vocabulary has `<date type=submission>` (and `acceptance`, `revision`), so these are not publishing metadata, by the reason of the ruling of 2026-12-11.",
          "selectors": {
            "from": {
              "name": "history",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "submission",
                },
              ],
            },
          },
        },
        {
          "id": "abstract",
          "from": "abstract",
          "frame": "meta",
          "example": "      <abstract><p>This paper presents new evidence.</p></abstract>",
          "disposition": "maps",
          "to": "abstract",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-sections",
          "from": "abstract",
          "variant": "holding `<sec>`s",
          "frame": "meta",
          "example": "      <abstract><sec><title>Background</title><p>Populations have declined.</p></sec><sec><title>Methods</title><p>We surveyed fifty sites.</p></sec></abstract>",
          "disposition": "maps",
          "to": "abstract",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-second",
          "from": "abstract[abstract-type=summary]",
          "frame": "meta",
          "example": "      <abstract><p>The main abstract.</p></abstract>\n      <abstract abstract-type=\"summary\"><title>Plain-language summary</title><p>Elephants matter.</p></abstract>",
          "disposition": "maps",
          "to": "abstract",
          "note": "Enscribe holds more than one `<abstract>`, each with a `type`.",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "abstract-type",
                  "op": "=",
                  "value": "summary",
                },
              ],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "trans-abstract",
          "from": "trans-abstract",
          "frame": "meta",
          "example": "      <trans-abstract xml:lang=\"fr\"><p>Cet article présente des preuves.</p></trans-abstract>",
          "disposition": "none",
          "message": "A translated abstract is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "trans-abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "kwd-group",
          "from": "kwd-group",
          "frame": "meta",
          "example": "      <kwd-group><kwd>elephants</kwd><kwd>conservation</kwd></kwd-group>",
          "disposition": "maps",
          "to": "keywords",
          "selectors": {
            "from": {
              "name": "kwd-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "kwd-group-two",
          "from": "kwd-group",
          "variant": "two groups, one with a title",
          "frame": "meta",
          "example": "      <kwd-group kwd-group-type=\"author\"><title>Keywords</title><kwd>elephants</kwd></kwd-group>\n      <kwd-group kwd-group-type=\"MeSH\"><kwd>Loxodonta</kwd></kwd-group>",
          "disposition": "degrades",
          "to": "keywords",
          "message": "A keyword group's title is not imported, and two groups become one: Enscribe's `<keywords>` has neither.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "kwd-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "funding-group",
          "from": "funding-group",
          "frame": "meta",
          "example": "      <funding-group><funding-statement>Funded by the Elephant Trust.</funding-statement></funding-group>",
          "disposition": "degrades",
          "to": "section",
          "message": "A funding statement is imported as a section at the end of the body.",
          "selectors": {
            "from": {
              "name": "funding-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "funding-award",
          "from": "funding-group",
          "variant": "holding an `<award-group>`",
          "frame": "meta",
          "example": "      <funding-group><award-group><funding-source>Elephant Trust</funding-source><award-id>ET-42</award-id></award-group></funding-group>",
          "disposition": "degrades",
          "to": "section",
          "message": "An award is imported as a section whose text runs the funder and the award number together.",
          "selectors": {
            "from": {
              "name": "funding-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "journal-meta",
          "from": "journal-meta",
          "frame": "journal",
          "example": "    <journal-meta>\n      <journal-id journal-id-type=\"publisher-id\">JE</journal-id>\n      <journal-title-group><journal-title>Journal of Elephants</journal-title></journal-title-group>\n      <issn pub-type=\"epub\">1234-5678</issn>\n      <publisher><publisher-name>Savanna Press</publisher-name></publisher>\n    </journal-meta>",
          "disposition": "none",
          "message": "The journal's metadata (id, title, ISSN, publisher) is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "journal-meta",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-id",
          "from": "article-id",
          "frame": "pre",
          "example": "      <article-id pub-id-type=\"doi\">10.1234/example.2024</article-id>",
          "disposition": "maps",
          "to": "doi",
          "note": "Ruled 2026-12-11: not publishing metadata, since the vocabulary has `<doi>`.",
          "selectors": {
            "from": {
              "name": "article-id",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "doi",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-version",
          "from": "article-version",
          "frame": "pre",
          "example": "      <article-version>1.0.0</article-version>",
          "disposition": "maps",
          "to": "version",
          "note": "The vocabulary has `<version>`, so it is not publishing metadata, by the reason of the ruling of 2026-12-11.",
          "selectors": {
            "from": {
              "name": "article-version",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "version",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-categories",
          "from": "article-categories",
          "frame": "pre",
          "example": "      <article-categories><subj-group subj-group-type=\"heading\"><subject>Ecology of large mammals</subject></subj-group></article-categories>",
          "disposition": "maps",
          "to": "subject",
          "note": "The vocabulary has `<subject>`, so it is not publishing metadata, by the reason of the ruling of 2026-12-11.",
          "selectors": {
            "from": {
              "name": "article-categories",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "subject",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "volume",
          "from": "volume",
          "frame": "meta",
          "example": "      <volume>12</volume>\n      <issue>3</issue>\n      <fpage>101</fpage>\n      <lpage>110</lpage>",
          "disposition": "none",
          "message": "The volume, issue and page numbers are not imported.",
          "report": "summary",
          "note": "The example also holds `<issue>`, `<fpage>` and `<lpage>`, which go the same way.",
          "selectors": {
            "from": {
              "name": "volume",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "elocation-id",
          "from": "elocation-id",
          "frame": "meta",
          "example": "      <elocation-id>e1234</elocation-id>",
          "disposition": "none",
          "message": "The electronic location is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "elocation-id",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "isbn",
          "from": "isbn",
          "frame": "meta",
          "example": "      <isbn>978-3-16-148410-0</isbn>",
          "disposition": "none",
          "message": "The ISBN is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "isbn",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "supplementary-material",
          "from": "supplementary-material",
          "frame": "meta",
          "example": "      <supplementary-material xlink:href=\"data.csv\"><caption><p>The raw counts.</p></caption></supplementary-material>",
          "disposition": "none",
          "message": "Supplementary material named in the metadata is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "supplementary-material",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "permissions",
          "from": "permissions",
          "frame": "meta",
          "example": "      <permissions>\n        <copyright-statement>© 2024 Jane Goodall</copyright-statement>\n        <license license-type=\"open-access\" xlink:href=\"https://creativecommons.org/licenses/by/4.0/\"><license-p>CC BY 4.0</license-p></license>\n      </permissions>",
          "disposition": "degrades",
          "to": "license",
          "message": "The copyright statement is not imported: Enscribe has no element for it.",
          "limit": "language",
          "note": "Ruled 2026-12-11: not publishing metadata, since the vocabulary has `<license>`.",
          "selectors": {
            "from": {
              "name": "permissions",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "license",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "self-uri",
          "from": "self-uri",
          "frame": "meta",
          "example": "      <self-uri xlink:href=\"https://example.org/article.pdf\">PDF</self-uri>",
          "disposition": "none",
          "message": "The link to the article itself is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "self-uri",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "related-article",
          "from": "related-article",
          "frame": "meta",
          "example": "      <related-article related-article-type=\"corrected-article\" xlink:href=\"10.1234/earlier\">Earlier version</related-article>",
          "disposition": "none",
          "message": "The link to a related article is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "related-article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "conference",
          "from": "conference",
          "frame": "meta",
          "example": "      <conference><conf-name>Elephant Congress 2024</conf-name></conference>",
          "disposition": "none",
          "message": "The conference is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "conference",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "counts",
          "from": "counts",
          "frame": "meta",
          "example": "      <counts><page-count count=\"10\"/></counts>",
          "disposition": "none",
          "message": "The counts (pages, figures) are not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "counts",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "custom-meta-group",
          "from": "custom-meta-group",
          "frame": "meta",
          "example": "      <custom-meta-group><custom-meta><meta-name>review-status</meta-name><meta-value>accepted</meta-value></custom-meta></custom-meta-group>",
          "disposition": "none",
          "message": "Custom metadata is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "custom-meta-group",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "p",
          "from": "p",
          "example": "    <p>Alpha bravo.</p>",
          "disposition": "maps",
          "to": "p",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "p-id",
          "from": "p[id]",
          "example": "    <p id=\"p1\">Alpha bravo.</p>",
          "disposition": "maps",
          "to": "p[id]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "sec",
          "from": "sec",
          "example": "    <sec id=\"s1\"><title>Introduction</title><p>Text.</p></sec>",
          "disposition": "maps",
          "to": "section",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sec-type",
          "from": "sec[sec-type]",
          "example": "    <sec sec-type=\"methods\"><label>2</label><title>Methods</title><p>Text.</p></sec>",
          "disposition": "maps",
          "to": "section[sec-type=methods]",
          "note": "The vocabulary has `sec-type` on `<section>`; the printed label is Enscribe's own numbering.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sec",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "=",
                  "value": "methods",
                },
              ],
            },
          },
        },
        {
          "id": "sec-depth-four",
          "from": "sec",
          "variant": "nested four deep",
          "example": "    <sec><title>One</title><p>a</p><sec><title>Two</title><p>b</p><sec><title>Three</title><p>c</p><sec><title>Four</title><p>d</p></sec></sec></sec></sec>",
          "disposition": "degrades",
          "to": "sub-sub-section",
          "message": "A fourth level of section is imported as a sibling of the third.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sec-untitled",
          "from": "sec",
          "variant": "with no `<title>`",
          "example": "    <sec><p>Text in an untitled section.</p></sec>",
          "disposition": "degrades",
          "to": "section",
          "message": "A section with no title is imported as a section with an empty title.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list",
          "from": "list",
          "example": "    <list><list-item><p>alpha</p></list-item><list-item><p>bravo</p></list-item></list>",
          "disposition": "maps",
          "to": "list",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-bullet",
          "from": "list[list-type=bullet]",
          "example": "    <list list-type=\"bullet\"><list-item><p>alpha</p></list-item><list-item><p>bravo</p></list-item></list>",
          "disposition": "maps",
          "to": "list",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "bullet",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-order",
          "from": "list[list-type=order]",
          "example": "    <list list-type=\"order\"><list-item><p>alpha</p></list-item><list-item><p>bravo</p></list-item></list>",
          "disposition": "maps",
          "to": "list[ordered=true]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "order",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "list-alpha",
          "from": "list[list-type=alpha-lower]",
          "example": "    <list list-type=\"alpha-lower\"><list-item><p>alpha</p></list-item><list-item><p>bravo</p></list-item></list>",
          "disposition": "maps",
          "to": "list[marker=lower-alpha]",
          "note": "`notes/specs/lists.md` gives a list its `marker`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "alpha-lower",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "marker",
                  "op": "=",
                  "value": "lower-alpha",
                },
              ],
            },
          },
        },
        {
          "id": "list-simple",
          "from": "list[list-type=simple]",
          "example": "    <list list-type=\"simple\"><title>Steps</title><list-item><label>(i)</label><p>alpha</p></list-item><list-item><label>(ii)</label><p>bravo</p></list-item></list>",
          "disposition": "degrades",
          "to": "list",
          "message": "A list's title and its item labels are not imported; it is imported as a bullet list.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "list-type",
                  "op": "=",
                  "value": "simple",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "disp-quote",
          "from": "disp-quote",
          "example": "    <disp-quote><p>A quotation.</p></disp-quote>",
          "disposition": "maps",
          "to": "blockquote",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "disp-quote-attrib",
          "from": "disp-quote",
          "variant": "with an `<attrib>`",
          "example": "    <disp-quote><p>A short quotation.</p><attrib>Somebody</attrib></disp-quote>",
          "disposition": "degrades",
          "to": "blockquote",
          "message": "The attribution of a quotation is not imported; a marker stands in its place.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "disp-quote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "disp-formula",
          "from": "disp-formula",
          "example": "    <disp-formula id=\"eq1\"><label>(1)</label><tex-math><![CDATA[a = b]]></tex-math></disp-formula>",
          "disposition": "maps",
          "to": "display-math",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "disp-formula-mathml",
          "from": "disp-formula",
          "variant": "with MathML only",
          "example": "    <disp-formula><mml:math><mml:mi>a</mml:mi><mml:mo>=</mml:mo><mml:mi>b</mml:mi></mml:math></disp-formula>",
          "disposition": "maps",
          "to": "display-math",
          "note": "The MathML is turned into TeX.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "disp-formula-alternatives",
          "from": "disp-formula",
          "variant": "with `<alternatives>` (TeX and MathML)",
          "example": "    <disp-formula><alternatives><tex-math><![CDATA[a = b]]></tex-math><mml:math><mml:mi>a</mml:mi><mml:mo>=</mml:mo><mml:mi>b</mml:mi></mml:math></alternatives></disp-formula>",
          "disposition": "maps",
          "to": "display-math",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "disp-formula-graphic",
          "from": "disp-formula",
          "variant": "holding only a `<graphic>`",
          "example": "    <disp-formula><graphic xlink:href=\"eq1.png\"/></disp-formula>",
          "disposition": "none",
          "message": "An equation given only as an image is not imported; `(math)` stands in its place.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "disp-formula",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-formula",
          "from": "inline-formula",
          "example": "    <p>The identity <inline-formula><tex-math><![CDATA[a^2 = b^2]]></tex-math></inline-formula> holds.</p>",
          "disposition": "maps",
          "to": "inline-math",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-formula",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig",
          "from": "fig",
          "example": "    <fig id=\"f1\"><label>Figure 1</label><caption><title>The elephant</title><p>An adult African elephant.</p></caption><alt-text>A photograph</alt-text><graphic xlink:href=\"elephant.png\"/></fig>",
          "disposition": "maps",
          "to": "fig[alt]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "alt",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "fig-no-graphic",
          "from": "fig",
          "variant": "with no `<graphic>`",
          "example": "    <fig id=\"f1\"><caption><p>A figure whose body is text.</p></caption><p>Body text of the figure.</p></fig>",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure with no `<graphic>` is imported with its caption and no body.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig-dsl",
          "from": "fig[specific-use=enscribe-dsl-mermaid]",
          "example": "    <fig specific-use=\"enscribe-dsl-mermaid\"><alt-text>Mermaid</alt-text><preformat preformat-type=\"mermaid-source\">graph LR\n      A --&gt; B</preformat></fig>",
          "disposition": "maps",
          "to": "diagram",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "specific-use",
                  "op": "=",
                  "value": "enscribe-dsl-mermaid",
                },
              ],
            },
            "to": {
              "name": "diagram",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig-group",
          "from": "fig-group",
          "example": "    <fig-group id=\"fg1\"><label>Figure 1</label><caption><p>Two panels.</p></caption><fig id=\"f1a\"><caption><p>Left.</p></caption><graphic xlink:href=\"elephant.png\"/></fig><fig id=\"f1b\"><caption><p>Right.</p></caption><graphic xlink:href=\"elephant.png\"/></fig></fig-group>",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure group is unwrapped: its caption becomes a paragraph, and the group and its id are not imported.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-wrap",
          "from": "table-wrap",
          "example": "    <table-wrap id=\"t1\"><label>Table 1</label><caption><p>Prices</p></caption><table><thead><tr><th>name</th><th>price</th></tr></thead><tbody><tr><td>foo</td><td>1</td></tr></tbody></table></table-wrap>",
          "disposition": "maps",
          "to": "table",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-wrap-span",
          "from": "table-wrap",
          "variant": "with `colspan` and `rowspan`",
          "example": "    <table-wrap><table><thead><tr><th colspan=\"2\">both</th></tr></thead><tbody><tr><td rowspan=\"2\">a</td><td>1</td></tr><tr><td>2</td></tr></tbody></table></table-wrap>",
          "disposition": "maps",
          "to": "table",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-wrap-foot",
          "from": "table-wrap",
          "variant": "with a `<table-wrap-foot>`",
          "example": "    <table-wrap><table><tbody><tr><td>a</td><td>1</td></tr></tbody></table><table-wrap-foot><fn><p>Source: field notes.</p></fn></table-wrap-foot></table-wrap>",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's footnote is not imported.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-wrap-image",
          "from": "table-wrap",
          "variant": "holding a graphic and no `<table>`",
          "example": "    <table-wrap id=\"t1\"><caption><p>Prices</p></caption><graphic xlink:href=\"table1.png\"/></table-wrap>",
          "disposition": "none",
          "message": "A table given only as an image is not imported; a marker stands in its place.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table-wrap",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "statement",
          "from": "statement",
          "example": "    <statement><p>Every even number is a sum of two primes.</p></statement>",
          "disposition": "degrades",
          "to": "theorem",
          "message": "A statement of no known kind is imported as a `<theorem>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "statement",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "statement-theorem",
          "from": "statement[content-type=theorem]",
          "example": "    <statement content-type=\"theorem\" id=\"thm1\"><label>Theorem 1.</label><title>Pythagoras</title><p>The squares add.</p></statement>",
          "disposition": "maps",
          "to": "theorem",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "theorem",
                },
              ],
            },
            "to": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "statement-conjecture",
          "from": "statement[content-type=conjecture]",
          "example": "    <statement content-type=\"conjecture\"><label>Conjecture 1.</label><p>Every even number is a sum of two primes.</p></statement>",
          "disposition": "degrades",
          "to": "theorem",
          "message": "A statement of a kind Enscribe has no element for is imported as a `<theorem>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "statement",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "conjecture",
                },
              ],
            },
            "to": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "def-list",
          "from": "def-list",
          "example": "    <def-list><def-item><term>enscribe</term><def><p>A publishing system.</p></def></def-item></def-list>",
          "disposition": "maps",
          "to": "dl",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "def-list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "boxed-text",
          "from": "boxed-text",
          "example": "    <boxed-text><p>A plain box.</p></boxed-text>",
          "disposition": "maps",
          "to": "aside",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "boxed-text-warning",
          "from": "boxed-text[content-type=warning]",
          "example": "    <boxed-text content-type=\"warning\"><caption><title>Heads up</title></caption><p>Be careful here.</p></boxed-text>",
          "disposition": "degrades",
          "to": "aside[type=warning]",
          "message": "The title of a box is not imported.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "warning",
                },
              ],
            },
            "to": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "warning",
                },
              ],
            },
          },
        },
        {
          "id": "boxed-text-marginnote",
          "from": "boxed-text[content-type=marginnote]",
          "example": "    <p>A definition<boxed-text id=\"note-1\" content-type=\"marginnote\"><label>1</label><p>A margin note.</p></boxed-text> and more.</p>",
          "disposition": "maps",
          "to": "note[position=margin]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "boxed-text",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "marginnote",
                },
              ],
            },
            "to": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
          },
        },
        {
          "id": "preformat",
          "from": "preformat",
          "example": "    <preformat>line one\n      line two</preformat>",
          "disposition": "maps",
          "to": "code-block",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "preformat",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code",
          "from": "code",
          "example": "    <code language=\"python\">print(\"hello\")</code>",
          "disposition": "maps",
          "to": "code-block",
          "note": "The vocabulary gives `<code>` as the counterpart of `<code-block>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "unknown-block",
          "from": "chem-struct-wrap",
          "example": "<chem-struct-wrap><chem-struct>H<sub>2</sub>O</chem-struct></chem-struct-wrap>\n",
          "disposition": "none",
          "message": "A chemical structure is not imported: Enscribe has no element for it. A marker stands in its place.",
          "limit": "language",
          "note": "Any block the importer does not name goes this way; `<chem-struct-wrap>` is the example.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "chem-struct-wrap",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "verse-group",
          "from": "verse-group",
          "example": "<verse-group><verse-line>Roses are red</verse-line><verse-line>Violets are blue</verse-line></verse-group>\n",
          "disposition": "maps",
          "to": "blockquote[type=verse]",
          "note": "The vocabulary has `<blockquote type=verse>`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "verse-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "blockquote",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "verse",
                },
              ],
            },
          },
        },
        {
          "id": "supplementary-material-body",
          "from": "supplementary-material",
          "variant": "in the body",
          "example": "    <p>Alpha.</p>\n    <supplementary-material xlink:href=\"data.csv\"><caption><p>The raw counts.</p></caption></supplementary-material>",
          "disposition": "none",
          "message": "Supplementary material in the body is not imported.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "supplementary-material",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bold",
          "from": "bold",
          "example": "    <p>Alpha <bold>x</bold> bravo.</p>",
          "disposition": "maps",
          "to": "b",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bold",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "italic",
          "from": "italic",
          "example": "    <p>Alpha <italic>x</italic> bravo.</p>",
          "disposition": "maps",
          "to": "i",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "italic",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "underline",
          "from": "underline",
          "example": "    <p>Alpha <underline>x</underline> bravo.</p>",
          "disposition": "maps",
          "to": "u",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "underline",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "strike",
          "from": "strike",
          "example": "    <p>Alpha <strike>x</strike> bravo.</p>",
          "disposition": "maps",
          "to": "s",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "strike",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sup",
          "from": "sup",
          "example": "    <p>Alpha <sup>x</sup> bravo.</p>",
          "disposition": "maps",
          "to": "sup",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub",
          "from": "sub",
          "example": "    <p>Alpha <sub>x</sub> bravo.</p>",
          "disposition": "maps",
          "to": "sub",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "monospace",
          "from": "monospace",
          "example": "    <p>Alpha <monospace>x</monospace> bravo.</p>",
          "disposition": "maps",
          "to": "inline-code",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "monospace",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sc",
          "from": "sc",
          "example": "    <p>Alpha <sc>Small Caps</sc> bravo.</p>",
          "disposition": "degrades",
          "to": "text",
          "message": "Small capitals are not imported; the words are kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sc",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "named-content",
          "from": "named-content",
          "example": "<p>The <named-content content-type=\"gene\">BRCA1</named-content> locus.</p>\n",
          "disposition": "degrades",
          "to": "text",
          "message": "`<named-content>` and its `content-type` are not imported: Enscribe has no element for an arbitrary named phrase. The words are kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "named-content",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "named-content-term",
          "from": "named-content[content-type=term]",
          "example": "<p>Alpha <named-content content-type=\"term\">eigenvector</named-content> bravo.</p>\n",
          "disposition": "maps",
          "to": "term",
          "note": "The export of `<term>` writes this form.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "named-content",
              "classes": [],
              "attrs": [
                {
                  "name": "content-type",
                  "op": "=",
                  "value": "term",
                },
              ],
            },
            "to": {
              "name": "term",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abbrev",
          "from": "abbrev",
          "example": "    <p>Alpha <abbrev alt=\"Document Object Model\">DOM</abbrev> bravo.</p>",
          "disposition": "maps",
          "to": "abbr[title]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "abbrev",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "abbr",
              "classes": [],
              "attrs": [
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "ext-link",
          "from": "ext-link",
          "example": "    <p>Alpha <ext-link ext-link-type=\"uri\" xlink:href=\"https://example.org/docs\">the docs</ext-link> bravo.</p>",
          "disposition": "maps",
          "to": "a",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ext-link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "uri",
          "from": "uri",
          "example": "    <p>Alpha <uri>https://example.org/docs</uri> bravo.</p>",
          "disposition": "maps",
          "to": "a",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "uri",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "email",
          "from": "email",
          "example": "    <p>Alpha <email>jane@example.org</email> bravo.</p>",
          "disposition": "maps",
          "to": "a",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "break",
          "from": "break",
          "example": "    <table-wrap><table><tbody><tr><td>one<break/>two</td></tr></tbody></table></table-wrap>",
          "disposition": "none",
          "message": "A line break is not imported: the text on either side is joined with no space.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "break",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-graphic",
          "from": "inline-graphic",
          "example": "    <p>Alpha <inline-graphic xlink:href=\"glyph.png\"/> bravo.</p>",
          "disposition": "none",
          "message": "An inline image is not imported.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-graphic",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref",
          "from": "xref",
          "example": "    <sec id=\"s1\"><title>One</title><p>See <xref rid=\"s1\">here</xref>.</p></sec>",
          "disposition": "maps",
          "to": "a[href^=#]",
          "note": "An `<xref>` with no `ref-type` is an internal link.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "href",
                  "op": "^=",
                  "value": "#",
                },
              ],
            },
          },
        },
        {
          "id": "xref-bibr",
          "from": "xref[ref-type=bibr]",
          "frame": "whole",
          "example": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>Supported by data <xref ref-type=\"bibr\" rid=\"r1\">Goodall 2024</xref>.</p>\n  </body>\n  <back>\n    <ref-list><ref id=\"r1\"><element-citation publication-type=\"journal\"><person-group person-group-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name></person-group><article-title>The Effect of Elephants</article-title><source>Nature</source><year>2024</year></element-citation></ref></ref-list>\n  </back>\n</article>\n",
          "disposition": "maps",
          "to": "cite",
          "note": "The printed text of the citation is not kept: Enscribe formats it again.",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-bibr-two",
          "from": "xref[ref-type=bibr]",
          "variant": "two ids in one `rid`",
          "example": "    <p>Alpha <xref ref-type=\"bibr\" rid=\"r1 r2\">1,2</xref> bravo.</p>",
          "disposition": "maps",
          "to": "cite",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "bibr",
                },
              ],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-fn",
          "from": "xref[ref-type=fn]",
          "frame": "whole",
          "example": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>A claim<xref ref-type=\"fn\" rid=\"fn1\">1</xref> and more.</p>\n  </body>\n  <back>\n    <fn-group><fn id=\"fn1\"><label>1</label><p>A footnote.</p></fn></fn-group>\n  </back>\n</article>\n",
          "disposition": "maps",
          "to": "note",
          "note": "The `<fn>` it points at becomes an inline `<note>` where the `<xref>` stands.",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "fn",
                },
              ],
            },
            "to": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-fig",
          "from": "xref[ref-type=fig]",
          "example": "    <p>See <xref ref-type=\"fig\" rid=\"f1\">Figure 1</xref>.</p>\n    <fig id=\"f1\"><caption><p>Cap.</p></caption><graphic xlink:href=\"elephant.png\"/></fig>",
          "disposition": "maps",
          "to": "ref",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "fig",
                },
              ],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-table",
          "from": "xref[ref-type=table]",
          "example": "    <p>See <xref ref-type=\"table\" rid=\"t1\">Table 1</xref>.</p>\n    <table-wrap id=\"t1\"><table><tbody><tr><td>a</td></tr></tbody></table></table-wrap>",
          "disposition": "maps",
          "to": "ref",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "table",
                },
              ],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-sec",
          "from": "xref[ref-type=sec]",
          "example": "    <sec id=\"s1\"><title>One</title><p>See <xref ref-type=\"sec\" rid=\"s1\">Section 1</xref>.</p></sec>",
          "disposition": "maps",
          "to": "ref",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "sec",
                },
              ],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-disp-formula",
          "from": "xref[ref-type=disp-formula]",
          "example": "    <disp-formula id=\"e1\"><tex-math><![CDATA[a=b]]></tex-math></disp-formula>\n    <p>See <xref ref-type=\"disp-formula\" rid=\"e1\">(1)</xref>.</p>",
          "disposition": "maps",
          "to": "ref",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "disp-formula",
                },
              ],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-statement",
          "from": "xref[ref-type=statement]",
          "example": "    <statement content-type=\"lemma\" id=\"l1\"><p>A lemma.</p></statement>\n    <p>By <xref ref-type=\"statement\" rid=\"l1\">Lemma 1</xref>.</p>",
          "disposition": "maps",
          "to": "ref",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "statement",
                },
              ],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-app",
          "from": "xref[ref-type=app]",
          "example": "    <p>See <xref ref-type=\"app\" rid=\"a1\">Appendix A</xref>.</p>",
          "disposition": "maps",
          "to": "ref",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "app",
                },
              ],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "xref-supplementary-material",
          "from": "xref[ref-type=supplementary-material]",
          "example": "    <p>See <xref ref-type=\"supplementary-material\" rid=\"sm1\">Data S1</xref>.</p>",
          "disposition": "degrades",
          "to": "text",
          "message": "A reference to supplementary material is not imported as a reference; its words are kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "xref",
              "classes": [],
              "attrs": [
                {
                  "name": "ref-type",
                  "op": "=",
                  "value": "supplementary-material",
                },
              ],
            },
          },
        },
        {
          "id": "ref-list",
          "from": "ref-list",
          "frame": "back",
          "example": "    <ref-list><title>References</title><ref id=\"r1\"><label>1</label><element-citation publication-type=\"journal\"><person-group person-group-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name></person-group><article-title>The Effect of Elephants</article-title><source>Nature</source><year>2024</year><volume>12</volume><fpage>1</fpage><lpage>9</lpage><pub-id pub-id-type=\"doi\">10.1234/x</pub-id></element-citation></ref></ref-list>",
          "disposition": "maps",
          "to": "bibliography",
          "selectors": {
            "from": {
              "name": "ref-list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref",
          "from": "ref",
          "frame": "back",
          "example": "    <ref-list><title>References</title><ref id=\"r1\"><label>1</label><element-citation publication-type=\"journal\"><person-group person-group-type=\"author\"><name><surname>Goodall</surname><given-names>Jane</given-names></name></person-group><article-title>The Effect of Elephants</article-title><source>Nature</source><year>2024</year><volume>12</volume><fpage>1</fpage><lpage>9</lpage><pub-id pub-id-type=\"doi\">10.1234/x</pub-id></element-citation></ref></ref-list>",
          "disposition": "maps",
          "to": "library",
          "note": "An `<element-citation>` becomes a BibTeX entry in the document's library.",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-mixed-citation",
          "from": "ref",
          "variant": "holding a `<mixed-citation>`",
          "frame": "back",
          "example": "    <ref-list><ref id=\"r1\"><mixed-citation publication-type=\"book\">Darwin, C. (<year>1859</year>). <source>On the Origin of Species</source>. <publisher-name>John Murray</publisher-name>.</mixed-citation></ref></ref-list>",
          "disposition": "degrades",
          "to": "library",
          "message": "The author of a `<mixed-citation>`, which is untagged text, is not imported.",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-note",
          "from": "ref",
          "variant": "holding a note, not a citation",
          "frame": "back",
          "example": "    <ref-list><ref id=\"r1\"><note><p>Data are available on request.</p></note></ref></ref-list>",
          "disposition": "none",
          "message": "A reference that holds a note, not a citation, is not imported.",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fn",
          "from": "fn",
          "frame": "whole",
          "example": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE article PUBLIC \"-//NLM//DTD JATS (Z39.96) Journal Archiving and Interchange DTD v1.3 20210610//EN\" \"https://jats.nlm.nih.gov/archiving/1.3/JATS-archivearticle1-3.dtd\">\n<article article-type=\"research-article\" xml:lang=\"en\" dtd-version=\"1.3\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <front>\n    <article-meta>\n      <title-group>\n        <article-title>Probe</article-title>\n      </title-group>\n    </article-meta>\n  </front>\n  <body>\n    <p>A claim<xref ref-type=\"fn\" rid=\"fn1\">1</xref> and more.</p>\n  </body>\n  <back>\n    <fn-group><fn id=\"fn1\"><label>1</label><p>A footnote.</p></fn></fn-group>\n  </back>\n</article>\n",
          "disposition": "maps",
          "to": "note",
          "note": "Placed where its `<xref ref-type=\"fn\">` stands.",
          "selectors": {
            "from": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fn-unreferenced",
          "from": "fn",
          "variant": "that no `<xref>` points at",
          "frame": "back",
          "example": "    <fn-group><fn id=\"fn1\"><label>1</label><p>A footnote.</p></fn></fn-group>",
          "disposition": "maps",
          "to": "note",
          "note": "An end note needs no marker.",
          "selectors": {
            "from": {
              "name": "fn",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ack",
          "from": "ack",
          "frame": "back",
          "example": "    <ack><title>Acknowledgments</title><p>Thanks to the elephants.</p></ack>",
          "disposition": "degrades",
          "to": "section",
          "message": "Acknowledgments are imported as an ordinary section.",
          "selectors": {
            "from": {
              "name": "ack",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "app",
          "from": "app",
          "frame": "back",
          "example": "    <app-group><app id=\"app1\"><title>Extra</title><p>Appendix text.</p></app></app-group>",
          "disposition": "maps",
          "to": "book-part",
          "note": "An appendix is an Enscribe `<appendix>`, a part.",
          "selectors": {
            "from": {
              "name": "app",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "glossary",
          "from": "glossary",
          "frame": "back",
          "example": "    <glossary><title>Glossary</title><def-list><def-item><term>enscribe</term><def><p>A publishing system.</p></def></def-item></def-list></glossary>",
          "disposition": "maps",
          "to": "glossary",
          "selectors": {
            "from": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "notes",
          "from": "notes",
          "frame": "back",
          "example": "    <notes notes-type=\"data-availability\"><title>Data availability</title><p>All data are public.</p></notes>",
          "disposition": "degrades",
          "to": "section",
          "message": "A `<notes>` block is imported as an ordinary section; its `notes-type` is not imported.",
          "selectors": {
            "from": {
              "name": "notes",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sec-in-back",
          "from": "sec",
          "variant": "in `<back>`",
          "frame": "back",
          "example": "    <sec><title>Supplementary methods</title><p>More detail.</p></sec>",
          "disposition": "maps",
          "to": "section",
          "selectors": {
            "from": {
              "name": "sec",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bio-in-back",
          "from": "bio",
          "variant": "in `<back>`",
          "frame": "back",
          "example": "    <bio><p>Jane studies chimpanzees.</p></bio>",
          "disposition": "none",
          "message": "A biography is not imported.",
          "report": "summary",
          "selectors": {
            "from": {
              "name": "bio",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "back-unknown",
          "from": "sig-block",
          "frame": "back",
          "example": "    <sig-block><sig>Jane Goodall</sig></sig-block>",
          "disposition": "none",
          "message": "An element of the back matter that the importer does not know is not imported.",
          "note": "Any such element goes this way; `<sig-block>` is the example, though the DTD does not allow it in `<back>`.",
          "selectors": {
            "from": {
              "name": "sig-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "floats-group",
          "from": "floats-group",
          "frame": "floats",
          "example": "  <floats-group>\n    <fig id=\"f9\"><caption><p>A floated figure.</p></caption><graphic xlink:href=\"elephant.png\"/></fig>\n  </floats-group>",
          "disposition": "maps",
          "to": "fig",
          "note": "Each `<fig>` it holds is placed at the end of the body.",
          "selectors": {
            "from": {
              "name": "floats-group",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book",
          "from": "book",
          "frame": "whole",
          "example": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<book dtd-version=\"2.0\" xml:lang=\"en\"><book-meta><book-title-group><book-title>Probe Book</book-title></book-title-group></book-meta><book-body><book-part book-part-type=\"chapter\"><book-part-meta><title-group><title>Origins</title></title-group></book-part-meta><body><p>Content.</p></body></book-part></book-body></book>\n",
          "disposition": "maps",
          "to": "book",
          "selectors": {
            "from": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
          },
        },
      ],
    },
    "pandoc": {
      "format": "pandoc",
      "name": "Pandoc's tree (every format Pandoc reads and writes)",
      "frames": {
        "export": {
          "body": "<meta type=article>\n<title | Probe>\n</meta>\n\n{example}\n",
          "meta": "<meta type=article>\n<title | Probe>\n{example}\n</meta>\n\nAlpha bravo.\n",
          "book": "<meta type=book>\n<title | Probe Book>\n</meta>\n\n{example}\n",
          "whole": "{example}",
        },
        "import": {
          "body": "Alpha bravo.\n\n{example}\n\nCharlie delta.\n",
          "cited": "---\nbibliography: probe.bib\n---\n\nAlpha bravo.\n\n{example}\n\nCharlie delta.\n",
          "meta": "---\n{example}\n---\n\nAlpha bravo.\n",
          "html": "<p>Alpha bravo.</p>\n{example}\n<p>Charlie delta.</p>\n",
          "tree": "{\"pandoc-api-version\":[1,23,1],\"meta\":{},\"blocks\":[{example}]}",
        },
      },
      "choices": {},
      "export": [
        {
          "id": "a",
          "from": "a",
          "example": "See <a https://example.org/docs | the documentation> now.",
          "disposition": "maps",
          "to": "Link[target]",
          "back": "a",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "a-rel",
          "from": "a[rel]",
          "example": "See <a href=https://example.org/docs rel=nofollow | the documentation> now.",
          "disposition": "maps",
          "to": "Link[target][rel]",
          "back": "a",
          "round-trip": "degrades",
          "note": "Its `rel` is kept as an attribute of the link; it does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "rel",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
                {
                  "name": "rel",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "a-window",
          "from": "a[target]",
          "example": "See <a href=https://example.org/docs target=_blank | the documentation> now.",
          "disposition": "degrades",
          "to": "Link[target]",
          "message": "A link's `target`, the window it opens in, is not written.",
          "limit": "format",
          "back": "a",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "a-title",
          "from": "a[title]",
          "example": "See <a href=https://example.org/docs title=\"The docs\" | the documentation> now.",
          "disposition": "maps",
          "to": "Link[target][title]",
          "back": "a",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abbr",
          "from": "abbr",
          "example": "The <abbr title=\"Document Object Model\" | DOM> is an API.",
          "disposition": "degrades",
          "to": "text",
          "message": "An abbreviation's expansion is not written; its words are.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "abbr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "b",
          "from": "b",
          "example": "Alpha <b | bold> bravo.",
          "disposition": "maps",
          "to": "Strong",
          "back": "b",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "b-type",
          "from": "b[type=keyword]",
          "example": "The keyword <b type=keyword | recursion> is fundamental.",
          "disposition": "degrades",
          "to": "Strong",
          "message": "The `type` of `<b>` is not written.",
          "limit": "format",
          "back": "b",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "keyword",
                },
              ],
            },
            "to": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "em",
          "from": "em",
          "example": "Alpha <em | emphasized> bravo.",
          "disposition": "maps",
          "to": "Emph",
          "back": "i",
          "round-trip": "degrades",
          "note": "Pandoc's tree has one `Emph` for `<em>` and `<i>`, so `<i>` comes back, as from JATS.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "em",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "i",
          "from": "i",
          "example": "Alpha <i | italic> bravo.",
          "disposition": "maps",
          "to": "Emph",
          "back": "i",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "i-type",
          "from": "i[type=taxonomic]",
          "example": "The species is <i type=taxonomic | Loxodonta africana>.",
          "disposition": "degrades",
          "to": "Emph",
          "message": "The `type` of `<i>` is not written.",
          "limit": "format",
          "back": "i",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "taxonomic",
                },
              ],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "kbd",
          "from": "kbd",
          "example": "Press <kbd | Ctrl+C> to copy.",
          "disposition": "degrades",
          "to": "text",
          "message": "Keyboard keys are not marked; their words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "kbd",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "lost",
          "from": "lost",
          "example": "Alpha <lost what=RawInline(html) | probe words of a loss> bravo.",
          "disposition": "degrades",
          "to": "text",
          "message": "A loss mark (`<lost>`) is not written as a mark; its words are written as text, without what it names.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lost",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "output",
          "from": "output",
          "example": "The function returns <output | 42> for the test input.",
          "disposition": "degrades",
          "to": "text",
          "message": "A program's output is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "output",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "q",
          "from": "q",
          "example": "She said <q | hello> in passing.",
          "disposition": "maps",
          "to": "Quoted[type=DoubleQuote]",
          "back": "q",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Quoted",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DoubleQuote",
                },
              ],
            },
            "back": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "s-type",
          "from": "s[type]",
          "example": "The price is <s type=correction | fifty> now forty.",
          "disposition": "degrades",
          "to": "Strikeout",
          "message": "The `type` of `<s>` is not written.",
          "limit": "format",
          "back": "s",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "s",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Strikeout",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "q-cite",
          "from": "q[cite]",
          "example": "She said <q cite=https://example.com/source | hello> in passing.",
          "disposition": "degrades",
          "to": "Quoted[type=DoubleQuote]",
          "message": "A quotation's source address is not written.",
          "limit": "format",
          "back": "q",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "q",
              "classes": [],
              "attrs": [
                {
                  "name": "cite",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Quoted",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DoubleQuote",
                },
              ],
            },
            "back": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "s",
          "from": "s",
          "example": "The price is <s | fifty> now forty.",
          "disposition": "maps",
          "to": "Strikeout",
          "back": "s",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Strikeout",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "samp",
          "from": "samp",
          "example": "The command prints <samp | Hello, world!> to stdout.",
          "disposition": "degrades",
          "to": "text",
          "message": "Sample output is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "samp",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "strong",
          "from": "strong",
          "example": "Alpha <strong | strongly emphasized> bravo.",
          "disposition": "maps",
          "to": "Strong",
          "back": "b",
          "round-trip": "degrades",
          "note": "Pandoc's tree has one `Strong` for `<strong>` and `<b>`, so `<b>` comes back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "strong",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub",
          "from": "sub",
          "example": "Water is H<sub | 2>O.",
          "disposition": "maps",
          "to": "Subscript",
          "back": "sub",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Subscript",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sup",
          "from": "sup",
          "example": "The 1<sup | st> edition.",
          "disposition": "maps",
          "to": "Superscript",
          "back": "sup",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Superscript",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "term",
          "from": "term",
          "example": "An <term | eigenvector> is a non-zero vector.",
          "disposition": "degrades",
          "to": "text",
          "message": "A term is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "term",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "u",
          "from": "u",
          "example": "Alpha <u | underlined> bravo.",
          "disposition": "maps",
          "to": "Underline",
          "back": "u",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Underline",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "u-type",
          "from": "u[type=misspelling]",
          "example": "The author wrote <u type=misspelling | recieve> in the original.",
          "disposition": "degrades",
          "to": "Underline",
          "message": "The `type` of `<u>` is not written.",
          "limit": "format",
          "back": "u",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "u",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "misspelling",
                },
              ],
            },
            "to": {
              "name": "Underline",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "var",
          "from": "var",
          "example": "The function takes a parameter <var | n>.",
          "disposition": "degrades",
          "to": "text",
          "message": "A variable is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "var",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "span",
          "from": "span",
          "example": "Alpha <span class=\"hl\">bravo</span> charlie.",
          "disposition": "degrades",
          "to": "text",
          "message": "A tag Enscribe does not know is written as its words.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "vocabulary": "not an element: a tag the vocabulary does not hold (`<span>` left it in #334)",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "span",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline-code",
          "from": "inline-code",
          "example": "The function is `factorial`.",
          "disposition": "maps",
          "to": "Code",
          "back": "inline-code",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code",
          "from": "code",
          "example": "Alpha <code language=python | x = 1> bravo.",
          "disposition": "maps",
          "to": "Code",
          "back": "code",
          "round-trip": "maps",
          "note": "Its language is the code's first class; `<code>` with no language comes back as `inline-code`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-src",
          "from": "code[src]",
          "example": "Alpha <code src=probe.py> bravo.",
          "disposition": "maps",
          "to": "Code",
          "back": "code",
          "round-trip": "maps",
          "note": "The code is read from its file.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block-src",
          "from": "code-block[src]",
          "example": "<code-block python src=probe.py />",
          "disposition": "maps",
          "to": "CodeBlock",
          "back": "code-block",
          "round-trip": "maps",
          "note": "The code is read from its file.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block-options",
          "from": "code-block.cell[options]",
          "example": "Alpha.\n\n<code-block r .cell options=\"setup, echo=FALSE\">\nx <- 1\n</code-block>\n\nBravo.",
          "disposition": "maps",
          "to": "CodeBlock.cell[options]",
          "back": "code-block",
          "round-trip": "degrades",
          "note": "A code cell's label and options, as its header wrote them (the Quarto table's `cell`), in the attribute `options`. Read back through this table, `options` does not come back: only the Quarto table's `cell` keeps it. It is what the author typed on the cell (its label, its settings), not how its source is spelled, so the round trip degrades although the page does not show it. Writing the cell back as a Quarto cell (```{r setup, echo=FALSE}) is the Quarto writer's (#187, slices 9 and 10).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [
                "cell",
              ],
              "attrs": [
                {
                  "name": "options",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [
                "cell",
              ],
              "attrs": [
                {
                  "name": "options",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block",
          "from": "code-block",
          "example": "Alpha.\n\n<code-block python>\nprint(\"hello, world\")\nprint(2)\n</code-block>\n\nBravo.",
          "disposition": "maps",
          "to": "CodeBlock",
          "back": "code-block",
          "round-trip": "maps",
          "note": "Its language is the code block's first class, and its id is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article",
          "from": "article",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-front",
          "from": "article-front",
          "frame": "meta",
          "example": "<author | Jane Goodall>",
          "disposition": "maps",
          "to": "Meta",
          "back": "article-front",
          "round-trip": "maps",
          "note": "The front matter is the tree's metadata.",
          "selectors": {
            "from": {
              "name": "article-front",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-front",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-body",
          "from": "article-body",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "maps",
          "note": "The body is the tree's blocks.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-back",
          "from": "article-back",
          "example": "Alpha<note | A note.> bravo.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-back",
          "round-trip": "maps",
          "note": "The notes and the list of references stand where each writer places them.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-back",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-back",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta",
          "from": "meta",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Meta",
          "back": "meta",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-icon",
          "from": "meta[icon]",
          "frame": "whole",
          "example": "<meta type=article icon=leaf>\n<title | Probe>\n</meta>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Meta",
          "message": "A page's icon is not written.",
          "limit": "format",
          "back": "meta",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [
                {
                  "name": "icon",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-slug",
          "from": "meta[slug]",
          "frame": "whole",
          "example": "<meta type=article slug=probe>\n<title | Probe>\n</meta>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Meta",
          "message": "A page's slug is not written.",
          "limit": "format",
          "back": "meta",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [
                {
                  "name": "slug",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-numbering",
          "from": "article[numbering-style]",
          "frame": "whole",
          "example": "<article numbering-style=roman | Probe>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Pandoc",
          "message": "An article's numbering style is not written.",
          "limit": "format",
          "back": "article",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-note-position",
          "from": "article[note-position]",
          "frame": "whole",
          "example": "<article note-position=end | Probe>\n\nAlpha bravo.<note | A note.>",
          "disposition": "degrades",
          "to": "Pandoc",
          "message": "An article's place for its notes is not written: each format places them itself.",
          "limit": "format",
          "back": "article",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [
                {
                  "name": "note-position",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "title",
          "from": "title",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Meta[key=title]",
          "back": "title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "title-id",
          "from": "title",
          "variant": "inside `<meta>`, with an id",
          "frame": "whole",
          "example": "<meta type=article>\n<title #doc-title | A Probe Title>\n</meta>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Meta[key=title]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "title",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "title-in-box",
          "from": "title",
          "variant": "outside `<meta>`: the title of a box",
          "example": "<aside title=\"Heads up\" | The body of the box.>",
          "disposition": "degrades",
          "to": "Para",
          "message": "A box's title is written as a paragraph at its head.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-title",
          "from": "article-title",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Meta[key=title]",
          "back": "article-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "subtitle-id",
          "from": "subtitle[id]",
          "frame": "meta",
          "example": "<subtitle #sub1 | A Multi-Year Field Study>",
          "disposition": "degrades",
          "to": "Meta[key=subtitle]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "subtitle",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "subtitle",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "subtitle",
          "from": "subtitle",
          "frame": "meta",
          "example": "<subtitle | A Multi-Year Field Study>",
          "disposition": "maps",
          "to": "Meta[key=subtitle]",
          "back": "subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "article-subtitle",
          "from": "article-subtitle",
          "frame": "meta",
          "example": "<subtitle | A Multi-Year Field Study>",
          "disposition": "maps",
          "to": "Meta[key=subtitle]",
          "back": "article-subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "article-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "article-subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author",
          "from": "author",
          "frame": "meta",
          "example": "<author | Jane Goodall>",
          "disposition": "maps",
          "to": "Meta[key=author]",
          "back": "author",
          "round-trip": "maps",
          "note": "One item of the list of authors for each `<author>`.",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author-id",
          "from": "author[id]",
          "frame": "meta",
          "example": "<author #a1 | Jane Goodall>",
          "disposition": "degrades",
          "to": "Meta[key=author]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "author",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "author-corresponding",
          "from": "author[corresponding]",
          "frame": "meta",
          "example": "<author +corresponding | Jane Goodall>",
          "disposition": "degrades",
          "to": "Meta[key=author]",
          "message": "Which author is the corresponding one is not written: Pandoc's tree gives it no field.",
          "limit": "format",
          "back": "author",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "corresponding",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "name",
          "from": "name",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n</author>",
          "disposition": "maps",
          "to": "Meta[key=author]",
          "back": "author",
          "round-trip": "degrades",
          "note": "The author's name is the item; `<author | …>` comes back.",
          "selectors": {
            "from": {
              "name": "name",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "affiliation",
          "from": "affiliation",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<affiliation | Gombe Stream Research Centre>\n</author>",
          "disposition": "none",
          "message": "An author's affiliation is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "affiliation",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "email",
          "from": "email",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<email | jane@example.org>\n</author>",
          "disposition": "none",
          "message": "An author's email is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "orcid",
          "from": "orcid",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<orcid | 0000-0002-1825-0097>\n</author>",
          "disposition": "none",
          "message": "An author's ORCID is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "orcid",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "editor",
          "from": "editor",
          "frame": "meta",
          "example": "<editor | The Editor>",
          "disposition": "none",
          "message": "An editor is not written: Pandoc's tree gives editors no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "editor",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "date",
          "from": "date",
          "frame": "meta",
          "example": "<date | 2024-03-15>",
          "disposition": "maps",
          "to": "Meta[key=date]",
          "back": "date",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "date-type",
          "from": "date[type]",
          "frame": "meta",
          "example": "<date type=submission | 2023-11-01>",
          "disposition": "none",
          "message": "A date of another kind (a submission, an acceptance) is not written: Pandoc's tree has one date, the document's.",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "date-format",
          "from": "date[format]",
          "frame": "meta",
          "example": "<date format=long | 2024-03-15>",
          "disposition": "degrades",
          "to": "Meta[key=date]",
          "message": "A date's display format is not written.",
          "limit": "format",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "date-id",
          "from": "date[id]",
          "frame": "meta",
          "example": "<date #d1 | 2024-03-15>",
          "disposition": "degrades",
          "to": "Meta[key=date]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "publication-date-format",
          "from": "publication-date[format]",
          "frame": "meta",
          "example": "<publication-date format=long | 2024-03-15>",
          "disposition": "degrades",
          "to": "Meta[key=date]",
          "message": "A date's display format is not written.",
          "limit": "format",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "publication-date",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "publication-date",
          "from": "publication-date",
          "frame": "meta",
          "example": "<publication-date | 2024-03-15>",
          "disposition": "maps",
          "to": "Meta[key=date]",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "publication-date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "doi",
          "from": "doi",
          "frame": "meta",
          "example": "<doi | 10.1234/example.2024>",
          "disposition": "none",
          "message": "A DOI is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "doi",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "keywords-id",
          "from": "keywords[id]",
          "frame": "meta",
          "example": "<keywords #k1 | elephants, conservation>",
          "disposition": "degrades",
          "to": "Meta[key=keywords]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "keywords",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "keywords",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "back": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "keywords",
          "from": "keywords",
          "frame": "meta",
          "example": "<keywords | elephants, conservation, climate>",
          "disposition": "maps",
          "to": "Meta[key=keywords]",
          "back": "keywords",
          "round-trip": "maps",
          "note": "One item of the list for each keyword.",
          "selectors": {
            "from": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "back": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "lang",
          "from": "lang",
          "frame": "meta",
          "example": "<lang | fr-CA>",
          "disposition": "maps",
          "to": "Meta[key=lang]",
          "back": "lang",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "lang",
                },
              ],
            },
            "back": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "license",
          "from": "license",
          "frame": "meta",
          "example": "<license href=\"https://creativecommons.org/licenses/by/4.0/\" | CC BY 4.0>",
          "disposition": "none",
          "message": "A licence is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "license",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "subject-scheme",
          "from": "subject[scheme]",
          "frame": "meta",
          "example": "<subject scheme=MSC | 92D25>",
          "disposition": "degrades",
          "to": "Meta[key=subject]",
          "message": "A subject's scheme is not written.",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "subject",
              "classes": [],
              "attrs": [
                {
                  "name": "scheme",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subject",
                },
              ],
            },
          },
        },
        {
          "id": "subject",
          "from": "subject",
          "frame": "meta",
          "example": "<subject | Ecology of large mammals>",
          "disposition": "maps",
          "to": "Meta[key=subject]",
          "round-trip": "none",
          "note": "Pandoc's LaTeX writer gives it to the PDF's subject; no import row reads it back.",
          "selectors": {
            "from": {
              "name": "subject",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subject",
                },
              ],
            },
          },
        },
        {
          "id": "version",
          "from": "version",
          "frame": "meta",
          "example": "<version | 1.0.0>",
          "disposition": "none",
          "message": "A version is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "version",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-id",
          "from": "abstract[id]",
          "frame": "meta",
          "example": "<abstract #abs | This paper presents new evidence.>",
          "disposition": "degrades",
          "to": "Meta[key=abstract]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-word-limit",
          "from": "abstract[word-limit]",
          "frame": "meta",
          "example": "<abstract word-limit=250 | This paper presents new evidence.>",
          "disposition": "degrades",
          "to": "Meta[key=abstract]",
          "message": "An abstract's word limit is not written.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "word-limit",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract-type",
          "from": "abstract[type]",
          "frame": "meta",
          "example": "<abstract type=structured | Background and methods.>",
          "disposition": "degrades",
          "to": "Meta[key=abstract]",
          "message": "An abstract's type is not written.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "abstract",
          "from": "abstract",
          "frame": "meta",
          "example": "<abstract | This paper presents new evidence about elephants.>",
          "disposition": "maps",
          "to": "Meta[key=abstract]",
          "back": "abstract",
          "round-trip": "degrades",
          "note": "The import writes an abstract at the head of the body, not in `<meta>`.",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "config",
          "from": "config",
          "example": "<config number-sections />\n\n<section | One>\n\nText of one.",
          "disposition": "none",
          "message": "A setting is not written: Pandoc's tree has none of Enscribe's settings.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "config",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section",
          "from": "section",
          "example": "<section | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "Header[level=1]",
          "back": "section",
          "round-trip": "maps",
          "note": "Its id is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-unnumbered",
          "from": "section[numbered=false]",
          "example": "<section -numbered | Acknowledgments>\n\nThanks.",
          "disposition": "maps",
          "to": "Header[level=1].unnumbered",
          "back": "section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-unlisted",
          "from": "section[listed=false]",
          "example": "<section -listed | Acknowledgments>\n\nThanks.",
          "disposition": "maps",
          "to": "Header[level=1].unlisted",
          "back": "section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-type",
          "from": "section[sec-type]",
          "example": "<section sec-type=methods | Methods>\n\nText.",
          "disposition": "degrades",
          "to": "Header[level=1]",
          "message": "A section's type is not written.",
          "limit": "format",
          "back": "section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-numbering",
          "from": "section[numbering-style]",
          "example": "<section numbering-style=roman | Introduction>\n\nText.",
          "disposition": "degrades",
          "to": "Header[level=1]",
          "message": "A section's numbering style is not written.",
          "limit": "format",
          "back": "section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-title",
          "from": "section-title",
          "example": "<section | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "Header",
          "back": "section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "section-subtitle",
          "from": "section-subtitle",
          "example": "<section | Methods>\n<section-subtitle | How we did it>\n\nText.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A section's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section",
          "from": "sub-section",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n\nSub-section content.",
          "disposition": "maps",
          "to": "Header[level=2]",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-unnumbered",
          "from": "sub-section[numbered=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section -numbered | Aside>\n\nMore.",
          "disposition": "maps",
          "to": "Header[level=2].unnumbered",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-unlisted",
          "from": "sub-section[listed=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section -listed | Aside>\n\nMore.",
          "disposition": "maps",
          "to": "Header[level=2].unlisted",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-type",
          "from": "sub-section[sec-type]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section sec-type=results | Counts>\n\nMore.",
          "disposition": "degrades",
          "to": "Header[level=2]",
          "message": "A section's type is not written.",
          "limit": "format",
          "back": "sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-numbering",
          "from": "sub-section[numbering-style]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section numbering-style=alpha | Counts>\n\nMore.",
          "disposition": "degrades",
          "to": "Header[level=2]",
          "message": "A section's numbering style is not written.",
          "limit": "format",
          "back": "sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-title",
          "from": "sub-section-title",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n\nSub-section content.",
          "disposition": "maps",
          "to": "Header",
          "back": "sub-section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-section-subtitle",
          "from": "sub-section-subtitle",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n<sub-section-subtitle | By count>\n\nMore.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A section's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section",
          "from": "sub-sub-section",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header[level=3]",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-unnumbered",
          "from": "sub-sub-section[numbered=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section -numbered | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header[level=3].unnumbered",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-unlisted",
          "from": "sub-sub-section[listed=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section -listed | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header[level=3].unlisted",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-type",
          "from": "sub-sub-section[sec-type]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section sec-type=results | Regression>\n\nDetail.",
          "disposition": "degrades",
          "to": "Header[level=3]",
          "message": "A section's type is not written.",
          "limit": "format",
          "back": "sub-sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-numbering",
          "from": "sub-sub-section[numbering-style]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section numbering-style=alpha | Regression>\n\nDetail.",
          "disposition": "degrades",
          "to": "Header[level=3]",
          "message": "A section's numbering style is not written.",
          "limit": "format",
          "back": "sub-sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-title",
          "from": "sub-sub-section-title",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header",
          "back": "sub-sub-section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-sub-section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "sub-sub-section-subtitle",
          "from": "sub-sub-section-subtitle",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n<sub-sub-section-subtitle | Least squares>\n\nDetail.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A section's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "p",
          "from": "p",
          "example": "A simple paragraph.",
          "disposition": "maps",
          "to": "Para",
          "back": "p",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "p-type",
          "from": "p[type]",
          "example": "<p type=lede | A simple paragraph.>",
          "disposition": "degrades",
          "to": "Para",
          "message": "A paragraph's type is not written.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote",
          "from": "blockquote",
          "example": "<blockquote | A short quotation.>",
          "disposition": "maps",
          "to": "BlockQuote",
          "back": "blockquote",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote-cite",
          "from": "blockquote[cite]",
          "example": "<blockquote cite=https://example.com/source | A short quotation.>",
          "disposition": "degrades",
          "to": "BlockQuote",
          "message": "A quotation's source address is not written.",
          "limit": "format",
          "back": "blockquote",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [
                {
                  "name": "cite",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "blockquote-type",
          "from": "blockquote[type]",
          "example": "<blockquote type=epigraph | Not all those who wander are lost.>",
          "disposition": "degrades",
          "to": "BlockQuote",
          "message": "A quotation's type is not written.",
          "limit": "format",
          "back": "blockquote",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "quote",
          "from": "quote",
          "example": "<quote | A short quotation.>",
          "disposition": "maps",
          "to": "BlockQuote",
          "back": "blockquote",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "quote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list",
          "from": "list",
          "example": "<list>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "maps",
          "to": "BulletList",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-ordered",
          "from": "list[ordered=true]",
          "example": "3. alpha\n4. bravo",
          "disposition": "maps",
          "to": "OrderedList[start][style]",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "note": "Its start and its number style are kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "start",
                  "op": "present",
                },
                {
                  "name": "style",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-task",
          "from": "list",
          "variant": "a task list",
          "example": "- [ ] alpha open\n- [x] bravo done",
          "disposition": "maps",
          "to": "BulletList",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "note": "Each item's box is written as ☐ or ☒ at its head, as Pandoc's readers give a task list; it comes back as those characters.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "list-marker",
          "from": "list",
          "variant": "a bullet list with a `marker=`",
          "example": "<list marker=square>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "degrades",
          "to": "BulletList",
          "message": "A bullet list's marker is not written: Pandoc's tree has one bullet.",
          "limit": "format",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dl",
          "from": "dl",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dl",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dt",
          "from": "dt",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dt",
          "round-trip": "maps",
          "note": "A term of its list.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dt",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dt",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dd",
          "from": "dd",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dd",
          "round-trip": "maps",
          "note": "A definition of its list.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "glossary",
          "from": "glossary",
          "example": "<glossary>\n<glossary-entry #term:enscribe>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</glossary-entry>\n</glossary>",
          "disposition": "degrades",
          "to": "Div.glossary",
          "message": "Pandoc's tree has no glossary: it is written as a block marked `glossary`, holding its terms and their definitions.",
          "limit": "format",
          "back": "dl",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "glossary",
              ],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "glossary-entry",
          "from": "glossary-entry",
          "example": "<glossary>\n<glossary-entry #term:enscribe>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</glossary-entry>\n</glossary>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dl",
          "round-trip": "degrades",
          "note": "A term and its definition, its id kept as an anchor round them; a definition list comes back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "glossary-entry",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "hr",
          "from": "hr",
          "example": "Alpha.\n\n<hr />\n\nBravo.",
          "disposition": "maps",
          "to": "HorizontalRule",
          "back": "hr",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "HorizontalRule",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "hr-type",
          "from": "hr[type=scene-break]",
          "example": "Alpha.\n\n<hr type=scene-break />\n\nBravo.",
          "disposition": "degrades",
          "to": "HorizontalRule",
          "message": "A break's type is not written.",
          "limit": "format",
          "back": "hr",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "scene-break",
                },
              ],
            },
            "to": {
              "name": "HorizontalRule",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "br",
          "from": "br",
          "example": "Line one  \nline two.",
          "disposition": "maps",
          "to": "LineBreak",
          "round-trip": "none",
          "vocabulary": "#481: a hard break has no vocabulary file; `<br />` becomes one",
          "note": "The importer joins the two lines (`line-break`).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "br",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "LineBreak",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "comment",
          "from": "comment",
          "example": "Alpha.\n\n<!-- a comment -->\n\nBravo.",
          "disposition": "maps",
          "to": "RawBlock[format=html]",
          "back": "comment",
          "round-trip": "maps",
          "vocabulary": "not an element: an HTML comment, kept in the source and hidden on render",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "back": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "comment-inline",
          "from": "comment",
          "variant": "inside a line",
          "example": "Alpha <!-- a comment --> bravo.",
          "disposition": "maps",
          "to": "RawInline[format=html]",
          "back": "comment",
          "round-trip": "maps",
          "vocabulary": "not an element: an HTML comment, kept in the source and hidden on render",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "back": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "details",
          "from": "details",
          "example": "<details>\n<summary | More background>\nAdditional context for the curious reader.\n</details>",
          "disposition": "degrades",
          "to": "Div.details",
          "message": "Pandoc's tree has no disclosure: it is written as a block marked `details`, always open.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "details",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "details",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "summary",
          "from": "summary",
          "example": "<details>\n<summary | More background>\nAdditional context for the curious reader.\n</details>",
          "disposition": "degrades",
          "to": "Para",
          "message": "A disclosure's summary is written as a paragraph.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "summary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note",
          "from": "note",
          "example": "Some text<note | A substantive note about the text.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-margin",
          "from": "note[position=margin]",
          "example": "A definition<note position=margin | A margin note.> and more.",
          "disposition": "degrades",
          "to": "Note",
          "message": "A margin note is written as a footnote.",
          "limit": "format",
          "back": "note",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-margin-placement",
          "from": "note[placement=margin]",
          "example": "A definition<note placement=margin | A margin note.> and more.",
          "disposition": "degrades",
          "to": "Note",
          "message": "A margin note is written as a footnote.",
          "limit": "format",
          "back": "note",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "placement",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-end",
          "from": "note[placement=end]",
          "example": "A claim<note placement=end | An endnote.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note",
          "round-trip": "maps",
          "note": "Pandoc's tree has one kind of note, and each writer places it; `placement` does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "placement",
                  "op": "=",
                  "value": "end",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-end-position",
          "from": "note[position=end]",
          "example": "A claim<note position=end | An endnote.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note",
          "round-trip": "maps",
          "note": "Pandoc's tree has one kind of note, and each writer places it; `position` does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "end",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-type",
          "from": "note[type]",
          "example": "A claim<note type=editorial | An editor's note.> and more.",
          "disposition": "degrades",
          "to": "Note",
          "message": "A note's type is not written.",
          "limit": "format",
          "back": "note",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note-list",
          "from": "note-list",
          "example": "Some text<note | A substantive note about the text.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note-list",
          "round-trip": "maps",
          "note": "Each writer collects the notes.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note-list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note-list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "endnotes",
          "from": "endnotes",
          "example": "Some text<note | A note.> and more.\n\n<endnotes />\n\nAfter the notes.",
          "disposition": "none",
          "message": "The place of the notes is not written: each format places them itself.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "endnotes",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "aside",
          "from": "aside",
          "example": "<aside | A side note about the elephant.>",
          "disposition": "degrades",
          "to": "Div.aside",
          "message": "Pandoc's tree has no aside: it is written as a block marked `aside`, with its id; its frame, its border and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "aside",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "aside-type",
          "from": "aside[type]",
          "example": "<aside type=note | Remember this.>",
          "disposition": "maps",
          "to": "Div.aside[type]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `type` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "aside",
              ],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "frame",
          "from": "frame",
          "example": "<frame | A short callout.>",
          "disposition": "degrades",
          "to": "Div.frame",
          "message": "Pandoc's tree has no frame: it is written as a block marked `frame`, with its id; its frame, its border and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "frame",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "frame",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "frame-type",
          "from": "frame[type]",
          "example": "<frame type=note | Make sure to read this carefully.>",
          "disposition": "maps",
          "to": "Div.frame[type]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `type` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "frame",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "frame",
              ],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "minipage",
          "from": "minipage",
          "example": "<minipage | Two panels side by side.>",
          "disposition": "degrades",
          "to": "Div.minipage",
          "message": "Pandoc's tree has no minipage: it is written as a block marked `minipage`, with its id; its frame, its border and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "minipage",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "minipage",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "theorem",
          "from": "theorem",
          "example": "<theorem | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.theorem",
          "message": "Pandoc's tree has no theorem: it is written as a block marked `theorem`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "theorem",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "theorem-name",
          "from": "theorem[name]",
          "example": "<theorem name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.theorem[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "theorem",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "lemma",
          "from": "lemma",
          "example": "<lemma | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.lemma",
          "message": "Pandoc's tree has no lemma: it is written as a block marked `lemma`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lemma",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "lemma",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "lemma-name",
          "from": "lemma[name]",
          "example": "<lemma name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.lemma[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lemma",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "lemma",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "corollary",
          "from": "corollary",
          "example": "<corollary | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.corollary",
          "message": "Pandoc's tree has no corollary: it is written as a block marked `corollary`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "corollary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "corollary",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "corollary-name",
          "from": "corollary[name]",
          "example": "<corollary name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.corollary[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "corollary",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "corollary",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "proposition",
          "from": "proposition",
          "example": "<proposition | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.proposition",
          "message": "Pandoc's tree has no proposition: it is written as a block marked `proposition`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proposition",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proposition",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "proposition-name",
          "from": "proposition[name]",
          "example": "<proposition name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.proposition[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proposition",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proposition",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "definition",
          "from": "definition",
          "example": "<definition | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.definition",
          "message": "Pandoc's tree has no definition: it is written as a block marked `definition`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "definition",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "definition",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "definition-name",
          "from": "definition[name]",
          "example": "<definition name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.definition[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "definition",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "definition",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "example",
          "from": "example",
          "example": "<example | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.example",
          "message": "Pandoc's tree has no example: it is written as a block marked `example`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "example",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "example",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "example-name",
          "from": "example[name]",
          "example": "<example name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.example[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "example",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "example",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "remark",
          "from": "remark",
          "example": "<remark | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.remark",
          "message": "Pandoc's tree has no remark: it is written as a block marked `remark`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "remark",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "remark",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "remark-name",
          "from": "remark[name]",
          "example": "<remark name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.remark[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "remark",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "remark",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "proof",
          "from": "proof",
          "example": "<theorem | The sum of two even integers is even.>\n\n<proof>\nLet a and b be even. Then a + b is even.\n</proof>",
          "disposition": "degrades",
          "to": "Div.proof",
          "message": "Pandoc's tree has no proof: it is written as a block marked `proof`, with its id; its label is not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proof",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proof",
              ],
              "attrs": [],
            },
          },
        },
        {
          "id": "proof-name",
          "from": "proof[name]",
          "example": "<proof name=\"of parity\">\nLet a and b be even.\n</proof>",
          "disposition": "maps",
          "to": "Div.proof[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proof",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proof",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "inline-math",
          "from": "inline-math",
          "example": "The identity <$ a^2 + b^2 = c^2 $> holds.",
          "disposition": "maps",
          "to": "Math[type=InlineMath]",
          "back": "inline-math",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "InlineMath",
                },
              ],
            },
            "back": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math",
          "from": "display-math",
          "example": "Alpha.\n\n<$$ -numbered | \\sum_{i=1}^{n} x_i = X $$>\n\nBravo.",
          "disposition": "maps",
          "to": "Math[type=DisplayMath]",
          "back": "display-math",
          "round-trip": "degrades",
          "note": "Pandoc's tree holds no number for an equation, nor that it has none: an import numbers it as Enscribe numbers display math.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-numbered",
          "from": "display-math",
          "variant": "numbered by the render",
          "example": "Alpha.\n\n<$$ \\sum_{i=1}^{n} x_i = X $$>\n\nBravo.",
          "disposition": "degrades",
          "to": "Math[type=DisplayMath]",
          "message": "An equation's number is not written: Pandoc's tree has no numbered equation.",
          "limit": "format",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The import numbers the equation again, as the render does: the round trip gives the same document.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "display-math-environment",
          "from": "display-math[environment]",
          "example": "<$$ align |\nx^2 + y^2 &= z^2 \\\\\na + b &= c\n$$>",
          "disposition": "degrades",
          "to": "Math[type=DisplayMath]",
          "message": "An equation's environment is not written: Pandoc's display math holds one equation, without its environment.",
          "limit": "format",
          "back": "display-math",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "math",
          "from": "math",
          "example": "Alpha.\n\n<math -numbered>\na = b\n</math>\n\nBravo.",
          "disposition": "maps",
          "to": "Math[type=DisplayMath]",
          "back": "display-math",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref",
          "from": "ref",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref @sec:intro>.",
          "disposition": "degrades",
          "to": "Link[target]",
          "message": "A cross-reference is written as a link holding the words Enscribe prints for it; the format does not keep it up to date.",
          "limit": "format",
          "back": "a",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-type",
          "from": "ref[type]",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref type=see @sec:intro>.",
          "disposition": "degrades",
          "to": "Link[target]",
          "message": "The `type` of a reference is not written.",
          "limit": "format",
          "back": "a",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-unlinked",
          "from": "ref[link=false]",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref @sec:intro -link>.",
          "disposition": "maps",
          "to": "Span",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its words, with no link, as the page shows them.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [
                {
                  "name": "link",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Span",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ref-unresolved",
          "from": "ref",
          "variant": "to an id that does not exist",
          "example": "See <ref @eqn:missing> for details.",
          "disposition": "degrades",
          "to": "Emph",
          "message": "A cross-reference to an id that does not exist is written as the mark the page shows, in italics.",
          "limit": "format",
          "back": "i",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite",
          "from": "cite",
          "example": "Supported by data <cite @goodall2024>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Cite",
          "back": "cite",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bibliography",
          "from": "bibliography",
          "example": "Supported by data <cite @goodall2024>.\n\n<bibliography />\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Div[id=refs]",
          "back": "bibliography",
          "round-trip": "maps",
          "note": "Pandoc places the list of references in the block whose id is `refs`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "=",
                  "value": "refs",
                },
              ],
            },
            "back": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bib-entry",
          "from": "bib-entry",
          "example": "Supported by data <cite @goodall2024>.\n\n<bibliography />\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Meta[key=bibliography]",
          "back": "library",
          "round-trip": "degrades",
          "note": "An entry is in the library the metadata names; the list of references is printed from it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bib-entry",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "bibliography",
                },
              ],
            },
            "back": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "data",
          "from": "data",
          "example": "Alpha bravo.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Meta",
          "back": "data",
          "round-trip": "maps",
          "note": "What the store holds is metadata.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "data",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "data",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "library",
          "from": "library",
          "example": "Alpha bravo.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Meta[key=bibliography]",
          "back": "library",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "bibliography",
                },
              ],
            },
            "back": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "dataset",
          "from": "dataset",
          "example": "<data>\n<dataset #sales csv>\nquarter,revenue\nQ1,100\nQ2,120\n</dataset>\n</data>\n\nAlpha bravo.",
          "disposition": "none",
          "message": "A dataset is not written: Pandoc's tree has no data store.",
          "limit": "format",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dataset",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "fig",
          "from": "fig",
          "example": "<fig src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "Figure",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "figure",
          "from": "figure",
          "example": "<figure src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "Figure",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "caption",
          "from": "caption",
          "example": "<aside caption=\"A boxed remark\" | The body of the box.>",
          "disposition": "degrades",
          "to": "text",
          "message": "A box's caption is written as a paragraph; a figure's or a table's is its own.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "caption",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table",
          "from": "table",
          "example": "<table #tbl:prices csv caption=\"Prices\">\nname,price\nfoo,1\nbar,2\n</table>",
          "disposition": "maps",
          "to": "Table",
          "back": "table",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "svg",
          "from": "svg",
          "example": "<svg #fig:circle viewBox=\"0 0 100 100\" caption=\"A simple circle\" |\n  <circle cx=\"50\" cy=\"50\" r=\"40\" />\n>",
          "disposition": "maps",
          "to": "RawBlock[format=html]",
          "round-trip": "none",
          "note": "Raw HTML: a writer of another format leaves it out (the format's own table says so).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "svg",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
          },
        },
        {
          "id": "diagram",
          "from": "diagram",
          "example": "<diagram mermaid>\ngraph LR\n  A[Start] --> B{Decision}\n</diagram>",
          "disposition": "degrades",
          "to": "CodeBlock",
          "message": "A diagram is written as its source, in a code block marked with its engine; its caption is not written.",
          "limit": "format",
          "back": "code-block",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "diagram",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "diagram-src",
          "from": "diagram[src]",
          "example": "<diagram mermaid src=probe.mmd />",
          "disposition": "degrades",
          "to": "CodeBlock",
          "message": "A diagram is written as its source, in a code block marked with its engine; its caption is not written.",
          "limit": "format",
          "back": "code-block",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "diagram",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book",
          "from": "book",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "book",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-title",
          "from": "book-title",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Meta[key=title]",
          "back": "title",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-subtitle",
          "from": "book-subtitle",
          "frame": "whole",
          "example": "<meta type=book>\n<title | Probe Book>\n<subtitle | A Second Line>\n</meta>\n\n<chapter | Origins>\n\nContent.",
          "disposition": "maps",
          "to": "Meta[key=subtitle]",
          "back": "subtitle",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-front",
          "from": "book-front",
          "frame": "book",
          "example": "<preface | Preface>\n\nBefore the book.\n\n<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-front",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-body",
          "from": "book-body",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-body",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-back",
          "from": "book-back",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.\n\n<appendix | Notation>\n\nAfter the book.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-back",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part",
          "from": "book-part",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Header[level=1]",
          "back": "section",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-title",
          "from": "book-part-title",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Header",
          "back": "section-title",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-part-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "book-part-subtitle",
          "from": "book-part-subtitle",
          "frame": "book",
          "example": "<chapter | Origins>\n<book-part-subtitle | Where it began>\n\nContent of the chapter.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A chapter's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-part-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "nav",
          "from": "nav",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n</nav>",
          "disposition": "none",
          "message": "A website's navigation is not written.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "nav",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "nav-group",
          "from": "nav-group",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<nav-group title=\"Start\">\n<item | Welcome>\nWelcome text.\n</nav-group>\n</nav>",
          "disposition": "none",
          "message": "A website's navigation is not written.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "nav-group",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "item",
          "from": "item",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n</nav>",
          "disposition": "none",
          "message": "A website's navigation is not written.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "item",
              "classes": [],
              "attrs": [],
            },
          },
        },
      ],
      "import": [
        {
          "id": "meta",
          "from": "Meta",
          "frame": "meta",
          "example": "custom-setting: A value",
          "disposition": "none",
          "message": "A metadata field with no row of its own is not imported.",
          "report": "summary",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-title",
          "from": "Meta[key=title]",
          "frame": "meta",
          "example": "title: A Probe Title",
          "disposition": "maps",
          "to": "title",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-title-blocks",
          "from": "Meta[key=title]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "title: |\n  First paragraph of the probe title\n\n  Second paragraph of the probe title",
          "disposition": "degrades",
          "to": "title",
          "message": "A title given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-subtitle",
          "from": "Meta[key=subtitle]",
          "frame": "meta",
          "example": "title: A Probe Title\nsubtitle: A Second Line",
          "disposition": "maps",
          "to": "subtitle",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-subtitle-blocks",
          "from": "Meta[key=subtitle]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "title: A Probe Title\nsubtitle: |\n  First line of the probe subtitle\n\n  Second line of the probe subtitle",
          "disposition": "degrades",
          "to": "subtitle",
          "message": "A subtitle given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-author",
          "from": "Meta[key=author]",
          "frame": "meta",
          "example": "author:\n  - Ada Probe\n  - Bea Probe",
          "disposition": "maps",
          "to": "author",
          "note": "One `<author>` for each name in the list.",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-author-blocks",
          "from": "Meta[key=author]",
          "variant": "given as several paragraphs, or as a block that is not a paragraph",
          "frame": "meta",
          "example": "author:\n  - |\n    Ada Probe\n\n    of the probe laboratory",
          "disposition": "degrades",
          "to": "author",
          "message": "An author's name given as several paragraphs or other blocks is imported as one line; its paragraphs join, and its other blocks give their words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-author-map",
          "from": "Meta[key=author]",
          "variant": "an author given as a map of fields",
          "frame": "meta",
          "example": "author:\n  - name: Ada Probe\n    email: ada@example.org",
          "disposition": "degrades",
          "to": "author",
          "message": "An author given as a map of fields is imported by its name alone; Pandoc's tree gives its other fields no meaning.",
          "limit": "format",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-date",
          "from": "Meta[key=date]",
          "frame": "meta",
          "example": "date: 2024-03-15",
          "disposition": "maps",
          "to": "date",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-date-blocks",
          "from": "Meta[key=date]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "date: |\n  - the first probe day\n  - the second probe day",
          "disposition": "degrades",
          "to": "date",
          "message": "A date given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-abstract",
          "from": "Meta[key=abstract]",
          "frame": "meta",
          "example": "abstract: A short abstract of the probe.",
          "disposition": "maps",
          "to": "abstract",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-keywords",
          "from": "Meta[key=keywords]",
          "frame": "meta",
          "example": "keywords:\n  - elephants\n  - savanna",
          "disposition": "maps",
          "to": "keywords",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "to": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-keywords-blocks",
          "from": "Meta[key=keywords]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "keywords:\n  - elephants\n  - |\n    savanna\n\n    grassland",
          "disposition": "degrades",
          "to": "keywords",
          "message": "A keyword given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "to": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-lang",
          "from": "Meta[key=lang]",
          "frame": "meta",
          "example": "lang: fr-CA",
          "disposition": "maps",
          "to": "lang",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "lang",
                },
              ],
            },
            "to": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-lang-blocks",
          "from": "Meta[key=lang]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "lang: |\n  fr-CA\n\n  en-CA",
          "disposition": "degrades",
          "to": "lang",
          "message": "A language given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "lang",
                },
              ],
            },
            "to": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "meta-bibliography",
          "from": "Meta[key=bibliography]",
          "frame": "meta",
          "example": "bibliography: probe.bib",
          "disposition": "maps",
          "to": "library[src]",
          "note": "The library names the file; its entries are not copied into the document. One `<library>` for each file named.",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "bibliography",
                },
              ],
            },
            "to": {
              "name": "library",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "meta-csl",
          "from": "Meta[key=csl]",
          "frame": "meta",
          "example": "csl: probe.csl",
          "disposition": "none",
          "message": "A citation style given as a CSL file is not imported; Enscribe's `citation-style` takes a style's name.",
          "report": "summary",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "csl",
                },
              ],
            },
          },
        },
        {
          "id": "meta-nocite",
          "from": "Meta[key=nocite]",
          "frame": "meta",
          "example": "nocite: \"@probe2024\"",
          "disposition": "none",
          "message": "`nocite` is not imported: Enscribe has no way to list a work that is not cited.",
          "report": "summary",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "nocite",
                },
              ],
            },
          },
        },
        {
          "id": "para",
          "from": "Para",
          "example": "A plain paragraph of the probe.",
          "disposition": "maps",
          "to": "p",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "plain",
          "from": "Plain",
          "example": "- A tight item.",
          "disposition": "maps",
          "to": "p",
          "note": "A block with no paragraph of its own, as in a tight list item or a table cell.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Plain",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "line-block",
          "from": "LineBlock",
          "example": "| First line of the block\n| Second line of the block",
          "disposition": "degrades",
          "to": "p",
          "message": "A line block's line breaks are not kept; its lines join into one paragraph.",
          "limit": "language",
          "note": "`<br />` is ruled and not built (#481); this row becomes `maps` with it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "LineBlock",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-block",
          "from": "CodeBlock",
          "example": "```{#probe-code .python}\nprobe = 1\n```",
          "disposition": "maps",
          "to": "code-block[id]",
          "note": "Its first class is its language.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "code-block-attributes",
          "from": "CodeBlock",
          "variant": "with a key-value attribute that no row it meets keeps",
          "example": "```{.python .numberLines key=\"value\"}\nprobe = 1\n```",
          "disposition": "degrades",
          "to": "code-block",
          "message": "A code block's key-value attributes are not kept; its classes are.",
          "limit": "language",
          "note": "A row of a table that extends this one may keep one: the Quarto table's `cell` keeps a cell's `options`. An attribute of another format whose name an Enscribe attribute has (`src`, which reads a stored dataset) is not that attribute, and is not kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "raw-block",
          "from": "RawBlock",
          "example": "```{=html}\n<div class=\"probe\">Raw words</div>\n```",
          "disposition": "none",
          "message": "Raw content written for one output format is not imported; a marker stands in its place.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "raw-block-comment",
          "from": "RawBlock[format=html]",
          "variant": "holding only an HTML comment",
          "example": "<!-- A comment in the probe. -->",
          "disposition": "maps",
          "to": "comment",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "to": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "raw-block-math-latex",
          "from": "RawBlock[format=latex]",
          "variant": "holding one LaTeX math environment",
          "example": "```{=latex}\n\\begin{align}\nq &= r\n\\end{align}\n```",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "The environment is the display's leading word (`equation`, Enscribe's default, is not written). Decided together with `raw-block-appendix-latex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "raw-block-appendix-latex",
          "from": "RawBlock[format=latex]",
          "variant": "holding only `\\appendix`, in the flow of the document",
          "example": "```{=latex}\n\\appendix\n```\n\n# Notation\n\nAppendix text.",
          "disposition": "maps",
          "to": "book-part[type=appendix]",
          "note": "The command written in a `{=latex}` block. It stands nowhere; each first-level heading after it is an appendix (`header-appendix`). Inside a block quote, a list or a note, it is raw content (`raw-block`). Decided together with `raw-block-math-latex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
          },
        },
        {
          "id": "raw-block-math-tex",
          "from": "RawBlock[format=tex]",
          "variant": "holding one LaTeX math environment",
          "example": "```{=tex}\n\\begin{gather}\nq = r\n\\end{gather}\n```",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "Decided together with `raw-block-appendix-tex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "raw-block-appendix-tex",
          "from": "RawBlock[format=tex]",
          "variant": "holding only `\\appendix`, in the flow of the document",
          "example": "\\appendix\n\n# Notation\n\nAppendix text.",
          "disposition": "maps",
          "to": "book-part[type=appendix]",
          "note": "The command written on a line of its own, or in a `{=tex}` block. It stands nowhere; each first-level heading after it is an appendix (`header-appendix`). Inside a block quote, a list or a note, it is raw content (`raw-block`). Decided together with `raw-block-math-tex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
          },
        },
        {
          "id": "block-quote",
          "from": "BlockQuote",
          "example": "> A quoted line of the probe.",
          "disposition": "maps",
          "to": "blockquote",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bullet-list",
          "from": "BulletList",
          "example": "- one\n- two",
          "disposition": "maps",
          "to": "list",
          "note": "An item that holds more than one block keeps its paragraphs.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "bullet-list-loose",
          "from": "BulletList",
          "variant": "loose, with blank lines between its items",
          "example": "- one\n\n- two",
          "disposition": "degrades",
          "to": "list",
          "message": "The space between a list's items is not kept.",
          "limit": "language",
          "note": "A flag on `<list>` for it is ruled and not built (#484).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "ordered-list",
          "from": "OrderedList",
          "example": "3. three\n4. four",
          "disposition": "maps",
          "to": "list[ordered=true][start]",
          "note": "Its start number is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
                {
                  "name": "start",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "ordered-list-style",
          "from": "OrderedList",
          "variant": "numbered with letters or Roman numerals",
          "example": "a. one\nb. two",
          "disposition": "maps",
          "to": "list[ordered=true][marker]",
          "note": "The number style is written `marker=` (`lower-alpha`, `upper-roman`, …).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
                {
                  "name": "marker",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "ordered-list-one-paren",
          "from": "OrderedList[delim=OneParen]",
          "example": "1) one\n2) two",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "A list's number delimiter, `1)`, is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "delim",
                  "op": "=",
                  "value": "OneParen",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "ordered-list-two-parens",
          "from": "OrderedList[delim=TwoParens]",
          "example": "(1) one\n(2) two",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "A list's number delimiter, `(1)`, is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "delim",
                  "op": "=",
                  "value": "TwoParens",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "ordered-list-example",
          "from": "OrderedList[style=Example]",
          "example": "(@) First example.\n(@) Second example.",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "An example list's numbering across the document is not kept; the list counts from its own start.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "Example",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "ordered-list-loose",
          "from": "OrderedList",
          "variant": "loose, with blank lines between its items",
          "example": "1. one\n\n2. two",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "The space between a list's items is not kept.",
          "limit": "language",
          "note": "A flag on `<list>` for it is ruled and not built (#484).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
        },
        {
          "id": "definition-list",
          "from": "DefinitionList",
          "example": "Probe term\n:   The probe's definition.",
          "disposition": "maps",
          "to": "dl",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "definition-list-loose",
          "from": "DefinitionList",
          "variant": "loose, its definitions paragraphs",
          "example": "Probe term\n\n:   The probe's definition.",
          "disposition": "degrades",
          "to": "dl",
          "message": "The space between a definition list's items is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "header",
          "from": "Header",
          "example": "# A Probe Heading",
          "disposition": "maps",
          "to": "section[id]",
          "note": "A heading of the first level. Its id is the section's (Pandoc's Markdown reader gives every heading one).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "header-2",
          "from": "Header[level=2]",
          "example": "## A Probe Heading",
          "disposition": "maps",
          "to": "sub-section",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "to": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "header-3",
          "from": "Header[level=3]",
          "example": "### A Probe Heading",
          "disposition": "maps",
          "to": "sub-sub-section",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "to": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "header-deep",
          "from": "Header[level>=4]",
          "example": "#### A Probe Heading",
          "disposition": "degrades",
          "to": "sub-sub-section",
          "message": "A heading below the third level is imported as a third-level section.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": ">=",
                  "value": "4",
                },
              ],
            },
            "to": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "header-nested",
          "from": "Header",
          "variant": "inside a block quote, a list item, a definition, a note or an abstract",
          "example": "> ## A Probe Heading",
          "disposition": "degrades",
          "to": "p",
          "message": "A heading inside a block quote, a list, a note or an abstract is imported as a paragraph; an imported document has sections only in the flow of the document.",
          "note": "A heading in a table's cell is the table's to take in (`table-cell-blocks`). An abstract may hold sections, but sections an importer builds in one are folded into a paragraph when the page is rendered (#635). After `\\appendix` too, a heading inside a block quote, a list, a note or an abstract is a paragraph (decided together with `header-appendix`).",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "header-appendix",
          "from": "Header[level=1]",
          "variant": "after `\\appendix`, in the flow of the document",
          "example": "\\appendix\n\n# Notation\n\nAppendix text.",
          "disposition": "maps",
          "to": "book-part[type=appendix]",
          "note": "An `<appendix>`, with the heading's id; what follows it, its sub-sections included, is the appendix's, up to the next first-level heading. Decided together with `header-nested`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
          },
        },
        {
          "id": "header-unnumbered",
          "from": "Header.unnumbered",
          "example": "# A Probe Heading {.unnumbered}",
          "disposition": "maps",
          "to": "section[numbered=false]",
          "note": "At any level, its element is the level's.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "header-unlisted",
          "from": "Header.unlisted",
          "example": "# A Probe Heading {.unlisted}",
          "disposition": "maps",
          "to": "section[listed=false]",
          "note": "At any level, its element is the level's.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
        },
        {
          "id": "header-attributes",
          "from": "Header",
          "variant": "with classes other than `unnumbered` and `unlisted`, or key-value attributes",
          "example": "# A Probe Heading {.probe-class key=\"value\"}",
          "disposition": "degrades",
          "to": "section",
          "message": "A heading's classes and key-value attributes are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "horizontal-rule",
          "from": "HorizontalRule",
          "example": "* * *",
          "disposition": "maps",
          "to": "hr",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "HorizontalRule",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table",
          "from": "Table",
          "example": "| Name | Count |\n|------|-------|\n| *em* | 2     |\n\n: A probe table",
          "disposition": "maps",
          "to": "table[parse-columns][caption]",
          "note": "Its caption and its header row are kept; a cell's markup is kept, and the columns that hold markup are named in `parse-columns`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "parse-columns",
                  "op": "present",
                },
                {
                  "name": "caption",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "table-spans",
          "from": "Table",
          "variant": "with a cell spanning rows or columns, more than one head row, or markup in a head cell",
          "example": "+-------+-------+\n| Wide heading  |\n+=======+=======+\n| one   | two   |\n+-------+-------+",
          "disposition": "maps",
          "to": "table",
          "note": "Written as a table of HTML rows, which keep the spans and the head rows, and read the markup of every cell (a CSV table reads its head row as words).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-cell-blocks",
          "from": "Table",
          "variant": "of more than one cell, a cell of which holds anything but one paragraph (a second block, or a block that is not a paragraph)",
          "example": "+-----------+-------------+\n| Name      | Items       |\n+===========+=============+\n| probe     | - one       |\n|           | - two       |\n+-----------+-------------+",
          "disposition": "degrades",
          "to": "table",
          "message": "A table cell's blocks beyond one paragraph (a list, a heading, a second paragraph, a table) are imported as their words; raw content written for another format has none, and is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-layout",
          "from": "Table",
          "variant": "of one cell, whose content is not a single paragraph of text",
          "frame": "html",
          "example": "<table><tr><td><p>Table 1. A probe caption</p><table><tr><th>A</th></tr><tr><td>1</td></tr></table></td></tr></table>",
          "disposition": "degrades",
          "to": "text",
          "message": "A table of one cell holding blocks is a layout; its blocks are imported as they stand, without the table.",
          "limit": "language",
          "note": "A table of one cell holding a single paragraph of text stays a table.",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-caption-markup",
          "from": "Table",
          "variant": "with markup in its caption",
          "example": "| A | B |\n|---|---|\n| 1 | 2 |\n\n: A *probe* caption",
          "disposition": "degrades",
          "to": "table",
          "message": "The markup in a table's caption is not kept, nor raw content written for another format; its words are.",
          "limit": "language",
          "note": "#515.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-alignment",
          "from": "Table",
          "variant": "with aligned columns or cells",
          "example": "| A | B |\n|--:|:-:|\n| 1 | 2 |",
          "disposition": "degrades",
          "to": "table",
          "message": "The alignment of a table's columns and cells is not kept.",
          "limit": "language",
          "note": "#514.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-widths",
          "from": "Table",
          "variant": "with column widths",
          "example": "+-------+-------+\n| A     | B     |\n+=======+=======+\n| 1     | 2     |\n+-------+-------+",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's column widths are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-attributes",
          "from": "Table",
          "variant": "with classes or key-value attributes on the table, or an id, classes or attributes on its head, a body, its foot, a row or a cell",
          "frame": "html",
          "example": "<table class=\"probe\"><tr><td>1</td></tr><tr><td>2</td></tr></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "The classes and key-value attributes of a table, and the ids, classes and attributes of its head, bodies, foot, rows and cells, are not kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-row-heads",
          "from": "Table",
          "variant": "with cells that head their row",
          "frame": "html",
          "example": "<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><th>x</th><td>1</td></tr></tbody></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "A cell that heads its row is imported as an ordinary cell.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-bodies",
          "from": "Table",
          "variant": "with more than one body, or head rows inside a body",
          "frame": "html",
          "example": "<table><tbody><tr><td>1</td></tr></tbody><tbody><tr><td>2</td></tr></tbody></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's bodies are imported as one, and head rows inside a body as its rows.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-short-caption",
          "from": "Table",
          "variant": "with a short caption",
          "frame": "tree",
          "example": "{\"t\":\"Table\",\"c\":[[\"\",[],[]],[[{\"t\":\"Str\",\"c\":\"Short\"}],[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"A\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"probe\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"table\"}]}]],[[{\"t\":\"AlignDefault\"},{\"t\":\"ColWidthDefault\"}]],[[\"\",[],[]],[[[\"\",[],[]],[[[\"\",[],[]],{\"t\":\"AlignDefault\"},1,1,[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"A\"}]}]]]]]],[[[\"\",[],[]],0,[],[[[\"\",[],[]],[[[\"\",[],[]],{\"t\":\"AlignDefault\"},1,1,[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"1\"}]}]]]]]]],[[\"\",[],[]],[]]]}",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's short caption, for a list of tables, is not kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "table-foot",
          "from": "Table",
          "variant": "with foot rows",
          "frame": "html",
          "example": "<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody><tfoot><tr><td>Sum</td></tr></tfoot></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's foot rows are imported as rows of its body.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "figure",
          "from": "Figure",
          "example": "![A probe caption](probe.png){#fig-probe width=50%}",
          "disposition": "maps",
          "to": "fig[width][id]",
          "note": "Its image, its caption, its id, the image's `width` and its description (as `alt`) are kept; the image takes no row of its own.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "width",
                  "op": "present",
                },
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "figure-image-attributes",
          "from": "Figure",
          "variant": "whose figure or image has classes, or attributes other than an id and the image's `width`, or whose image has a title",
          "example": "![A probe caption](probe.png){height=2cm}",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure's classes, and its image's title, `height` and other attributes, are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "figure-panels",
          "from": "Figure",
          "variant": "holding more than one image",
          "frame": "html",
          "example": "<figure><img src=\"a.png\" /><img src=\"b.png\" /><figcaption>Two probe panels</figcaption></figure>",
          "disposition": "degrades",
          "to": "fig",
          "message": "Only the first image of a figure is kept; Enscribe has no figure of several panels.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "figure-other-blocks",
          "from": "Figure",
          "variant": "holding a block other than its images, or no image",
          "frame": "html",
          "example": "<figure><p>Words in the probe figure.</p><figcaption>A probe caption</figcaption></figure>",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure's blocks other than its image are imported as they stand, after it; its caption and its image, if it has one, are kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "figure-short-caption",
          "from": "Figure",
          "variant": "with a short caption",
          "frame": "tree",
          "example": "{\"t\":\"Figure\",\"c\":[[\"\",[],[]],[[{\"t\":\"Str\",\"c\":\"Short\"}],[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"A\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"probe\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"caption\"}]}]],[{\"t\":\"Plain\",\"c\":[{\"t\":\"Image\",\"c\":[[\"\",[],[]],[],[\"probe.png\",\"\"]]}]}]]}",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure's short caption, for a list of figures, is not kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "div",
          "from": "Div",
          "example": "::: {.probe-class}\nWords in the block.\n:::",
          "disposition": "degrades",
          "to": "text",
          "message": "A block that groups other blocks is not kept, nor its id, classes and attributes; what it holds is imported as it stands.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Div",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "block",
          "from": "Block",
          "frame": "tree",
          "example": "{\"t\":\"Para\",\"c\":[{\"t\":\"Str\",\"c\":\"Alpha\"}]},{\"t\":\"ProbeBlock\",\"c\":[]}",
          "disposition": "none",
          "message": "A block of a kind this table has no row for is not imported; a marker stands in its place.",
          "selectors": {
            "from": {
              "name": "Block",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "emph",
          "from": "Emph",
          "example": "An *emphasised* word.",
          "disposition": "maps",
          "to": "i",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "strong",
          "from": "Strong",
          "example": "A **strong** word.",
          "disposition": "maps",
          "to": "b",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "underline",
          "from": "Underline",
          "example": "An [underlined]{.underline} word.",
          "disposition": "maps",
          "to": "u",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Underline",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "strikeout",
          "from": "Strikeout",
          "example": "A ~~struck~~ word.",
          "disposition": "maps",
          "to": "s",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Strikeout",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "superscript",
          "from": "Superscript",
          "example": "The probe^two^ word.",
          "disposition": "maps",
          "to": "sup",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Superscript",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "subscript",
          "from": "Subscript",
          "example": "The probe~two~ word.",
          "disposition": "maps",
          "to": "sub",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Subscript",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "small-caps",
          "from": "SmallCaps",
          "example": "Some [Probe Caps]{.smallcaps} here.",
          "disposition": "degrades",
          "to": "text",
          "message": "Small capitals are not kept; the words are.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "SmallCaps",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "quoted",
          "from": "Quoted",
          "example": "A \"quoted phrase\" here.",
          "disposition": "maps",
          "to": "q",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Quoted",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "quoted-single",
          "from": "Quoted[type=SingleQuote]",
          "example": "A 'quoted phrase' here.",
          "disposition": "degrades",
          "to": "q",
          "message": "Single quotation marks become double; Enscribe's `<q>` sets its own marks.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Quoted",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "SingleQuote",
                },
              ],
            },
            "to": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code",
          "from": "Code",
          "example": "Call `probe()` here.",
          "disposition": "maps",
          "to": "inline-code",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "code-language",
          "from": "Code",
          "variant": "with an id or a class",
          "example": "Call `probe()`{.python} here.",
          "disposition": "maps",
          "to": "code[language]",
          "note": "Its first class is its language; its id is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code",
              "classes": [],
              "attrs": [
                {
                  "name": "language",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "code-attributes",
          "from": "Code",
          "variant": "with more than one class, or key-value attributes",
          "example": "Call `probe()`{key=\"value\"} here.",
          "disposition": "degrades",
          "to": "inline-code",
          "message": "Inline code's classes after its language, and its key-value attributes, are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "math",
          "from": "Math",
          "example": "The probe $a^2$ here.",
          "disposition": "maps",
          "to": "inline-math",
          "note": "Inline math; display math has rows of its own.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "math-display",
          "from": "Math[type=DisplayMath]",
          "example": "The probe $$a = b$$ here.",
          "disposition": "maps",
          "to": "display-math",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "math-display-alone",
          "from": "Math[type=DisplayMath]",
          "variant": "alone in a paragraph or a tight block, or beside other display equations only",
          "example": "$$a = b$$",
          "disposition": "maps",
          "to": "display-math",
          "note": "It takes in the paragraph it is alone in, as Enscribe reads an equation on its own line as a block.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "math-display-wrapped",
          "from": "Math[type=DisplayMath]",
          "variant": "inside emphasis, a link or another element that wraps it in the line (a span, which is not kept, wraps nothing)",
          "example": "*The probe $$a = b$$ holds.*",
          "disposition": "maps",
          "to": "display-math",
          "note": "The equation stays inside the wrapper, in the line, as display math.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "math-display-environment",
          "from": "Math[type=DisplayMath]",
          "variant": "holding one LaTeX math environment that Enscribe has a word for (`\\begin{align} … \\end{align}`)",
          "example": "$$\\begin{align}\na &= b \\\\\nc &= d\n\\end{align}$$",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "The environment's name is the display's word and its body the display's content (#543), so the mathematics engine is given the form that prints no number of its own and the display has one number, Enscribe's. A Markdown display and an environment that Pandoc's LaTeX reader keeps inside the mathematics are read alike. A word Enscribe has no entry for (`aligned`) stays in the TeX. The word is written without its star, since whether a display is numbered is each format's convention (LaTeX's star, Quarto's label), and a star that is not LaTeX's numbering star (`pmatrix*`) is no word.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "link",
          "from": "Link",
          "example": "A [probe link](https://example.org \"A title\") here.",
          "disposition": "maps",
          "to": "a[href][title]",
          "note": "Its target and its title are kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "href",
                  "op": "present",
                },
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "link-uri",
          "from": "Link.uri",
          "example": "See <https://example.org> here.",
          "disposition": "maps",
          "to": "a",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [
                "uri",
              ],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "link-attributes",
          "from": "Link",
          "variant": "with classes (an autolink's own excepted) or key-value attributes",
          "example": "A [probe link](https://example.org){.external} here.",
          "disposition": "degrades",
          "to": "a",
          "message": "A link's classes and key-value attributes are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "link-image",
          "from": "Link",
          "variant": "holding an image",
          "example": "A [![probe icon](probe.png)](https://example.org) here.",
          "disposition": "degrades",
          "to": "a",
          "message": "An image inside a link is imported as its description, which becomes the link's words; Enscribe has no image inside a line.",
          "limit": "language",
          "note": "The image takes no row of its own.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "image-inline",
          "from": "Image",
          "example": "Text ![probe icon](probe.png) more.",
          "disposition": "degrades",
          "to": "a",
          "message": "An image in running text is imported as a link to the image; Enscribe has no image inside a line.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Image",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "image-alone",
          "from": "Image",
          "variant": "alone in a paragraph or a tight block",
          "example": "![](probe.png){width=40%}",
          "disposition": "maps",
          "to": "fig[numbered=false][width]",
          "note": "It takes in the paragraph it is alone in. Its description, if it has one, becomes the figure's `alt`. Pandoc's Markdown makes a figure of an image with a caption.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Image",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
                {
                  "name": "width",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "image-attributes",
          "from": "Image",
          "variant": "with a title, or attributes other than an id and `width`",
          "example": "Text ![probe icon](probe.png \"A title\") more.",
          "disposition": "degrades",
          "to": "a",
          "message": "An image's title, and its attributes other than `width`, are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Image",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite",
          "from": "Cite",
          "frame": "cited",
          "example": "As shown [see @probe2024].",
          "disposition": "maps",
          "to": "cite",
          "note": "Each item's prefix, locator and suffix are kept (the locator is held by the rows after this one, whose examples carry one).",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-markup",
          "from": "Cite",
          "frame": "cited",
          "variant": "with markup in a prefix or a suffix, or, in a citation of several items, a prefix that ends with a comma",
          "example": "As shown [*see* @probe2024].",
          "disposition": "degrades",
          "to": "cite",
          "message": "The markup in a citation's prefix or suffix is not kept, nor raw content written for another format, nor the comma that ends a prefix in a citation of several items; its words are.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-narrative",
          "from": "Cite[mode=AuthorInText]",
          "frame": "cited",
          "example": "As @probe2024 [p. 33] shows.",
          "disposition": "maps",
          "to": "cite[style=narrative]",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [
                {
                  "name": "mode",
                  "op": "=",
                  "value": "AuthorInText",
                },
              ],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "narrative",
                },
              ],
            },
          },
        },
        {
          "id": "cite-suppress-author",
          "from": "Cite[mode=SuppressAuthor]",
          "frame": "cited",
          "example": "As shown [-@probe2024, p. 7].",
          "disposition": "maps",
          "to": "cite[style=suppress-author]",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [
                {
                  "name": "mode",
                  "op": "=",
                  "value": "SuppressAuthor",
                },
              ],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "suppress-author",
                },
              ],
            },
          },
        },
        {
          "id": "cite-mixed",
          "from": "Cite",
          "frame": "cited",
          "variant": "whose items have different forms",
          "example": "As shown [-@probe2024, p. 7; @other2023].",
          "disposition": "degrades",
          "to": "cite",
          "message": "A citation whose items have different forms takes one form for all of them.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "note",
          "from": "Note",
          "example": "Text.^[A probe note.]",
          "disposition": "maps",
          "to": "note",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "span",
          "from": "Span",
          "example": "Some [probe words]{.probe-class} here.",
          "disposition": "degrades",
          "to": "text",
          "message": "An inline span is not kept, nor its id, classes and attributes; its words are.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Span",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "raw-inline",
          "from": "RawInline",
          "example": "Text `<b>raw</b>`{=html} more.",
          "disposition": "none",
          "message": "Raw content written for one output format is not imported; a marker stands in its place.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "raw-inline-comment",
          "from": "RawInline[format=html]",
          "variant": "holding only an HTML comment",
          "example": "Text <!-- a probe comment --> more.",
          "disposition": "maps",
          "to": "comment",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "to": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "raw-inline-math-tex",
          "from": "RawInline[format=tex]",
          "variant": "holding one LaTeX math environment, not alone in a paragraph or a tight block",
          "example": "Text \\begin{align}q &= r\\end{align} more.",
          "disposition": "maps",
          "to": "display-math[environment]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "raw-inline-math-tex-alone",
          "from": "RawInline[format=tex]",
          "variant": "holding one LaTeX math environment, alone in a paragraph or a tight block, or beside other display equations only",
          "example": "\\begin{align}\nq &= r\n\\end{align}",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "It takes in the paragraph it is alone in, as `math-display-alone` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "raw-inline-math-latex",
          "from": "RawInline[format=latex]",
          "variant": "holding one LaTeX math environment, not alone in a paragraph or a tight block",
          "example": "Text `\\begin{gather}q = r\\end{gather}`{=latex} more.",
          "disposition": "maps",
          "to": "display-math[environment]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "raw-inline-math-latex-alone",
          "from": "RawInline[format=latex]",
          "variant": "holding one LaTeX math environment, alone in a paragraph or a tight block, or beside other display equations only",
          "example": "`\\begin{gather}q = r\\end{gather}`{=latex}",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "It takes in the paragraph it is alone in, as `math-display-alone` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "line-break",
          "from": "LineBreak",
          "example": "Line one\\\nline two.",
          "disposition": "none",
          "message": "A hard line break is not kept; the two lines join with a space.",
          "report": "summary",
          "limit": "language",
          "note": "`<br />` is ruled and not built (#481); this row becomes `maps` with it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "LineBreak",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "inline",
          "from": "Inline",
          "frame": "tree",
          "example": "{\"t\":\"Para\",\"c\":[{\"t\":\"Str\",\"c\":\"Text\"},{\"t\":\"ProbeInline\",\"c\":[]}]}",
          "disposition": "none",
          "message": "An inline node of a kind this table has no row for is not imported; a marker stands in its place.",
          "selectors": {
            "from": {
              "name": "Inline",
              "classes": [],
              "attrs": [],
            },
          },
        },
      ],
    },
    "quarto": {
      "format": "quarto",
      "name": "Quarto",
      "extends": "pandoc",
      "reader": "quarto.lua-smart",
      "labels": {
        "fig-": "fig:",
        "tbl-": "tab:",
        "eq-": "eqn:",
        "sec-": "sec:",
      },
      "frames": {
        "import": {
          "body": "Alpha bravo.\n\n{example}\n\nCharlie delta.\n",
          "meta": "---\n{example}\n---\n\nAlpha bravo.\n",
          "cited": "---\nbibliography: probe.bib\n---\n\nAlpha bravo.\n\n{example}\n\nCharlie delta.\n",
        },
      },
      "choices": {},
      "export": [
        {
          "id": "a",
          "from": "a",
          "example": "See <a https://example.org/docs | the documentation> now.",
          "disposition": "maps",
          "to": "Link[target]",
          "back": "a",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "a-rel",
          "from": "a[rel]",
          "example": "See <a href=https://example.org/docs rel=nofollow | the documentation> now.",
          "disposition": "maps",
          "to": "Link[target][rel]",
          "back": "a",
          "round-trip": "degrades",
          "note": "Its `rel` is kept as an attribute of the link; it does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "rel",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
                {
                  "name": "rel",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "a-window",
          "from": "a[target]",
          "example": "See <a href=https://example.org/docs target=_blank | the documentation> now.",
          "disposition": "degrades",
          "to": "Link[target]",
          "message": "A link's `target`, the window it opens in, is not written.",
          "limit": "format",
          "back": "a",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "a-title",
          "from": "a[title]",
          "example": "See <a href=https://example.org/docs title=\"The docs\" | the documentation> now.",
          "disposition": "maps",
          "to": "Link[target][title]",
          "back": "a",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "abbr",
          "from": "abbr",
          "example": "The <abbr title=\"Document Object Model\" | DOM> is an API.",
          "disposition": "degrades",
          "to": "text",
          "message": "An abbreviation's expansion is not written; its words are.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "abbr",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "b",
          "from": "b",
          "example": "Alpha <b | bold> bravo.",
          "disposition": "maps",
          "to": "Strong",
          "back": "b",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "b-type",
          "from": "b[type=keyword]",
          "example": "The keyword <b type=keyword | recursion> is fundamental.",
          "disposition": "degrades",
          "to": "Strong",
          "message": "The `type` of `<b>` is not written.",
          "limit": "format",
          "back": "b",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "b",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "keyword",
                },
              ],
            },
            "to": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "em",
          "from": "em",
          "example": "Alpha <em | emphasized> bravo.",
          "disposition": "maps",
          "to": "Emph",
          "back": "i",
          "round-trip": "degrades",
          "note": "Pandoc's tree has one `Emph` for `<em>` and `<i>`, so `<i>` comes back, as from JATS.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "em",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "i",
          "from": "i",
          "example": "Alpha <i | italic> bravo.",
          "disposition": "maps",
          "to": "Emph",
          "back": "i",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "i-type",
          "from": "i[type=taxonomic]",
          "example": "The species is <i type=taxonomic | Loxodonta africana>.",
          "disposition": "degrades",
          "to": "Emph",
          "message": "The `type` of `<i>` is not written.",
          "limit": "format",
          "back": "i",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "i",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "taxonomic",
                },
              ],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "kbd",
          "from": "kbd",
          "example": "Press <kbd | Ctrl+C> to copy.",
          "disposition": "degrades",
          "to": "text",
          "message": "Keyboard keys are not marked; their words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "kbd",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "lost",
          "from": "lost",
          "example": "Alpha <lost what=RawInline(html) | probe words of a loss> bravo.",
          "disposition": "degrades",
          "to": "text",
          "message": "A loss mark (`<lost>`) is not written as a mark; its words are written as text, without what it names.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lost",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "output",
          "from": "output",
          "example": "The function returns <output | 42> for the test input.",
          "disposition": "degrades",
          "to": "text",
          "message": "A program's output is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "output",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "q",
          "from": "q",
          "example": "She said <q | hello> in passing.",
          "disposition": "maps",
          "to": "Quoted[type=DoubleQuote]",
          "back": "q",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Quoted",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DoubleQuote",
                },
              ],
            },
            "back": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "s-type",
          "from": "s[type]",
          "example": "The price is <s type=correction | fifty> now forty.",
          "disposition": "degrades",
          "to": "Strikeout",
          "message": "The `type` of `<s>` is not written.",
          "limit": "format",
          "back": "s",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "s",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Strikeout",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "q-cite",
          "from": "q[cite]",
          "example": "She said <q cite=https://example.com/source | hello> in passing.",
          "disposition": "degrades",
          "to": "Quoted[type=DoubleQuote]",
          "message": "A quotation's source address is not written.",
          "limit": "format",
          "back": "q",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "q",
              "classes": [],
              "attrs": [
                {
                  "name": "cite",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Quoted",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DoubleQuote",
                },
              ],
            },
            "back": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "s",
          "from": "s",
          "example": "The price is <s | fifty> now forty.",
          "disposition": "maps",
          "to": "Strikeout",
          "back": "s",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Strikeout",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "samp",
          "from": "samp",
          "example": "The command prints <samp | Hello, world!> to stdout.",
          "disposition": "degrades",
          "to": "text",
          "message": "Sample output is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "samp",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "strong",
          "from": "strong",
          "example": "Alpha <strong | strongly emphasized> bravo.",
          "disposition": "maps",
          "to": "Strong",
          "back": "b",
          "round-trip": "degrades",
          "note": "Pandoc's tree has one `Strong` for `<strong>` and `<b>`, so `<b>` comes back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "strong",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub",
          "from": "sub",
          "example": "Water is H<sub | 2>O.",
          "disposition": "maps",
          "to": "Subscript",
          "back": "sub",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Subscript",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sup",
          "from": "sup",
          "example": "The 1<sup | st> edition.",
          "disposition": "maps",
          "to": "Superscript",
          "back": "sup",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Superscript",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "term",
          "from": "term",
          "example": "An <term | eigenvector> is a non-zero vector.",
          "disposition": "degrades",
          "to": "text",
          "message": "A term is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "term",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "u",
          "from": "u",
          "example": "Alpha <u | underlined> bravo.",
          "disposition": "maps",
          "to": "Underline",
          "back": "u",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Underline",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "u-type",
          "from": "u[type=misspelling]",
          "example": "The author wrote <u type=misspelling | recieve> in the original.",
          "disposition": "degrades",
          "to": "Underline",
          "message": "The `type` of `<u>` is not written.",
          "limit": "format",
          "back": "u",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "u",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "misspelling",
                },
              ],
            },
            "to": {
              "name": "Underline",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "var",
          "from": "var",
          "example": "The function takes a parameter <var | n>.",
          "disposition": "degrades",
          "to": "text",
          "message": "A variable is not marked; its words are written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "var",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "span",
          "from": "span",
          "example": "Alpha <span class=\"hl\">bravo</span> charlie.",
          "disposition": "degrades",
          "to": "text",
          "message": "A tag Enscribe does not know is written as its words.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "vocabulary": "not an element: a tag the vocabulary does not hold (`<span>` left it in #334)",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "span",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "inline-code",
          "from": "inline-code",
          "example": "The function is `factorial`.",
          "disposition": "maps",
          "to": "Code",
          "back": "inline-code",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code",
          "from": "code",
          "example": "Alpha <code language=python | x = 1> bravo.",
          "disposition": "maps",
          "to": "Code",
          "back": "code",
          "round-trip": "maps",
          "note": "Its language is the code's first class; `<code>` with no language comes back as `inline-code`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-src",
          "from": "code[src]",
          "example": "Alpha <code src=probe.py> bravo.",
          "disposition": "maps",
          "to": "Code",
          "back": "code",
          "round-trip": "maps",
          "note": "The code is read from its file.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-block-src",
          "from": "code-block[src]",
          "example": "<code-block python src=probe.py />",
          "disposition": "maps",
          "to": "CodeBlock",
          "back": "code-block",
          "round-trip": "maps",
          "note": "The code is read from its file.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-block-options",
          "from": "code-block.cell[options]",
          "example": "Alpha.\n\n<code-block r .cell options=\"setup, echo=FALSE\">\nx <- 1\n</code-block>\n\nBravo.",
          "disposition": "maps",
          "to": "CodeBlock.cell[options]",
          "back": "code-block",
          "round-trip": "degrades",
          "note": "A code cell's label and options, as its header wrote them (the Quarto table's `cell`), in the attribute `options`. Read back through this table, `options` does not come back: only the Quarto table's `cell` keeps it. It is what the author typed on the cell (its label, its settings), not how its source is spelled, so the round trip degrades although the page does not show it. Writing the cell back as a Quarto cell (```{r setup, echo=FALSE}) is the Quarto writer's (#187, slices 9 and 10).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [
                "cell",
              ],
              "attrs": [
                {
                  "name": "options",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [
                "cell",
              ],
              "attrs": [
                {
                  "name": "options",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-block",
          "from": "code-block",
          "example": "Alpha.\n\n<code-block python>\nprint(\"hello, world\")\nprint(2)\n</code-block>\n\nBravo.",
          "disposition": "maps",
          "to": "CodeBlock",
          "back": "code-block",
          "round-trip": "maps",
          "note": "Its language is the code block's first class, and its id is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article",
          "from": "article",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-front",
          "from": "article-front",
          "frame": "meta",
          "example": "<author | Jane Goodall>",
          "disposition": "maps",
          "to": "Meta",
          "back": "article-front",
          "round-trip": "maps",
          "note": "The front matter is the tree's metadata.",
          "selectors": {
            "from": {
              "name": "article-front",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-front",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-body",
          "from": "article-body",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "maps",
          "note": "The body is the tree's blocks.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-back",
          "from": "article-back",
          "example": "Alpha<note | A note.> bravo.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-back",
          "round-trip": "maps",
          "note": "The notes and the list of references stand where each writer places them.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-back",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-back",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta",
          "from": "meta",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Meta",
          "back": "meta",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-icon",
          "from": "meta[icon]",
          "frame": "whole",
          "example": "<meta type=article icon=leaf>\n<title | Probe>\n</meta>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Meta",
          "message": "A page's icon is not written.",
          "limit": "format",
          "back": "meta",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [
                {
                  "name": "icon",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-slug",
          "from": "meta[slug]",
          "frame": "whole",
          "example": "<meta type=article slug=probe>\n<title | Probe>\n</meta>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Meta",
          "message": "A page's slug is not written.",
          "limit": "format",
          "back": "meta",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "meta",
              "classes": [],
              "attrs": [
                {
                  "name": "slug",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "meta",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-numbering",
          "from": "article[numbering-style]",
          "frame": "whole",
          "example": "<article numbering-style=roman | Probe>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Pandoc",
          "message": "An article's numbering style is not written.",
          "limit": "format",
          "back": "article",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-note-position",
          "from": "article[note-position]",
          "frame": "whole",
          "example": "<article note-position=end | Probe>\n\nAlpha bravo.<note | A note.>",
          "disposition": "degrades",
          "to": "Pandoc",
          "message": "An article's place for its notes is not written: each format places them itself.",
          "limit": "format",
          "back": "article",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "article",
              "classes": [],
              "attrs": [
                {
                  "name": "note-position",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "title",
          "from": "title",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Meta[key=title]",
          "back": "title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "title-id",
          "from": "title",
          "variant": "inside `<meta>`, with an id",
          "frame": "whole",
          "example": "<meta type=article>\n<title #doc-title | A Probe Title>\n</meta>\n\nAlpha bravo.",
          "disposition": "degrades",
          "to": "Meta[key=title]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "title",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "title-in-box",
          "from": "title",
          "variant": "outside `<meta>`: the title of a box",
          "example": "<aside title=\"Heads up\" | The body of the box.>",
          "disposition": "degrades",
          "to": "Para",
          "message": "A box's title is written as a paragraph at its head.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-title",
          "from": "article-title",
          "example": "Alpha bravo.",
          "disposition": "maps",
          "to": "Meta[key=title]",
          "back": "article-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "article-title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "subtitle-id",
          "from": "subtitle[id]",
          "frame": "meta",
          "example": "<subtitle #sub1 | A Multi-Year Field Study>",
          "disposition": "degrades",
          "to": "Meta[key=subtitle]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "subtitle",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "subtitle",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "subtitle",
          "from": "subtitle",
          "frame": "meta",
          "example": "<subtitle | A Multi-Year Field Study>",
          "disposition": "maps",
          "to": "Meta[key=subtitle]",
          "back": "subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "article-subtitle",
          "from": "article-subtitle",
          "frame": "meta",
          "example": "<subtitle | A Multi-Year Field Study>",
          "disposition": "maps",
          "to": "Meta[key=subtitle]",
          "back": "article-subtitle",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "article-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "article-subtitle",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "author",
          "from": "author",
          "frame": "meta",
          "example": "<author | Jane Goodall>",
          "disposition": "maps",
          "to": "Meta[key=author]",
          "back": "author",
          "round-trip": "maps",
          "note": "One item of the list of authors for each `<author>`.",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "author-id",
          "from": "author[id]",
          "frame": "meta",
          "example": "<author #a1 | Jane Goodall>",
          "disposition": "degrades",
          "to": "Meta[key=author]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "author",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "author-corresponding",
          "from": "author[corresponding]",
          "frame": "meta",
          "example": "<author +corresponding | Jane Goodall>",
          "disposition": "degrades",
          "to": "Meta[key=author]",
          "message": "Which author is the corresponding one is not written: Pandoc's tree gives it no field.",
          "limit": "format",
          "back": "author",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "author",
              "classes": [],
              "attrs": [
                {
                  "name": "corresponding",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "name",
          "from": "name",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n</author>",
          "disposition": "maps",
          "to": "Meta[key=author]",
          "back": "author",
          "round-trip": "degrades",
          "note": "The author's name is the item; `<author | …>` comes back.",
          "selectors": {
            "from": {
              "name": "name",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "back": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "affiliation",
          "from": "affiliation",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<affiliation | Gombe Stream Research Centre>\n</author>",
          "disposition": "none",
          "message": "An author's affiliation is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "affiliation",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "email",
          "from": "email",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<email | jane@example.org>\n</author>",
          "disposition": "none",
          "message": "An author's email is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "email",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "orcid",
          "from": "orcid",
          "frame": "meta",
          "example": "<author>\n<name | Jane Goodall>\n<orcid | 0000-0002-1825-0097>\n</author>",
          "disposition": "none",
          "message": "An author's ORCID is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "orcid",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "editor",
          "from": "editor",
          "frame": "meta",
          "example": "<editor | The Editor>",
          "disposition": "none",
          "message": "An editor is not written: Pandoc's tree gives editors no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "editor",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "date",
          "from": "date",
          "frame": "meta",
          "example": "<date | 2024-03-15>",
          "disposition": "maps",
          "to": "Meta[key=date]",
          "back": "date",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "date-type",
          "from": "date[type]",
          "frame": "meta",
          "example": "<date type=submission | 2023-11-01>",
          "disposition": "none",
          "message": "A date of another kind (a submission, an acceptance) is not written: Pandoc's tree has one date, the document's.",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "date-format",
          "from": "date[format]",
          "frame": "meta",
          "example": "<date format=long | 2024-03-15>",
          "disposition": "degrades",
          "to": "Meta[key=date]",
          "message": "A date's display format is not written.",
          "limit": "format",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "date-id",
          "from": "date[id]",
          "frame": "meta",
          "example": "<date #d1 | 2024-03-15>",
          "disposition": "degrades",
          "to": "Meta[key=date]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "date",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "publication-date-format",
          "from": "publication-date[format]",
          "frame": "meta",
          "example": "<publication-date format=long | 2024-03-15>",
          "disposition": "degrades",
          "to": "Meta[key=date]",
          "message": "A date's display format is not written.",
          "limit": "format",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "publication-date",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "publication-date",
          "from": "publication-date",
          "frame": "meta",
          "example": "<publication-date | 2024-03-15>",
          "disposition": "maps",
          "to": "Meta[key=date]",
          "back": "date",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "publication-date",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "back": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "doi",
          "from": "doi",
          "frame": "meta",
          "example": "<doi | 10.1234/example.2024>",
          "disposition": "none",
          "message": "A DOI is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "doi",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "keywords-id",
          "from": "keywords[id]",
          "frame": "meta",
          "example": "<keywords #k1 | elephants, conservation>",
          "disposition": "degrades",
          "to": "Meta[key=keywords]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "keywords",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "keywords",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "back": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "keywords",
          "from": "keywords",
          "frame": "meta",
          "example": "<keywords | elephants, conservation, climate>",
          "disposition": "maps",
          "to": "Meta[key=keywords]",
          "back": "keywords",
          "round-trip": "maps",
          "note": "One item of the list for each keyword.",
          "selectors": {
            "from": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "back": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "lang",
          "from": "lang",
          "frame": "meta",
          "example": "<lang | fr-CA>",
          "disposition": "maps",
          "to": "Meta[key=lang]",
          "back": "lang",
          "round-trip": "maps",
          "selectors": {
            "from": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "lang",
                },
              ],
            },
            "back": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "license",
          "from": "license",
          "frame": "meta",
          "example": "<license href=\"https://creativecommons.org/licenses/by/4.0/\" | CC BY 4.0>",
          "disposition": "none",
          "message": "A licence is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "license",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "subject-scheme",
          "from": "subject[scheme]",
          "frame": "meta",
          "example": "<subject scheme=MSC | 92D25>",
          "disposition": "degrades",
          "to": "Meta[key=subject]",
          "message": "A subject's scheme is not written.",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "subject",
              "classes": [],
              "attrs": [
                {
                  "name": "scheme",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subject",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "subject",
          "from": "subject",
          "frame": "meta",
          "example": "<subject | Ecology of large mammals>",
          "disposition": "maps",
          "to": "Meta[key=subject]",
          "round-trip": "none",
          "note": "Pandoc's LaTeX writer gives it to the PDF's subject; no import row reads it back.",
          "selectors": {
            "from": {
              "name": "subject",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subject",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "version",
          "from": "version",
          "frame": "meta",
          "example": "<version | 1.0.0>",
          "disposition": "none",
          "message": "A version is not written: Pandoc's tree gives it no field.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "version",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "abstract-id",
          "from": "abstract[id]",
          "frame": "meta",
          "example": "<abstract #abs | This paper presents new evidence.>",
          "disposition": "degrades",
          "to": "Meta[key=abstract]",
          "message": "An element of the metadata keeps no id: Pandoc's metadata holds none.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "abstract-word-limit",
          "from": "abstract[word-limit]",
          "frame": "meta",
          "example": "<abstract word-limit=250 | This paper presents new evidence.>",
          "disposition": "degrades",
          "to": "Meta[key=abstract]",
          "message": "An abstract's word limit is not written.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "word-limit",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "abstract-type",
          "from": "abstract[type]",
          "frame": "meta",
          "example": "<abstract type=structured | Background and methods.>",
          "disposition": "degrades",
          "to": "Meta[key=abstract]",
          "message": "An abstract's type is not written.",
          "limit": "format",
          "back": "abstract",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "abstract",
          "from": "abstract",
          "frame": "meta",
          "example": "<abstract | This paper presents new evidence about elephants.>",
          "disposition": "maps",
          "to": "Meta[key=abstract]",
          "back": "abstract",
          "round-trip": "degrades",
          "note": "The import writes an abstract at the head of the body, not in `<meta>`.",
          "selectors": {
            "from": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "back": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "config",
          "from": "config",
          "example": "<config number-sections />\n\n<section | One>\n\nText of one.",
          "disposition": "none",
          "message": "A setting is not written: Pandoc's tree has none of Enscribe's settings.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "config",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section",
          "from": "section",
          "example": "<section | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "Header[level=1]",
          "back": "section",
          "round-trip": "maps",
          "note": "Its id is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section-unnumbered",
          "from": "section[numbered=false]",
          "example": "<section -numbered | Acknowledgments>\n\nThanks.",
          "disposition": "maps",
          "to": "Header[level=1].unnumbered",
          "back": "section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section-unlisted",
          "from": "section[listed=false]",
          "example": "<section -listed | Acknowledgments>\n\nThanks.",
          "disposition": "maps",
          "to": "Header[level=1].unlisted",
          "back": "section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section-type",
          "from": "section[sec-type]",
          "example": "<section sec-type=methods | Methods>\n\nText.",
          "disposition": "degrades",
          "to": "Header[level=1]",
          "message": "A section's type is not written.",
          "limit": "format",
          "back": "section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section-numbering",
          "from": "section[numbering-style]",
          "example": "<section numbering-style=roman | Introduction>\n\nText.",
          "disposition": "degrades",
          "to": "Header[level=1]",
          "message": "A section's numbering style is not written.",
          "limit": "format",
          "back": "section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section-title",
          "from": "section-title",
          "example": "<section | Introduction>\n\nThe paper begins here.",
          "disposition": "maps",
          "to": "Header",
          "back": "section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "section-subtitle",
          "from": "section-subtitle",
          "example": "<section | Methods>\n<section-subtitle | How we did it>\n\nText.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A section's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section",
          "from": "sub-section",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n\nSub-section content.",
          "disposition": "maps",
          "to": "Header[level=2]",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section-unnumbered",
          "from": "sub-section[numbered=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section -numbered | Aside>\n\nMore.",
          "disposition": "maps",
          "to": "Header[level=2].unnumbered",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section-unlisted",
          "from": "sub-section[listed=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section -listed | Aside>\n\nMore.",
          "disposition": "maps",
          "to": "Header[level=2].unlisted",
          "back": "sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section-type",
          "from": "sub-section[sec-type]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section sec-type=results | Counts>\n\nMore.",
          "disposition": "degrades",
          "to": "Header[level=2]",
          "message": "A section's type is not written.",
          "limit": "format",
          "back": "sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section-numbering",
          "from": "sub-section[numbering-style]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section numbering-style=alpha | Counts>\n\nMore.",
          "disposition": "degrades",
          "to": "Header[level=2]",
          "message": "A section's numbering style is not written.",
          "limit": "format",
          "back": "sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "back": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section-title",
          "from": "sub-section-title",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n\nSub-section content.",
          "disposition": "maps",
          "to": "Header",
          "back": "sub-section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-section-title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-section-subtitle",
          "from": "sub-section-subtitle",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Quantitative analysis>\n<sub-section-subtitle | By count>\n\nMore.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A section's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section",
          "from": "sub-sub-section",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header[level=3]",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section-unnumbered",
          "from": "sub-sub-section[numbered=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section -numbered | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header[level=3].unnumbered",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section-unlisted",
          "from": "sub-sub-section[listed=false]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section -listed | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header[level=3].unlisted",
          "back": "sub-sub-section",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section-type",
          "from": "sub-sub-section[sec-type]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section sec-type=results | Regression>\n\nDetail.",
          "disposition": "degrades",
          "to": "Header[level=3]",
          "message": "A section's type is not written.",
          "limit": "format",
          "back": "sub-sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "sec-type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section-numbering",
          "from": "sub-sub-section[numbering-style]",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section numbering-style=alpha | Regression>\n\nDetail.",
          "disposition": "degrades",
          "to": "Header[level=3]",
          "message": "A section's numbering style is not written.",
          "limit": "format",
          "back": "sub-sub-section",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbering-style",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "back": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section-title",
          "from": "sub-sub-section-title",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n\nDetail.",
          "disposition": "maps",
          "to": "Header",
          "back": "sub-sub-section-title",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "sub-sub-section-title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "sub-sub-section-subtitle",
          "from": "sub-sub-section-subtitle",
          "example": "<section | Methods>\n\nText.\n\n<sub-section | Analysis>\n\nMore.\n\n<sub-sub-section | Regression>\n<sub-sub-section-subtitle | Least squares>\n\nDetail.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A section's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "sub-sub-section-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "p",
          "from": "p",
          "example": "A simple paragraph.",
          "disposition": "maps",
          "to": "Para",
          "back": "p",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "p-type",
          "from": "p[type]",
          "example": "<p type=lede | A simple paragraph.>",
          "disposition": "degrades",
          "to": "Para",
          "message": "A paragraph's type is not written.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "p",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "blockquote",
          "from": "blockquote",
          "example": "<blockquote | A short quotation.>",
          "disposition": "maps",
          "to": "BlockQuote",
          "back": "blockquote",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "blockquote-cite",
          "from": "blockquote[cite]",
          "example": "<blockquote cite=https://example.com/source | A short quotation.>",
          "disposition": "degrades",
          "to": "BlockQuote",
          "message": "A quotation's source address is not written.",
          "limit": "format",
          "back": "blockquote",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [
                {
                  "name": "cite",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "blockquote-type",
          "from": "blockquote[type]",
          "example": "<blockquote type=epigraph | Not all those who wander are lost.>",
          "disposition": "degrades",
          "to": "BlockQuote",
          "message": "A quotation's type is not written.",
          "limit": "format",
          "back": "blockquote",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "blockquote",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "quote",
          "from": "quote",
          "example": "<quote | A short quotation.>",
          "disposition": "maps",
          "to": "BlockQuote",
          "back": "blockquote",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "quote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "list",
          "from": "list",
          "example": "<list>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "maps",
          "to": "BulletList",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "list-ordered",
          "from": "list[ordered=true]",
          "example": "3. alpha\n4. bravo",
          "disposition": "maps",
          "to": "OrderedList[start][style]",
          "back": "list",
          "round-trip": "maps",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "note": "Its start and its number style are kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
            "to": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "start",
                  "op": "present",
                },
                {
                  "name": "style",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "list-task",
          "from": "list",
          "variant": "a task list",
          "example": "- [ ] alpha open\n- [x] bravo done",
          "disposition": "maps",
          "to": "BulletList",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "note": "Each item's box is written as ☐ or ☒ at its head, as Pandoc's readers give a task list; it comes back as those characters.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "list-marker",
          "from": "list",
          "variant": "a bullet list with a `marker=`",
          "example": "<list marker=square>\n<li> alpha\n<li> bravo\n</list>",
          "disposition": "degrades",
          "to": "BulletList",
          "message": "A bullet list's marker is not written: Pandoc's tree has one bullet.",
          "limit": "format",
          "back": "list",
          "round-trip": "degrades",
          "vocabulary": "#484: `<list>` and `<li>` get a vocabulary page",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "dl",
          "from": "dl",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dl",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "dt",
          "from": "dt",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dt",
          "round-trip": "maps",
          "note": "A term of its list.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dt",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dt",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "dd",
          "from": "dd",
          "example": "<dl>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</dl>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dd",
          "round-trip": "maps",
          "note": "A definition of its list.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dd",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "glossary",
          "from": "glossary",
          "example": "<glossary>\n<glossary-entry #term:enscribe>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</glossary-entry>\n</glossary>",
          "disposition": "degrades",
          "to": "Div.glossary",
          "message": "Pandoc's tree has no glossary: it is written as a block marked `glossary`, holding its terms and their definitions.",
          "limit": "format",
          "back": "dl",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "glossary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "glossary",
              ],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "glossary-entry",
          "from": "glossary-entry",
          "example": "<glossary>\n<glossary-entry #term:enscribe>\n<dt | enscribe>\n<dd | An academic publishing system.>\n</glossary-entry>\n</glossary>",
          "disposition": "maps",
          "to": "DefinitionList",
          "back": "dl",
          "round-trip": "degrades",
          "note": "A term and its definition, its id kept as an anchor round them; a definition list comes back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "glossary-entry",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "hr",
          "from": "hr",
          "example": "Alpha.\n\n<hr />\n\nBravo.",
          "disposition": "maps",
          "to": "HorizontalRule",
          "back": "hr",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "HorizontalRule",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "hr-type",
          "from": "hr[type=scene-break]",
          "example": "Alpha.\n\n<hr type=scene-break />\n\nBravo.",
          "disposition": "degrades",
          "to": "HorizontalRule",
          "message": "A break's type is not written.",
          "limit": "format",
          "back": "hr",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "hr",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "scene-break",
                },
              ],
            },
            "to": {
              "name": "HorizontalRule",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "br",
          "from": "br",
          "example": "Line one  \nline two.",
          "disposition": "maps",
          "to": "LineBreak",
          "round-trip": "none",
          "vocabulary": "#481: a hard break has no vocabulary file; `<br />` becomes one",
          "note": "The importer joins the two lines (`line-break`).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "br",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "LineBreak",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "comment",
          "from": "comment",
          "example": "Alpha.\n\n<!-- a comment -->\n\nBravo.",
          "disposition": "maps",
          "to": "RawBlock[format=html]",
          "back": "comment",
          "round-trip": "maps",
          "vocabulary": "not an element: an HTML comment, kept in the source and hidden on render",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "back": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "comment-inline",
          "from": "comment",
          "variant": "inside a line",
          "example": "Alpha <!-- a comment --> bravo.",
          "disposition": "maps",
          "to": "RawInline[format=html]",
          "back": "comment",
          "round-trip": "maps",
          "vocabulary": "not an element: an HTML comment, kept in the source and hidden on render",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "back": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "details",
          "from": "details",
          "example": "<details>\n<summary | More background>\nAdditional context for the curious reader.\n</details>",
          "disposition": "degrades",
          "to": "Div.details",
          "message": "Pandoc's tree has no disclosure: it is written as a block marked `details`, always open.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "details",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "details",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "summary",
          "from": "summary",
          "example": "<details>\n<summary | More background>\nAdditional context for the curious reader.\n</details>",
          "disposition": "degrades",
          "to": "Para",
          "message": "A disclosure's summary is written as a paragraph.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "summary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note",
          "from": "note",
          "example": "Some text<note | A substantive note about the text.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note-margin",
          "from": "note[position=margin]",
          "example": "A definition<note position=margin | A margin note.> and more.",
          "disposition": "degrades",
          "to": "Note",
          "message": "A margin note is written as a footnote.",
          "limit": "format",
          "back": "note",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note-margin-placement",
          "from": "note[placement=margin]",
          "example": "A definition<note placement=margin | A margin note.> and more.",
          "disposition": "degrades",
          "to": "Note",
          "message": "A margin note is written as a footnote.",
          "limit": "format",
          "back": "note",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "placement",
                  "op": "=",
                  "value": "margin",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note-end",
          "from": "note[placement=end]",
          "example": "A claim<note placement=end | An endnote.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note",
          "round-trip": "maps",
          "note": "Pandoc's tree has one kind of note, and each writer places it; `placement` does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "placement",
                  "op": "=",
                  "value": "end",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note-end-position",
          "from": "note[position=end]",
          "example": "A claim<note position=end | An endnote.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note",
          "round-trip": "maps",
          "note": "Pandoc's tree has one kind of note, and each writer places it; `position` does not come back.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "position",
                  "op": "=",
                  "value": "end",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note-type",
          "from": "note[type]",
          "example": "A claim<note type=editorial | An editor's note.> and more.",
          "disposition": "degrades",
          "to": "Note",
          "message": "A note's type is not written.",
          "limit": "format",
          "back": "note",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note-list",
          "from": "note-list",
          "example": "Some text<note | A substantive note about the text.> and more.",
          "disposition": "maps",
          "to": "Note",
          "back": "note-list",
          "round-trip": "maps",
          "note": "Each writer collects the notes.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "note-list",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "note-list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "endnotes",
          "from": "endnotes",
          "example": "Some text<note | A note.> and more.\n\n<endnotes />\n\nAfter the notes.",
          "disposition": "none",
          "message": "The place of the notes is not written: each format places them itself.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "endnotes",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "aside",
          "from": "aside",
          "example": "<aside | A side note about the elephant.>",
          "disposition": "degrades",
          "to": "Div.aside",
          "message": "Pandoc's tree has no aside: it is written as a block marked `aside`, with its id; its frame, its border and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "aside",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "aside-type",
          "from": "aside[type]",
          "example": "<aside type=note | Remember this.>",
          "disposition": "maps",
          "to": "Div.aside[type]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `type` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "aside",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "aside",
              ],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "frame",
          "from": "frame",
          "example": "<frame | A short callout.>",
          "disposition": "degrades",
          "to": "Div.frame",
          "message": "Pandoc's tree has no frame: it is written as a block marked `frame`, with its id; its frame, its border and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "frame",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "frame",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "frame-type",
          "from": "frame[type]",
          "example": "<frame type=note | Make sure to read this carefully.>",
          "disposition": "maps",
          "to": "Div.frame[type]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `type` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "frame",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "frame",
              ],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "minipage",
          "from": "minipage",
          "example": "<minipage | Two panels side by side.>",
          "disposition": "degrades",
          "to": "Div.minipage",
          "message": "Pandoc's tree has no minipage: it is written as a block marked `minipage`, with its id; its frame, its border and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "minipage",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "minipage",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "theorem",
          "from": "theorem",
          "example": "<theorem | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.theorem",
          "message": "Pandoc's tree has no theorem: it is written as a block marked `theorem`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "theorem",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "theorem-name",
          "from": "theorem[name]",
          "example": "<theorem name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.theorem[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "theorem",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "theorem",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "lemma",
          "from": "lemma",
          "example": "<lemma | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.lemma",
          "message": "Pandoc's tree has no lemma: it is written as a block marked `lemma`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lemma",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "lemma",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "lemma-name",
          "from": "lemma[name]",
          "example": "<lemma name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.lemma[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "lemma",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "lemma",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "corollary",
          "from": "corollary",
          "example": "<corollary | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.corollary",
          "message": "Pandoc's tree has no corollary: it is written as a block marked `corollary`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "corollary",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "corollary",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "corollary-name",
          "from": "corollary[name]",
          "example": "<corollary name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.corollary[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "corollary",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "corollary",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "proposition",
          "from": "proposition",
          "example": "<proposition | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.proposition",
          "message": "Pandoc's tree has no proposition: it is written as a block marked `proposition`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proposition",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proposition",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "proposition-name",
          "from": "proposition[name]",
          "example": "<proposition name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.proposition[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proposition",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proposition",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "definition",
          "from": "definition",
          "example": "<definition | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.definition",
          "message": "Pandoc's tree has no definition: it is written as a block marked `definition`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "definition",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "definition",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "definition-name",
          "from": "definition[name]",
          "example": "<definition name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.definition[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "definition",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "definition",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "example",
          "from": "example",
          "example": "<example | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.example",
          "message": "Pandoc's tree has no example: it is written as a block marked `example`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "example",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "example",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "example-name",
          "from": "example[name]",
          "example": "<example name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.example[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "example",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "example",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "remark",
          "from": "remark",
          "example": "<remark | The sum of two even integers is even.>",
          "disposition": "degrades",
          "to": "Div.remark",
          "message": "Pandoc's tree has no remark: it is written as a block marked `remark`, with its id; its label and its number are not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "remark",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "remark",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "remark-name",
          "from": "remark[name]",
          "example": "<remark name=\"Parity\" | The sum of two even integers is even.>",
          "disposition": "maps",
          "to": "Div.remark[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "remark",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "remark",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "proof",
          "from": "proof",
          "example": "<theorem | The sum of two even integers is even.>\n\n<proof>\nLet a and b be even. Then a + b is even.\n</proof>",
          "disposition": "degrades",
          "to": "Div.proof",
          "message": "Pandoc's tree has no proof: it is written as a block marked `proof`, with its id; its label is not written.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proof",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proof",
              ],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "proof-name",
          "from": "proof[name]",
          "example": "<proof name=\"of parity\">\nLet a and b be even.\n</proof>",
          "disposition": "maps",
          "to": "Div.proof[name]",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its `name` is kept as an attribute of the block, which Pandoc's Markdown writer writes and its LaTeX writer does not.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "proof",
              "classes": [],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Div",
              "classes": [
                "proof",
              ],
              "attrs": [
                {
                  "name": "name",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "inline-math",
          "from": "inline-math",
          "example": "The identity <$ a^2 + b^2 = c^2 $> holds.",
          "disposition": "maps",
          "to": "Math[type=InlineMath]",
          "back": "inline-math",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "InlineMath",
                },
              ],
            },
            "back": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "display-math",
          "from": "display-math",
          "example": "Alpha.\n\n<$$ -numbered | \\sum_{i=1}^{n} x_i = X $$>\n\nBravo.",
          "disposition": "maps",
          "to": "Math[type=DisplayMath]",
          "back": "display-math",
          "round-trip": "degrades",
          "note": "Pandoc's tree holds no number for an equation, nor that it has none: an import numbers it as Enscribe numbers display math.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "display-math-numbered",
          "from": "display-math",
          "variant": "numbered by the render",
          "example": "Alpha.\n\n<$$ \\sum_{i=1}^{n} x_i = X $$>\n\nBravo.",
          "disposition": "degrades",
          "to": "Math[type=DisplayMath]",
          "message": "An equation's number is not written: Pandoc's tree has no numbered equation.",
          "limit": "format",
          "back": "display-math",
          "round-trip": "maps",
          "note": "The import numbers the equation again, as the render does: the round trip gives the same document.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "display-math-environment",
          "from": "display-math[environment]",
          "example": "<$$ align |\nx^2 + y^2 &= z^2 \\\\\na + b &= c\n$$>",
          "disposition": "degrades",
          "to": "Math[type=DisplayMath]",
          "message": "An equation's environment is not written: Pandoc's display math holds one equation, without its environment.",
          "limit": "format",
          "back": "display-math",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "math",
          "from": "math",
          "example": "Alpha.\n\n<math -numbered>\na = b\n</math>\n\nBravo.",
          "disposition": "maps",
          "to": "Math[type=DisplayMath]",
          "back": "display-math",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "back": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ref",
          "from": "ref",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref @sec:intro>.",
          "disposition": "degrades",
          "to": "Link[target]",
          "message": "A cross-reference is written as a link holding the words Enscribe prints for it; the format does not keep it up to date.",
          "limit": "format",
          "back": "a",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ref-type",
          "from": "ref[type]",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref type=see @sec:intro>.",
          "disposition": "degrades",
          "to": "Link[target]",
          "message": "The `type` of a reference is not written.",
          "limit": "format",
          "back": "a",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "Link",
              "classes": [],
              "attrs": [
                {
                  "name": "target",
                  "op": "present",
                },
              ],
            },
            "back": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ref-unlinked",
          "from": "ref[link=false]",
          "example": "<section #sec:intro | Introduction>\n\nText.\n\n<section | Next>\n\nAs said in <ref @sec:intro -link>.",
          "disposition": "maps",
          "to": "Span",
          "back": "text",
          "round-trip": "degrades",
          "note": "Its words, with no link, as the page shows them.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [
                {
                  "name": "link",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
            "to": {
              "name": "Span",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ref-unresolved",
          "from": "ref",
          "variant": "to an id that does not exist",
          "example": "See <ref @eqn:missing> for details.",
          "disposition": "degrades",
          "to": "Emph",
          "message": "A cross-reference to an id that does not exist is written as the mark the page shows, in italics.",
          "limit": "format",
          "back": "i",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "cite",
          "from": "cite",
          "example": "Supported by data <cite @goodall2024>.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Cite",
          "back": "cite",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "bibliography",
          "from": "bibliography",
          "example": "Supported by data <cite @goodall2024>.\n\n<bibliography />\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Div[id=refs]",
          "back": "bibliography",
          "round-trip": "maps",
          "note": "Pandoc places the list of references in the block whose id is `refs`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Div",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "=",
                  "value": "refs",
                },
              ],
            },
            "back": {
              "name": "bibliography",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "bib-entry",
          "from": "bib-entry",
          "example": "Supported by data <cite @goodall2024>.\n\n<bibliography />\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Meta[key=bibliography]",
          "back": "library",
          "round-trip": "degrades",
          "note": "An entry is in the library the metadata names; the list of references is printed from it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "bib-entry",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "bibliography",
                },
              ],
            },
            "back": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "data",
          "from": "data",
          "example": "Alpha bravo.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Meta",
          "back": "data",
          "round-trip": "maps",
          "note": "What the store holds is metadata.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "data",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "data",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "library",
          "from": "library",
          "example": "Alpha bravo.\n\n<data>\n<library format=bibtex>\n@article{goodall2024,\n  author = {Goodall, Jane},\n  title = {Chimpanzees},\n  journal = {Primates},\n  year = {2024}\n}\n</library>\n</data>",
          "disposition": "maps",
          "to": "Meta[key=bibliography]",
          "back": "library",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "bibliography",
                },
              ],
            },
            "back": {
              "name": "library",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "dataset",
          "from": "dataset",
          "example": "<data>\n<dataset #sales csv>\nquarter,revenue\nQ1,100\nQ2,120\n</dataset>\n</data>\n\nAlpha bravo.",
          "disposition": "none",
          "message": "A dataset is not written: Pandoc's tree has no data store.",
          "limit": "format",
          "round-trip": "none",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "dataset",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "fig",
          "from": "fig",
          "example": "<fig src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "Figure",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "figure",
          "from": "figure",
          "example": "<figure src=elephant.png | An adult African elephant.>",
          "disposition": "maps",
          "to": "Figure",
          "back": "fig",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "caption",
          "from": "caption",
          "example": "<aside caption=\"A boxed remark\" | The body of the box.>",
          "disposition": "degrades",
          "to": "text",
          "message": "A box's caption is written as a paragraph; a figure's or a table's is its own.",
          "limit": "format",
          "back": "text",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "caption",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table",
          "from": "table",
          "example": "<table #tbl:prices csv caption=\"Prices\">\nname,price\nfoo,1\nbar,2\n</table>",
          "disposition": "maps",
          "to": "Table",
          "back": "table",
          "round-trip": "maps",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "svg",
          "from": "svg",
          "example": "<svg #fig:circle viewBox=\"0 0 100 100\" caption=\"A simple circle\" |\n  <circle cx=\"50\" cy=\"50\" r=\"40\" />\n>",
          "disposition": "maps",
          "to": "RawBlock[format=html]",
          "round-trip": "none",
          "note": "Raw HTML: a writer of another format leaves it out (the format's own table says so).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "svg",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "diagram",
          "from": "diagram",
          "example": "<diagram mermaid>\ngraph LR\n  A[Start] --> B{Decision}\n</diagram>",
          "disposition": "degrades",
          "to": "CodeBlock",
          "message": "A diagram is written as its source, in a code block marked with its engine; its caption is not written.",
          "limit": "format",
          "back": "code-block",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "diagram",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "diagram-src",
          "from": "diagram[src]",
          "example": "<diagram mermaid src=probe.mmd />",
          "disposition": "degrades",
          "to": "CodeBlock",
          "message": "A diagram is written as its source, in a code block marked with its engine; its caption is not written.",
          "limit": "format",
          "back": "code-block",
          "round-trip": "degrades",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "diagram",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
            "to": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book",
          "from": "book",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "book",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "book",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-title",
          "from": "book-title",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Meta[key=title]",
          "back": "title",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "back": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-subtitle",
          "from": "book-subtitle",
          "frame": "whole",
          "example": "<meta type=book>\n<title | Probe Book>\n<subtitle | A Second Line>\n</meta>\n\n<chapter | Origins>\n\nContent.",
          "disposition": "maps",
          "to": "Meta[key=subtitle]",
          "back": "subtitle",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "back": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-front",
          "from": "book-front",
          "frame": "book",
          "example": "<preface | Preface>\n\nBefore the book.\n\n<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-front",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-body",
          "from": "book-body",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-body",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-back",
          "from": "book-back",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.\n\n<appendix | Notation>\n\nAfter the book.",
          "disposition": "maps",
          "to": "Pandoc",
          "back": "article-body",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-back",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "article-body",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-part",
          "from": "book-part",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Header[level=1]",
          "back": "section",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-part",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "back": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-part-title",
          "from": "book-part-title",
          "frame": "book",
          "example": "<chapter | Origins>\n\nContent of the chapter.",
          "disposition": "maps",
          "to": "Header",
          "back": "section-title",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-part-title",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "section-title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "book-part-subtitle",
          "from": "book-part-subtitle",
          "frame": "book",
          "example": "<chapter | Origins>\n<book-part-subtitle | Where it began>\n\nContent of the chapter.",
          "disposition": "degrades",
          "to": "Para",
          "message": "A chapter's subtitle is written as a paragraph under its heading.",
          "limit": "format",
          "back": "p",
          "round-trip": "degrades",
          "selectors": {
            "from": {
              "name": "book-part-subtitle",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "back": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "nav",
          "from": "nav",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n</nav>",
          "disposition": "none",
          "message": "A website's navigation is not written.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "nav",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "nav-group",
          "from": "nav-group",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<nav-group title=\"Start\">\n<item | Welcome>\nWelcome text.\n</nav-group>\n</nav>",
          "disposition": "none",
          "message": "A website's navigation is not written.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "nav-group",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "item",
          "from": "item",
          "frame": "whole",
          "example": "<meta type=website>\n<title | Probe Site>\n</meta>\n\n<nav>\n<item | Welcome>\nWelcome text.\n</nav>",
          "disposition": "none",
          "message": "A website's navigation is not written.",
          "report": "summary",
          "limit": "format",
          "round-trip": "none",
          "selectors": {
            "from": {
              "name": "item",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
      ],
      "import": [
        {
          "id": "meta",
          "from": "Meta",
          "frame": "meta",
          "example": "custom-setting: A value",
          "disposition": "none",
          "message": "A metadata field with no row of its own is not imported.",
          "report": "summary",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-title",
          "from": "Meta[key=title]",
          "frame": "meta",
          "example": "title: A Probe Title",
          "disposition": "maps",
          "to": "title",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-title-blocks",
          "from": "Meta[key=title]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "title: |\n  First paragraph of the probe title\n\n  Second paragraph of the probe title",
          "disposition": "degrades",
          "to": "title",
          "message": "A title given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "title",
                },
              ],
            },
            "to": {
              "name": "title",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-subtitle",
          "from": "Meta[key=subtitle]",
          "frame": "meta",
          "example": "title: A Probe Title\nsubtitle: A Second Line",
          "disposition": "maps",
          "to": "subtitle",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-subtitle-blocks",
          "from": "Meta[key=subtitle]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "title: A Probe Title\nsubtitle: |\n  First line of the probe subtitle\n\n  Second line of the probe subtitle",
          "disposition": "degrades",
          "to": "subtitle",
          "message": "A subtitle given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "subtitle",
                },
              ],
            },
            "to": {
              "name": "subtitle",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-author",
          "from": "Meta[key=author]",
          "frame": "meta",
          "example": "author:\n  - Ada Probe\n  - Bea Probe",
          "disposition": "maps",
          "to": "author",
          "note": "One `<author>` for each name in the list.",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-author-blocks",
          "from": "Meta[key=author]",
          "variant": "given as several paragraphs, or as a block that is not a paragraph",
          "frame": "meta",
          "example": "author:\n  - |\n    Ada Probe\n\n    of the probe laboratory",
          "disposition": "degrades",
          "to": "author",
          "message": "An author's name given as several paragraphs or other blocks is imported as one line; its paragraphs join, and its other blocks give their words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-author-map",
          "from": "Meta[key=author]",
          "variant": "an author given as a map of fields",
          "frame": "meta",
          "example": "author:\n  - name: Ada Probe\n    email: ada@example.org",
          "disposition": "degrades",
          "to": "author",
          "message": "An author given as a map of fields is imported by its name alone; Pandoc's tree gives its other fields no meaning.",
          "limit": "format",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "author",
                },
              ],
            },
            "to": {
              "name": "author",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-date",
          "from": "Meta[key=date]",
          "frame": "meta",
          "example": "date: 2024-03-15",
          "disposition": "maps",
          "to": "date",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-date-blocks",
          "from": "Meta[key=date]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "date: |\n  - the first probe day\n  - the second probe day",
          "disposition": "degrades",
          "to": "date",
          "message": "A date given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "date",
                },
              ],
            },
            "to": {
              "name": "date",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-abstract",
          "from": "Meta[key=abstract]",
          "frame": "meta",
          "example": "abstract: A short abstract of the probe.",
          "disposition": "maps",
          "to": "abstract",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "abstract",
                },
              ],
            },
            "to": {
              "name": "abstract",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-keywords",
          "from": "Meta[key=keywords]",
          "frame": "meta",
          "example": "keywords:\n  - elephants\n  - savanna",
          "disposition": "maps",
          "to": "keywords",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "to": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-keywords-blocks",
          "from": "Meta[key=keywords]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "keywords:\n  - elephants\n  - |\n    savanna\n\n    grassland",
          "disposition": "degrades",
          "to": "keywords",
          "message": "A keyword given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "keywords",
                },
              ],
            },
            "to": {
              "name": "keywords",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-lang",
          "from": "Meta[key=lang]",
          "frame": "meta",
          "example": "lang: fr-CA",
          "disposition": "maps",
          "to": "lang",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "lang",
                },
              ],
            },
            "to": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-lang-blocks",
          "from": "Meta[key=lang]",
          "variant": "given as several paragraphs, as a block that is not a paragraph, or as a map of fields",
          "frame": "meta",
          "example": "lang: |\n  fr-CA\n\n  en-CA",
          "disposition": "degrades",
          "to": "lang",
          "message": "A language given as several paragraphs, other blocks or a map of fields is imported as one line of its words.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "lang",
                },
              ],
            },
            "to": {
              "name": "lang",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-bibliography",
          "from": "Meta[key=bibliography]",
          "frame": "meta",
          "example": "bibliography: probe.bib",
          "disposition": "maps",
          "to": "library[src]",
          "note": "The library names the file; its entries are not copied into the document. One `<library>` for each file named.",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "bibliography",
                },
              ],
            },
            "to": {
              "name": "library",
              "classes": [],
              "attrs": [
                {
                  "name": "src",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-csl",
          "from": "Meta[key=csl]",
          "frame": "meta",
          "example": "csl: probe.csl",
          "disposition": "none",
          "message": "A citation style given as a CSL file is not imported; Enscribe's `citation-style` takes a style's name.",
          "report": "summary",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "csl",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "meta-nocite",
          "from": "Meta[key=nocite]",
          "frame": "meta",
          "example": "nocite: \"@probe2024\"",
          "disposition": "none",
          "message": "`nocite` is not imported: Enscribe has no way to list a work that is not cited.",
          "report": "summary",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "nocite",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "para",
          "from": "Para",
          "example": "A plain paragraph of the probe.",
          "disposition": "maps",
          "to": "p",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Para",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "plain",
          "from": "Plain",
          "example": "- A tight item.",
          "disposition": "maps",
          "to": "p",
          "note": "A block with no paragraph of its own, as in a tight list item or a table cell.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Plain",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "line-block",
          "from": "LineBlock",
          "example": "| First line of the block\n| Second line of the block",
          "disposition": "degrades",
          "to": "p",
          "message": "A line block's line breaks are not kept; its lines join into one paragraph.",
          "limit": "language",
          "note": "`<br />` is ruled and not built (#481); this row becomes `maps` with it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "LineBlock",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-block",
          "from": "CodeBlock",
          "example": "```{#probe-code .python}\nprobe = 1\n```",
          "disposition": "maps",
          "to": "code-block[id]",
          "note": "Its first class is its language.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-block-attributes",
          "from": "CodeBlock",
          "variant": "with a key-value attribute that no row it meets keeps",
          "example": "```{.python .numberLines key=\"value\"}\nprobe = 1\n```",
          "disposition": "degrades",
          "to": "code-block",
          "message": "A code block's key-value attributes are not kept; its classes are.",
          "limit": "language",
          "note": "A row of a table that extends this one may keep one: the Quarto table's `cell` keeps a cell's `options`. An attribute of another format whose name an Enscribe attribute has (`src`, which reads a stored dataset) is not that attribute, and is not kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "CodeBlock",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-block",
          "from": "RawBlock",
          "example": "```{=html}\n<div class=\"probe\">Raw words</div>\n```",
          "disposition": "none",
          "message": "Raw content written for one output format is not imported; a marker stands in its place.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-block-comment",
          "from": "RawBlock[format=html]",
          "variant": "holding only an HTML comment",
          "example": "<!-- A comment in the probe. -->",
          "disposition": "maps",
          "to": "comment",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "to": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-block-math-latex",
          "from": "RawBlock[format=latex]",
          "variant": "holding one LaTeX math environment",
          "example": "```{=latex}\n\\begin{align}\nq &= r\n\\end{align}\n```",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "The environment is the display's leading word (`equation`, Enscribe's default, is not written). Decided together with `raw-block-appendix-latex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-block-appendix-latex",
          "from": "RawBlock[format=latex]",
          "variant": "holding only `\\appendix`, in the flow of the document",
          "example": "```{=latex}\n\\appendix\n```\n\n# Notation\n\nAppendix text.",
          "disposition": "maps",
          "to": "book-part[type=appendix]",
          "note": "The command written in a `{=latex}` block. It stands nowhere; each first-level heading after it is an appendix (`header-appendix`). Inside a block quote, a list or a note, it is raw content (`raw-block`). Decided together with `raw-block-math-latex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-block-math-tex",
          "from": "RawBlock[format=tex]",
          "variant": "holding one LaTeX math environment",
          "example": "```{=tex}\n\\begin{gather}\nq = r\n\\end{gather}\n```",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "Decided together with `raw-block-appendix-tex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-block-appendix-tex",
          "from": "RawBlock[format=tex]",
          "variant": "holding only `\\appendix`, in the flow of the document",
          "example": "\\appendix\n\n# Notation\n\nAppendix text.",
          "disposition": "maps",
          "to": "book-part[type=appendix]",
          "note": "The command written on a line of its own, or in a `{=tex}` block. It stands nowhere; each first-level heading after it is an appendix (`header-appendix`). Inside a block quote, a list or a note, it is raw content (`raw-block`). Decided together with `raw-block-math-tex`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawBlock",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "block-quote",
          "from": "BlockQuote",
          "example": "> A quoted line of the probe.",
          "disposition": "maps",
          "to": "blockquote",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "BlockQuote",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "blockquote",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "bullet-list",
          "from": "BulletList",
          "example": "- one\n- two",
          "disposition": "maps",
          "to": "list",
          "note": "An item that holds more than one block keeps its paragraphs.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "bullet-list-loose",
          "from": "BulletList",
          "variant": "loose, with blank lines between its items",
          "example": "- one\n\n- two",
          "disposition": "degrades",
          "to": "list",
          "message": "The space between a list's items is not kept.",
          "limit": "language",
          "note": "A flag on `<list>` for it is ruled and not built (#484).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "BulletList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ordered-list",
          "from": "OrderedList",
          "example": "3. three\n4. four",
          "disposition": "maps",
          "to": "list[ordered=true][start]",
          "note": "Its start number is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
                {
                  "name": "start",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ordered-list-style",
          "from": "OrderedList",
          "variant": "numbered with letters or Roman numerals",
          "example": "a. one\nb. two",
          "disposition": "maps",
          "to": "list[ordered=true][marker]",
          "note": "The number style is written `marker=` (`lower-alpha`, `upper-roman`, …).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
                {
                  "name": "marker",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ordered-list-one-paren",
          "from": "OrderedList[delim=OneParen]",
          "example": "1) one\n2) two",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "A list's number delimiter, `1)`, is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "delim",
                  "op": "=",
                  "value": "OneParen",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ordered-list-two-parens",
          "from": "OrderedList[delim=TwoParens]",
          "example": "(1) one\n(2) two",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "A list's number delimiter, `(1)`, is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "delim",
                  "op": "=",
                  "value": "TwoParens",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ordered-list-example",
          "from": "OrderedList[style=Example]",
          "example": "(@) First example.\n(@) Second example.",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "An example list's numbering across the document is not kept; the list counts from its own start.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "Example",
                },
              ],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "ordered-list-loose",
          "from": "OrderedList",
          "variant": "loose, with blank lines between its items",
          "example": "1. one\n\n2. two",
          "disposition": "degrades",
          "to": "list[ordered=true]",
          "message": "The space between a list's items is not kept.",
          "limit": "language",
          "note": "A flag on `<list>` for it is ruled and not built (#484).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "OrderedList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "list",
              "classes": [],
              "attrs": [
                {
                  "name": "ordered",
                  "op": "=",
                  "value": "true",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "definition-list",
          "from": "DefinitionList",
          "example": "Probe term\n:   The probe's definition.",
          "disposition": "maps",
          "to": "dl",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "definition-list-loose",
          "from": "DefinitionList",
          "variant": "loose, its definitions paragraphs",
          "example": "Probe term\n\n:   The probe's definition.",
          "disposition": "degrades",
          "to": "dl",
          "message": "The space between a definition list's items is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "DefinitionList",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "dl",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header",
          "from": "Header",
          "example": "# A Probe Heading",
          "disposition": "maps",
          "to": "section[id]",
          "note": "A heading of the first level. Its id is the section's (Pandoc's Markdown reader gives every heading one).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-2",
          "from": "Header[level=2]",
          "example": "## A Probe Heading",
          "disposition": "maps",
          "to": "sub-section",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "2",
                },
              ],
            },
            "to": {
              "name": "sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-3",
          "from": "Header[level=3]",
          "example": "### A Probe Heading",
          "disposition": "maps",
          "to": "sub-sub-section",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "3",
                },
              ],
            },
            "to": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-deep",
          "from": "Header[level>=4]",
          "example": "#### A Probe Heading",
          "disposition": "degrades",
          "to": "sub-sub-section",
          "message": "A heading below the third level is imported as a third-level section.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": ">=",
                  "value": "4",
                },
              ],
            },
            "to": {
              "name": "sub-sub-section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-nested",
          "from": "Header",
          "variant": "inside a block quote, a list item, a definition, a note or an abstract",
          "example": "> ## A Probe Heading",
          "disposition": "degrades",
          "to": "p",
          "message": "A heading inside a block quote, a list, a note or an abstract is imported as a paragraph; an imported document has sections only in the flow of the document.",
          "note": "A heading in a table's cell is the table's to take in (`table-cell-blocks`). An abstract may hold sections, but sections an importer builds in one are folded into a paragraph when the page is rendered (#635). After `\\appendix` too, a heading inside a block quote, a list, a note or an abstract is a paragraph (decided together with `header-appendix`).",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "p",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-appendix",
          "from": "Header[level=1]",
          "variant": "after `\\appendix`, in the flow of the document",
          "example": "\\appendix\n\n# Notation\n\nAppendix text.",
          "disposition": "maps",
          "to": "book-part[type=appendix]",
          "note": "An `<appendix>`, with the heading's id; what follows it, its sub-sections included, is the appendix's, up to the next first-level heading. Decided together with `header-nested`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [
                {
                  "name": "level",
                  "op": "=",
                  "value": "1",
                },
              ],
            },
            "to": {
              "name": "book-part",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "appendix",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-unnumbered",
          "from": "Header.unnumbered",
          "example": "# A Probe Heading {.unnumbered}",
          "disposition": "maps",
          "to": "section[numbered=false]",
          "note": "At any level, its element is the level's.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [
                "unnumbered",
              ],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-unlisted",
          "from": "Header.unlisted",
          "example": "# A Probe Heading {.unlisted}",
          "disposition": "maps",
          "to": "section[listed=false]",
          "note": "At any level, its element is the level's.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [
                "unlisted",
              ],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [
                {
                  "name": "listed",
                  "op": "=",
                  "value": "false",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "header-attributes",
          "from": "Header",
          "variant": "with classes other than `unnumbered` and `unlisted`, or key-value attributes",
          "example": "# A Probe Heading {.probe-class key=\"value\"}",
          "disposition": "degrades",
          "to": "section",
          "message": "A heading's classes and key-value attributes are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Header",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "section",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "horizontal-rule",
          "from": "HorizontalRule",
          "example": "* * *",
          "disposition": "maps",
          "to": "hr",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "HorizontalRule",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "hr",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table",
          "from": "Table",
          "example": "| Name | Count |\n|------|-------|\n| *em* | 2     |\n\n: A probe table",
          "disposition": "maps",
          "to": "table[parse-columns][caption]",
          "note": "Its caption and its header row are kept; a cell's markup is kept, and the columns that hold markup are named in `parse-columns`.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [
                {
                  "name": "parse-columns",
                  "op": "present",
                },
                {
                  "name": "caption",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-spans",
          "from": "Table",
          "variant": "with a cell spanning rows or columns, more than one head row, or markup in a head cell",
          "example": "+-------+-------+\n| Wide heading  |\n+=======+=======+\n| one   | two   |\n+-------+-------+",
          "disposition": "maps",
          "to": "table",
          "note": "Written as a table of HTML rows, which keep the spans and the head rows, and read the markup of every cell (a CSV table reads its head row as words).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-cell-blocks",
          "from": "Table",
          "variant": "of more than one cell, a cell of which holds anything but one paragraph (a second block, or a block that is not a paragraph)",
          "example": "+-----------+-------------+\n| Name      | Items       |\n+===========+=============+\n| probe     | - one       |\n|           | - two       |\n+-----------+-------------+",
          "disposition": "degrades",
          "to": "table",
          "message": "A table cell's blocks beyond one paragraph (a list, a heading, a second paragraph, a table) are imported as their words; raw content written for another format has none, and is not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-layout",
          "from": "Table",
          "variant": "of one cell, whose content is not a single paragraph of text",
          "frame": "html",
          "example": "<table><tr><td><p>Table 1. A probe caption</p><table><tr><th>A</th></tr><tr><td>1</td></tr></table></td></tr></table>",
          "disposition": "degrades",
          "to": "text",
          "message": "A table of one cell holding blocks is a layout; its blocks are imported as they stand, without the table.",
          "limit": "language",
          "note": "A table of one cell holding a single paragraph of text stays a table.",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-caption-markup",
          "from": "Table",
          "variant": "with markup in its caption",
          "example": "| A | B |\n|---|---|\n| 1 | 2 |\n\n: A *probe* caption",
          "disposition": "degrades",
          "to": "table",
          "message": "The markup in a table's caption is not kept, nor raw content written for another format; its words are.",
          "limit": "language",
          "note": "#515.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-alignment",
          "from": "Table",
          "variant": "with aligned columns or cells",
          "example": "| A | B |\n|--:|:-:|\n| 1 | 2 |",
          "disposition": "degrades",
          "to": "table",
          "message": "The alignment of a table's columns and cells is not kept.",
          "limit": "language",
          "note": "#514.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-widths",
          "from": "Table",
          "variant": "with column widths",
          "example": "+-------+-------+\n| A     | B     |\n+=======+=======+\n| 1     | 2     |\n+-------+-------+",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's column widths are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-attributes",
          "from": "Table",
          "variant": "with classes or key-value attributes on the table, or an id, classes or attributes on its head, a body, its foot, a row or a cell",
          "frame": "html",
          "example": "<table class=\"probe\"><tr><td>1</td></tr><tr><td>2</td></tr></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "The classes and key-value attributes of a table, and the ids, classes and attributes of its head, bodies, foot, rows and cells, are not kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-row-heads",
          "from": "Table",
          "variant": "with cells that head their row",
          "frame": "html",
          "example": "<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><th>x</th><td>1</td></tr></tbody></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "A cell that heads its row is imported as an ordinary cell.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-bodies",
          "from": "Table",
          "variant": "with more than one body, or head rows inside a body",
          "frame": "html",
          "example": "<table><tbody><tr><td>1</td></tr></tbody><tbody><tr><td>2</td></tr></tbody></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's bodies are imported as one, and head rows inside a body as its rows.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-short-caption",
          "from": "Table",
          "variant": "with a short caption",
          "frame": "tree",
          "example": "{\"t\":\"Table\",\"c\":[[\"\",[],[]],[[{\"t\":\"Str\",\"c\":\"Short\"}],[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"A\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"probe\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"table\"}]}]],[[{\"t\":\"AlignDefault\"},{\"t\":\"ColWidthDefault\"}]],[[\"\",[],[]],[[[\"\",[],[]],[[[\"\",[],[]],{\"t\":\"AlignDefault\"},1,1,[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"A\"}]}]]]]]],[[[\"\",[],[]],0,[],[[[\"\",[],[]],[[[\"\",[],[]],{\"t\":\"AlignDefault\"},1,1,[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"1\"}]}]]]]]]],[[\"\",[],[]],[]]]}",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's short caption, for a list of tables, is not kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "table-foot",
          "from": "Table",
          "variant": "with foot rows",
          "frame": "html",
          "example": "<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody><tfoot><tr><td>Sum</td></tr></tfoot></table>",
          "disposition": "degrades",
          "to": "table",
          "message": "A table's foot rows are imported as rows of its body.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Table",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "table",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "figure",
          "from": "Figure",
          "example": "![A probe caption](probe.png){#fig-probe width=50%}",
          "disposition": "maps",
          "to": "fig[width][id]",
          "note": "Its image, its caption, its id, the image's `width` and its description (as `alt`) are kept; the image takes no row of its own.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "width",
                  "op": "present",
                },
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "figure-image-attributes",
          "from": "Figure",
          "variant": "whose figure or image has classes, or attributes other than an id and the image's `width`, or whose image has a title",
          "example": "![A probe caption](probe.png){height=2cm}",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure's classes, and its image's title, `height` and other attributes, are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "figure-panels",
          "from": "Figure",
          "variant": "holding more than one image",
          "frame": "html",
          "example": "<figure><img src=\"a.png\" /><img src=\"b.png\" /><figcaption>Two probe panels</figcaption></figure>",
          "disposition": "degrades",
          "to": "fig",
          "message": "Only the first image of a figure is kept; Enscribe has no figure of several panels.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "figure-other-blocks",
          "from": "Figure",
          "variant": "holding a block other than its images, or no image",
          "frame": "html",
          "example": "<figure><p>Words in the probe figure.</p><figcaption>A probe caption</figcaption></figure>",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure's blocks other than its image are imported as they stand, after it; its caption and its image, if it has one, are kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "figure-short-caption",
          "from": "Figure",
          "variant": "with a short caption",
          "frame": "tree",
          "example": "{\"t\":\"Figure\",\"c\":[[\"\",[],[]],[[{\"t\":\"Str\",\"c\":\"Short\"}],[{\"t\":\"Plain\",\"c\":[{\"t\":\"Str\",\"c\":\"A\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"probe\"},{\"t\":\"Space\"},{\"t\":\"Str\",\"c\":\"caption\"}]}]],[{\"t\":\"Plain\",\"c\":[{\"t\":\"Image\",\"c\":[[\"\",[],[]],[],[\"probe.png\",\"\"]]}]}]]}",
          "disposition": "degrades",
          "to": "fig",
          "message": "A figure's short caption, for a list of figures, is not kept.",
          "limit": "language",
          "selectors": {
            "from": {
              "name": "Figure",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "div",
          "from": "Div",
          "example": "::: {.probe-class}\nWords in the block.\n:::",
          "disposition": "degrades",
          "to": "text",
          "message": "A block that groups other blocks is not kept, nor its id, classes and attributes; what it holds is imported as it stands.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Div",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "block",
          "from": "Block",
          "frame": "tree",
          "example": "{\"t\":\"Para\",\"c\":[{\"t\":\"Str\",\"c\":\"Alpha\"}]},{\"t\":\"ProbeBlock\",\"c\":[]}",
          "disposition": "none",
          "message": "A block of a kind this table has no row for is not imported; a marker stands in its place.",
          "selectors": {
            "from": {
              "name": "Block",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "emph",
          "from": "Emph",
          "example": "An *emphasised* word.",
          "disposition": "maps",
          "to": "i",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Emph",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "i",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "strong",
          "from": "Strong",
          "example": "A **strong** word.",
          "disposition": "maps",
          "to": "b",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Strong",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "b",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "underline",
          "from": "Underline",
          "example": "An [underlined]{.underline} word.",
          "disposition": "maps",
          "to": "u",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Underline",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "u",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "strikeout",
          "from": "Strikeout",
          "example": "A ~~struck~~ word.",
          "disposition": "maps",
          "to": "s",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Strikeout",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "s",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "superscript",
          "from": "Superscript",
          "example": "The probe^two^ word.",
          "disposition": "maps",
          "to": "sup",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Superscript",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sup",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "subscript",
          "from": "Subscript",
          "example": "The probe~two~ word.",
          "disposition": "maps",
          "to": "sub",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Subscript",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "sub",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "small-caps",
          "from": "SmallCaps",
          "example": "Some [Probe Caps]{.smallcaps} here.",
          "disposition": "degrades",
          "to": "text",
          "message": "Small capitals are not kept; the words are.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "SmallCaps",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "quoted",
          "from": "Quoted",
          "example": "A \"quoted phrase\" here.",
          "disposition": "maps",
          "to": "q",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Quoted",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "quoted-single",
          "from": "Quoted[type=SingleQuote]",
          "example": "A 'quoted phrase' here.",
          "disposition": "degrades",
          "to": "q",
          "message": "Single quotation marks become double; Enscribe's `<q>` sets its own marks.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Quoted",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "SingleQuote",
                },
              ],
            },
            "to": {
              "name": "q",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code",
          "from": "Code",
          "example": "Call `probe()` here.",
          "disposition": "maps",
          "to": "inline-code",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-language",
          "from": "Code",
          "variant": "with an id or a class",
          "example": "Call `probe()`{.python} here.",
          "disposition": "maps",
          "to": "code[language]",
          "note": "Its first class is its language; its id is kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "code",
              "classes": [],
              "attrs": [
                {
                  "name": "language",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "code-attributes",
          "from": "Code",
          "variant": "with more than one class, or key-value attributes",
          "example": "Call `probe()`{key=\"value\"} here.",
          "disposition": "degrades",
          "to": "inline-code",
          "message": "Inline code's classes after its language, and its key-value attributes, are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "math",
          "from": "Math",
          "example": "The probe $a^2$ here.",
          "disposition": "maps",
          "to": "inline-math",
          "note": "Inline math; display math has rows of its own.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "math-display",
          "from": "Math[type=DisplayMath]",
          "example": "The probe $$a = b$$ here.",
          "disposition": "maps",
          "to": "display-math",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "math-display-alone",
          "from": "Math[type=DisplayMath]",
          "variant": "alone in a paragraph or a tight block, or beside other display equations only",
          "example": "$$a = b$$",
          "disposition": "maps",
          "to": "display-math",
          "note": "It takes in the paragraph it is alone in, as Enscribe reads an equation on its own line as a block.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "math-display-wrapped",
          "from": "Math[type=DisplayMath]",
          "variant": "inside emphasis, a link or another element that wraps it in the line (a span, which is not kept, wraps nothing)",
          "example": "*The probe $$a = b$$ holds.*",
          "disposition": "maps",
          "to": "display-math",
          "note": "The equation stays inside the wrapper, in the line, as display math.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "math-display-environment",
          "from": "Math[type=DisplayMath]",
          "variant": "holding one LaTeX math environment that Enscribe has a word for (`\\begin{align} … \\end{align}`)",
          "example": "$$\\begin{align}\na &= b \\\\\nc &= d\n\\end{align}$$",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "The environment's name is the display's word and its body the display's content (#543), so the mathematics engine is given the form that prints no number of its own and the display has one number, Enscribe's. A Markdown display and an environment that Pandoc's LaTeX reader keeps inside the mathematics are read alike. A word Enscribe has no entry for (`aligned`) stays in the TeX. The word is written without its star, since whether a display is numbered is each format's convention (LaTeX's star, Quarto's label), and a star that is not LaTeX's numbering star (`pmatrix*`) is no word.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "link",
          "from": "Link",
          "example": "A [probe link](https://example.org \"A title\") here.",
          "disposition": "maps",
          "to": "a[href][title]",
          "note": "Its target and its title are kept.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [
                {
                  "name": "href",
                  "op": "present",
                },
                {
                  "name": "title",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "link-uri",
          "from": "Link.uri",
          "example": "See <https://example.org> here.",
          "disposition": "maps",
          "to": "a",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [
                "uri",
              ],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "link-attributes",
          "from": "Link",
          "variant": "with classes (an autolink's own excepted) or key-value attributes",
          "example": "A [probe link](https://example.org){.external} here.",
          "disposition": "degrades",
          "to": "a",
          "message": "A link's classes and key-value attributes are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "link-image",
          "from": "Link",
          "variant": "holding an image",
          "example": "A [![probe icon](probe.png)](https://example.org) here.",
          "disposition": "degrades",
          "to": "a",
          "message": "An image inside a link is imported as its description, which becomes the link's words; Enscribe has no image inside a line.",
          "limit": "language",
          "note": "The image takes no row of its own.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Link",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "image-inline",
          "from": "Image",
          "example": "Text ![probe icon](probe.png) more.",
          "disposition": "degrades",
          "to": "a",
          "message": "An image in running text is imported as a link to the image; Enscribe has no image inside a line.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Image",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "image-alone",
          "from": "Image",
          "variant": "alone in a paragraph or a tight block",
          "example": "![](probe.png){width=40%}",
          "disposition": "maps",
          "to": "fig[numbered=false][width]",
          "note": "It takes in the paragraph it is alone in. Its description, if it has one, becomes the figure's `alt`. Pandoc's Markdown makes a figure of an image with a caption.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Image",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "fig",
              "classes": [],
              "attrs": [
                {
                  "name": "numbered",
                  "op": "=",
                  "value": "false",
                },
                {
                  "name": "width",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "image-attributes",
          "from": "Image",
          "variant": "with a title, or attributes other than an id and `width`",
          "example": "Text ![probe icon](probe.png \"A title\") more.",
          "disposition": "degrades",
          "to": "a",
          "message": "An image's title, and its attributes other than `width`, are not kept.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Image",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "a",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "cite",
          "from": "Cite",
          "frame": "cited",
          "example": "As shown [see @probe2024].",
          "disposition": "maps",
          "to": "cite",
          "note": "Each item's prefix, locator and suffix are kept (the locator is held by the rows after this one, whose examples carry one).",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "cite-narrative",
          "from": "Cite[mode=AuthorInText]",
          "frame": "cited",
          "example": "As @probe2024 [p. 33] shows.",
          "disposition": "maps",
          "to": "cite[style=narrative]",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [
                {
                  "name": "mode",
                  "op": "=",
                  "value": "AuthorInText",
                },
              ],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "narrative",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "cite-suppress-author",
          "from": "Cite[mode=SuppressAuthor]",
          "frame": "cited",
          "example": "As shown [-@probe2024, p. 7].",
          "disposition": "maps",
          "to": "cite[style=suppress-author]",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [
                {
                  "name": "mode",
                  "op": "=",
                  "value": "SuppressAuthor",
                },
              ],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [
                {
                  "name": "style",
                  "op": "=",
                  "value": "suppress-author",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "note",
          "from": "Note",
          "example": "Text.^[A probe note.]",
          "disposition": "maps",
          "to": "note",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Note",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "note",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "span",
          "from": "Span",
          "example": "Some [probe words]{.probe-class} here.",
          "disposition": "degrades",
          "to": "text",
          "message": "An inline span is not kept, nor its id, classes and attributes; its words are.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Span",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-inline",
          "from": "RawInline",
          "example": "Text `<b>raw</b>`{=html} more.",
          "disposition": "none",
          "message": "Raw content written for one output format is not imported; a marker stands in its place.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-inline-comment",
          "from": "RawInline[format=html]",
          "variant": "holding only an HTML comment",
          "example": "Text <!-- a probe comment --> more.",
          "disposition": "maps",
          "to": "comment",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "html",
                },
              ],
            },
            "to": {
              "name": "comment",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-inline-math-tex",
          "from": "RawInline[format=tex]",
          "variant": "holding one LaTeX math environment, not alone in a paragraph or a tight block",
          "example": "Text \\begin{align}q &= r\\end{align} more.",
          "disposition": "maps",
          "to": "display-math[environment]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-inline-math-tex-alone",
          "from": "RawInline[format=tex]",
          "variant": "holding one LaTeX math environment, alone in a paragraph or a tight block, or beside other display equations only",
          "example": "\\begin{align}\nq &= r\n\\end{align}",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "It takes in the paragraph it is alone in, as `math-display-alone` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "tex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-inline-math-latex",
          "from": "RawInline[format=latex]",
          "variant": "holding one LaTeX math environment, not alone in a paragraph or a tight block",
          "example": "Text `\\begin{gather}q = r\\end{gather}`{=latex} more.",
          "disposition": "maps",
          "to": "display-math[environment]",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "raw-inline-math-latex-alone",
          "from": "RawInline[format=latex]",
          "variant": "holding one LaTeX math environment, alone in a paragraph or a tight block, or beside other display equations only",
          "example": "`\\begin{gather}q = r\\end{gather}`{=latex}",
          "disposition": "maps",
          "to": "display-math[environment]",
          "note": "It takes in the paragraph it is alone in, as `math-display-alone` does.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "RawInline",
              "classes": [],
              "attrs": [
                {
                  "name": "format",
                  "op": "=",
                  "value": "latex",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "environment",
                  "op": "present",
                },
              ],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "line-break",
          "from": "LineBreak",
          "example": "Line one\\\nline two.",
          "disposition": "none",
          "message": "A hard line break is not kept; the two lines join with a space.",
          "report": "summary",
          "limit": "language",
          "note": "`<br />` is ruled and not built (#481); this row becomes `maps` with it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "LineBreak",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "inline",
          "from": "Inline",
          "frame": "tree",
          "example": "{\"t\":\"Para\",\"c\":[{\"t\":\"Str\",\"c\":\"Text\"},{\"t\":\"ProbeInline\",\"c\":[]}]}",
          "disposition": "none",
          "message": "An inline node of a kind this table has no row for is not imported; a marker stands in its place.",
          "selectors": {
            "from": {
              "name": "Inline",
              "classes": [],
              "attrs": [],
            },
          },
          "inherited": "pandoc",
        },
        {
          "id": "document",
          "from": "Pandoc",
          "example": "A plain paragraph of the probe.",
          "disposition": "maps",
          "to": "config[number-equations=labeled][number-figures=labeled][number-tables=labeled][ref-prefix-fig=Figure][ref-prefix-tab=Table][ref-prefix-eqn=Equation][ref-prefix-sec=Section]",
          "note": "The words are the default of the choice of reference words (ruled on",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Pandoc",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "config",
              "classes": [],
              "attrs": [
                {
                  "name": "number-equations",
                  "op": "=",
                  "value": "labeled",
                },
                {
                  "name": "number-figures",
                  "op": "=",
                  "value": "labeled",
                },
                {
                  "name": "number-tables",
                  "op": "=",
                  "value": "labeled",
                },
                {
                  "name": "ref-prefix-fig",
                  "op": "=",
                  "value": "Figure",
                },
                {
                  "name": "ref-prefix-tab",
                  "op": "=",
                  "value": "Table",
                },
                {
                  "name": "ref-prefix-eqn",
                  "op": "=",
                  "value": "Equation",
                },
                {
                  "name": "ref-prefix-sec",
                  "op": "=",
                  "value": "Section",
                },
              ],
            },
          },
        },
        {
          "id": "meta-number-sections",
          "from": "Meta[key=number-sections]",
          "frame": "meta",
          "example": "number-sections: true",
          "disposition": "maps",
          "to": "config[number-sections]",
          "note": "The author's value, `true` or `false`.",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "number-sections",
                },
              ],
            },
            "to": {
              "name": "config",
              "classes": [],
              "attrs": [
                {
                  "name": "number-sections",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "meta-toc",
          "from": "Meta[key=toc]",
          "frame": "meta",
          "example": "toc: true",
          "disposition": "maps",
          "to": "config[toc]",
          "note": "The author's value, `true` or `false`.",
          "selectors": {
            "from": {
              "name": "Meta",
              "classes": [],
              "attrs": [
                {
                  "name": "key",
                  "op": "=",
                  "value": "toc",
                },
              ],
            },
            "to": {
              "name": "config",
              "classes": [],
              "attrs": [
                {
                  "name": "toc",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "math-display-label",
          "from": "Math[type=DisplayMath]",
          "variant": "followed by a label, `{#eq-…}`, with only spaces between",
          "example": "$$\na = b\n$$ {#eq-probe}",
          "disposition": "maps",
          "to": "display-math[id]",
          "note": "Quarto reads only an id that starts `eq-` there; `{#eq-x}.` and `{#other}` stay as written, as in Quarto.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Math",
              "classes": [],
              "attrs": [
                {
                  "name": "type",
                  "op": "=",
                  "value": "DisplayMath",
                },
              ],
            },
            "to": {
              "name": "display-math",
              "classes": [],
              "attrs": [
                {
                  "name": "id",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "ref",
          "from": "Cite",
          "variant": "each of whose keys is a label",
          "example": "See @fig-probe and [@tbl-probe; -@fig-probe] here.",
          "disposition": "maps",
          "to": "ref",
          "note": "One `<ref>` for each key, its target renamed by `labels`, separated by commas, as Quarto prints several. Each is built from its key as Quarto builds it: a key written `-@x`, or with words of the author's before it (`[Fig. @x]`), prints its number alone after them (\"Fig. 1\"); words after a key stand after it.",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "ref",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-markup-of-works",
          "from": "Cite",
          "frame": "cited",
          "variant": "with markup in a prefix or a suffix, or, in a citation of several items, a prefix that ends with a comma",
          "example": "As shown [*see* @probe2024].",
          "disposition": "degrades",
          "to": "cite",
          "message": "The markup in a citation's prefix or suffix is not kept, nor raw content written for another format, nor the comma that ends a prefix in a citation of several items; its words are.",
          "limit": "language",
          "note": "It overrides the row of Pandoc's tree for a citation whose keys are not all labels; a reference keeps the markup of the words before its key.",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cite-mixed-of-works",
          "from": "Cite",
          "frame": "cited",
          "variant": "whose items have different forms",
          "example": "As shown [-@probe2024, p. 7; @other2023].",
          "disposition": "degrades",
          "to": "cite",
          "message": "A citation whose items have different forms takes one form for all of them.",
          "limit": "language",
          "note": "It overrides the row of Pandoc's tree for a citation whose keys are not all labels; a reference keeps each key's form.",
          "selectors": {
            "from": {
              "name": "Cite",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "cite",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "cell",
          "from": "CodeBlock.cell",
          "example": "```{r setup, echo=FALSE}\nx <- 1\n```",
          "disposition": "degrades",
          "to": "code-block.cell[options]",
          "message": "A code cell is kept as a listing of its code and not run, so what it would print is not on the page.",
          "limit": "language",
          "note": "Its `#|` lines and its code are the listing's text, and `options` keeps its header's label and options as written, so that an export writes the cell back. The page shows the code, not `options`. A cell its author hid (`echo: false`) is shown, until running code is designed (#642).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "CodeBlock",
              "classes": [
                "cell",
              ],
              "attrs": [],
            },
            "to": {
              "name": "code-block",
              "classes": [
                "cell",
              ],
              "attrs": [
                {
                  "name": "options",
                  "op": "present",
                },
              ],
            },
          },
        },
        {
          "id": "code-expression",
          "from": "Code",
          "variant": "an inline expression, whose text starts with `r` and a space or `#` (knitr's form), or with a language in braces and a space (Quarto's)",
          "example": "The mean is `r mean(x)` here.",
          "disposition": "degrades",
          "to": "inline-code",
          "message": "An inline expression is kept as code, as typed, and not run, so its value is not on the page.",
          "limit": "language",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Code",
              "classes": [],
              "attrs": [],
            },
            "to": {
              "name": "inline-code",
              "classes": [],
              "attrs": [],
            },
          },
        },
        {
          "id": "shortcode",
          "from": "Span.shortcode",
          "example": "Press {{< kbd Ctrl-C >}} to stop.",
          "disposition": "degrades",
          "to": "text",
          "message": "A Quarto shortcode is not expanded; it is kept as written.",
          "limit": "language",
          "note": "The reader gives a shortcode in running text as a span with the class `shortcode`, holding it as written. Those with an Enscribe form (`include`, `meta`, `var`, `kbd`) are for rows of their own; a shortcode in an address or an attribute is kept as typed, and not reported yet (#642).",
          "frame": "body",
          "selectors": {
            "from": {
              "name": "Span",
              "classes": [
                "shortcode",
              ],
              "attrs": [],
            },
          },
        },
      ],
    },
  });
