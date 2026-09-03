# Predicting Global Warming Trajectories: Approaches and the State of the Numbers (as of 1 September 2026)

*Survey note for the "climate prediction research landscape" deck. Thread: how the community predicts mean air- and ocean-temperature rise, which approach families exist, and where the numbers stand today. Figures are quoted with year and source; anything not verified against a primary source in this session is marked [unverified].*

---

## 0. One-paragraph summary

Global-mean warming is projected by a stack of tools that trade physical completeness for speed and constraint: full Earth System Models (CMIP6 now; the CMIP7 Assessment Fast Track is running its first ScenarioMIP experiments in 2026), reduced-complexity/simple climate models (FaIR, MAGICC, Hector, OSCAR, two-layer energy-balance models) calibrated to IPCC-assessed sensitivity ranges, statistical/ML emulators of ESM output (MESMER, ClimateBench-style models), observation-based constraints on sensitivity and forcing (energy-budget ECS, emergent constraints, CERES/Argo energy-imbalance tracking), initialized decadal prediction (CMIP DCPP, the WMO annual-to-decadal update), and direct statistical/ML estimation of warming rates and time-to-threshold. Observationally, 2024 was the first calendar year above 1.5 °C (1.60 °C in ERA5; 1.51 ± 0.13 °C in the IGCC multi-dataset mean), 2025 was second/third warmest (1.44 ± 0.13 °C, WMO), human-induced warming reached 1.37 °C in 2025 and is rising at 0.27 [0.2–0.4] °C per decade, the remaining 1.5 °C carbon budget is ~130 GtCO₂ from January 2026 (~3 years of emissions), ocean heat content set another record in 2025, and 2026 is now on course to challenge the 2024 record because a strong El Niño is developing. The live scientific debate is whether warming has *accelerated* beyond CMIP6 expectations (Foster & Rahmstorf 2026: yes, 0.35 °C/decade since ~2015; Beaulieu et al. 2024: not yet statistically detectable) and why the Earth energy imbalance has roughly doubled in two decades (aerosol decline, low-cloud/albedo loss, pattern effect).

---

## 1. Approach families

### 1a. Full Earth System Models / GCMs and multi-model ensembles

**Method.** Three-dimensional coupled atmosphere–ocean–land–sea-ice (and increasingly carbon-cycle, chemistry, ice-sheet) models integrated forward under prescribed concentration or emission pathways. Projections are produced as multi-model ensembles coordinated by the WCRP Coupled Model Intercomparison Project (CMIP).

**Inputs.** Historical and scenario forcings (GHG concentrations/emissions, aerosol and precursor emissions, land use, solar, volcanic, ozone), delivered as the input4MIPs forcing datasets; initial conditions from long pre-industrial control runs.

