# 04 — The ocean carbon sink: estimation, prediction, and what ML has done

*Survey note for the "climate prediction landscape, 1 Sep 2026" deck. Numbers are quoted with year and source; items I could not verify against a primary source are flagged [unverified]. GtC = PgC.*

---

## 1. Current state (as of Sept 2026)

### 1.1 Global Carbon Budget 2025 headline numbers
GCB2025 (Friedlingstein et al.; ESSD discussion 13 Nov 2025, final ESSD 18, 3211–3288, published 13 May 2026) is the reference estimate:

| Quantity | Value | Note |
|---|---|---|
| S_OCEAN 2024 | **3.4 ± 0.4 GtC/yr** | +0.1 GtC vs 2023 |
| S_OCEAN 2015–2024 | **3.2 ± 0.4 GtC/yr** | = 29 % of total anthropogenic emissions (E_FOS + E_LUC = 11.6 ± 0.9 GtC/yr in 2024) |
| S_OCEAN 2025 (projection) | **3.2 ± 0.4 GtC/yr** | average of an FFNN projection (3.3) and ESM decadal-prediction systems (3.1 [3.0–3.2]); slightly below 2024 "due to the end of the El Niño conditions" |
| Cumulative 1850–2024 | 200 ± 35 GtC | 27 % of total anthropogenic emissions; 145 ± 25 GtC since 1959 |
| Decadal means | 1.3 (1960s) → 1.6 → 2.1 → 2.3 → 2.6 → 3.1 (2010s) GtC/yr | all ±0.4 (GCB2025 Table 6) |
| Ocean-borne fraction | ~27 % 1959–2024, "no evidence of a sustained decrease" | |
| Climate-change effect | −0.20 ± 0.05 GtC/yr (−7.1 %) over 2015–2024 in GOBMs (range −4.2 to −10.7 %) | vs CO2-only simulations |

**Methodological change in GCB2025 (important for any slide):** S_OCEAN is now the average of (i) the GOBM ensemble mean *scaled up by 10 %* — justified by "accumulating evidence for a 10–20 % underestimation of S_OCEAN by the GOBMs based on ocean interior data, atmospheric oxygen, atmospheric inversions and supported by eddy-covariance measurements" — and (ii) the fCO2-product ensemble mean, adjusted by −0.65 ± 0.3 GtC/yr for pre-industrial riverine outgassing and *plus 0.18 GtC/yr* (×7/9, since two products already include it) for the warm-layer/cool-skin temperature effect (Ford et al. 2024, Nat. Geosci.). Net effect: S_OCEAN 2015–2024 is 0.2 GtC/yr higher than the uncorrected estimate. Uncertainty ±0.4 GtC/yr is expert judgement combining ensemble spread and systematic terms.

### 1.2 GOBM vs fCO2-product discrepancy
Un-adjusted ensembles (GCB2025 Table 6, GtC/yr):

| | 1990s | 2000s | 2010s | 2015–2024 | 2024 |
|---|---|---|---|---|---|
| fCO2-products (9) | 2.3 [2.0,3.0] | 2.5 [2.4,2.9] | 3.1 [2.9,3.5] | 3.3 [2.9,3.9] | 3.5 [2.8,4.2] |
| GOBMs (10) | 2.0 ± 0.3 | 2.2 ± 0.3 | 2.6 ± 0.3 | 2.7 ± 0.3 | 2.9 ± 0.3 |
| Atmospheric O2 | 2.0 ± 0.4 | 2.8 ± 0.4 | 3.4 ± 0.5 | 3.5 ± 0.5 | – |
| Inversions | 2.4 | 2.3 | 2.9 | 3.0 ± 0.3 (n=14) | 3.0 ± 0.4 |
| Ocean interior | 2.1 [2.0,2.3] | 2.2 [1.7,2.5] | 3.3 [2.7,4.0] | – | – |
| CMIP6 ESMs | 1.7 | 1.9 | 2.4 | 2.5 [2.2,2.8] | 2.6 |

