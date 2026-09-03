# Handover — the climate-prediction landscape survey (deck, notes, volume)

**Workstream:** the survey deliverables for Yannick's Earth 2 representation-model
work. This is **not** the ML/fleet thread — that one has its own handover at
`claude/HANDOVER-2026-09-03.md`, and the two do not touch. Nothing here dispatches
a GPU or writes to `blauewelt/earth`.

**One-line state: everything asked for is built, fact-checked, published and
consistent. There is no work in flight. The next agent's job is either to extend
the survey (new sections, a refresh at a later date) or to mine it — it is
reference material for the paper, not a task queue.**

Written 3 September 2026 for a session starting cold, assuming only the project
docs and the published URLs below.

---

## 0 · The five things to know before touching anything

1. **The session workspace this was built in is gone.** Everything durable lives
   in two places: the **claude.ai project docs** (the eight markdown notes) and an
   **unlisted GitHub Pages path** (the built artefacts plus a source bundle).
   Both are listed in §2. There is no other copy.
2. **The content was verified, and the verification is itself an artefact.** Seven
   parallel agents re-checked ~650 claims against primary sources on 2 Sep 2026;
   ~450 confirmed, ~45 corrected, the rest wording. The per-claim findings are in
   `verify/findings_*.json` inside the source bundle. **Do not re-run the check
   blind** — read those findings first, then check only what is new or what you
   have reason to doubt.
3. **`[unverified]` tags are load-bearing.** Where a number could not be confirmed
   at a primary page, the notes say so in place rather than dropping it. Keep that
   convention. Stripping a tag without fetching the source is the single easiest
   way to degrade this material.
4. **Negative claims are the weakest statements in the corpus.** "No ML model
   ingests Argo directly", "no ML 2100 ocean-sink projection exists" and the rest
   of slide 47's list are absence-of-evidence as of 1 Sep 2026, from a bounded
   search. They are also the most rhetorically useful claims in the deck, which is
   exactly why they need re-checking before anyone leans on them in a paper.
5. **The deck, the notes and the volume must stay in agreement.** They disagreed
   once already: the fact-check corrections went into the deck and notes 04–06 but
   not into 01, 02, 03, 07, and that was only caught when the volume was built.
   If you correct one, correct all three (§6).

---

## 1 · What exists

| Artefact | What it is | Size |
|---|---|---|
| `deck.pptx` | 49-slide survey, editable, charts drawn as shapes, speaker notes on every slide | 313 KB |
| `deck-fixed-layout.pptx` | same deck, one image per slide, cannot be re-flowed by Google Slides; same notes | 5.2 MB |
| `deck.pdf` | LibreOffice render of the deck | 890 KB |
| `deck-with-notes.pdf` | 98 pages: each slide followed by a full page of its notes | 9.9 MB |
| `index.html` | web version, geometry-faithful, collapsible plain-English notes per slide, light/dark | 308 KB |
| `notes.json` | the speaker notes as data: per slide a key point, every term explained, the points that matter | 49 entries, 526 terms |
| `research-notes.pdf` | the seven notes as one 89-page typeset volume | 756 KB |
| `research-notes-latex.tar.gz` | LaTeX sources for the volume | 210 KB |
| `source-bundle.tar.gz` | **everything needed to rebuild all of the above**, plus the fact-check findings | 483 KB |

**Deck structure (49 slides).** Framing (2–4) · A Atmosphere (5–12) · B Ocean
(13–18) · C Warming (19–25) · D Carbon sink (26–29) · E AMOC (30–33) ·
F Biosphere (34–37) · G Foundations (38–42) · H Synthesis (43–47) · Sources
(48–49). Section letters map one-to-one onto the seven research notes; the
volume's Appendix A is the slide-by-slide table.

**The notes → deck ratio.** The deck is about a fifth of the notes. Section E
carries 1,382 words of slide text and 1,832 of speaker notes against 4,779 in
note 05. What the slides keep: headline numbers, comparison tables in reduced
form, the Earth 2 implication. What only the notes carry: sourcing detail, data
inventories, approach matrices, `[unverified]` flags, open-problem lists.

---

## 2 · Where everything lives

### Published (durable, unlisted, no CI)

