# Verification packet C_warming: Section C (warming trajectories: approaches, 2026 numbers, CMIP7, acceleration debate, ocean warming, decadal)



==================== SLIDE 19 ====================

--- SLIDE TEXT (as rendered) ---
C
Warming trajectories: how much will air and ocean warm?
Six approach families, one assessed sensitivity range, and a live debate about acceleration.
ESM ensembles (CMIP6 → CMIP7), simple climate models, emulators, observational constraints, initialized decadal prediction, direct ML
Where the numbers stand on 1 Sep 2026 — and why the Earth energy imbalance is the best-constrained target
What ML has and has not contributed
Climate prediction landscape · 1 Sep 2026 · 19


--- SPEAKER NOTES ---
KEY POINT: Section C is about the headline question — how much will the air and the ocean warm — and shows that the answer comes from six different tool families, none of which is a machine-learning model.
TERMS:
• Warming trajectory — The path of global average temperature through time under a given emissions future.
• Assessed sensitivity — The IPCC's judged range for how much the planet warms per doubling of CO₂ (see slide 21 for the numbers).
• Acceleration debate — The live argument over whether warming has sped up since about 2015 beyond what climate models expected.
• Earth energy imbalance (EEI) — The difference between sunlight absorbed and heat radiated back to space, in watts per square metre. Positive means the planet is gaining heat; it is the most direct measure of how out-of-balance the climate is.
POINTS:
• Three themes: the six approach families (physics ensembles, simple models, emulators, observational constraints, decadal prediction, direct statistics/ML); where the numbers stand on 1 September 2026; and what ML has and has not contributed.


==================== SLIDE 20 ====================

--- SLIDE TEXT (as rendered) ---
Six ways to produce a warming number — and where representation learning could enter each
| Approach | What it predicts | Horizon | Key inputs | Typical uncertainty / status | Where ML representation helps |
| --- | --- | --- | --- | --- | --- |
| ESM / CMIP multi-model ensemble | Full 3-D climate incl. GMST, OHC, SST, extremes, per scenario | 2025–2100 (–2300) | Emission/concentration, aerosol, land-use forcing; ICs | AR6 very-likely range ≈ ±0.7–1.2 °C per scenario by 2081–2100; spread set by cloud feedback / ECS; "hot models" screened by TCR | Learned parameterisations, hybrid cores (NeuralGCM), fast emulators for large ensembles |
| Simple climate models (FaIR, MAGICC7, Hector, OSCAR, 2-layer EBM) | GMST, ERF, concentrations, OHC — probabilistic | 1750–2500 | Emissions; calibration to observed GMST, OHC, ERF and assessed ECS/TCR (fair-calibrate v1.4.1) | 5–95 % ≈ ±0.5–1 °C by 2100 per pathway; pattern-blind | Learn state-dependent feedback / ocean-uptake efficiency from ESMs + obs |
| Emulators & pattern scaling (MESMER v1.0.0 Jun 2026, ClimateBench, FaIRGP) | Spatial fields conditional on GMST or emissions, with variability | as parent ESM | ESM output; GMST or emission trajectories | Inherit parent ESM sensitivity; 100 realisations in 20 s–2 min (MESMER, 58 CMIP6 models) | Core use case: forced pattern + variability manifold; conditional generative models |
| Observational constraints (energy budget, emergent constraints, EEI tracking) | ECS/TCR distributions, attributable warming, EEI trend | diagnostic | CERES, Argo OHC, GMST records, forcing inventories, paleo | ECS likely 2.5–4 °C (AR6); Sherwood 2020 66 % range 2.6–3.9 K; EEI ±0.2 W m⁻² absolute | Detection/attribution networks; fingerprints separating forced vs internal; multi-sensor fusion |
| Initialized decadal prediction (DCPP, WMO Lead Centre) | Annual GMST 1–10 yr ahead, threshold probabilities | 1–10 yr | Ocean/atmosphere initial state + near-term forcing | WMO 2026–2030: 1.3–1.9 °C; ENSO phase is the swing factor | Model-analog networks, learned initialisation, ML ENSO feeding years 1–3 |
| Direct statistical / ML (changepoint, ANN time-to-threshold) | Warming rate, acceleration, year of 1.5 / 2 °C | diagnostic + 5–30 yr | Observed GMST maps/series; CMIP6 for training | ±5 yr on the 1.5 °C crossing; acceleration significance contested | Transfer ESM → obs; spatial fingerprints more detectable than the global mean |

