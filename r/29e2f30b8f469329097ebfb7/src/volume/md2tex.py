#!/usr/bin/env python3
"""Convert the Earth 2 research notes (markdown) into LaTeX fragments.

Purpose-built rather than pandoc: the notes use a narrow, regular subset of
markdown (headings, bullets, numbered lists, pipe tables, bold/italic/links)
but carry very wide reference tables and a lot of scientific Unicode, both of
which need explicit control to typeset well.
"""
import re, sys, os, json

# ---------------------------------------------------------------- unicode ---
# Multi-character sequences first (superscript minus + digit, etc.).
UNI_SEQ = [
    ('\u207b\u00b2', r'$^{-2}$'), ('\u207b\u00b9', r'$^{-1}$'),
    ('\u207b\u00b3', r'$^{-3}$'), ('\u207b\u2074', r'$^{-4}$'),
    ('\u207b\u2078', r'$^{-8}$'),
]
UNI = {
    '\u2013': '--', '\u2014': '---', '\u2212': '$-$', '\u00b1': '$\\pm$',
    '\u00d7': '$\\times$', '\u00b0': '$^\\circ$', '\u2248': '$\\approx$',
    '\u2265': '$\\ge$', '\u2264': '$\\le$', '\u2260': '$\\ne$',
    '\u226a': '$\\ll$', '\u2208': '$\\in$', '\u2192': '$\\rightarrow$',
    '\u2193': '$\\downarrow$', '\u2026': '\\ldots{}', '\u00b5': '$\\mu$',
    '\u00b7': '$\\cdot$', '\u00a7': '\\S{}', '\u25cf': '$\\bullet$',
    '\u25cb': '$\\circ$', '\u0394': '$\\Delta$', '\u03a9': '$\\Omega$',
    '\u03bb': '$\\lambda$', '\u03ba': '$\\kappa$', '\u03b1': '$\\alpha$',
    '\u03c4': '$\\tau$', '\u03c3': '$\\sigma$', '\u03b4': '$\\delta$',
    '\u00b2': '$^2$', '\u00b3': '$^3$', '\u00b9': '$^1$', '\u2074': '$^4$',
    '\u2078': '$^8$', '\u207b': '$^-$',
    '\u2082': '$_2$', '\u2083': '$_3$', '\u2084': '$_4$',
    '\u00f1': r'\~n', '\u00e9': r"\'e", '\u00f6': r'\"o', '\u00fc': r'\"u',
    '\u00e1': r"\'a", '\u00e8': r'\`e', '\u00ed': r"\'i", '\u00e7': r'\c{c}',
    '\u00f8': r'\o{}', '\u00e5': r'\aa{}', '\u00e4': r'\"a',
}
SPECIALS = {'\\': r'\textbackslash{}', '{': r'\{', '}': r'\}', '$': r'\$',
            '&': r'\&', '#': r'\#', '_': r'\_', '%': r'\%',
            '~': r'\textasciitilde{}', '^': r'\textasciicircum{}',
            # OT1 renders bare < > as inverted punctuation marks
            '<': r'$<$', '>': r'$>$', '|': r'$\vert$'}


def esc(t):
    """Escape LaTeX specials, then map Unicode to math/text macros."""
    t = ''.join(SPECIALS.get(c, c) for c in t)
    for a, b in UNI_SEQ:
        t = t.replace(a, b)
    return ''.join(UNI.get(c, c) for c in t)


def quotes(t):
    """Straight double quotes -> LaTeX open/close pairs."""
    out, open_q = [], True
    for c in t:
        if c == '"':
            out.append('``' if open_q else "''")
            open_q = not open_q
        else:
            out.append(c)
    return ''.join(out)