Base: `https://blauewelt.github.io/r/29e2f30b8f469329097ebfb7/`

    files.html                     browsable index of everything below — start here
    README.md                      the same index, for anyone browsing the repo on github.com
    HANDOVER.md                    this document
    index.html                     the web deck
    deck.pptx                      editable deck
    deck-fixed-layout.pptx         image-per-slide deck
    deck.pdf                       slide render
    deck-with-notes.pdf            slides interleaved with notes
    notes.json                     speaker notes as data
    research-notes.pdf             the 89-page volume
    research-notes-latex.tar.gz    volume LaTeX sources
    source-bundle.tar.gz           full rebuild bundle, with a README of build commands
    notes/                         the seven research notes + the running ledger, as loose markdown
    verify/                        the seven fact-check agents' findings and summaries
    src/deck/                      pptxgenjs sources and build scripts
    src/volume/                    the LaTeX volume's converter, master file and chapters

Everything is present twice on purpose: loose (browsable and greppable directly
on github.com, and diffable across future revisions) and inside
`source-bundle.tar.gz` (one download that rebuilds the lot). If you change a
source file, change both.

Repo `blauewelt/blauewelt.github.io`, branch `main`, path `r/<slug>/`. The slug is
opaque by request — the link is unguessable but public to anyone holding it. Last
three commits: `73844c5` (source bundle), `2bb0aa7` (volume), `dbdaa29`
(fact-checked deck revision).

**Pushing here:** the session git proxy refuses this repo, so use the Git Data
API path — PAT written to `/home/claude/.gh_pat` via a quoted heredoc (never on a
command line), then
`node /home/claude/base/scripts/git_api_push.mjs --branch main`. The PAT itself is
in the project doc `claude/github-access.md`. Never force-push `main`. Pages takes
about a minute to serve a new commit.

### Project docs (claude.ai, this project)

    claude/climate-prediction-landscape-survey-2026-09-01.md   the running handoff for the survey itself
    claude/research-2026-09-01-01-ai-weather-s2s.md            note 01
    claude/research-2026-09-01-02-ocean-forecast-coupled-emulators.md
    claude/research-2026-09-01-03-warming-trajectories.md
    claude/research-2026-09-01-04-ocean-carbon-sink.md
    claude/research-2026-09-01-05-amoc.md
    claude/research-2026-09-01-06-ocean-biosphere.md
    claude/research-2026-09-01-07-foundation-models-benchmarks-data.md

All eight are current as of 3 Sep 2026 and carry the fact-check corrections. The
survey handoff doc has the full running changelog including every correction by
name; this document is the orientation, that one is the ledger.

### Artifact

`https://claude.ai/code/artifact/a22d1d67-de75-4a07-9398-770f5a9b76ce` — the web
deck, same content as `index.html`. Republishing to the same file path keeps the
URL; publishing without passing `url` creates a *different* artifact, so pass it.

---

## 3 · How to rebuild anything

Unpack `source-bundle.tar.gz`; its `README.md` has the commands. In short:

**Deck** (node + pptxgenjs; LibreOffice and poppler for QA; Playwright for the
notes PDF):

    cd deck
    node build.js                                          # -> the .pptx
    python3 recompress.py <that>.pptx deck-c.pptx           # pptxgenjs writes STORED; deflate it
    soffice --headless --convert-to pdf deck-c.pptx
    pdftoppm -png -r 150 deck-c.pdf pg                      # then quantize to 128 colours
    node buildimg.js && python3 recompress.py deck-fixed-layout.pptx deck-fixed-layout-c.pptx
    node notespdf.js                                        # 98-page interleaved PDF
    node html.js && node shotq.js                           # web version + overflow check

Slide content is in `part1.js` (slides 1–12), `part2.js` (13–25), `part3.js`
(26–37), `part4.js` (38–49). `helpers.js` holds the palette (`C`), the fonts
(Georgia headings / Calibri body), the layout primitives (`title`, `table`,
`card`, `stat`, `barChart`, `sourceLine`) and the notes wiring. `list.js` prints
the slide order — run it before editing so you are editing the slide you think.

**Volume** (texlive + python3):

    cd volume
    for n in 01 02 03 04 05 06 07; do python3 md2tex.py ../research/${n}_*.md ch${n}.tex ch:${n}; done
    pdflatex volume.tex && pdflatex volume.tex && pdflatex volume.tex

`sources.tex` is regenerated by merging the `ch*.sources.json` files `md2tex.py`
emits — dedupe by first URL, keep the longest description, collect the citing
chapter numbers, wrap each in `\item … \textcolor{ink2}{[§n]}`. 269 distinct
sources from 280 lines.

---

## 4 · Design decisions that are easy to undo by accident

- **Charts are drawn as shapes, not native OOXML charts.** Native charts are the
  main thing Google Slides mangles on import. `barChart` in `helpers.js` draws
  rectangles and text. Do not "improve" this by switching to `addChart`.