Status of ML in the headline number
As of Sep 2026 no ML or foundation model is used to produce headline global-warming projections. ACE2’s authors: "we do not expect ACE2 to be able to properly simulate the response to strong climate change". ML is used as SST-forced atmospheric emulator, downscaler, variability generator and post-processor.
Sources: IPCC AR6 WGI SPM; Sherwood et al. Rev. Geophys. 2020; Smith et al. GMD 2024 (fair-calibrate); MESMER GMD 19:5669 (2026); npj CAS 2025 (ACE2); WMO GADCU 2026–2035; Diffenbaugh & Barnes PNAS 2023.
Climate prediction landscape · 1 Sep 2026 · 20
C · Warming


--- SPEAKER NOTES ---
KEY POINT: Global-warming projections come from a stack of tools that trade physical completeness for speed — and as of 2026, no machine-learning or foundation model is used to produce the headline number.
TERMS:
• Multi-model ensemble — Many different climate models run on the same scenario; the spread between them is one measure of uncertainty.
• Forcing — Anything that pushes the energy balance: greenhouse gases, aerosols (air pollution particles), land-use change, the sun, volcanoes.
• Very-likely range — IPCC language for a 90 % probability range.
• Cloud feedback — How clouds change as the planet warms — the largest source of disagreement between models.
• ECS / TCR — Equilibrium climate sensitivity: eventual warming per CO₂ doubling. Transient climate response: warming at the moment CO₂ doubles when it rises 1 % per year. TCR is what matters this century.
• ‘Hot models’ — CMIP6 models whose sensitivity is above the assessed range; screening or weighting them out is now standard.
• FaIR, MAGICC7, Hector, OSCAR — Named simple climate models — a handful of equations that turn emissions into forcing and global temperature in milliseconds.
• Two-layer EBM — Energy-balance model with a fast surface layer and a slow deep-ocean layer — the minimal physics of transient warming.
• fair-calibrate — The documented procedure for tuning FaIR to match observed temperature, ocean heat, forcing and the assessed sensitivity.
• Pattern scaling / MESMER — Statistical methods that map a global temperature number onto local patterns and add realistic year-to-year noise.
• ClimateBench, FaIRGP — A benchmark for emissions-to-climate emulation; a Gaussian-process emulator built on FaIR.
• ERF — Effective radiative forcing — the standard measure of a forcing's strength in W m⁻².
• CERES, Argo OHC — The NASA satellite that measures Earth's radiation budget; the ocean heat content estimated from Argo floats. Two independent ways to measure the energy imbalance.
• Paleo — Evidence from past climates (ice ages, warm periods).
• Changepoint / ANN time-to-threshold — Statistical detection of when a trend changed; neural networks trained on climate models to estimate the year 1.5 °C is crossed.
POINTS:
• Rows 1–2 produce the official numbers; rows 3–6 refine, constrain or accelerate them.
• ACE2's own authors say it cannot properly simulate a CO₂ doubling; ML is used as a fast atmosphere driven by prescribed SST, as a downscaler and as a post-processor.
• The last column is the opportunity list: learned parameterisations, learned ocean heat-uptake, fingerprint detection, model-analog forecasting.


==================== SLIDE 21 ====================

--- SLIDE TEXT (as rendered) ---
Where the numbers stand on 1 September 2026
Multi-dataset means (WMO, IGCC) run 0.03–0.1 °C cooler than ERA5 because of baseline and ocean-dataset choices, not method