def inline(t):
    """Markdown inline markup -> LaTeX. Links and code are protected first."""
    stash = []

    def keep(s):
        stash.append(s)
        return '\x00%d\x00' % (len(stash) - 1)

    # [text](url)
    t = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)',
               lambda m: keep('\\href{%s}{%s}' % (m.group(2).replace('%', '\\%').replace('#', '\\#'),
                                                  inline_basic(m.group(1)))), t)
    # bare URLs
    t = re.sub(r'(?<![\(\[])(https?://[^\s,;)\]]+)',
               lambda m: keep('\\url{%s}' % m.group(1).rstrip('.')), t)
    # `code`
    t = re.sub(r'`([^`]+)`', lambda m: keep('\\texttt{%s}' % esc(m.group(1))), t)
    # [unverified] tag
    t = t.replace('[unverified]', keep('\\unv{}'))

    t = inline_basic(t)
    for i, s in enumerate(stash):
        t = t.replace('\x00%d\x00' % i, s)
    return t


def inline_basic(t):
    t = esc(quotes(t))
    t = re.sub(r'\*\*(.+?)\*\*', r'\\textbf{\1}', t)
    t = re.sub(r'(?<!\w)\*(?!\s)([^*]+?)(?<!\s)\*(?!\w)', r'\\emph{\1}', t)
    return t


# ----------------------------------------------------------------- tables ---
def parse_table(lines):
    rows = []
    for ln in lines:
        s = ln.strip()
        if not s.startswith('|'):
            continue
        cells = [c.strip() for c in s.strip('|').split('|')]
        if all(re.fullmatch(r':?-{2,}:?', c) for c in cells if c):
            continue
        rows.append(cells)
    return rows


def softbreak(s):
    """Long unspaced tokens (bare paths, hyphenated model names) do not break
    in a narrow p-column and spill into the next one; mark break points."""
    def fix(m):
        w = m.group(0)
        if w.startswith('http') or w.startswith('`'):
            return w
        return re.sub(r'(?<=[/\-.,;:])(?=[^\s])', '\x01', w)
    return re.sub(r'\S{18,}', fix, s)


def _widths(head, body, ncol, charfrac, avail):
    """Column widths: sqrt-compressed by mean content length, then raised to a
    floor set by the longest unbreakable word in the header or the body, and
    renormalised so the floors are respected and the row still fits."""
    import statistics, math
    mean, floor = [], []
    for j in range(ncol):
        lens = [len(r[j]) for r in body if r[j]] or [len(head[j]) or 1]
        mean.append(math.sqrt(max(statistics.mean(lens), 1.0)))
        longest = max([len(w) for w in head[j].split()] +
                      [len(w) for r in body for w in r[j].split()[:1]] + [3])
        floor.append(min(longest * charfrac, avail / ncol * 1.9))
    tot = sum(mean)
    frac = [m / tot * avail for m in mean]
    for _ in range(24):
        short = [j for j in range(ncol) if frac[j] < floor[j]]
        if not short:
            break
        need = sum(floor[j] - frac[j] for j in short)
        donors = [j for j in range(ncol) if frac[j] > floor[j] * 1.05]
        pool = sum(frac[j] - floor[j] for j in donors)
        if pool <= need or not donors:
            break
        for j in short:
            frac[j] = floor[j]
        for j in donors:
            frac[j] -= need * (frac[j] - floor[j]) / pool
    return frac


def _one_table(head, body, ncol, size, charfrac, landscape):
    avail = 0.985 - ncol * 0.006
    frac = _widths(head, body, ncol, charfrac, avail)
    colspec = ''.join('>{\\raggedright\\arraybackslash}p{%.4f\\linewidth}' % f
                      for f in frac)

    def row(cells, bold=False):
        out = []
        for c in cells:
            c = inline(softbreak(c)).replace('\x01', '\\allowbreak{}')
            if bold and not c.startswith('\\textbf'):
                c = '\\textbf{%s}' % c
            out.append(c)
        return ' & '.join(out) + ' \\\\'

    L = []
    L.append('\\begingroup%s\\setlength{\\tabcolsep}{2.6pt}'
             '\\renewcommand{\\arraystretch}{1.18}\\raggedright' % size)
    L.append('\\begin{longtable}{@{}%s@{}}' % colspec)
    L.append('\\toprule')
    L.append(row(head, bold=True))
    L.append('\\midrule\\endfirsthead')
    L.append('\\toprule')
    L.append(row(head, bold=True))
    L.append('\\midrule\\endhead')
    L.append('\\bottomrule\\endfoot')
    for r in body:
        L.append(row(r))
    L.append('\\end{longtable}')
    L.append('\\endgroup')
    tex = '\n'.join(L)
    if landscape:
        tex = '\\begin{landscape}\n' + tex + '\n\\end{landscape}'
    return tex