- **`pptxgenjs` writes `<a:tr h="0">` table rows and an uncompressed zip.** The
  zero-height rows are the mechanism behind Google Slides re-flowing tables;
  `recompress.py` fixes the compression. Both matter for the stated goal, which
  is that the deck renders correctly in Google Slides.
- **The fixed-layout deck exists because that goal cannot be fully met.** No
  Slides API connector is available in this environment, and the Drive connector
  refuses PPTX→Slides conversion ("Invalid conversion requested"), so the import
  could never be measured from the sandbox. The image deck is the guaranteed
  fallback: Slides cannot re-flow what is a picture. If a Slides API connector
  ever appears, building natively through it is the direct path and would make
  the fallback unnecessary — that is the single biggest available improvement.
- **Metric-compatible fonts:** Georgia → Gelasio, Calibri → Carlito. The
  LibreOffice render substitutes DejaVu Serif for Georgia, which is *wider*, so
  the QA render is a pessimistic view of overflow. Title sizing in `title()` is
  adaptive for exactly this reason.
- **Speaker notes are data, not prose in the slide files.** They live in
  `notes.json` and are injected by `base()` in `helpers.js`. The HTML build reads
  the same file. Edit the JSON, never the generated output.
- **Notes explain every field-specific term in plain English.** Yannick is new to
  climate science; "physics model", "reanalysis", "quintile", "Sv" are all defined
  in place. Keep that register — it is the point of the notes, not padding.
- **The volume keeps each note's own section numbering** (`\notesection`, which is
  `\subsection*` plus a manual ToC entry), because the prose cross-references
  those numbers ("see §1.4"). Only the seven chapters are auto-numbered. Turning
  the sub-headings back into numbered sections would silently break every internal
  reference.
- **Tables of ≥8 columns are split into two landscape half-tables sharing the key
  column.** Eleven columns of running prose on one page is unreadable at any type
  size. `table_tex` in `md2tex.py` does this; `_widths` sets column widths by
  sqrt-compressed mean content length with a floor from the longest unbreakable
  word, and `softbreak` inserts `\allowbreak` in long paths so cells stop
  colliding.
- **`md2tex.py` targets pdflatex with OT1**, so bare `<`, `>` and `|` must be
  escaped to math mode or they render as inverted punctuation. That bug shipped
  once and was caught visually, not by the log.

---

## 5 · What was corrected, and what is still soft

The full list is in the survey handoff doc and in `verify/findings_*.json`. The
substantive corrections, so you do not reintroduce them:

- **GLONET reaches 5 274 m, not 640 m** — its 21 levels span 0.49–5 274 m, nine of
  them below 1 000 m. The conclusion survives (those levels are coarse and
  unvalidated against observations) but the number was wrong by an order of
  magnitude on three slides and a chart.
- **CMIP7: all seven emission-driven scenarios are Tier 1**; only the
  concentration-driven HC/LC variants are Tier 2.
- **AI Weather Quest scores weeks 3 and 4 only** (days 19–25, 26–32), on
  **quintiles**, not weeks 3–6 on terciles.
- **Model-weight licences are more restrictive than "open weights" suggests:**
  GraphCast, GenCast and Pangu weights are CC BY-NC-SA (non-commercial); Prithvi
  WxC is CDLA-Permissive-2.0; NeuralGCM weights are CC BY-SA; ESFM is MIT (only
  its paper is NC). Always check the *weights* licence, not the code licence.
- **AMOC:** Pita 2024's −0.02 Sv is *total* freshwater transport; the bistability
  diagnostic is F_ov = −0.15 ± 0.08 Sv, and it comes from AXMOC, not the SAMBA
  moorings. Ditlevsen's published 95 % interval is 2037–2109 (2025–2095 is the
  press release). RAPID statistics are from data v2023.1.
- **Carbon:** the atmospheric-O₂ (APO) method works because ocean CO₂ uptake is
  *uncoupled* from O₂, not coupled — the note had the mechanism backwards. SOCAT
  v2026 is 44 M observations. The sink is ~30 % of emissions, not "a quarter".
- **Attribution:** the S2S bottleneck paper is Minobe et al. 2022, not "Brodie";
  the hot-model co-author is Nielsen-Gammon, not Nijsse; Climate DT has 118
  authors, not 135; GOBAI-O₂ used 1 022 floats, not ~1 800; ORBIT ran on 49 152
  GPUs and ORBIT-2 on 65 536 — the two were conflated.