1.60 °C
1.44 ± 0.13 °C
1.37 °C
130 GtCO₂
2024 vs 1850–1900 in ERA5 — first calendar year above 1.5 °C; 1.51 ± 0.13 °C in the IGCC multi-dataset mean
2025 (WMO 8-dataset mean; 2nd or 3rd warmest); ERA5 1.47 °C; 2023–25 three-year mean 1.48 °C
human-induced warming in 2025, rising at 0.27 [0.2–0.4] °C per decade over 2016–2025 (Indicators of Global Climate Change 2025)
remaining 50 % carbon budget for 1.5 °C from 1 Jan 2026 (~3 years of emissions); 2 °C: 1 050 GtCO₂

1.04 W m⁻²
+23 ± 8 ZJ
21.1 °C
75 %
Earth energy imbalance 2006–2025 (IGCC), >2× 1976–95; CERES-based 1.8 W m⁻² in 2023, trend +0.45 W m⁻² per decade (Mauritsen et al. 2025)
0–2 000 m ocean heat content gain in 2025, another record; trend 0.32 ± 0.14 W m⁻² per decade for 2005–2025 vs 0.14 for 1960–2025 (Pan, Cheng et al. 2026)
record daily extrapolar SST on 22 Aug 2026, beating Mar 2024; July 2026 the joint-warmest July (NOAA); El Niño strengthening
chance the 2026–2030 five-year mean exceeds 1.5 °C (WMO annual-to-decadal update, 28 May 2026); 91 % at least one year; <1 % any year above 2 °C
| Quantity | Value |
| --- | --- |
| Assessed sensitivity (AR6) | ECS 3 °C (likely 2.5–4, very likely 2–5); TCR 1.8 °C (likely 1.4–2.2) |
| 2100 warming, policy-based | UNEP EGR 2025: current policies up to 2.8 °C; NDCs 2.3–2.5 °C. CAT (Nov 2025): current policies 2.6 °C; pledges & targets 2.2 °C (1.8–2.8) |
| 1.5 °C crossing (20-yr mean) | IGCC: human-induced warming reaches 1.5 °C around 2030; AR6/UNEP: early 2030s; Diffenbaugh & Barnes ANN: 2033–2035 |
| Institutional clock | CMIP7 Fast Track Tier-1 runs from mid-2026; IPCC AR7 timeline still undecided after IPCC-64 (Mar 2026), deferred to IPCC-65 (Oct 2026) |
Sources: C3S (14 Jan 2026, Aug 2026 bulletin); WMO (14 Jan, 23 Mar, 28 May, 12 Aug 2026); Forster et al. ESSD 18:3889 (2026); Pan/Cheng AAS 2026; Mauritsen AGU Adv. 2025; UNEP EGR 2025; CAT Nov 2025; IISD ENB IPCC-64.
Climate prediction landscape · 1 Sep 2026 · 21
C · Warming


--- SPEAKER NOTES ---
KEY POINT: As of 1 September 2026: 2024 was the first calendar year above 1.5 °C, human-caused warming is 1.37 °C and rising 0.27 °C per decade, the 1.5 °C carbon budget is about three years of emissions, and the ocean set another heat record.
TERMS:
• 1850–1900 baseline — The ‘pre-industrial’ reference period against which warming is measured.
• ERA5 vs multi-dataset means (WMO, IGCC) — Different groups estimate global temperature slightly differently; ERA5 runs ~0.05–0.1 °C warmer than the multi-dataset average mainly because of baseline choices, not method.
• Human-induced warming — The part of observed warming attributed to human activity, after removing natural year-to-year variability (El Niño, volcanoes, the sun).
• IGCC — Indicators of Global Climate Change — an annual peer-reviewed update of the key IPCC numbers between reports.
• Remaining carbon budget — How much more CO₂ can be emitted while keeping a 50 % chance of staying under a temperature limit.
• W m⁻² (watts per square metre) — The unit of energy flux; 1 W m⁻² across the whole planet is an enormous amount of heat.
• ZJ (zettajoule) — 10²¹ joules; the ocean gains tens of ZJ per year.
• Extrapolar SST — Sea-surface temperature averaged between 60°S and 60°N (excluding polar regions).
• WMO annual-to-decadal update — The World Meteorological Organization's yearly forecast for the next five years, made from initialised climate models.
• NDCs — Nationally Determined Contributions — countries' pledges under the Paris Agreement.
• UNEP Emissions Gap Report / Climate Action Tracker — Annual assessments of where current policies and pledges lead by 2100.
• 20-year mean crossing — The Paris 1.5 °C limit refers to a long-term average, not a single year; crossing it is dated to the centre of the 20-year window.
• CMIP7 Fast Track, IPCC AR7 — The next round of climate-model experiments and the next IPCC assessment report.
POINTS:
• The energy-imbalance numbers (1.04 W m⁻² for 2006–25; 1.8 in 2023) are arguably the most important: the imbalance has doubled in two decades.
• Ocean heat content rose 23 ZJ in 2025 — another record; the warming rate itself has more than doubled since 2005.
• The 2026–2030 five-year mean has a 75 % chance of exceeding 1.5 °C (WMO); the long-term crossing is expected around 2030.


