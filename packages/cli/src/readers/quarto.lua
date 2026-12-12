-- Enscribe's Quarto reader: a Quarto or R Markdown file, read by Pandoc's Markdown reader after a
-- pre-pass for the two text patterns it cannot read (notes/specs/interchange.md, "The Quarto reader").
-- Quarto's own reader does the same (readqmd.lua, Quarto 1.8.27). This file is the one statement of
-- what a cell's fence and a shortcode are; what each becomes is a row of the Quarto table
-- (packages/ehtml/interchange/quarto.yaml), which names this reader: `reader: quarto.lua-smart`.
--
-- Each pattern is hidden behind a placeholder word that Pandoc reads as it reads any word. When Pandoc
-- has read the text, and before its tree leaves this run, each placeholder is put back:
--   - a cell's, where it is a code block's first class: the block's language, the class `cell`, and
--     what followed the language in the header, as written, in the attribute `options`;
--   - a shortcode's, where it stands in running text: a span with the class `shortcode` holding it as
--     written; an escaped shortcode's (`{{{< … >}}}`) is its text, `{{< … >}}`;
--   - any other (in code, raw content, a comment, an address, a title, an attribute): the text it hid.
-- It runs inside the one call to Pandoc (packages/cli/src/pandoc-import.js), in the source's folder and
-- under its limits, and writes no file.

-- The extensions of Pandoc's Markdown, so the reader is named with them (`quarto.lua-smart`).
Extensions = pandoc.format.extensions 'markdown'

-- A cell's opening fence, by the rule Quarto's engines use to find a cell (breakQuartoMd, Quarto
-- 1.8.27): spaces, three or more backticks, spaces, then braces holding a language of letters and,
-- after a space or a comma, the cell's label and options; after the braces, nothing but spaces. A
-- carriage return before the line's end is a space. Not cells: `{=html}`, `{.python}`, `{{python}}`,
-- `{python3}`. Returns the text before the braces, the braces, the text after, the language and the
-- options (what follows the language and the spaces or comma after it), or nil.
local function cell_opener(line)
  local before, braces, after = line:match('^([ \t]*```+[ \t]*)(%{.*%})([ \t\r]*)$')
  if not braces then return nil end
  local lang, rest = braces:sub(2, -2):match('^([A-Za-z]+)(.*)$')
  if not lang or not (rest == '' or rest:match('^ *[ ,]')) then return nil end
  return before, braces, after, lang, (rest:gsub('^ *,? *', ''))
end

-- A placeholder stem the text does not hold, so that no placeholder is a word the author typed: the
-- stem, lengthened until the text holds no copy of it. A placeholder is the stem, a number and `e`.
local function free_stem(text, stem)
  while text:find(stem, 1, true) do stem = stem .. 'q' end
  return stem
end