- The mean offset (river-adjusted) grew from **0.28 GtC/yr in the 1990s to 0.59 GtC/yr in 2015–2024**; the trend since 2002 differs by a factor 1.6 (GOBMs 0.27 ± 0.05; products 0.46 [0.22–0.81] GtC/yr/decade; corrected S_OCEAN 0.38).
- The discrepancy "stems from a persistently larger ocean sink in the fCO2-products in the northern and southern extra-tropics since around 2002". Since GCB2023 the Southern Ocean *mean* discrepancy was reduced by switching the regional river adjustment to Lacroix et al. (2020), at the expense of a 0.2–0.3 GtC/yr mismatch in the tropics.
- Hybrid constraint: Mayot et al. (2024, Nat. Commun.) pin the 2000–2022 trend to **0.42 ± 0.06 GtC/yr/decade** — models underestimate decadal variability, products on average overestimate the 2010s trend.
- Interior-carbon comparison: GOBM anthropogenic-carbon accumulation 1994–2007 is 10.5 % below Gruber et al. (2019) (2.3 vs 2.6 ± 0.3 GtC/yr); GOBMs match Müller et al. (2023) for 2004–2014 (2.6 ± 0.4 vs 2.7 ± 0.3) but not 1994–2004 (2.2 ± 0.3 vs 2.9 ± 0.3). "Underestimation … by 10 % in the 1990s and 2000s and by 15 % in the 2010s justifies the correction of GOBMs by 10 %."
- Eddy resolution is one candidate cause: a 0.1° Southern Ocean simulation raises Southern Ocean C_ant uptake by 10 % and global interior storage by 8 % vs 0.5° (Patara et al. 2026, J. Climate).

### 1.3 RECCAP2 (DeVries et al. 2023, GBC)
1985–2018 mean: net flux from pCO2 products −1.6 ± 0.2 PgC/yr (includes ~0.65 ± 0.3 PgC/yr river outgassing); anthropogenic uptake −2.1 ± 0.3 (GOBMs) vs −2.4 ± 0.1 PgC/yr (ocean inverse models); 2001–2018 trends −0.61 ± 0.12 (products), −0.34 ± 0.06 (GOBMs), −0.41 ± 0.03 (inverse) PgC/yr/decade. RECCAP2 Southern Ocean chapter (Hauck et al. 2023, GBC) and the GCB now report fluxes on 5 RECCAP2 ocean regions.

### 1.4 The 2023 "stall" and 2024–2025
- **Müller et al. (2025, Nat. Clim. Change, 2 Sep 2025):** despite the 2023 El Niño (which normally strengthens the sink), the non-polar ocean sink (50°S–65°N) was **0.27 ± 0.13 PgC/yr weaker than expected** (expected −0.11 ± 0.04 strengthening; actual +0.17 ± 0.12 weakening; ~10 % of the sink). Cause: record extratropical SST, chiefly the subtropical North Atlantic (+0.50 °C anomaly); NH extratropics contributed +0.20 PgC/yr; tropical Pacific behaved as expected (−0.09 ± 0.06). Solubility-driven outgassing was partly offset by reduced mixing/upwelling of DIC-rich water — a "tug of war" whose resilience "may not persist under long-term warming". Based on 4 fCO2 products (CMEMS-LSCE-FFNN, fCO2-Residual, OceanSODA-ETHZ v2, SOM-FFN) + 2 GOBMs.
- GCB2025 wording: the sink "has been stagnant since 2016, largely in response to climate variability … further affected by the ocean heatwave of 2023–2024 in the Northern Hemisphere"; in 2024 warming "overcompensated the effect from El Niño"; 8/10 GOBMs and 6/9 products still show an increase in 2024 (GOBMs +0.13 ± 0.14; products +0.08 [−0.34, 0.43] GtC).
- **GCB2026:** no preliminary numbers are public as of 1 Sep 2026; release expected at COP31 (Nov 2026) per the usual cycle [unverified]. SOCATv2026 (June 2026) is the input.