==================== SLIDE 22 ====================

--- SLIDE TEXT (as rendered) ---
CMIP7 scenarios: no more no-policy baselines, and no future without 1.5 °C overshoot
ScenarioMIP-CMIP7 (van Vuuren, O’Neill, Tebaldi et al., GMD Apr 2026). Bars = indicative 2100 warming from simple-model estimates (Carbon Brief explainer); Tier 1 in teal.
INDICATIVE 2100 WARMING (°C)

What changed vs CMIP6
1.6
VL · Very Low

Emissions span −10 to −20 GtCO₂ yr⁻¹ (VL) to one-third above today (H); the highest scenario is ~1.5 °C cooler than SSP5-8.5/RCP8.5; M freezes 2025 policies; "a future that avoids any overshoot of 1.5 °C is no longer considered plausible".
1.7
LN · Low-to-Negative

1.8
L · Low

Status & evaluation
2.3
ML · Medium-to-Low

Assessment Fast Track: DECK + ScenarioMIP + attribution experiments; historical runs to end-2021; first Tier-1 output mid-2026. The Rapid Evaluation Framework (ESMValTool + PCMDI + ILAMB + IOMB) benchmarks output as it lands. WCRP: no definitive timeline until IPCC fixes the WGI schedule.
2.8
HL · High-to-Low

2.9
M · Medium (2025 policies frozen)

The hot-model problem
A subset of CMIP6 models has ECS above the AR6 likely range; Hausfather, Marvel, Schmidt, Nijsse & Zelinka (Nature 2022) argue for TCR-consistent weighting and analysis by global-warming level. AR6 itself did not use the raw ensemble for headline GSAT — it used observationally constrained assessments and calibrated emulators.
3.3
H · High

Teal = Tier 1 (H, M, L, VL); purple = Tier 2 (HL, ML, LN). Ranges: VL 1.1–2.5, L 1.3–2.7, M 2.2–3.9, H 2.6–4.4 °C.
Sources: GMD 19:2627 (2026); WCRP CMIP7 explainer (22 May 2026); Carbon Brief CMIP7 scenarios explainer; GMD 18:6671 (2025), 19:7415 (2026); Nature d41586-022-01192-2.
Climate prediction landscape · 1 Sep 2026 · 22
C · Warming