**Still unverified at a primary page** (tagged in place, worth an hour if anyone
depends on them): HealDA described as "generative"; ORBIT's data details;
ORCA-DL's 1 000 m depth; FuXi-Ocean's training data; the AR6 24 %/39 % AMOC
figures; Kapur 2026; and every absence claim on slide 47.

---

## 6 · If you change anything, change it in three places

The content exists as slide text, as speaker notes, and as research-note prose.
A correction has to land in all three or they drift.

1. **Slide text** — `deck/part1.js` … `part4.js`.
2. **Speaker notes** — `deck/notes.json` (and the HTML build picks it up).
3. **Research note** — `research/0N_*.md`, then re-run `md2tex.py` for that
   chapter and recompile the volume.

Then rebuild everything (§3), re-deliver the files, republish the artifact to the
**same file path**, push to the Pages repo, and update
`claude/climate-prediction-landscape-survey-2026-09-01.md` with what changed.
The volume's "Verification status" section claims the corrections are folded in —
if you correct something and skip the volume, that sentence becomes false.

---

## 7 · Yannick's standing preferences for this material

- New to climate science: **explain field-specific terms in plain English**, in
  place, without making him look anything up.
- Deliverables as **PPTX (Georgia/Calibri) plus a hosted HTML page**; the real
  goal is that the slides **render correctly in Google Slides**, which is why the
  fixed-layout deck and the shape-drawn charts exist.
- **Alignment must be geometric, not auto-flowed** — his experience is that the
  PPTX → Google Slides converter destroys auto-flow layouts. The HTML build
  mirrors the deck's geometry (rows grouped by y, grid columns proportional to
  widths, fixed-layout tables with colgroups) for the same reason.
- An **opaque GitHub link is fine**, and he wants the link pasted in chat.
- The LaTeX volume should **match `paper/paper.tex`'s style** (10pt article, a4
  2.6 cm margins, booktabs, hyperref, numbered `\bibitem` list).

---

## 8 · Where this connects to the paper

`paper/paper.tex` in this project is the technical report on the North Atlantic
codec and its transport read-out. The survey is its literature context, and the
two share subject matter but nothing else — the paper reports measured results
from the codec, the survey reports what the field has published.

The pieces of the survey most likely to be useful there:

- **§5 of the volume (AMOC)** covers the same observing systems the paper's
  transport target comes from: RAPID, MOVE, OSNAP, SAMBA/AXMOC, and the
  reconstruction literature the paper's Related Work already cites.
- **Slide 47 / the open-problem sections** are the "nobody has done this" list the
  paper's contribution is positioned against. Both documents make absence claims;
  they should agree, and today they were written independently.
- **The volume's Appendix B** is 269 primary sources with URLs, which is a
  superset of the paper's bibliography and the fastest way to find a citation for
  a claim about the field.

One thing to watch: the paper's Related Work and the survey were fact-checked
separately and to different standards. The survey's numbers have been through the
seven-agent pass; the paper's have not.

**Parallel work you do not own.** Two or three sessions share the `blauewelt/earth`
repo and run the modelling side: the fleet/operator thread, a fleet-watch, and a
cone-codec thread (experiment **E-069**, a cone-native codec, JAX-ported and not
yet dispatched as of 3 Sep 2026). Their state is in
`claude/HANDOVER-2026-09-03.md` and `claude/expectations.md`, and their plans live
in `ml/plans/` in that repo. **This workstream does not write to `blauewelt/earth`
and should not start** — if the survey needs to say something about the cone model
or any other in-house experiment, read their plan first and coordinate, because
their design is moving and the survey is a snapshot. The reverse also holds: the
survey's absence claims ("nobody has done X") are the natural framing for that
work's contribution, so they will get cited, which is another reason §5's
unverified list matters.

---

## 9 · Open, if anyone wants it

1. **A native Google Slides build.** The stated goal, still unmet, and unmeetable
   from this sandbox today. Needs a Slides API connector. Everything else about
   the deck is a workaround for its absence.
2. **Refresh the survey at a later date.** It is a snapshot of 1 Sep 2026 and the
   field moves monthly. The structure would survive a refresh; the numbers would
   not. A refresh is a re-fetch of the 269 sources, not a rewrite.
3. **Verify the absence claims properly.** See §5. They carry the most weight and
   the least evidence.
4. **Reconcile the paper's Related Work against the survey**, in both directions.
5. **A version of the deck for a different audience.** The current one is calibrated
   for a newcomer to climate science who is expert in ML. An audience of
   oceanographers would want the opposite emphasis, and the notes would carry the
   ML definitions instead.