### 1.5 Southern Ocean
- Largest single regional contributor: south of 30°S the products give 1.6 [1.5–1.9], inversions 1.6 ± 0.2, GOBMs 1.5 ± 0.4 GtC/yr (2015–2024); Southern Ocean RECCAP2 region ≈1.1 GtC/yr in all three streams (GCB2025).
- Trend/variability is the least constrained: subsampling experiments show present sampling inflates the product trend by **50–130 % in the Southern Ocean and 20–35 % globally** (Hauck et al. 2023, Phil. Trans. A) and decadal variability by ~30 % (Gloege et al. 2021). Winter under-sampling biases FFNN reconstructions high by ~16 % (1992–2021) and ~29 % post-2010 (Zhong et al. 2024, Commun. Earth Environ.). Float-based estimates: SOCCOM floats gave −0.35 ± 0.19 vs ship-only −1.14 ± 0.19 PgC/yr (2015–2017; Bushinsky et al. 2019).
- Physical mechanism news: surface freshening since the 1990s has strengthened stratification, shoaled upper CDW by ~40 m and trapped ~10 µatm extra fCO2 at 100–200 m — temporarily preventing the model-predicted outgassing increase (Olivier & Haumann 2025, Nat. Clim. Change; GLODAP 1972–2021).

---

## 2. Estimation methods

### 2.1 Surface data: SOCAT
- **SOCATv2025** (5 Jun 2025): 41.4 M QC'd fCO2 obs (+8.2 M higher-uncertainty), 1957–2024, 451 new datasets. **SOCATv2026** (16 Jun 2026): 44 M QC'd obs (release text), 1957–2025, 432 new datasets, +2.8 M obs; the release poster again flags "the continued decline in observation coverage". Dong et al. (2024, GRL): annual datasets fell ~35 % 2017–2021, raising the ensemble flux SD from 0.15 to 0.25 PgC/yr; GCB2025: coverage "is now down to that of the mid-2000s". A recalculated SOCATv2025 at 0.2 m depth using ESA CCI SST (Ford et al. 2026, Sci. Data) underpins the skin-temperature corrections.

### 2.2 pCO2 interpolation products (the "fCO2-products" of GCB2025)
| Product | Method | Notes |
|---|---|---|
| VLIZ/MPI-SOMFFN | Self-organising map (biogeochemical provinces) + feed-forward NN per province; 1°, monthly, 1982– | Landschützer et al. 2016 lineage |
| CSIR-ML6 | Ensemble of 6 (2 clusterings × 3 regressors: FFNN, SVR, gradient boosting) | Gregor et al. 2019 |
| OceanSODA-ETHZ v2 | GRaCER: geospatial random cluster ensemble regression; also TA→full carbonate system (pH, Ω) | Gregor & Gruber 2021 |
| CMEMS-LSCE-FFNNv2 | 100-member FFNN ensemble, open + coastal, 0.25°, per-pixel uncertainty | Chau et al. 2022 |
| LDEO-HPD | Hybrid physics + data: XGBoost learns GOBM–SOCAT residuals, corrects the model | Gloege et al. 2022 |
| Jena-MLS (CarboScope) | Mixed-layer scheme fitted to SOCAT, back to 1957/59 | Rödenbeck et al. 2022 |
| NIES-ML3 | ML with modelled variable trends | Zeng et al. 2022 |
| JMA-MLR | Multiple linear regression; includes skin-T correction | Iida et al. 2021 |
| UExP-FNN-U | FFNN on skin-temperature-corrected SOCAT | Watson et al. 2020 / Ford et al. 2024 |
| fCO2-Residual | Removes temperature component first, XGBoost on the residual | Bennington et al. 2022 (used in Müller 2025) |
| SJTU-AViT | Vision transformer (10 blocks, 16 heads, ~115 M params), inputs SST/SSS/Chl/MLD/xCO2 + sensitivity derivatives; 1°, monthly, 1982–2023; RMSE 18.3 µatm, R² 0.82; r = −0.81 with Niño3.4 | Zhang et al. 2025, ESSD |

Common inputs: SST, SSS, MLD, chlorophyll, xCO2 atm, position/time; fluxes via SeaFlux-style harmonisation (Fay et al. 2021, ESSD: common wind products, gas transfer scaled to bomb-14C, ice masking, unified river/area treatment). The Watson-type skin correction is the largest systematic: +0.8–0.9 PgC/yr (Watson 2020) vs the eddy-covariance-based +0.18 PgC/yr (~6 %) adopted by GCB2025.