--- SPEAKER NOTES ---
KEY POINT: The next generation of climate scenarios (CMIP7) drops the no-policy worst cases, freezes 2025 policies as the ‘medium’ future, and no longer includes any pathway that avoids overshooting 1.5 °C.
TERMS:
• ScenarioMIP — The part of CMIP that defines the future emission pathways every climate model runs.
• VL / LN / L / ML / HL / M / H — The seven CMIP7 scenarios: Very Low, Low-to-Negative, Low, Medium-to-Low, High-to-Low, Medium, High. Tier 1 (H, M, L, VL) are run by every model; Tier 2 are optional.
• Indicative 2100 warming — Estimates from simple climate models before the full models have run.
• Net-negative emissions — Removing more CO₂ from the air than is emitted.
• Overshoot — Exceeding 1.5 °C and then coming back below it later in the century.
• SSP5-8.5 / RCP8.5 — The very-high-emission scenarios of previous rounds, now considered implausible and dropped.
• DECK — The standard set of baseline experiments every CMIP model must run.
• Rapid Evaluation Framework (REF) — Automated benchmarking of CMIP7 output as it arrives, using ESMValTool, PCMDI metrics, ILAMB and IOMB.
• WGI — IPCC Working Group I — the physical-science part of the assessment.
• Global-warming level — Analysing results by ‘what happens at 2 °C’ rather than ‘what happens in 2080 under scenario X’, which sidesteps model sensitivity differences.
POINTS:
• Range of 2100 outcomes: about 1.6 °C (VL) to 3.3 °C (H) — the highest scenario is ~1.5 °C cooler than last round's worst case.
• First Tier-1 model output is due mid-2026; the IPCC still has not agreed the AR7 timetable (deferred to October 2026).
• The hot-model problem is why the IPCC does not simply average CMIP models: it uses observationally constrained assessments and calibrated simple models instead.


==================== SLIDE 23 ====================

--- SLIDE TEXT (as rendered) ---
The acceleration debate: has warming sped up beyond what CMIP6 expected — and why?
The Earth energy imbalance has doubled in two decades; the surface-temperature acceleration is real but only marginally detectable

"Yes, and faster than models"
"Yes, but roughly as expected"
"Not yet detectable"
Hansen et al. (Environment, 2025): +0.4 °C in two years; ~half El Niño, most of the rest ship-aerosol cuts; IPCC understates aerosol cooling and hence sensitivity.
Foster & Rahmstorf (GRL, Mar 2026): after removing ENSO, volcanic and solar signals, rate rose from <0.2 °C/decade (1970–2015) to ~0.35 °C/decade since 2013–15, significant at >98 %.
Mauritsen et al. (AGU Adv. 2025): EEI 0.6 → 1.8 W m⁻² (mid-2000s → 2023), trend twice what models predict; left the model-variability envelope after 2020.
Forster et al. (IGCC 2025): human-induced rate 0.27 [0.2–0.4] °C/decade over 2016–2025; decade 0.32 °C warmer than the previous.
Hausfather (2025): acceleration ~90 % confident (>95 % after removing variability) but within CMIP6 SSP2-4.5 expectations (0.24–0.29 °C/decade); driver is aerosol decline; OHC and EEI show it more clearly than GMST.
Forcing side: aerosol ERF −1.06 → −0.96 W m⁻²; IMO 2020 shipping cap +0.073 W m⁻² (Skeie et al. 2024); East-Asian SO₂ cuts +0.07 ± 0.05 °C (Samset et al. 2025).
Beaulieu et al. (Commun. Earth Environ. 2024): changepoint analysis of four GMST records finds no rate change since the 1970s; a ≥55 % trend increase would be needed for detection now.
Bugajski et al. (2026): Bayesian spatio-temporal changepoints — acceleration emerges first at high latitudes; global averaging delays detection.
Goessling, Rackow & Jung (Science 2024): 2023 drivers fall ~0.2 K short; record-low planetary albedo from reduced low cloud — internal variability, aerosols, or an emerging feedback.

Earth 2 angle
Autocorrelated noise makes a 40 % rate change undetectable in the global mean for 15+ years, yet spatial fingerprints (high latitudes, OHC, EEI) carry the signal earlier. A learned representation should predict OHC/EEI and derive surface temperature through a learned ocean-heat-uptake operator, and must carry SST-pattern and cloud-radiative state — the pattern effect is why historical constraints under-estimate sensitivity.
Sources: Hansen et al. 2025 (tandfonline 00139157.2025.2434494); GRL 2025GL118804; AGU Adv. 2024AV001636; ESSD 18:3889; theclimatebrink.com (30 Jun 2025); ACP 24:13361; Commun. Earth Environ. s43247-025-02527-3, s43247-024-01711-1; arXiv 2606.18806; Science adq7280.
Climate prediction landscape · 1 Sep 2026 · 23
C · Warming


