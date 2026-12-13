-- Enscribe's Quarto reader: a Quarto or R Markdown file, read by Pandoc's Markdown reader after a
-- pre-pass for the two text patterns it cannot read (notes/specs/interchange.md, "The Quarto reader").
-- Quarto's own reader does the same (readqmd.lua, Quarto 1.8.27). This file is the one statement of
-- what a cell's fence and a shortcode are; what each becomes is a row of the Quarto table
-- (packages/ehtml/interchange/quarto.yaml), which names this reader: `reader: quarto.lua-smart`.
--
-- Each pattern is hidden behind a placeholder that Pandoc reads as it reads the letters of a word.
-- When Pandoc has read the text, and before its tree leaves this run, each placeholder is put back:
--   - a cell's, where it is a code block's first class: the block's language, the class `cell`, and
--     what followed the language in the header, as written, in the attribute `options`;
--   - a shortcode's, where it stands in running text: a span with the class `shortcode` holding it as
--     written; an escaped shortcode's (`{{{< … >}}}`, `{{</* … */>}}`) is its text, `{{< … >}}`;
--   - any other, wherever a string stands (code, math, raw content, a comment, an id, a class, an
--     attribute, an address, a title, the metadata): the text it hid.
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

-- A shortcode: `{{<` … `>}}` on one line, holding no backtick (no shortcode does; text between two code
-- spans that only looks like one is left to Pandoc). `{{{< … >}}}` and `{{</* … */>}}` are Quarto's two
-- ways to write a shortcode as text.
local SHORTCODE = '{{<[^\n`]->}}'
local ESCAPED = { { '{{{<([^\n`]-)>}}}', '{{{<', '>}}}' }, { '{{</%*([^\n`]-)%*/>}}', '{{</*', '*/>}}' } }

-- Placeholders are private-use characters (U+E000 to U+F8FF), which Pandoc reads as the letters of a
-- word and leaves out of an id, as Quarto's id leaves out a shortcode. A placeholder has as many
-- characters as the text it hides, so that Pandoc reads a table by its columns as it reads the text,
-- and its lines and columns are the source's. It is a first character of its own and then a filler, so
-- that no placeholder holds another, and none of its characters is one the source holds. The same text
-- has the same placeholder, so that `[Intro {{< var n >}}]` still names the heading
-- `## Intro {{< var n >}}`.
local PRIVATE = '[\238\239]' -- the first byte of every character from U+E000 to U+F8FF

function Reader(inputs, opts)
  local whole = tostring(inputs)
  local used = {}
  for _, cp in utf8.codes(whole, true) do
    if cp >= 0xE000 and cp <= 0xF8FF then used[cp] = true end
  end
  local filler = 0xF8FF
  while used[filler] do filler = filler - 1 end
  local next_first = 0xE000
  local by_text, hidden, kind_of, cells = {}, {}, {}, {}
  local function placeholder(kind, written, text)
    local key = kind .. '\0' .. written
    if by_text[key] then return by_text[key] end
    while used[next_first] or next_first == filler do next_first = next_first + 1 end
    local ph = utf8.char(next_first) .. string.rep(utf8.char(filler), (utf8.len(written) or #written) - 1)
    next_first = next_first + 1
    by_text[key], hidden[ph], kind_of[ph] = ph, text, kind
    return ph
  end

  -- The pre-pass, over each source as Pandoc was given it.
  local function prepass(text)
    local lines = {}
    for line in (text .. '\n'):gmatch('(.-)\n') do
      local before, braces, after, lang, options = cell_opener(line)
      if before then
        local ph = placeholder('cell', braces, braces)
        cells[ph] = { lang = lang, options = options }
        line = before .. ph .. after
      end
      lines[#lines + 1] = line
    end
    text = table.concat(lines, '\n')
    for _, form in ipairs(ESCAPED) do
      text = text:gsub(form[1], function(inner)
        return placeholder('escaped', form[2] .. inner .. form[3], '{{<' .. inner .. '>}}')
      end)
    end
    return (text:gsub(SHORTCODE, function(sc) return placeholder('shortcode', sc, sc) end))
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

  -- Where each placeholder stands in a string, in order: { first byte, last byte, placeholder }.
  local function found_in(s)
    local found = {}
    if not s:find(PRIVATE) then return found end
    for ph in pairs(hidden) do
      local at = 1
      while true do
        local a, b = s:find(ph, at, true)
        if not a then break end
        found[#found + 1] = { a, b, ph }
        at = b + 1
      end
    end
    table.sort(found, function(x, y) return x[1] < y[1] end)
    return found
  end
  local function restore(s)
    local out, at = {}, 1
    for _, f in ipairs(found_in(s)) do
      out[#out + 1] = s:sub(at, f[1] - 1) .. hidden[f[3]]
      at = f[2] + 1
    end
    if at == 1 then return s end
    out[#out + 1] = s:sub(at)
    return table.concat(out)
  end
  local function restore_attr(el)
    el.identifier = restore(el.identifier)
    el.classes = el.classes:map(restore)
    for k, v in pairs(el.attributes) do el.attributes[k] = restore(v) end
    return el
  end
  local function restore_text(el) el.text = restore(el.text); return el end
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
    local found = found_in(el.text)
    if #found == 0 then return nil end
    local out, at = pandoc.Inlines{}, 1
    for _, f in ipairs(found) do
      if f[1] > at then out:insert(pandoc.Str(el.text:sub(at, f[1] - 1))) end
      local kind, text = kind_of[f[3]], hidden[f[3]]
      if kind == 'shortcode' then
        out:insert(pandoc.Span(pandoc.Inlines(text), pandoc.Attr('', { 'shortcode' })))
      elseif kind == 'escaped' then
        out:extend(pandoc.Inlines(text))
      else
        out:insert(pandoc.Str(text))
      end
      at = f[2] + 1
    end
    if at <= #el.text then out:insert(pandoc.Str(el.text:sub(at))) end
    return out
  end

  return doc:walk {
    Meta = restore_meta,
    Str = str,
    CodeBlock = function(el)
      local cell = cells[el.classes[1]]
      el.text = restore(el.text)
      restore_attr(el)
      if cell then
        el.classes = { cell.lang, 'cell' }
        if cell.options ~= '' then el.attributes.options = cell.options end
      end
      return el
    end,
    Code = function(el) return restore_attr(restore_text(el)) end,
    Math = restore_text, RawBlock = restore_text, RawInline = restore_text,
    Link = function(el) el.target = restore(el.target); el.title = restore(el.title); return restore_attr(el) end,
    Image = function(el) el.src = restore(el.src); el.title = restore(el.title); return restore_attr(el) end,
    Cite = function(el)
      for _, c in ipairs(el.citations) do c.id = restore(c.id) end
      return el
    end,
    Header = restore_attr, Div = restore_attr, Span = restore_attr, Table = restore_attr, Figure = restore_attr,
  }
end