### 2.3 Interior-carbon methods
- **GLODAPv2.2023** (Lauvset et al. 2024, ESSD): 1,108 cruises, >1.4 M samples, 1972–2021, 13 core variables, accuracy targets DIC/TA 4 µmol/kg, pH 0.01–0.02.
- **eMLR(C\*)**: Gruber et al. (2019, Science) 34 ± 4 PgC anthropogenic accumulation 1994–2007 (2.6 ± 0.3 PgC/yr); Müller et al. (2023, AGU Adv.) 29 ± 3 PgC/decade (1994–2004) and 27 ± 3 (2004–2014), i.e. 15 ± 11 % below the atmospheric-CO2-proportional expectation (buffer capacity + circulation); storage maximum shifted from N to S Atlantic.
- **MOBO-DIC** (Keppler et al. 2023, GBC): ML mapping of DIC to 1,500 m from GLODAP; total DIC increase 3.2 ± 0.7 PgC/yr 2004–2019 — the interior benchmark GCB now uses.
- Caveat: internal variability modulates decadal storage by up to 10 mmol m⁻³/decade regionally, so decadal repeat surveys alias variability (Olivarez et al. 2025, ERL).

### 2.4 Autonomous platforms and proxies
- **BGC-Argo** (target 1,000 floats; six core variables O2, NO3, pH, Chl, bbp, irradiance): pH→pCO2 via LIAR/CANYON-B; float-informed Southern Ocean fluxes (Bushinsky 2019); OSSEs show USV/float additions reduce global reconstruction error (Heimdal et al. 2024, Biogeosciences). Current active BGC count: not verified from the program page [unverified].
- **CANYON-B** (Bittig et al. 2018): Bayesian NN ensemble predicting nutrients, TA, DIC, pH, pCO2 from T, S, O2, position, time — the standard "missing carbonate parameter" estimator for floats/gliders.
- **Saildrones/USVs**: Sutton et al. 2021 circumnavigation showed products biased in the Southern Ocean; also SOCAT now ingests USV and yacht data.
- **Satellite pCO2**: SST/Chl/SSS-driven regressions (e.g., Ji et al. 2026, Sci. Rep., 2000–2020) — indirect, still SOCAT-trained.
- **Data assimilation into GOBMs**: T/S assimilation in FESOM2.1-REcoM3 changes the global sink by only +0.05 PgC/yr (2.78 PgC/yr, 2010–2020) but +0.18 PgC/yr south of 50°S in winter (Bunsen et al. 2025, Ocean Sci.).

---

## 3. Prediction and projection

### 3.1 CMIP6 ESM projections to 2100 (IPCC AR6 WG1 Ch.5)
- Concentration-driven CMIP6 ESMs "agree well": the 5-yr mean sink **declines to 0.6 ± 0.2 GtC/yr by 2100 under SSP1-2.6** and **peaks ~2080 at 5.4 ± 0.4 GtC/yr under SSP5-8.5**. Cumulative uptake since 1850 saturates at ~290 ± 30 GtC (SSP1-2.6) vs 520 ± 40 GtC (SSP5-8.5). The *fraction* taken up declines under high emissions, rises under stabilisation. CMIP5 ESMs stopped growing the sink beyond 2050 in all scenarios.
- Mechanisms (AR6 §5.4.4, Cross-Chapter Box 5.3): rising Revelle factor (loss of buffer capacity — already visible as the 15 % shortfall in Müller 2023), warming (solubility + stratification), MOC weakening (ventilation of C_ant), with a scenario-dependent negative feedback from the growing air–sea gradient. Biological pump changes: high model disagreement; Southern Ocean wind/freshwater response has "low confidence". AMOC hosing experiments in MPI-ESM show an approximately linear reduction of uptake with AMOC strength (Schaumann & Alastrué de Asenjo 2025, PNAS).
- **Emergent constraints:** Terhaar et al. (2022, Biogeosciences) combine Southern Ocean SSS, AMOC at 26.5°N and global Revelle factor: cumulative 2020–2100 uptake **173 ± 8 (SSP1-2.6), 277 ± 9 (SSP2-4.5), 445 ± 12 PgC (SSP5-8.5)** — 9–11 % larger than unconstrained, uncertainty cut 32–62 %.
- **Net zero / negative emissions:** ZECMIP (MacDougall et al. 2020): 18 models, ZEC50 after 1000 PgC = −0.36 to +0.29 °C (mean −0.07 °C); the ocean keeps absorbing after emissions cease (offsetting reduced heat uptake). AR6: under SSP1-2.6-type moderate net-negative pathways the ocean "remains a sink (low confidence)"; under strong overshoot (SSP5-3.4-OS) "both land and ocean switch from a sink to a transient source during the overshoot period (medium confidence)". Ocean acidification feedback: the same buffer-capacity loss that reduces uptake efficiency; OA effects on calcification/biology remain a second-order, low-confidence term in projections.