--- SPEAKER NOTES ---
KEY POINT: Warming has sped up since about 2015 — most researchers agree on that — but they disagree on whether it is faster than models expected and on how much is due to cleaner air, cloud changes or natural swings.
TERMS:
• °C per decade — The warming rate; 0.2 was the long-run figure, 0.27–0.35 is the recent one.
• Aerosols / aerosol forcing — Tiny pollution particles (mainly sulphate from coal and ships) that reflect sunlight and cool the planet. Cleaning them up unmasks warming.
• IMO 2020 — The International Maritime Organization rule that cut sulphur in ship fuel by ~80 % in 2020, reducing reflective pollution over the oceans.
• Planetary albedo — The fraction of sunlight Earth reflects; record-low albedo in 2023 means the planet absorbed unusually much sunlight.
• Low cloud — Low-altitude cloud reflects sunlight strongly; less of it warms the surface.
• Removing ENSO, volcanic and solar signals — Statistically subtracting known natural influences from the temperature record to see the underlying trend.
• Changepoint analysis — A statistical test for whether and when a trend's slope changed.
• Autocorrelated noise — Year-to-year variability in which warm years cluster together; it makes real trend changes very hard to detect quickly.
• Bayesian spatio-temporal — A statistical approach that estimates probabilities of change separately for each region of the map.
• SSP2-4.5 — The middle-of-the-road scenario many use as the reference for ‘what models expected’.
• Pattern effect — Where the ocean warms (e.g. east Pacific versus west) changes how strongly the atmosphere responds; it links ocean heat uptake to climate sensitivity.
POINTS:
• Camp 1 (Hansen, Foster & Rahmstorf, Mauritsen): ~0.35 °C/decade since 2013–15 and an energy imbalance growing twice as fast as models predict.
• Camp 2 (Forster, Hausfather): 0.27 °C/decade, real but roughly what SSP2-4.5 models expected; the main driver is aerosol decline.
• Camp 3 (Beaulieu): with realistic noise, a 55 % rate increase would be needed to be statistically detectable today.
• Earth 2 angle: the signal is clearest in ocean heat content, the energy imbalance and high-latitude patterns, not in the global mean — so a model that predicts heat content from the interior may see acceleration earlier.


==================== SLIDE 24 ====================

--- SLIDE TEXT (as rendered) ---
Ocean warming: the ocean sets the transient response — and holds >90 % of the excess energy

Why the ocean sets the pace
Observed and projected
Two-layer picture: ΔT ≈ F / (λ + κ) during the transient, where κ is the ocean heat-uptake efficiency (W m⁻² K⁻¹) — how fast the deep ocean removes heat per degree of surface warming. Hence TCR < ECS.
The pattern effect: where heat is taken up (Southern Ocean, East Pacific) changes global feedbacks, coupling κ and λ — the main reason historical energy-budget ECS estimates run low.
OHC integrates EEI: it keeps rising for decades after net-zero CO₂ (committed thermosteric sea-level rise).
>90 % of excess energy since the 1970s is in the ocean; 13-product consolidation 1960–2024 shows product choice (0.21 W m⁻²) dominates over method (Minière et al. 2026).
0–2 000 m gained 23 ± 8 ZJ in 2025; the annual uptake is ~18× human energy use (WMO).
AR6: 21st-century ocean warming 2–4× the 1971–2018 change under SSP1-2.6, 4–8× under SSP5-8.5.
Marine heatwaves: ~10 % of the ocean hit record temperatures in 2023–24; MHW days more than tripled 1991–2025 (65 days in 2025); end-century projections 20–50× more frequent.

