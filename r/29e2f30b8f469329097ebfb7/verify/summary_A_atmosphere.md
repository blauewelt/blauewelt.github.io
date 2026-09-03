# Verification summary — packet A (slides 2–12, atmosphere)

**What was checked.** Every number, date, venue, architecture/parameter/resolution figure, training-data statement, skill claim, licence and operational date on slides 6–12, plus the atmosphere row and the term definitions on slides 2–5, against primary sources: arXiv papers (FGN, GenCast, GraphCast, FCN3, Pangu, FuXi, FengWu, FuXi-ENS, ArchesWeather, Stormer, Prithvi WxC, ORBIT, AIFS-DOP, AIFS-SUBS, AIFS surface-ocean, STRATA, PMP framework, ORCA-DL, FuXi-ONS, ADAF-Ocean, ChaosBench, WB2), Nature/Nat. Commun./npj AI/JGR/GMD pages, ECMWF newsletters 182/185/186/187 and news pages, NOAA SCN 25-89, Hugging Face model cards, GitHub licence files, DeepMind/Microsoft/NVIDIA/WindBorne posts. ~118 claims confirmed; 30 findings logged (5 corrections, 6 unverified, 19 nuances).

**Corrections needed.**
1. **AI Weather Quest (slides 3, 11, 12):** periods are days 19–25 and 26–32 (week-3/week-4 leads), not "weeks 3–4 and 5–6"; T2m/TP/MSLP are scored as *quintile*, not tercile, probabilities.
2. **HRES definition (slide 6 note):** since Cycle 50r1 (12 May 2026) HRES is no longer run separately — it became the ENS Control; ENS has been at 9 km since 2023, so "high-resolution" no longer distinguishes it.
3. **Licences:** GraphCast and GenCast weights are CC BY-NC-SA 4.0 (non-commercial), not CC-BY-4.0; Prithvi WxC weights are CDLA-Permissive-2.0 (code MIT), not Apache-2.0; NeuralGCM weights CC BY-SA 4.0. The "CC-BY 4.0 is the norm" card overstates uniformity.
4. **GraphDOP "~81 billion obs (7 TB)"** not found in any ECMWF source; NL 182 says >250 billion observations / 2.5 TB.

**Important nuances.** AIFS-DOP trains on *gridded, harmonised* observations (not "raw"); Aardvark beats GFS on "several", not "most", targets; GraphDOP matches IFS upper air only to 12 h; Hwang et al. find blocking frequency reproduced at weeks 1–2, diverging at 3–4; AIFS ENS "1 min" is the O96 configuration; slide-7 subtitle "all ERA5 0.25°" is contradicted by its own rows.

**Still unverified.** HealDA "generative"; ORBIT training data; ORCA-DL 1 000 m bottom depth and "only system" claim; FuXi-ONS "GLORYS-class"; AI-model-analog quote "in line with operational S2S"; 100–200× cost for FuXi-S2S (only AIFS-SUBS's 200× is sourced).