**Status of CMIP6 → CMIP7.**
- CMIP6 (ScenarioMIP SSP1-1.9 … SSP5-8.5) remains the workhorse for IPCC AR6 projections and most downstream work.
- **CMIP7 Assessment Fast Track (AFT)** is "a subset of CMIP7 experiments … intended to support upcoming policy assessments and downstream climate services applications": DECK, ScenarioMIP, near-term policy scenarios, model-characterization and attribution experiments. CMIP7 historical simulations run to end of 2021 (Rapid Evaluation Framework paper, GMD, 13 Aug 2026). The WCRP page (last modified 27 July 2026) states "there can be no definitive timeline until the IPCC approve the Working Group I timeline". [Source: wcrp-cmip.org/fast-track; Dunne et al., GMD 18, 6671, 2025]
- **ScenarioMIP-CMIP7** (van Vuuren, O'Neill, Tebaldi et al., GMD 19, 2627–2656, 7 Apr 2026) defines seven scenarios: **H** (High), **HL** (High-to-Low), **M** (Medium: current policies frozen at 2025), **ML** (Medium-to-Low), **L** (Low: likely below 2 °C), **VL** (Very Low: 1.5 °C with limited overshoot), **LN** (Low-to-Negative). **All seven emission-driven scenarios (H, HL, M, ML, L, VL, LN) are Tier 1** in Table 1 of the ScenarioMIP-CMIP7 paper; the only Tier 2 experiments are the concentration-driven variants HC and LC (the concentration-driven Medium, MC, is also Tier 1). The Fast Track running-order guidance (Dunne et al. 2025) is to run H and VL first. Emissions "range from approximately −10 to −20 GtCO₂ yr⁻¹ (Very Low) to roughly one-third above current levels (High)"; 2100 warming spans "around 1.5 to almost 3.5 °C". ESM simulations were planned to start spring 2026 with first Tier-1 outputs mid-2026. Carbon Brief's explainer gives indicative 2100 warming (simple-model estimates): VL 1.6 °C (1.1–2.5), LN 1.7, L 1.8 (1.3–2.7), ML 2.3, HL 2.8, M 2.9 (2.2–3.9), H 3.3 (2.6–4.4). Key design changes: no "no-policy baseline" worlds; the highest scenario is far cooler than SSP5-8.5/RCP8.5 (~4.6–4.9 °C in previous cycles); and, in the WCRP explainer's words, "there are no longer any plausible scenarios that remain below 1.5°C" — even the lowest scenario is expected to overshoot by at least 0.2–0.3 °C. (The phrasing "a future that avoids any overshoot of 1.5 °C is no longer considered plausible" is a paraphrase, not a quotation from the GMD paper.)
- **Evaluation infrastructure.** The CMIP7 Rapid Evaluation Framework (REF) couples ESMValTool, PCMDI Metrics, ILAMB and IOMB to benchmark AFT output as it lands (GMD 19, 7415, 2026).
- **IPCC AR7 timeline.** Not yet agreed. The Panel failed to fix a timeline at four consecutive sessions in 2025; IPCC-64 (Bangkok, 24–27 March 2026) again "closed the item without a decision" and deferred to IPCC-65 (October 2026, Addis Ababa). The Bureau's original proposal was all three WG reports in 2028; opposition (Algeria, China, India, Kenya, Libya, Morocco, Russia, Saudi Arabia, South Africa, Tunisia, Zimbabwe) cites capacity and equity. Author teams are working regardless. [Sources: Carbon Brief, 7 Nov 2025; IISD ENB IPCC-64 summary]

**The "hot model" problem and screening.** A subset of CMIP6 models has ECS above the AR6 likely range and TCR outside 1.4–2.2 °C. Hausfather, Marvel, Schmidt, Nielsen-Gammon & Zelinka (Nature 605, 26–29, 4 May 2022) argue for weighting/screening by TCR consistency with assessed evidence and for analysing by *global warming level* rather than by scenario-year. AR6 itself did not use the raw CMIP6 ensemble for headline GSAT projections; it used an observationally constrained assessment (see 1b/1d).

**Strengths.** Only tool that generates internally consistent spatial patterns, extremes, ocean circulation, carbon-cycle feedbacks and emergent variability; the source of physical understanding and of training data for everything else.
**Weaknesses.** Expensive (a handful of ensemble members per scenario), structural biases (clouds, aerosol–cloud interaction, SST-pattern effects), an ensemble that is "of opportunity" rather than a probability distribution, and multi-year latency between forcing updates and results.

### 1b. Simple / reduced-complexity climate models (SCMs)

**Method.** Globally aggregated impulse-response or box models: gas cycles → concentrations → effective radiative forcing (ERF) → a two- or three-layer energy-balance (ocean) model → GMST. Examples: **FaIR** (Finite-amplitude Impulse Response, v2.x), **MAGICC7**, **Hector**, **OSCAR**, and the bare **two-layer EBM** (Held et al. 2010; Geoffroy et al. 2013 [unverified citation details]).

**How IPCC AR6 used them.** WGI Chapter 4/7 calibrated FaIR and MAGICC to the *assessed* ECS, TCR, historical warming, ocean heat uptake and ERF, then used them (together with constrained CMIP6 output) to produce the headline GSAT projections; WGIII used the same emulators to classify >1,800 mitigation pathways by peak/2100 warming. The **fair-calibrate v1.4.1** paper (Smith et al., GMD 17, 8569–8592, 2024) documents the workflow: large Monte-Carlo prior ensembles drawn from CMIP6 behaviour and IPCC-assessed ranges, filtered against historical GMST, ocean heat content, ERF and assessed ECS/TCR to yield a posterior ensemble; v1.4.1 uses best-estimate historical emissions through 2022 (GCP, PRIMAP-hist, CEDS, GFED) and is version-controlled so it can be re-issued as new data arrive.

**Inputs.** Emissions or concentration pathways; calibration targets (observed GMST, OHC, ERF, assessed ECS/TCR).
**Strengths.** Milliseconds per run → full probabilistic treatment of forcing and response uncertainty; explicitly encodes the assessed sensitivity distribution rather than the ESM ensemble's.
**Weaknesses.** No spatial information; response is pattern-blind (the pattern effect and non-linear feedbacks must be parameterised); quality is capped by the assessed constraints they are calibrated to.

### 1c. Emulators and pattern scaling

**Method.** Learn a statistical map from a low-dimensional driver (GMST, cumulative emissions, forcing time series) to ESM output fields. Classical **pattern scaling** regresses local change on GMST. **MESMER** (Modular Earth System Model Emulator with spatially Resolved output) adds internal variability: MESMER v1.0.0 (GMD 19, 5669, 29 June 2026) emulates annual mean temperature with linear local response plus autoregressive variability, MESMER-M extends to monthly fields, MESMER-X to extremes/impact drivers (TXx, soil moisture, fire weather); it ships pre-calibrated parameters for 58 CMIP6 models across SSP1-1.9 … SSP5-8.5, and generates 100 realisations in 20 s–2 min. Uses: impact assessment, overshoot pathways, extreme-event attribution to emitters, and merging observations into projections.

**ML emulators of ESMs.** **ClimateBench v1.0** (Watson-Parris et al., JAMES 2022) framed emissions-map → climate-field prediction as a benchmark on NorESM2 output; Gaussian-process hybrids such as **FaIRGP** (Bouabid, Sejdinovic & Watson-Parris, JAMES 2024 [unverified citation details]) combine an SCM mean response with a GP residual, giving calibrated uncertainty.

**Data-driven atmosphere/ocean simulators.** **ACE2** (Watt-Meyer et al., npj Clim. Atmos. Sci., 29 May 2025): a 450M-parameter autoregressive emulator at 1°, 6-hourly, eight vertical layers, trained on ERA5 (1940–2022) and GFDL SHiELD; conserves dry-air mass and moisture, runs ~1,500 simulated years per wall-clock day, reproduces ENSO responses and 80-year temperature trends, but the authors state "we do not expect ACE2 to be able to properly simulate the response to strong climate change (e.g., a doubling of CO₂ or significant increase in sea surface temperature)" and that "its sensitivities to separately changing SST and CO₂ are not entirely realistic". Benchmarking papers in GRL (2026) evaluate ACE2 and the hybrid **NeuralGCM** (Kochkov et al., Nature 2024) on regional thermodynamic trends and circulation variability. **cBottle** ("Climate in a Bottle", NVIDIA, arXiv 2505.06474, May/July 2025) is a diffusion model generating 5-km global atmospheric states on HEALPix conditioned on SST and solar position, trained on km-scale ICON simulations and reanalysis; it is a *sampler of climate states conditioned on SST*, not a forward projector of GMST. **Net: as of Sept 2026 no ML/foundation model is used to produce headline global-warming projections; they are used as fast SST-forced atmospheric emulators, downscalers and variability generators.**

**Strengths.** Cheap spatial detail; probabilistic realisations; ability to fill scenario gaps.
**Weaknesses.** Inherit the parent ESM's biases and sensitivity; out-of-distribution failure under forcings not in training data; most cannot represent coupled ocean feedbacks or carbon cycle.

### 1d. Observational constraints, attribution and the acceleration debate

**Energy-budget and multi-line ECS assessment.** Sherwood et al. (Rev. Geophys. 58, 2020) combined process, historical and paleoclimate evidence: ECS 66 % range **2.6–3.9 K**, 5–95 % range **2.3–4.7 K**; "an S value lower than 2 K is difficult to reconcile with any of the three lines of evidence", and the LGM "provides strong evidence against values of S greater than 4.5 K". IPCC AR6 (WGI SPM A.4.4) adopted best estimate **ECS 3 °C, likely 2.5–4 °C, very likely 2–5 °C; TCR best 1.8 °C, likely 1.4–2.2 °C** [AR6 SPM numbers quoted from the report; SPM PDF fetch failed in this session, treat as well-established but re-check page reference].

**Emergent constraints** regress an observable across the CMIP ensemble against future warming or a feedback (e.g., low-cloud/SST relations); they narrowed but did not eliminate spread and are vulnerable to ensemble-of-opportunity artefacts.

**Earth's energy imbalance (EEI).** CERES (top-of-atmosphere) and Argo (0–2000 m OHC) give two independent views. Mauritsen et al. (AGU Advances, 2025): EEI "more than doubled within just two decades", "reaching **1.8 W m⁻² in 2023 — or twice that predicted by climate models**", with a CERES 2001–2024 trend of **0.45 W m⁻² per decade**. (The "twice" in the abstract refers to the 2023 *level* relative to model expectation, not to the trend; no "0.6 W m⁻² in the mid-2000s" figure appears in the paper, though the stated trend over two decades implies a start near 0.9.); observations "left the envelope of model internal variability" after 2020; candidate causes are reduced planetary albedo, mis-modelled SST patterns, and aerosol decline. IGCC 2025 gives EEI **1.04 [0.82–1.25] W m⁻² for 2006–2025** vs 0.40 [−0.03–0.84] for 1976–1995 (dashboard value +1.12 W m⁻² for 2013–2025). WMO's State of the Global Climate 2025 (23 March 2026) included EEI as a headline indicator for the first time, "the highest in a sixty-five-year record". Minière, von Schuckmann & Speich (ESSD-D 2026-106, 26 Feb 2026) consolidate 13 OHC products 1960–2024: >90 % of the inventory is in the ocean, and product choice (ensemble uncertainty 0.21 W m⁻²) dominates over method choice.

**Aerosol forcing decline.** IGCC 2025 puts total aerosol ERF at **−0.96 W m⁻²** (AR6: −1.06) and estimates ~+0.1 W m⁻² of forcing gained from sulphur declines 2020–2025. Multi-model ERF of the IMO 2020 shipping sulphur cap: **+0.073 W m⁻² (0.057–0.089)** (Skeie et al., ACP 24, 13361, 2024), "comparable to the increase in CO₂ ERF of 0.1 W m⁻² from 2019 to 2022"; other studies argue its surface-temperature signal is within internal variability (ACP 25, 4443, 2025), while a 2026 EGUsphere preprint argues models systematically underestimate the IMO2020 warming [unverified conclusion]. East-Asian cleanup (~75 % SO₂ cut since 2010) contributes **0.07 ± 0.05 °C** of global warming, ~0.05 °C/decade since 2010 (Samset et al., Commun. Earth Environ., 14 July 2025; 8 ESMs × 10 members).

**Cloud/albedo.** Goessling, Rackow & Jung (Science, Dec 2024): 2023 GMST reached 1.48 K above pre-industrial; known drivers "fall short by about 0.2 K"; the gap coincides with **record-low planetary albedo**, mostly reduced low cloud in the northern mid-latitudes and tropics, "in continuation of a multi-annual trend"; causes could be internal variability, aerosol decline, or an emerging low-cloud feedback.

**ENSO.** The 2023–24 spike rode a transition from triple-dip La Niña to a strong El Niño; 2025 (weak La Niña / neutral) cooled only modestly (Berkeley Earth: 1.44 °C, "less than typically expected").

**The acceleration debate.**
- *Hansen et al.* ("Global warming has accelerated: are the UN and the public well-informed?", Environ. Sci. Policy Sustain. Dev. 67(1), 6–44, 2025): temperature "leaped more than 0.4 °C during the past two years", peaking at +1.6 °C (12-month) in Aug 2024; about half attributed to El Niño and "most of the other half" to the ship-aerosol restriction; argues IPCC understates aerosol cooling and hence climate sensitivity; expects GMST to oscillate near or above 1.5 °C. (Hansen's ECS ≈ 4.5 °C claim is from the 2023 "pipeline" paper [unverified in this session].)
- *Forster et al.* (IGCC 2024/2025, ESSD): human-induced warming rate ~0.19 °C/decade post-1970 → **0.27 [0.2–0.4] °C/decade over 2016–2025**; decade 2016–2025 was 0.32 °C warmer than 2006–2015.
- *Foster & Rahmstorf* (GRL 53(5), 9 March 2026): after removing ENSO, volcanic and solar signals from five datasets, piecewise-linear and quadratic fits find a rate change around 2013–2015 from "just under 0.2 °C per decade" (1970–2015) to "about 0.35 °C per decade", significant at >98 %.
- *Beaulieu et al.* (Commun. Earth Environ., 2024): changepoint analysis of four GMST records to 2023 finds "no change in the warming rate beyond the 1970s is detected"; a ≥55 % trend increase would be needed for detection now, falling to ~39 % by 2040 for a 2010 onset. Key lesson: autocorrelation makes acceleration hard to detect in a short record.
- *Bugajski, Pedersen & Vera-Valdés* (arXiv 2606.18806, 2026): Bayesian hierarchical spatio-temporal model with structured spatial dependence, estimating a quadratic (acceleration) trend per grid cell — not a changepoint model — shows acceleration emerges earliest at high latitudes; cells with ≥90 % posterior acceleration rose from 13.6 % (1970–1990 window) to 39.7 % (1970–2026); global averaging "can delay detection".
- *Hausfather* (The Climate Brink, 30 June 2025): acceleration is real (~90 % confidence raw, >95 % after removing variability) but is roughly what was expected (the IPCC AR6 assessed near-term rate is 0.24 °C/decade [0.17–0.34] and the raw CMIP6 SSP2-4.5 ensemble 0.29 [0.2–0.4], against an observed 0.20 for 1970–2024); the primary driver is aerosol decline; OHC and EEI show the clearer acceleration.

### 1e. Initialized decadal prediction

**Method.** ESMs initialised from observed ocean/atmosphere state and run 1–10 years ahead under prescribed forcing; skill comes from ocean memory plus the forced trend. Coordinated via the CMIP **Decadal Climate Prediction Project (DCPP)** (Boer et al., GMD 2016) and operationally through the **WMO Lead Centre for Annual-to-Decadal Climate Prediction** (Met Office), which issues the Global Annual to Decadal Climate Update each May.

**WMO GADCU 2026–2035 (published 28 May 2026; 13 institutes incl. GPCs BSC, CCCma, DWD, Met Office).** Annual GMST 2026–2030 predicted **1.3–1.9 °C** above 1850–1900; **86 %** chance at least one year beats 2024; **91 %** chance at least one year >1.5 °C; **75 %** chance the 2026–2030 five-year mean >1.5 °C; **<1 %** chance any single year >2 °C; Arctic winter anomaly 2.8 °C (vs 1991–2020), >3.5× the global anomaly; El Niño "predicted for the end of 2026", raising the odds that 2027 is a record year. (The 2025 edition gave 70 % for the five-year mean and 86 % for one year >1.5 °C [unverified from memory].)

**ML for decadal prediction.** Fernandez & Barnes (arXiv 2502.17583) train a neural network to weight precursor regions for model-analog forecasting from a library of 465 CMIP6 simulations (284 historical+SSP plus 181 historical-only, from 29 models) (>100,000 annual states); 1–10-year T2m skill is "broadly similar to an ensemble of bias-corrected initialized Earth system models" with better spread. Deep-learning post-processing of DCPP hindcasts for regional temperature (e.g., Eurasia, npj 2026) and ML "warming-jump" prediction (Environ. Res.: Climate 2026) are appearing; none yet supersedes dynamical systems for GMST.

### 1f. Statistical / ML direct approaches

- **Time-to-threshold from spatial patterns.** Diffenbaugh & Barnes (PNAS 120, e2207183120, 2023) trained ANNs on CMIP6 annual temperature maps to predict years to 1.5/2 °C without using observations in training; applied to observations they give 1.5 °C central estimates **2033–2035** (±~5 yr) across scenarios and 2 °C at **2050 (High, ±1σ 2043–2058), 2049 (Intermediate) and 2054 (Low)**, with "a substantial probability of exceeding the 2 °C threshold even in the Low (SSP1-2.6) scenario". A 2024 ERL follow-up extends this to regional thresholds; a Dec 2024 Stanford study applies it to peak warming.
- **Trend/changepoint statistics** (Foster & Rahmstorf 2026; Beaulieu 2024; Bugajski 2026) — see 1d.
- **Transfer learning / observationally-constrained ML.** Approaches that pre-train on ESM ensembles then fine-tune on observations to constrain forced response are an active area [unverified for specific 2026 papers].
- **LLM / foundation-model projections.** No credible 2026 work uses LLMs to project GMST; climate "foundation models" (Aurora, ClimaX, Prithvi-WxC, cBottle) target weather, downscaling and state generation, not multi-decadal energy balance [unverified negative — based on gathered sources only].

---

## 2. Current numbers (as of 1 Sept 2026)

| Quantity | Value | Source (date) |
|---|---|---|
| 2024 GMST anomaly vs 1850–1900 | 1.60 °C (ERA5, warmest year); 1.51 ± 0.13 °C (IGCC multi-dataset); ~1.55 °C (WMO 2024 consolidated) | C3S GCH 2025 (14 Jan 2026); Forster et al. ESSD 2026; WMO (28 May 2026) |
| 2025 GMST anomaly | 1.47 °C, 3rd warmest, 0.13 °C below 2024 (ERA5); **1.44 ± 0.13 °C** (WMO 8-dataset mean; 2nd in 2 datasets, 3rd in 6); 1.44 ± 0.09 °C, 3rd (Berkeley Earth); 1.39 ± 0.13 °C (IGCC); NASA GISS and DCENT rank 2025 2nd | C3S (14 Jan 2026); WMO (14 Jan 2026); Berkeley Earth (Jan 2026); ESSD 2026 |
| 2023–2025 three-year mean | 1.48 ± 0.13 °C (WMO); first 3-yr period >1.5 °C (C3S) | WMO; C3S (Jan 2026) |
| 2026 year-to-date | July 2026 = 1.47 °C above PI (ERA5, joint-2nd warmest July); Aug 2025–Jul 2026 12-month mean 1.45 °C (ERA5) / ~1.48 °C (Berkeley); Jan–Jul 2026 3rd warmest (NOAA); NOAA: "tying with 2024 for the warmest July"; Berkeley Earth: 69 % chance 2026 is the warmest year, projected 1.52–1.65 °C; NOAA outlook favours 3rd–4th | C3S bulletin (Aug 2026); Berkeley Earth July 2026 update; NCEI (Aug 2026); WMO (12 Aug 2026) |
| ENSO | El Niño present in July 2026, "expected to strengthen"; Berkeley reports Niño3.4 ≈ +2.7 °C in July with forecasts peaking ~+4.0 °C in Nov 2026 [unverified beyond Berkeley's summary] | NCEI; Berkeley Earth; WMO |
| SST | 2025 extrapolar SST 20.73 °C (3rd, ERA5); July 2026 20.96 °C, record for July; **daily global SST record 21.1 °C on 22 Aug 2026**, beating 21.09 °C (Mar 2024); NOAA July 2026 ocean +1.02 °C vs 20th-century, first July >1.0 °C | C3S; Mongabay/C3S (Aug 2026); NCEI |
| Human-induced warming | **1.37 °C in 2025**; decade 2016–2025: observed 1.26 [1.13–1.36] °C, human-induced 1.24 [1.0–1.5] °C | Forster et al., ESSD 18, 3889 (11 Jun 2026) |
| Warming rate | **0.27 [0.2–0.4] °C/decade (2016–2025)**; Berkeley long-term trend ~0.20 °C/decade since 1980; Foster & Rahmstorf ~0.35 °C/decade since 2015 (variability-removed) | IGCC 2025; Berkeley Earth; GRL 2026 |
| Remaining carbon budget (50 %, from 1 Jan 2026) | **1.5 °C: 130 GtCO₂ (~3 yr at current emissions)**; 1.7 °C: 500 GtCO₂; 2 °C: 1,050 GtCO₂ | IGCC 2025 dashboard |
| Emissions | GHG 2024: 56.8 ± 5.5 GtCO₂e (all-time high); fossil CO₂ 2025 projection 38.9 Gt | IGCC 2025 |
| Total anthropogenic ERF | 3.10 [2.35–3.83] W m⁻² (1750–2025); aerosol ERF −0.96 W m⁻² | IGCC 2025 |
| Earth energy imbalance | 1.04 [0.82–1.25] W m⁻² (2006–2025), >2× 1976–1995; 1.8 W m⁻² in 2023 (CERES-based), +0.45 W m⁻²/decade | IGCC 2025; Mauritsen et al. AGU Adv. 2025 |
| Ocean heat content | 0–2000 m OHC record in 2025, **+23 ± 8 ZJ vs 2024**; warming trend rose from 0.14 ± 0.03 (1960–2025) to 0.32 ± 0.14 W m⁻² per decade (2005–2025) | Pan, Cheng et al., Adv. Atmos. Sci. (9 Jan 2026) |
| Assessed sensitivity | ECS 3 °C (likely 2.5–4, very likely 2–5); TCR 1.8 °C (likely 1.4–2.2) — AR6; Sherwood 2020: 2.6–3.9 K (66 %) | IPCC AR6 WGI SPM; Rev. Geophys. 2020 |
| 2100 warming, policy-based | UNEP EGR 2025: current policies up to 2.8 °C, NDCs 2.3–2.5 °C (vs 3.1 / 2.6–2.8 in 2024); CAT: current policies 2.6 °C, 2030/2035 NDCs 2.6 °C, pledges & targets 2.2 °C (1.8–2.8), optimistic 1.9 °C | UNEP (4 Nov 2025); CAT (13 Nov 2025) |
| 1.5 °C crossing (long-term mean) | IGCC: human-induced warming reaches 1.5 °C "around 2030"; C3S: "could be reached by the end of this decade"; Berkeley: "<5 years"; UNEP: multi-decadal mean exceeds 1.5 °C "likely … early 2030s"; AR6 central: early 2030s; Diffenbaugh & Barnes: 2033–2035 | as listed |
| IPCC AR7 | Timeline undecided; deferred to IPCC-65 (Oct 2026); original proposal 2028 | IISD ENB; Carbon Brief |

Note on baselines: WMO/IGCC multi-dataset means run ~0.03–0.1 °C cooler than ERA5 because of different pre-industrial baseline estimates and ocean datasets, not methodology (Berkeley Earth 2025 report).

---

## 3. Ocean-specific warming

- **Why the ocean sets the transient response.** In the two-layer picture, GMST responds to forcing *F* as ΔT ≈ F/(λ + κ) during the transient phase, where λ is the feedback parameter and κ the **ocean heat uptake efficiency** (W m⁻² K⁻¹) — the rate at which the deep ocean removes heat per degree of surface warming (Gregory & Mitchell 2000; Kuhlbrodt & Gregory 2012 [unverified citation details]). Hence TCR < ECS·(λ/(λ+κ)); Jeevanjee (GRL 2026, "On the utility of the transient climate response") revisits how well this single number summarises the transient regime [not fetched; title only]. Cael et al. (GRL 2022) report an increase in uptake efficiency since 1970 [unverified detail]. The **pattern effect** — where heat is taken up (Southern Ocean, East Pacific) changes global feedbacks — couples κ and λ and is the main reason historical energy-budget ECS estimates run low (Armour 2017; Andrews et al. 2018 [unverified]; J. Climate 38(14), 2025 quantifies its influence on transient warming).
- **Heat inventory.** >90 % of excess energy since the 1970s is in the ocean (IGCC; Minière et al. 2026). The 0–2000 m layer gained 23 ± 8 ZJ in 2025 alone (Pan/Cheng 2026); WMO frames the annual uptake as "about eighteen times the annual human energy use".
- **Projections.** AR6 WGI (SPM B.5.1) assessed that 21st-century ocean warming will be **2–4× the 1971–2018 change under SSP1-2.6 and 4–8× under SSP5-8.5** [AR6 quote from memory; SPM fetch failed]. Because OHC integrates EEI, it keeps rising for decades even after net-zero CO₂ (committed thermosteric sea-level rise).
- **SST.** Extrapolar daily SST set a new all-time record of 21.1 °C on 22 Aug 2026 with El Niño strengthening; the past four years (2023–2026) are the warmest on record for the ocean surface, 2026 being incomplete. Under scenarios, SST rises more slowly than land (land–ocean warming ratio ~1.5) [unverified generic figure].
- **Marine heatwaves.** Smith et al. (Nature Climate Change 2025): nearly 10 % of the global ocean hit record temperatures in 2023–24 and summer MHW days were ~3.5× any previous year; human warming had already doubled MHW frequency by 2011–2021; end-of-century projections 20–50× more frequent. IGCC 2025: global MHW days "more than tripled between 1991 and 2025", 65 MHW days in 2025.
- **Ocean-only emulation.** Fast ML ocean emulators (e.g., Samudra, GRL 2025 [unverified]) capture the sign of OHC trends when forced by atmospheric reanalysis but underestimate their magnitude by 20–50 % relative to the parent model, suggesting a path to learned ocean-heat-uptake operators.

---

## 4. Compact comparison table

| Approach | What it predicts | Horizon | Key inputs | Typical uncertainty | Can ML representation learning help — and how |
|---|---|---|---|---|---|
| ESM / CMIP multi-model ensemble | Full 3-D climate incl. GMST, OHC, SST, extremes, per scenario | 2025–2100 (–2150/2500 tiers) | Emission/concentration + aerosol + land-use forcings; ICs | 2081–2100 GSAT very-likely range ≈ ±0.4–1.2 °C depending on scenario (AR6 Table SPM.1: ±0.4 for SSP1-1.9 rising to ±1.2 for SSP5-8.5); ensemble spread dominated by cloud feedback/ECS | Learned parameterisations (clouds, convection), hybrid models (NeuralGCM), fast emulators for large ensembles, bias correction against reanalysis |
| Simple climate model (FaIR/MAGICC/Hector/OSCAR/2-layer EBM) | GMST, ERF, concentrations, OHC (probabilistic) | 1750–2500 | Emissions; calibration constraints (GMST, OHC, ERF, assessed ECS/TCR) | 5–95 % spread ≈ ±0.5–1 °C by 2100 for a given pathway | Learn state-dependent feedback/κ from ESM + obs; data-driven calibration; emulate pattern effect as a low-dim latent |
| Emulator / pattern scaling (MESMER, ClimateBench, FaIRGP) | Spatial fields conditional on GMST or emissions, with variability | Same as parent ESM | ESM training output; GMST or emission trajectories | Inherits parent ESM; variability realistic but sensitivity not independently constrained | Core use-case: representation learning of forced pattern + variability manifold; conditional generative models (cBottle-style) |
| Observational constraints (energy budget, emergent constraints, EEI tracking) | ECS/TCR distributions, attributable warming, EEI trend | Diagnostic; feeds all projections | CERES, Argo, GMST records, forcing inventories, paleo | ECS likely 2.5–4 °C; EEI ±0.2 W m⁻² absolute, trend better constrained | Detection/attribution networks; learn fingerprints separating forced vs internal; multi-sensor fusion (CERES+Argo+altimetry) |
| Initialized decadal prediction (DCPP, WMO GADCU) | Annual GMST 1–10 yr ahead, probabilities of threshold exceedance | 1–10 years | Ocean/atmosphere initial state; near-term forcing | 2026–2030 annual GMST 1.3–1.9 °C; threshold probabilities in %, ENSO phase is the swing factor | Model-analog networks, learned initialisation/ post-processing, ML ENSO forecasting feeding the first 2–3 years |
| Direct statistical / ML (trend and acceleration statistics, ANN time-to-threshold) | Warming rate, acceleration, year of 1.5/2 °C | Diagnostic + 5–30 yr | Observed GMST maps/series; CMIP6 for training | ±5 yr on 1.5 °C crossing; acceleration significance contested (98 % vs "not detectable") | Transfer learning ESM→obs; representation of spatial fingerprints that are more detectable than the global mean |

---

## 5. Open problems for a data-driven Earth-system representation model aimed at warming prediction

1. **Short, non-stationary record.** The satellite era is ~47 years (1979–2026); CERES since 2000; Argo since ~2005; the acceleration signal is a decade old. Beaulieu et al. show autocorrelated noise makes a 40 % rate change undetectable for 15+ years. A learned model has, at best, a few independent decades of forced response and one or two "regime" transitions to learn from.
2. **Forced vs internal separation.** ENSO, PDO/IPO and AMV project onto GMST at ±0.1–0.2 °C; the 2023–24 anomaly needed ~0.2 K beyond known drivers (Goessling 2024). Representation learning must disentangle forced fingerprints from modes using large ESM ensembles as priors while avoiding inheriting ESM biases in those very modes.
3. **Out-of-distribution forcing.** Aerosol forcing is collapsing (−1.06 → −0.96 W m⁻² and falling; shipping and East-Asian SO₂), GHG forcing is at record levels, and CMIP7 scenarios include net-negative emissions and overshoot. ACE2's authors explicitly disclaim CO₂-doubling skill; models trained on 1940–2022 have never seen these regimes. Physical constraints (energy/moisture conservation, EBM structure) are the main defence.
4. **The pattern effect and time-varying feedbacks.** λ depends on the SST pattern; historical-period constraints under-estimate ECS, and the 2023 albedo drop may be an emerging low-cloud feedback or variability. Any latent representation must carry SST-pattern information and cloud-radiative state, not just GMST.
5. **EEI as the best-constrained target.** EEI has doubled and OHC shows a cleaner acceleration than GMST; a model that predicts OHC/EEI and derives GMST via a learned κ may be more robust than one regressing GMST directly. But absolute EEI products disagree at the ±0.2 W m⁻² level and the CERES satellites face decommissioning (Eos 2025), threatening continuity.
6. **Sensitivity is not learnable from the training ensemble alone.** The CMIP ensemble is not a probability distribution and contains hot models; the assessed ECS/TCR came from multi-line evidence external to the ensemble. A data-driven model needs explicit mechanisms (priors, calibration, or fine-tuning on observations) to inherit the assessed range rather than the ensemble's.
7. **Scenario dependence and policy coupling.** 2100 warming ranges from ~1.6 °C (VL) to ~3.3 °C (H) purely from emissions choices; near-term (5–20 yr) warming is nearly scenario-independent. The value of ML is highest in the near-term/decadal window and in emulating conditional distributions given a scenario, lowest in replacing the forcing pipeline.
8. **Evaluation.** There is no held-out future. CMIP7 REF, ClimateBench, DCPP hindcasts and out-of-sample ESMs (train on N−1 models) are the available benchmarks; perfect-model tests overstate skill if all models share biases.
9. **Institutional latency.** With the AR7 timeline unsettled and CMIP7 AFT output arriving through 2026–2027, annually updated observational products (IGCC, WMO GADCU, C3S bulletins, Cheng OHC) are currently the fastest-moving authoritative sources — a fast, observation-anchored model could fill the gap between assessments.

---

## Sources

**Observations, indicators and annual reports**
- C3S, "Copernicus: 2025 was the third hottest year on record" (14 Jan 2026): https://climate.copernicus.eu/copernicus-2025-was-third-hottest-year-record
- C3S, Surface air temperature for July 2026: https://climate.copernicus.eu/surface-air-temperature-july-2026
- WMO, "WMO confirms 2025 was one of warmest years on record" (14 Jan 2026): https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record
- WMO, State of the Global Climate 2025 (23 Mar 2026): https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025
- WMO, "Record-breaking heat and extreme weather continue" (12 Aug 2026): https://wmo.int/media/news/record-breaking-heat-and-extreme-weather-continue
- Berkeley Earth, Global Temperature Report for 2025: https://berkeleyearth.org/global-temperature-report-for-2025/
- Berkeley Earth, July 2026 Temperature Update: https://berkeleyearth.org/july-2026-temperature-update/
- NOAA NCEI, Global Climate Report July 2026: https://www.ncei.noaa.gov/news/global-climate-202607
- Mongabay/C3S daily SST record, Aug 2026: https://news.mongabay.com/short-article/2026/08/global-sea-surface-temperatures-reach-a-record-high-again/
- Forster et al., Indicators of Global Climate Change 2025, ESSD 18, 3889 (11 Jun 2026): https://essd.copernicus.org/articles/18/3889/2026/ ; preprint PDF: https://essd.copernicus.org/preprints/essd-2026-287/essd-2026-287.pdf ; dashboard: https://indicators.climate.copernicus.eu/ ; C3S summary: https://climate.copernicus.eu/global-warming-reached-137degc-2025
- Forster et al., IGCC 2024, ESSD 17, 2641 (2025): https://essd.copernicus.org/articles/17/2641/2025/
- Pan, Cheng et al., "Ocean Heat Content Sets Another Record in 2025", Adv. Atmos. Sci. (9 Jan 2026): https://link.springer.com/article/10.1007/s00376-026-5876-0
- Minière, von Schuckmann, Speich, Consolidating Global Estimates of OHC, ESSD-D (26 Feb 2026): https://essd.copernicus.org/preprints/essd-2026-106/
- Mauritsen et al., "Earth's Energy Imbalance More Than Doubled in Recent Decades", AGU Advances (2025): https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024AV001636 ; Eos highlight: https://eos.org/editor-highlights/earths-energy-imbalance-is-growing-faster-than-expected
- Smith et al., record-breaking 2023–24 marine heatwaves, Nature Climate Change 2025 (MBA summary): https://www.mba.ac.uk/record-breaking-marine-heatwaves-caused-global-devastation-in-the-last-two-years/

**Decadal prediction**
- WMO Global Annual to Decadal Climate Update 2026–2035 (28 May 2026): https://wmo.int/resources/publication-series/wmo-global-annual-decadal-climate-update/global-annual-decadal-climate-update-2026-2035 ; press release: https://wmo.int/news/media-centre/new-report-suggests-more-global-temperature-records-ahead ; Met Office: https://www.metoffice.gov.uk/about-us/news-and-media/media-centre/weather-and-climate-news/2026/new-report-suggests-more-global-temperature-records-ahead
- WCRP DCPP overview: https://www.wcrp-climate.org/dcp-overview
- Fernandez & Barnes, ML model-analog decadal prediction: https://arxiv.org/abs/2502.17583

**Acceleration debate and forcing**
- Foster & Rahmstorf, "Global Warming Has Accelerated Significantly", GRL 2026: https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2025GL118804 ; summary: https://www.sciencedaily.com/releases/2026/03/260309183208.htm
- Beaulieu et al., "A recent surge in global warming is not detectable yet", Commun. Earth Environ. 2024: https://www.nature.com/articles/s43247-024-01711-1
- Bugajski et al., "Spatial emergence of acceleration in global warming" (2026): https://arxiv.org/html/2606.18806v1
- Hansen et al., "Global Warming Has Accelerated…", Environment 67(1), 2025: https://www.tandfonline.com/doi/full/10.1080/00139157.2025.2434494 ; GISS abstract: https://www.giss.nasa.gov/pubs/abs/ha05220r.html
- Hausfather, "The great acceleration debate" (30 Jun 2025): https://www.theclimatebrink.com/p/the-great-acceleration-debate
- Samset et al., East Asian aerosol cleanup, Commun. Earth Environ. 2025: https://www.nature.com/articles/s43247-025-02527-3
- Skeie et al., multi-model ERF of the 2020 shipping sulfur cap, ACP 2024: https://acp.copernicus.org/articles/24/13361/2024/
- Shipping SO₂ effects within internal variability, ACP 2025: https://acp.copernicus.org/articles/25/4443/2025/
- Goessling, Rackow & Jung, record-low planetary albedo, Science 2024: https://www.science.org/doi/10.1126/science.adq7280 ; arXiv: https://arxiv.org/abs/2405.19986

**Sensitivity and models**
- Sherwood et al. 2020, Rev. Geophys.: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2019RG000678
- IPCC AR6 WGI SPM: https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf
- Hausfather et al., "Climate simulations: recognize the 'hot model' problem", Nature 2022: https://www.nature.com/articles/d41586-022-01192-2
- Smith et al., fair-calibrate v1.4.1, GMD 2024: https://gmd.copernicus.org/articles/17/8569/2024/
- MESMER v1.0.0, GMD 2026: https://gmd.copernicus.org/articles/19/5669/2026/
- Watt-Meyer et al., ACE2, npj Clim. Atmos. Sci. 2025: https://www.nature.com/articles/s41612-025-01090-0
- cBottle, arXiv 2505.06474: https://arxiv.org/abs/2505.06474
- Diffenbaugh & Barnes, PNAS 2023: https://www.pnas.org/doi/10.1073/pnas.2207183120
- Jeevanjee, "On the Utility of the Transient Climate Response", GRL 2026: https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2025GL121354

**CMIP7 / IPCC AR7 / policy**
- CMIP7 Assessment Fast Track: https://wcrp-cmip.org/cmip-phases/cmip7/fast-track/
- Dunne et al., evolving CMIP7 and Fast Track, GMD 2025: https://gmd.copernicus.org/articles/18/6671/2025/
- van Vuuren et al., ScenarioMIP-CMIP7, GMD 2026: https://gmd.copernicus.org/articles/19/2627/2026/ ; WCRP explainer (22 May 2026): https://wcrp-cmip.org/explainer-scenarios-for-cmip7/ ; Carbon Brief explainer: https://www.carbonbrief.org/explainer-the-cmip7-emissions-scenarios-and-how-they-explore-future-climate-change
- CMIP7 Rapid Evaluation Framework, GMD 2026: https://gmd.copernicus.org/articles/19/7415/2026/
- IISD ENB, IPCC-64 summary (Mar 2026): https://enb.iisd.org/intergovernmental-panel-climate-change-ipcc-64-summary
- Carbon Brief, AR7 timeline deadlock (Nov 2025): https://www.carbonbrief.org/ongoing-failure-to-agree-ar7-timeline-is-unprecedented-in-ipcc-history
- UNEP Emissions Gap Report 2025 press release (4 Nov 2025): https://www.unep.org/news-and-stories/press-release/new-climate-pledges-only-slightly-lower-dangerous-global-warming
- Climate Action Tracker, emissions pathways (13 Nov 2025): https://climateactiontracker.org/global/emissions-pathways/