0.32 W m⁻²
21.1 °C
×3
2–4× / 4–8×
per decade: 0–2 000 m OHC warming-rate increase 2005–2025 (vs 0.14 for 1960–2025)
daily extrapolar SST record, 22 Aug 2026; 2023–2026 are the four warmest years at the ocean surface
global marine-heatwave days between 1991 and 2025 (IGCC 2025)
21st-century ocean warming relative to 1971–2018 under SSP1-2.6 / SSP5-8.5 (AR6)

Earth 2 angle
Samudra-class emulators reproduce OHC trends when forced by atmospheric fields (though damped 20–50 %), suggesting a learned ocean-heat-uptake operator is within reach. The ocean interior — Argo T/S at depth — is where κ is measured; a representation that carries it can turn the best-constrained quantity (OHC/EEI) into the surface number.
Sources: Forster et al. ESSD 2026; Minière, von Schuckmann & Speich ESSD-D 2026; Pan, Cheng et al. AAS 2026; WMO SoGC 2025; IPCC AR6 WGI SPM B.5.1; Smith et al. Nat. Clim. Change 2025; C3S/Mongabay Aug 2026; arXiv 2412.03795.
Climate prediction landscape · 1 Sep 2026 · 24
C · Warming


--- SPEAKER NOTES ---
KEY POINT: The ocean sets how fast the surface warms because it soaks up heat — over 90 % of the excess energy — and where it soaks it up changes the planet's feedbacks.
TERMS:
• Transient response — The warming while the system is still adjusting (i.e. now), as opposed to the eventual equilibrium.
• ΔT ≈ F / (λ + κ) — Warming ≈ forcing divided by (feedback strength + ocean heat-uptake efficiency). Bigger κ (more heat going into the deep ocean) means slower surface warming.
• Ocean heat-uptake efficiency (κ) — How much heat the deep ocean removes per degree of surface warming, in W m⁻² per °C.
• Feedback parameter (λ) — How much extra heat the planet radiates to space per degree of warming; it sets climate sensitivity.
• Pattern effect — Heat taken up in the Southern Ocean or east Pacific produces different cloud responses than heat taken up elsewhere, so κ and λ are entangled.
• Committed thermosteric sea-level rise — Sea water expands as it warms; heat already in the ocean guarantees future rise even after emissions stop.
• 0–2 000 m — The depth range Argo floats observe; ‘ocean heat content’ usually means this layer.
• Marine heatwave (MHW) — A period of unusually warm sea temperature at a location, defined statistically (e.g. above the 90th percentile for 5+ days).
• Learned heat-uptake operator — A machine-learned function that maps surface forcing to how the ocean interior takes up heat.
POINTS:
• The four tiles: the ocean's warming rate more than doubled (0.14 → 0.32 W m⁻² per decade); a new daily sea-surface record of 21.1 °C in August 2026; marine-heatwave days tripled since 1991; the IPCC projects 2–8× the historical ocean warming this century.
• Earth 2 angle: κ is measured by Argo temperature profiles at depth. A representation that carries the interior can turn the best-constrained quantity (ocean heat / energy imbalance) into the surface number — Samudra-class emulators already reproduce heat-content trends, though damped.


==================== SLIDE 25 ====================

