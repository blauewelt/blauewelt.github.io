# One-shot prompt: survey deck with plain-English speaker notes

Paste everything below the line into a fresh Claude session that has a sandbox
(Cowork or Claude Code). It reproduces the class of deliverable built on
1–3 September 2026: a survey deck as PPTX with speaker notes on every slide,
and a PDF where every second page is the notes for the slide before it.

The `PARAMETERS` block at the top is the only part you need to edit to retarget
it. Left as written, it reproduces the climate-prediction survey.

---

## PARAMETERS

    TOPIC:      the climate-prediction research landscape — what has been tried,
                which approaches and architectures exist, and what data they use
    SCOPE:      predicting everything: weather and ocean currents; warming
                trajectories for air and ocean; ocean carbon uptake; the AMOC;
                the ocean biosphere; foundation and representation models
    AS-OF DATE: today (state it explicitly on the title slide and in every
                "as of" claim)
    LENGTH:     survey-dense, 45–50 slides including section dividers
    AUDIENCE:   an ML researcher who is new to this field. Assume fluency in
                machine learning and none in the domain
    FRAMING:    I am building a representation/embedding model of the Earth
                state. Every section should end by saying what that model would
                have to do that existing systems do not
    OUTPUTS:    <slug>.pptx, <slug>-slides-with-notes.pdf

---

## THE TASK

Produce a survey deck on TOPIC covering SCOPE, at LENGTH, for AUDIENCE, framed
by FRAMING. Deliver the OUTPUTS. Work autonomously; do not ask me to confirm
the plan.

Two hard requirements shape everything:

1. **Every slide carries speaker notes**, embedded in the PPTX itself, that
   explain every field-specific term in plain English. I should never have to
   look a term up. "Physics model", "reanalysis", "quintile", "Sv" all get
   defined in place, at first use, in the notes.
2. **The deck must survive import into Google Slides.** That constraint decides
   several build choices below; do not trade it away for prettier output.

---

## PHASE 1 — RESEARCH FIRST, AND ONLY FROM PRIMARY SOURCES

Do not open any document-format skill, and do not write a single slide, until
this phase is finished. Building the container before you have the contents
anchors the whole deck on layout instead of evidence.

Split SCOPE into 6–8 topic areas and dispatch one subagent per area **in
parallel, in a single message**. Each writes a markdown research note to
`research/NN_topic.md`.

Rules every subagent follows, stated in its prompt:

- **Fetch the primary source.** arXiv and journal pages, model cards, GitHub
  repos, institutional press releases, data-provider documentation. A secondary
  summary is a lead, not a citation.
- **Quote numbers from the source you actually opened.** If you did not open it,
  do not state the number.
- **Tag what you could not confirm.** Anything from training memory that you
  could not verify at a primary page gets `[unverified]` inline. Do not drop it
  and do not launder it — the tag is the point.
- **Record the licence of model weights, not just of code.** They differ, often
  materially.
- **Structure:** one-paragraph summary; state of the art with dates; a
  comparison table of systems (name, date, architecture, training data,
  outputs, headline result, open/licence, operational status); a data
  inventory; predictability limits; open problems; a sources list of
  `- Description: URL` lines.
- **Be specific about absence.** "No system does X" is the most useful and least
  reliable kind of claim. State the search you did that supports it.

When all notes are back, write a short handoff note summarising the headline
findings and the cross-cutting pattern. That pattern is the deck's argument.

## PHASE 2 — ARCHITECTURE BEFORE SLIDES

Write the slide list before writing slide code. One lettered section per
research note, each opening with a divider slide, plus:

- a framing section: the questions the deck answers; a one-page matrix of
  who leads each (sub-domain × time-horizon) cell; the approach families
- a synthesis section: a coverage matrix, a gap map, design implications for
  FRAMING, and an honest list of what nobody has done
- two source slides

Each content slide gets one claim as its title — a sentence, not a label. "How
deep does ML go? Interior reach of 2026 systems versus what the questions need"
beats "Depth". Aim for one table, one chart, or three cards per slide; never
all three.

## PHASE 3 — BUILD, WITH THE CONSTRAINTS THAT MATTER

Use **pptxgenjs** via node, `LAYOUT_WIDE` (13.333 × 7.5 in). Split slide code
across `part1.js … part4.js` with a shared `helpers.js` holding the palette,
fonts and layout primitives (`title`, `table`, `card`, `stat`, `barChart`,
`sourceLine`). Keep a `list.js` that prints slide numbers and titles.

Non-obvious constraints, each of which cost real time to discover:

- **Fonts:** Georgia headings, Calibri body — they have metric-compatible
  open substitutes (Gelasio, Carlito), so line breaks survive the trip through
  Google Slides.
- **Draw charts as shapes.** Native OOXML charts (`addChart`) are the single
  worst thing for Google Slides import. Build bar charts from rectangles and
  text boxes instead.