def table_tex(rows, caption=None, label=None):
    """Pipe table -> longtable. Tables of eight or more columns are split into
    two half-tables sharing the key column: eleven columns of running prose on
    one page is unreadable however small the type is set."""
    if not rows:
        return ''
    ncol = max(len(r) for r in rows)
    rows = [r + [''] * (ncol - len(r)) for r in rows]
    head, body = rows[0], rows[1:]

    if ncol >= 8:
        cut = 1 + (ncol - 1 + 1) // 2
        parts = []
        for cols in (list(range(0, cut)), [0] + list(range(cut, ncol))):
            h = [head[j] for j in cols]
            b = [[r[j] for j in cols] for r in body]
            parts.append(_one_table(h, b, len(cols), '\\footnotesize', 0.0072, True))
        return ('\\begin{landscape}\n' +
                parts[0].replace('\\begin{landscape}\n', '').replace('\n\\end{landscape}', '') +
                '\n\\vspace{6pt}\\noindent{\\footnotesize\\itshape\\color{ink2}'
                'Table continued --- remaining columns, same rows and order.}\\par\\vspace{2pt}\n' +
                parts[1].replace('\\begin{landscape}\n', '').replace('\n\\end{landscape}', '') +
                '\n\\end{landscape}')

    landscape = ncol >= 6
    size = '\\footnotesize' if ncol >= 5 else '\\small'
    charfrac = 0.0072 if landscape else 0.0098
    return _one_table(head, body, ncol, size, charfrac, landscape)


# ------------------------------------------------------------------ body ----
HEAD = {1: 'section', 2: 'subsection', 3: 'subsubsection', 4: 'paragraph'}
# The notes number their own sections ("1.4 MOVE 16N...") and cross-reference
# those numbers in the prose, so the manual numbering is kept and LaTeX's
# sub-numbering switched off; only the seven chapters are auto-numbered.
NUMPREFIX = re.compile(r'^\d+(?:\.\d+)*\.?\s+')
ITALIC_PARA = re.compile(r'^\*(?!\*)(.+)(?<!\*)\*$', re.S)


def notebox(txt):
    inner = re.sub(r'\*\s*([^*]+?)\s*\*', lambda m: ' \\emph{%s} ' % inline_basic(m.group(1)), txt)
    inner = re.sub(r'  +', ' ', inner).replace(' ,', ',').replace(' .', '.')
    parts = re.split(r'(\\emph\{[^}]*\})', inner)
    out = ''.join(p if p.startswith('\\emph{') else inline(p) for p in parts)
    return '\\begin{notebox}\n%s\n\\end{notebox}' % out