### 3.2 Initialized near-term prediction
- Skill horizon: ~2 years for the globally integrated flux in single systems (Li et al. 2019, Sci. Adv., MPI-ESM; Lovenduski et al. 2019, ESD, CESM-DPLE — high *potential* predictability, limited *realised* skill vs products), up to **6 years for some models** in a multi-model framework (Ilyina et al. 2021, GRL), longer regionally (North Atlantic, subpolar Southern Ocean). Perfect-model upper bounds ≈2 yr global, a decade regionally (AR6 §5.4.11). Skill is inherited from the initialised physical state (DIC and TA memory), not from initialised BGC.
- Operational use: GCB2025's 2025 projection uses an FFNN (inputs: atm. CO2, spring ONI, fossil emissions; Monte-Carlo 2–5 neurons, 10 trainings) *and* ESM decadal-prediction systems (CanESM5 among them).
- **ML post-processing of decadal predictions:** an encoder–decoder ANN correcting CanESM5 emission-driven air–sea CO2 flux forecasts halves year-1 RMSE to ~0.5 PgC/yr, keeps it <1.0 PgC/yr for 5 years, and holds global ACC >0.5 (yr 1) / >0.3 (yrs 1–4) vs ≤0.3 for bias/trend corrections (Sospedra-Alfonso et al. 2025, AIES).
- Near-real-time monitoring: Ke et al. (2023, arXiv 2312.01637) — Carbon Monitor Ocean-style low-latency sink estimates; the GCB notes product tail-effect revisions of the final year owing to 1–5 yr data lags.

### 3.3 ML emulators of ocean BGC / carbon uptake
- Surface reconstruction is the mature ML application (§2.2; the full GCB fCO2 ensemble is ML). Interior: MOBO-DIC (ML DIC fields), CANYON-B.
- Emulation of ESM BGC is emerging rather than established: O2EMU replaces ESM O2 parameterisations with relationships learned from observations + reanalysis T/S, cutting inter-model spread 70–75 % and RMSE 50–60 % (Zhang, Ito & Bracco 2026, ERL) — a template for a DIC/pCO2 emulator that does not yet exist at that maturity [no verified 2025–26 global ML *projection* of the ocean carbon sink to 2100 found; treat "ML ocean carbon projection" claims as unverified]. Large-ensemble "testbeds" (Gloege 2021; Heimdal 2024) are the community's standard for validating ML reconstructions against model truth. Atmospheric ML emulators (ACE2-SOM etc.) do not carry a carbon cycle.

### 3.4 mCDR MRV as a prediction problem
Ocean alkalinity enhancement removal cannot be measured directly (signal ≪ natural variability; equilibration takes months–years and is displaced from the injection site), so MRV is model-based with observational anchoring (Ho et al. 2023; Fennel et al. 2023, State of the Planet OAE guide). Field constraints: a rhodamine tracer study shows a dynamic baseline reduces baseline variability by 25 % (fCO2) / 60 % (TA), with detectability thresholds TA >10 µmol/kg, pH >0.01, fCO2 >10 µatm (Subhas et al. 2025, Biogeosciences). Multi-centennial efficiency/OA-mitigation modelling: Grosselindemann et al. 2026 (Biogeosciences); regional dynamics controlling efficiency: Anderson et al. 2026 (Front. Clim.). The prediction task — additionality of uptake given ocean state and its forecast — maps directly onto regional pCO2/DIC forecasting skill.

---