--- SLIDE TEXT (as rendered) ---
Near-term: initialized decadal prediction and direct ML estimates of time-to-threshold
| System / paper | Method | Result |
| --- | --- | --- |
| WMO Global Annual-to-Decadal Update 2026–2035 (28 May 2026; 13 institutes) | Initialized ESMs (DCPP protocol) from observed ocean/atmosphere state; 1–10 yr | Annual GMST 2026–2030 1.3–1.9 °C; 86 % chance a year beats 2024; 91 % a year >1.5 °C; 75 % five-year mean >1.5 °C; <1 % any year >2 °C; El Niño predicted for end-2026 |
| CMIP6 DCPP multi-model; CESM-DPLE; DePreSys | Skill from ocean memory + forced trend | Positive skill for subpolar North Atlantic OHC at lead years 2–10; initialisation shock degrades subpolar-gyre skill |
| ML model-analog (Fernandez & Barnes, arXiv 2502.17583) | NN weights precursor regions to select analogs from >465 CMIP6 simulations (>100 000 annual states) | 1–10-yr T2m skill "broadly similar" to bias-corrected initialized ESMs, with better spread |
| ANN time-to-threshold (Diffenbaugh & Barnes, PNAS 2023) | ANNs trained on CMIP6 annual temperature maps, applied to observations | 1.5 °C central estimate 2033–2035 (±~5 yr) across scenarios; 2 °C ~2050–2054; substantial probability of 2 °C even under SSP1-2.6 |
| Changepoint / trend statistics (Foster & Rahmstorf 2026; Beaulieu 2024; Bugajski 2026) | Piecewise/quadratic fits after removing ENSO, volcanic, solar | Rate change 2013–15 to ~0.35 °C/decade (>98 %) vs not yet detectable in unadjusted records |
| ML post-processing of DCPP hindcasts (npj 2026 Eurasia; ERC 2026 "warming jump") | Deep-learning bias correction / regional downscaling of initialized forecasts | Regional gains; none supersedes dynamical systems for GMST |

Open problems for a data-driven warming predictor
A short, non-stationary record (satellite era ~47 yr, CERES since 2000, Argo since ~2005) with one or two regime transitions; forced-vs-internal separation (ENSO/PDO/AMV project ±0.1–0.2 °C onto GMST); out-of-distribution forcing (aerosols collapsing, overshoot and net-negative scenarios in CMIP7); sensitivity that is not learnable from the ensemble alone (the assessed ECS came from evidence external to CMIP); and no held-out future — only CMIP7 REF, DCPP hindcasts and leave-one-model-out tests. The value of ML is highest in the 1–20-year window and in conditional emulation given a scenario.
Sources: WMO GADCU 2026–2035; WCRP DCPP; ESD 16:1001 (2025); arXiv 2502.17583; PNAS 2207183120; GRL 2025GL118804; Commun. Earth Environ. 2024; arXiv 2606.18806.
Climate prediction landscape · 1 Sep 2026 · 25
C · Warming


--- SPEAKER NOTES ---
KEY POINT: For the next 1–10 years the tools are initialised climate models (the WMO update) and, increasingly, machine-learning short-cuts — none of which yet replaces the physics systems for the global mean.
TERMS:
• Initialised prediction — Starting a climate model from today's observed ocean and atmosphere state, so it can predict natural swings as well as the forced trend.
• DCPP — Decadal Climate Prediction Project — the coordinated set of such experiments within CMIP.
• WMO Lead Centre (Met Office) — The UK Met Office coordinates the annual multi-institute decadal forecast for the World Meteorological Organization.
• Subpolar North Atlantic — The ocean south of Greenland/Iceland, where ocean memory gives the longest predictability.
• Initialisation shock — A jolt when a model is started from observed data that does not match its own preferred state; it degrades early forecasts.
• Model-analog — Find past simulated states that look like today (from >465 CMIP6 runs) and use what followed them as the forecast.
• ANN — Artificial neural network.
• Time-to-threshold — The forecast year in which 1.5 or 2 °C of warming is reached.
• Bias correction — Statistically removing a model's systematic error.
• Out-of-distribution forcing — A future (collapsing aerosols, net-negative emissions) unlike anything in the training period, where learned models are least trustworthy.
• Leave-one-model-out — Testing an emulator on a climate model it never saw during training.
POINTS:
• WMO 2026–2030: annual temperatures 1.3–1.9 °C; 86 % chance a year beats 2024; El Niño expected late 2026.
• The ANN of Diffenbaugh & Barnes puts the 1.5 °C crossing at 2033–2035 and 2 °C around 2050 even under a low scenario.
• Open problems: only ~47 years of satellite data, one or two regime shifts to learn from, no held-out future, and sensitivity that cannot be learned from the model ensemble alone. ML adds most value in the 1–20-year window.