function Reader(inputs, opts)
  local whole = tostring(inputs)
  local cell_stem = free_stem(whole, 'enscribecell')
  local code_stem = free_stem(whole, 'enscribeshortcode')
  local cells, shortcodes, escaped, hidden = {}, {}, {}, {}
  local n = 0
  local function placeholder(stem, text)
    n = n + 1
    local ph = stem .. n .. 'e'
    hidden[ph] = text
    return ph
  end

  -- The pre-pass, over each source as Pandoc was given it.
  local function prepass(text)
    local lines = {}
    for line in (text .. '\n'):gmatch('(.-)\n') do
      local before, braces, after, lang, options = cell_opener(line)
      if before then
        local ph = placeholder(cell_stem, braces)
        cells[ph] = { lang = lang, options = options }
        line = before .. ph .. after
      end
      lines[#lines + 1] = line
    end
    text = table.concat(lines, '\n')
    text = text:gsub('{{{<([^\n]-)>}}}', function(inner)
      local ph = placeholder(code_stem, '{{<' .. inner .. '>}}')
      escaped[ph] = true
      return ph
    end)
    return (text:gsub('{{<[^\n]->}}', function(sc)
      local ph = placeholder(code_stem, sc)
      shortcodes[ph] = true
      return ph
    end))
  end
  local sources, texts = {}, {}
  for i, source in ipairs(inputs) do
    texts[i] = prepass(source.text)
    sources[i] = { name = source.name, text = texts[i] }
  end

  -- Every extension of Pandoc's Markdown, on or off as the reader was named: a list of only the
  -- enabled ones would leave Pandoc's defaults on (`-smart` would not reach the reader).
  local on, extensions = {}, {}
  for _, e in ipairs(opts.extensions) do on[e] = true end
  for name in pairs(Extensions) do extensions[name] = on[name] or false end
  local flavor = { format = 'markdown', extensions = extensions }

  -- The text under the input's name, so Pandoc's messages name the file and the line. A Pandoc that
  -- takes no named text (3.6.3 takes only its own sources) refuses it before reading, and is given the
  -- text alone: its messages name the line. LIFESPAN: the second read, until Enscribe requires a
  -- Pandoc that takes named text (3.10 does).
  local ok, doc = pcall(pandoc.read, sources, flavor, opts)
  if not ok then doc = pandoc.read(table.concat(texts), flavor, opts) end

  local stems = { cell_stem .. '%d+e', code_stem .. '%d+e' }
  local function restore(s)
    for _, p in ipairs(stems) do s = s:gsub(p, hidden) end
    return s
  end
  local function restore_attributes(el)
    for k, v in pairs(el.attributes) do el.attributes[k] = restore(v) end
    return el
  end
  -- A string of the metadata (a value Pandoc does not read as Markdown), in a map or a list at any depth.
  local function restore_meta(value)
    local kind = pandoc.utils.type(value)
    if kind == 'string' then return restore(value) end
    if kind == 'table' or kind == 'List' or kind == 'Meta' then
      for k, v in pairs(value) do value[k] = restore_meta(v) end
    end
    return value
  end

  -- A word of running text that holds a placeholder: a shortcode's is its span, an escaped one's its
  -- words, a cell's (a fence Pandoc did not open) its text, each between the words around it.
  local function str(el)
    if not (el.text:find(code_stem, 1, true) or el.text:find(cell_stem, 1, true)) then return nil end
    local out, at = pandoc.Inlines{}, 1
    local function plain(s) if #s > 0 then out:insert(pandoc.Str(restore(s))) end end
    for s, ph, e in el.text:gmatch('()(' .. code_stem .. '%d+e)()') do
      plain(el.text:sub(at, s - 1))
      if shortcodes[ph] then
        out:insert(pandoc.Span(pandoc.Inlines(hidden[ph]), pandoc.Attr('', { 'shortcode' })))
      else
        out:extend(pandoc.Inlines(hidden[ph]))
      end
      at = e
    end
    plain(el.text:sub(at))
    return out
  end

  return doc:walk {
    Meta = restore_meta,
    Str = str,
    CodeBlock = function(el)
      local cell = cells[el.classes[1]]
      el.text = restore(el.text)
      if cell then
        el.classes = { cell.lang, 'cell' }
        if cell.options ~= '' then el.attributes.options = cell.options end
      else
        el.classes = el.classes:map(restore)
      end
      return restore_attributes(el)
    end,
    Code = function(el) el.text = restore(el.text); return restore_attributes(el) end,
    RawBlock = function(el) el.text = restore(el.text); return el end,
    RawInline = function(el) el.text = restore(el.text); return el end,
    Link = function(el) el.target = restore(el.target); el.title = restore(el.title); return restore_attributes(el) end,
    Image = function(el) el.src = restore(el.src); el.title = restore(el.title); return restore_attributes(el) end,
    Header = restore_attributes, Div = restore_attributes, Span = restore_attributes,
    Table = restore_attributes, Figure = restore_attributes,
  }
end