## 4. Data inventory
| Dataset | Content | Size / status |
|---|---|---|
| SOCAT v2026 | Surface fCO2, 1957–2025 | 44 M QC'd obs; v2025: 41.4 M + 8.2 M; annual June release; recalculated-SST version (Ford 2026) |
| GLODAPv2.2023 | Interior bottle data, 13 vars, 1972–2021 | 1,108 cruises, >1.4 M samples; GLODAPv2.2024/2025 updates exist [unverified counts] |
| BGC-Argo | 6 BGC vars profiles, pH→pCO2 | target 1,000 floats; June 2026 Chl-a reprocessing |
| OceanSODA-ETHZ | pCO2, DIC, TA, pH, Ω; 1°, monthly, 1985– | v2 used in GCB |
| SeaFlux | Harmonised flux ensemble from products | ESSD 2021, updated with GCB |
| RECCAP2 ocean products | Regional fluxes, 1985–2018, 5 regions | DeVries 2023 |
| MOBO-DIC | Monthly DIC 0–1,500 m, 1°, 2004–2019 | Keppler 2023 |
| GCB2025 GOBM & product fields | Gridded fCO2 & flux from 10 GOBMs + 9 products | Zenodo 17579108 |
| CMIP6 Omon | `fgco2`, `spco2`, `dissic`, `talk`, `ph`, `o2`, `no3`, `chl`, `epc100`, `intpp` | C4MIP, ZECMIP, DCPP |
| GCB2025 GOBMs | NEMO-PlankTOM12, NEMO4.2-PISCES (IPSL), MICOM-HAMOCC (NorESM-OC), MPIOM-HAMOCC6, NEMO3.6-PISCESv2-gas (CNRM), FESOM2.1-REcoM3, MOM6-COBALTv3 (Princeton), CESM-ETHZ (MARBL lineage), MRI-ESM2-4, ACCESS (CSIRO) | 10 models, simulations A–D |

---

## 5. Method comparison table

| Method | Inputs | Model class | Output & resolution | Period | Uncertainty | Reference |
|---|---|---|---|---|---|---|
| SOM-FFN (VLIZ/MPI) | SOCAT fCO2; SST, SSS, MLD, Chl, xCO2 | SOM clustering + FFNN | pCO2 & flux, 1°, monthly | 1982– | product spread ~0.3–0.5 GtC/yr; trend bias +20–35 % under current sampling | Landschützer 2016; Hauck 2023 |
| CSIR-ML6 | as above | 6-member ML ensemble | 1°, monthly | 1982– | ensemble SD | Gregor 2019 |
| OceanSODA-ETHZ v2 | SOCAT + GLODAP TA | cluster-ensemble regression | full carbonate system, 1°, monthly | 1985– | per-variable mapping error | Gregor & Gruber 2021 |
| CMEMS-LSCE-FFNNv2 | SOCAT; reanalysis + satellite | 100-member FFNN | 0.25°, monthly, coastal+open | 1985– | per-pixel σ | Chau 2022 |
| LDEO-HPD | GOBM output + SOCAT residuals | XGBoost hybrid | 1°, monthly | 1959– | inherits GOBM physics | Gloege 2022 |
| SJTU-AViT | SST/SSS/Chl/MLD/xCO2 + derivatives | Vision transformer | 1°, monthly | 1982–2023 | RMSE 18.3 µatm | Zhang 2025 |
| GOBM ensemble | Atmospheric reanalysis forcing, xCO2 | Process models (NEMO-PISCES, MOM6-COBALT, …) | fgco2 global, ≈1° | 1959– | ±0.3 GtC/yr; systematic low bias 10–20 % | GCB2025 |
| eMLR(C\*) | GLODAP repeat hydrography | Regression on tracer combos | ΔC_ant per decade, basin scale | 1994–2014 | ±3 PgC/decade | Gruber 2019; Müller 2023 |
| MOBO-DIC | GLODAP DIC, T/S, O2 | ML mapping | DIC 0–1,500 m, 1°, monthly | 2004–2019 | ±0.7 PgC/yr trend | Keppler 2023 |
| Atmospheric O2/N2 | APO records | Mass balance | Global decadal sink | 1990s– | ±0.4–0.5 GtC/yr | GCB2025 Tab. 6 |
| Inversions | Atmospheric CO2 + priors | Bayesian transport inversion | Global/regional annual | 1990s– | ±0.3–0.4 GtC/yr | GCB2025 |
| Emergent constraint | CMIP6 + obs SSS/AMOC/Revelle | Linear regression across ESMs | Cumulative 2020–2100 uptake | future | ±8–12 PgC | Terhaar 2022 |
| Initialised decadal prediction | ESM + assimilated physical state | ESM hindcasts (+ANN post-processing) | Global flux, lead 1–10 yr | 1960s– | RMSE ≈0.5 PgC/yr yr-1 (ANN) | Ilyina 2021; Sospedra-Alfonso 2025 |
| GCB annual projection | atm CO2, ONI, E_FOS | FFNN (2–5 neurons) | Global annual | next year | ±0.4 GtC/yr | GCB2025 §2.5.2 |