- **Recompress the file.** pptxgenjs writes an uncompressed (STORED) zip.
  Rewrite every entry with `ZIP_DEFLATED` — read all entries first, then write
  new `ZipInfo` objects; mutating them in place corrupts the archive.
- **Set table formatting at table level**, per-cell only for overrides.
  pptxgenjs emits `<a:tr h="0">` row heights, which is the mechanism behind
  Google Slides re-flowing tables; keeping cell markup minimal limits the damage.
- **Size titles adaptively** by character count, and reserve height for two
  lines. The QA renderer substitutes DejaVu Serif for Georgia, which is wider,
  so what fits in the render fits everywhere.

Also produce a **fixed-layout variant**: render each slide to PNG at 150 dpi,
quantise to a 128-colour palette, and build a second PPTX of one full-bleed
image per slide, carrying the same notes. Google Slides cannot re-flow a
picture. This is the fallback when fidelity matters more than editability.

## PHASE 4 — SPEAKER NOTES AS DATA

Notes live in `notes.json`, one object per slide, and are injected by the
helper that creates each slide. Never type notes into the slide files.

    { "n": 14,
      "takeaway": "one sentence you could say out loud",
      "terms": [["GLORYS12", "Mercator Ocean's global ocean reanalysis: ..."]],
      "points": ["what matters on this slide", "..."] }

Rendered into the notes field as `KEY POINT` / `TERMS EXPLAINED` /
`WHAT MATTERS ON THIS SLIDE`.

The terms list is the deliverable, not decoration. Every acronym, every unit,
every institution, every method name that appears on the slide gets an entry
written for AUDIENCE. Explain the *thing*, not the expansion of the letters:
"reanalysis — a physics model run over the past, constantly nudged toward
observations, to produce a best guess of what the weather actually was on a
regular grid" is useful; "reanalysis — a retrospective analysis" is not.

Expect 130–650 words of notes per slide, and several hundred defined terms
across the deck. Much less than that is under-explained.

## PHASE 5 — THE INTERLEAVED PDF

Build an HTML document, one page per element, and print it to PDF with
headless Chromium (`@page { size: 13.333in 7.5in; margin: 0 }`):

- **odd pages:** the rendered slide image, full bleed
- **even pages:** the notes for the slide before it — header with slide number
  and title, key point, the terms in 1–3 columns depending on how many there
  are, the points panel, footer

Auto-fit the type geometrically: start at ~12pt and shrink in 0.2pt steps until
every element's measured bottom clears the footer *and* stays inside the page.
Checking `scrollHeight` alone silently misses overflow in multi-column layouts —
measure the elements. Report the minimum font size the fit produced; if it goes
below ~10pt, the note is too long for the page and should be tightened instead.

## PHASE 6 — VERIFY BEFORE DELIVERING

Three gates, all of which must pass:

1. **Fact-check.** Build one packet per deck section (slide text plus its
   notes) and dispatch one subagent per packet **in parallel** to re-verify
   every claim against the primary sources. Each returns structured findings:
   `{slide, where, claim, verdict: confirmed|corrected|nuance|unverified,
   correction, source, severity}`. Then apply every correction — to the slide
   text, to `notes.json`, **and to the research note it came from**. All three
   drift apart otherwise, and the drift is invisible until someone rebuilds
   from a source you forgot.
2. **Look at the render.** Convert to PDF with LibreOffice, rasterise with
   `pdftoppm`, and actually view the images, in contact sheets of 4–6. Overflow,
   collisions and clipped tables do not appear in the code and do not appear in
   any log. Fix and re-render until clean.
3. **Prove the notes are in the file.** Open the finished PPTX with python-pptx
   and assert notes are present and non-empty on every slide; print the word
   count per slide. Do not claim notes are embedded without this check.

## DELIVERABLES

Send me, as files:

- the editable PPTX, notes on every slide
- the fixed-layout PPTX, same notes
- the slides+notes interleaved PDF
- the plain slide PDF
- `notes.json`

Then tell me, briefly: the deck structure, what the fact-check corrected, and
anything you could not verify. Do not re-describe the slides — I can open them.

## TRAPS, PRE-EMPTED

- Do not use `addChart`. See Phase 3.
- Do not skip the recompress step; the file is ~9× larger without it.
- Do not trust a clean build. Build success says nothing about layout.
- Do not strip an `[unverified]` tag without fetching the source.
- Do not let the slide text, the notes and the research notes diverge.
- If a Google Slides API connector is available, building natively through it is
  the direct path and makes the fixed-layout fallback unnecessary. Check first.
  A Drive connector is not a substitute — PPTX→Slides conversion through it
  fails with "Invalid conversion requested".
- Long unbroken tokens (URLs, model paths) in narrow table cells spill into the
  neighbouring column. Insert break opportunities after `/` and `-`.