def convert(path, chapter_label, drop_sources=True):
    raw = open(path).read().split('\n')
    out, i, n = [], 0, len(raw)
    sources = []
    in_sources = False
    seen_h1 = False
    list_mode = None

    def close_list():
        nonlocal list_mode
        if list_mode:
            out.append('\\end{%s}' % list_mode)
            list_mode = None

    while i < n:
        ln = raw[i]
        s = ln.rstrip()

        # ------------------------------------------------ headings
        m = re.match(r'^(#{1,4})\s+(.*)$', s)
        if m:
            close_list()
            lvl, txt = len(m.group(1)), m.group(2).strip()
            if re.match(r'^##\s+Sources', s):
                in_sources = True
                i += 1
                continue
            in_sources = False
            if lvl == 1:
                txt = re.sub(r'^0?\d+\s*[-\u2014]+\s*', '', txt)
                out.append('\\section{%s}\\label{%s}' % (inline(txt), chapter_label))
                seen_h1 = True
            elif lvl == 3 and out and out[-1].startswith('\\section{'):
                # note 06 opens with an h3 subtitle right under the h1
                out.append('\\subtitleline{%s}' % inline(txt))
            elif lvl == 2:
                out.append('\\notesection{%s}' % inline(txt))
            elif lvl == 3:
                out.append('\\notesubsection{%s}' % inline(txt))
            else:
                out.append('\\paragraph*{%s}' % inline(txt))
            i += 1
            continue

        if in_sources:
            if s.startswith('- '):
                sources.append(s[2:].strip())
            i += 1
            continue

        # ------------------------------------------------ tables
        if s.strip().startswith('|'):
            close_list()
            j = i
            while j < n and raw[j].strip().startswith('|'):
                j += 1
            tex = table_tex(parse_table(raw[i:j]))
            # A landscape table forces a page break, which would strand the
            # heading that introduces it; carry the heading onto the same
            # rotated page instead.
            if tex.startswith('\\begin{landscape}'):
                k = len(out) - 1
                while k >= 0 and out[k].strip() == '':
                    k -= 1
                if k >= 0 and re.match(r'\\note(sub)?section\{', out[k]):
                    heading = out.pop(k)
                    while len(out) > k and out[-1].strip() == '':
                        out.pop()
                    tex = tex.replace('\\begin{landscape}\n',
                                      '\\begin{landscape}\n%s\n' % heading, 1)
            out.append(tex)
            i = j
            continue

        # ------------------------------------------------ rules
        if set(s.strip()) == {'-'} and len(s.strip()) >= 3:
            close_list()
            out.append('\\medskip')
            i += 1
            continue

        # ------------------------------------------------ blockquote
        if s.startswith('>'):
            close_list()
            buf = []
            while i < n and raw[i].startswith('>'):
                buf.append(raw[i].lstrip('>').strip())
                i += 1
            out.append('\\begin{scopenote}\n%s\n\\end{scopenote}' % inline(' '.join(buf)))
            continue

        # ------------------------------------------------ lists
        m = re.match(r'^\s*[-*+]\s+(.*)$', s)
        if m:
            if list_mode != 'itemize':
                close_list()
                out.append('\\begin{itemize}')
                list_mode = 'itemize'
            out.append('\\item %s' % inline(m.group(1)))
            i += 1
            continue
        m = re.match(r'^\s*\d+\.\s+(.*)$', s)
        if m:
            if list_mode != 'enumerate':
                close_list()
                out.append('\\begin{enumerate}')
                list_mode = 'enumerate'
            out.append('\\item %s' % inline(m.group(1)))
            i += 1
            continue

        # ------------------------------------------------ blank / paragraph
        if not s.strip():
            close_list()
            out.append('')
            i += 1
            continue

        close_list()
        buf = [s]
        i += 1
        while i < n and raw[i].strip() and not re.match(r'^\s*([-*+]\s|#{1,4}\s|\d+\.\s|\||>)', raw[i]):
            buf.append(raw[i].rstrip())
            i += 1
        para = ' '.join(buf).strip()
        m2 = ITALIC_PARA.match(para)
        if m2 and para.count('*') > 2:
            out.append(notebox(m2.group(1)))
        else:
            out.append(inline(para))

    close_list()
    body = '\n'.join(out)
    body = re.sub(r'\n{3,}', '\n\n', body)
    return body, sources


if __name__ == '__main__':
    src, dst, label = sys.argv[1], sys.argv[2], sys.argv[3]
    body, sources = convert(src, label)
    open(dst, 'w').write(body + '\n')
    json.dump(sources, open(dst.replace('.tex', '.sources.json'), 'w'), ensure_ascii=False, indent=1)
    print(dst, len(body), 'chars,', len(sources), 'sources')