---

## 6. Open problems — and where a learned ocean-state representation could help

1. **Sparse-data interpolation with quantified bias.** Coverage is at mid-2000s levels while the community's reference products are all ML fits to SOCAT; sampling bias inflates trends (20–35 % global, 50–130 % Southern Ocean) and winter under-sampling biases the Southern Ocean sink ~16–29 %. A representation jointly trained on physics (SST/SSS/SSH/MLD), ocean colour and interior BGC (Argo/BGC-Argo, GLODAP) could regularise the pCO2 field where SOCAT is empty, replacing hand-picked predictors; testbeds (Gloege 2021; Heimdal 2024) exist to score it against model truth.
2. **Disentangling variability from trend.** The GOBM/product trend gap (0.27 vs 0.46 GtC/yr/decade) and the 2016–2024 "stagnation" are both variability-vs-trend attribution problems; the 2023 event shows nonlinear T–DIC–mixing compensation that products and GOBMs disagree on regionally. A latent state that carries thermal and non-thermal pCO2 components separately (cf. fCO2-Residual) and is consistent with heat content would make attribution checkable.
3. **Interior carbon and the closure of the budget.** Surface flux vs interior accumulation still differ by "several PgC/decade" (Müller 2023); GCB's 10 % GOBM scaling is a placeholder for this. Repeat hydrography aliases decadal internal variability. A 4D representation linking surface pCO2 to DIC/TA at depth (MOBO-DIC, CANYON-B as precedents; O2EMU as the emulator template) is the missing piece; eddy-resolving results (Patara 2026) suggest what physics it must capture.
4. **Decadal predictability of the sink.** Skill is 2–6 years and limited by physical initialisation; ML post-processing already halves early-lead error. Direct learned forecasting of DIC/TA anomalies from initialised physics is untested at scale; regional skill (North Atlantic, subpolar Southern Ocean) is where value lies.
5. **MRV for mCDR.** Detecting ≤10 µatm signals against variability needs sub-regional pCO2 forecasts with calibrated uncertainty — the same object as (1)–(4) at higher resolution.
6. **Honesty about what ML has not done:** no verified ML emulator produces the 2100 ocean sink by scenario; no ML product resolves the GOBM/product discrepancy (some, e.g. the skin-corrected products, widen it). The near-term wins are bias-aware reconstruction, hybrid physics+ML (LDEO-HPD, Mayot 2024), and forecast post-processing.

---

## Sources
- GCB2025 (ESSD 18, 3211–3288, 2026): https://essd.copernicus.org/articles/18/3211/2026/ ; PDF https://essd.copernicus.org/articles/18/3211/2026/essd-18-3211-2026.pdf ; preprint https://essd.copernicus.org/preprints/essd-2025-659/essd-2025-659-manuscript-version4.pdf ; GOBM/product fields https://zenodo.org/records/17579108 ; https://globalcarbonbudget.org/
- Müller et al. 2025, Nat. Clim. Change: https://www.nature.com/articles/s41558-025-02380-4 ; ETH release https://ethz.ch/en/news-and-events/eth-news/news/2025/09/the-ocean-carbon-sink-is-ailing.html
- DeVries et al. 2023 RECCAP2 (GBC): https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2023GB007780 ; https://nora.nerc.ac.uk/id/eprint/536347/
- Mayot et al. 2024, Nat. Commun.: https://doi.org/10.1038/s41467-024-52641-7
- Olivier & Haumann 2025, Nat. Clim. Change: https://www.nature.com/articles/s41558-025-02446-3
- Zhong et al. 2024, Commun. Earth Environ.: https://www.nature.com/articles/s43247-024-01566-6
- Patara et al. 2026, J. Climate: https://doi.org/10.1175/jcli-d-25-0198.1
- Hauck et al. 2023, Phil. Trans. A: https://doi.org/10.1098/rsta.2022.0063 ; Gloege et al. 2021, GBC: https://doi.org/10.1029/2020GB006788
- Bushinsky et al. 2019, GBC: https://doi.org/10.1029/2019GB006176 ; Heimdal et al. 2024, Biogeosciences: https://doi.org/10.5194/bg-21-2159-2024
- SOCAT v2026: https://socat.info/index.php/2026/06/16/socat-v2026-released/ ; https://www.ipsl.fr/en/article/the-2026-version-of-the-international-socat-ocean-co2-database/ ; SOCAT v2025: https://www.ioccp.org/news/socatv2025-released ; Dong et al. 2024, GRL: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024GL108502 ; Ford et al. 2026, Sci. Data: https://doi.org/10.1038/s41597-026-07532-5
- Ford et al. 2024, Nat. Geosci.: https://www.nature.com/articles/s41561-024-01570-7 ; Watson et al. 2020, Nat. Commun.: https://doi.org/10.1038/s41467-020-18203-3
- pCO2 products: Landschützer 2016 https://doi.org/10.1002/2015GB005359 ; Gregor 2019 https://doi.org/10.5194/gmd-12-5113-2019 ; Gregor & Gruber 2021 https://doi.org/10.5194/essd-13-777-2021 ; Chau 2022 https://doi.org/10.5194/bg-19-1087-2022 ; Bennington 2022 https://doi.org/10.1029/2021MS002960 ; Iida 2021 https://doi.org/10.1007/s10872-020-00571-5 ; Zeng 2022 https://doi.org/10.3389/fmars.2022.989233 ; Zhang et al. 2025 SJTU-AViT https://essd.copernicus.org/articles/17/6071/2025/ ; SeaFlux https://essd.copernicus.org/articles/13/4693/2021/
- Interior: Gruber 2019 https://doi.org/10.1126/science.aau5153 ; Müller 2023 https://doi.org/10.1029/2023AV000875 ; Keppler 2023 https://doi.org/10.1029/2022GB007677 ; Olivarez 2025 https://doi.org/10.1088/1748-9326/ada2ad ; GLODAPv2.2023 https://essd.copernicus.org/articles/16/2047/2024/
- BGC-Argo: https://biogeochemical-argo.org/program.php ; Argo status https://argo.ucsd.edu/about/status/ ; CANYON-B https://doi.org/10.3389/fmars.2018.00328
- Bunsen et al. 2025, Ocean Sci.: https://doi.org/10.5194/os-21-437-2025
- IPCC AR6 WG1 Ch.5: https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_Chapter05.pdf
- Terhaar et al. 2022, Biogeosciences: https://bg.copernicus.org/articles/19/4431/2022/ ; ZECMIP MacDougall 2020 https://doi.org/10.5194/bg-17-2987-2020 ; Schaumann & Alastrué de Asenjo 2025, PNAS https://doi.org/10.1073/pnas.2419543122
- Prediction: Li et al. 2019 https://doi.org/10.1126/sciadv.aav6471 ; Lovenduski 2019 https://doi.org/10.5194/esd-10-45-2019 ; Ilyina 2021 https://doi.org/10.1029/2020GL090695 ; Sospedra-Alfonso 2025 https://doi.org/10.1175/aies-d-24-0107.1 ; Ke et al. 2023 https://arxiv.org/abs/2312.01637
- Emulators: Zhang, Ito & Bracco 2026, ERL https://doi.org/10.1088/1748-9326/ae6fd3
- mCDR MRV: Ho et al. 2023 https://doi.org/10.5194/sp-2-oae2023-12-2023 ; Fennel et al. 2023 https://doi.org/10.5194/sp-2023-10 ; Subhas 2025 https://doi.org/10.5194/bg-22-5511-2025 ; Grosselindemann 2026 https://doi.org/10.5194/bg-23-3299-2026 ; Anderson 2026 https://doi.org/10.3389/fclim.2026.1827706
