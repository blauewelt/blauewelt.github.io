# 06 — Can we predict the ocean biosphere?
### Marine ecosystem / biogeochemistry prediction from days to decades, and what ML has done (status: 1 September 2026)

> Scope note. "Ocean biosphere prediction" spans three very different problems that are often conflated: (i) **retrieval/estimation** of a present-day biological state from proxies (ocean colour, T/S/O2 → nutrients); (ii) **short-range to seasonal forecasting** of that state; (iii) **decadal-to-centennial projection** under forcing. Skill, data and methods differ sharply across the three. Numbers below were checked against primary sources on 2026-08-31/09-01; items marked **[unverified]** could not be checked at source (paywall/robots) and rest on prior knowledge or secondary summaries.

---

## 1. What is being predicted

| Target | Why it matters | Dominant observing constraint |
|---|---|---|
| **Chlorophyll-a / phytoplankton biomass** | Base of food web; only biological variable with a ~28-yr global daily satellite record | Ocean colour (surface only, cloud gaps, log-space errors of ~0.2–0.6 log10 units) |
| **Net primary production (NPP)** | Carbon fixation (~50 Pg C yr-1); fisheries yield | No direct satellite measurement — always a model (VGPM/CbPM/CAFE) on top of chl; five standard algorithms span roughly 46–66 Pg C yr-1 in climatology (Ryan-Keogh et al. 2023) |
| **Phenology (bloom timing)** | Trophic match/mismatch, fish recruitment | Needs daily cloud-free chl; 20+ years for trend detection (Henson et al. 2018) |
| **Community composition / PFTs** | Export efficiency, HABs, food quality | Multispectral retrievals weak; PACE hyperspectral since 2024 |
| **Oxygen (deoxygenation, OMZs)** | Habitat compression, N-cycle | BGC-Argo + GLODAP; GOBAI-O2 trend −1.19 ± 0.05 µmol kg-1 dec-1 over 0–2 km, 2004–2022 (Sharp et al. 2023) |
| **Nutrients (NO3, PO4, Si, Fe)** | Control NPP outside light-limited zones | Sparse; mostly inferred via neural nets from T/S/O2 |
| **pH / Ωarag (acidification)** | Calcifiers, extremes | Well-predictable surface trend; extremes harder |
| **Marine heatwaves (MHWs) & ecological impact** | Mass mortality, kelp/seagrass/coral loss (Smith et al. 2023) | SST is the best-observed variable; impact prediction lags far behind SST prediction |
| **Harmful algal blooms** | Public health, aquaculture | Coastal, species-specific, label-scarce |
| **Fish biomass / distributions** | Food security | FishMIP; stock assessments; catch data |
| **Zooplankton** | Trophic link | CPR survey, nets; essentially no operational prediction |
| **Ocean colour "greening"** | Detection of climate-change signal | Cael et al. (2023, corrected 2024): trends in MODIS-Aqua Rrs (2002–2022) at 95% confidence over **40%** of the surface ocean (original paper said 56%; corrected), vs ~10% for univariate chl |
| **Export / biological carbon pump** | Carbon sequestration | Almost no direct global time series; BGC-Argo + ML is changing this (Liniger et al. 2025: Southern Ocean NCP rising ~1% yr-1 2004–2022) |

---

## 2. Physics-/process-based approaches

### 2.1 Coupled BGC models inside ESMs and CMIP6 projections
The workhorses are NPZD-family models embedded in ocean GCMs: **NEMO-PISCES** (IPSL, CNRM, Mercator), **MOM6-COBALT** (GFDL), **HAMOCC** (MPI, NorESM), **MEDUSA** (UKESM), **MARBL** (CESM), **ERSEM** (UK shelf seas, Met Office/PML), **BFM**, **ERGOM** (Baltic), and the trait-based **MIT Darwin** model. Typical complexity: 20–50+ prognostic tracers, 2–4 phytoplankton and 1–3 zooplankton classes.

**Kwiatkowski et al. (2020, *Biogeosciences*)** assessed 13 CMIP6 ESMs. By 2080–2099 (vs 1870–1899), SSP1-2.6 / SSP5-8.5 give: SST +1.42 ± 0.32 / +3.47 ± 0.78 °C; surface pH −0.16 ± 0.002 / −0.44 ± 0.005; subsurface (100–600 m) O2 −6.36 ± 2.92 / −13.27 ± 5.28 mmol m-3; euphotic nitrate −0.52 ± 0.23 / −1.06 ± 0.45 mmol m-3; **global NPP −0.56 ± 4.12 % / −2.99 ± 9.11 %**. The NPP inter-model SD straddles zero — individual models project both increases and decreases, model uncertainty exceeds scenario uncertainty, and inter-model NPP uncertainty *grew* relative to CMIP5. Lesson for the deck: pH is a near-deterministic function of CO2; SST and O2 have robust sign but large magnitude spread; NPP has no agreed sign.

**FishMIP — Tittensor et al. (2021, *Nature Climate Change*)**: nine global marine ecosystem models forced by two CMIP6 ESMs (IPSL-CM6A-LR, GFDL-ESM4). Global marine animal biomass declines ~**7%** (SSP1-2.6) and ~**19%** (SSP5-8.5) by 2099 relative to 1990–1999 — 2–2.5 percentage points steeper than CMIP5-based estimates. Model agreement >80% in most regions but only ~50% in subtropical gyres; 15% of grid cells flipped sign between CMIP5 and CMIP6 forcing. Projections exclude fishing and adaptation, and a large share of the spread is inherited from ESM NPP disagreement.

### 2.2 Operational short-range forecasting (days)
**Copernicus Marine GLOBAL_ANALYSISFORECAST_BGC_001_028**: NEMO v3.6 + PISCES at 1/4°, 50 levels, **10-day daily-updated 3-D forecast** of chl, NO3, PO4, Si, Fe, O2, NPP, phytoplankton, zooplankton, pH and pCO2. Assimilation is **surface chlorophyll only** (SAM2 Kalman filter, weekly cycle, 500-km smoothing), with a 1-year climatological relaxation applied to nutrients/O2/carbonate to prevent drift. Reported skill (QUID): surface chl vs satellite r = 0.81, RMSD 0.59 log10 (2008–2018 hindcast; daily RMSD 0.19 log10); nitrate vs BGC-Argo r = 0.98, RMSD 2.81 µmol kg-1 with the nitracline ~30 m too shallow; O2 vs BGC-Argo r = 0.96, RMSD 16.6 µmol kg-1, OMZs over-oxygenated by ~13 µmol kg-1. The system switched from weekly to daily forecasts in Nov 2025. Grégoire et al. (2026, EGUsphere preprint) review the seven Copernicus BGC production centres (ERGOM → ERSEM/BFM/PISCES); they state that AI/ML for BGC is "currently under testing but not yet operational", and reviewers noted that several regional systems still run without any BGC data assimilation.

### 2.3 Seasonal-to-decadal marine ecosystem prediction
- **Park et al. (2019, *Science*)** — GFDL CM2.1 + COBALT initialized hindcasts, evaluated against SeaWiFS/MODIS chl 1997–2017. Skilful chlorophyll prediction one season ahead in many regions; up to ~12 months in the tropical Pacific (ENSO-driven, best for fall/winter targets); up to ~24 months (two growing seasons) in the subtropical-to-temperate North Atlantic, where winter re-emergence of subsurface nutrient anomalies carries memory — chl is unpredictable in winter but skilful spring–autumn. Demonstrated downstream skill for annual fish catch in selected LMEs.
- **Séférian et al. (2014, *PNAS*)** — multiyear (≈3-yr) potential predictability of tropical Pacific NPP, exceeding that of SST, via nutrient/thermocline memory **[unverified — paywalled; from prior knowledge]**.
- **Krumhardt et al. (2020, *GBC*)** — CESM-DPLE: NPP interannual anomalies potentially predictable 1–3 yr ahead where NPP is nutrient-supply-controlled (subtropics, tropics); low predictability where light/temperature/MLD control (subpolar Southern Ocean); beats persistence for >1 yr in some LMEs.
- **Frölicher et al. (2020, *Biogeosciences*)** — GFDL-ESM2M perfect-model: SST, pH, O2 and NPP all have ~3-yr global-mean surface predictability; >10 yr at the surface in the North Atlantic (40–70°N) and Southern Ocean for T/O2/pH; >10 yr everywhere below 300 m; NPP in the Southern Ocean <1 yr.
- **Koul et al. (2026, EGUsphere preprint)** — MOM6-COBALT-NWA12 (1/12°) downscaling SPEAR decadal predictions for the Northeast US shelf: bottom temperature skilful over 10 lead years; **bottom pH skilful and better than persistence at all leads** (trend-dominated); bottom O2 and Ωarag skill vanishes beyond ~2 yr.
- **MHW prediction (dynamical)** — Jacox et al. (2022, *Nature*): 73-member NMME ensemble; significant MHW skill nearly everywhere to ~2 months, moderate at 3–6 months over large areas, 6–12 months in some regions (eastern tropical Pacific, California Current, Indo-Pacific north of Australia); worst in the Southern Ocean and western boundary currents; observed vs predicted mean MHW duration r = 0.83. Mogen et al. (2024, *Nature Geoscience*): CESM-SMYLE predicts MHWs and Ωarag extremes up to ~12 months, H+ extremes less so. Ren, Liu & Zhang (2026, *Nat. Commun.*): ocean dynamics lengthen/intensify MHWs (eastern tropical Pacific +45% duration, +47% intensity vs slab ocean) and give the North Atlantic ~5-yr AMOC-linked potential predictability.

Bottleneck (Minobe et al. 2022 (Minobe, Capotondi, Jacox, Nonaka & Rykaczewski), *Front. Mar. Sci.*): most S2S/seasonal systems publish only SST, not MLD/currents/subsurface fields, throttling regional ecological forecasting and forcing statistical downscaling.

---

## 3. Machine-learning approaches

### 3.1 Retrieval: satellites
- **OC-CCI v6** (ESA CCI): merged SeaWiFS/MODIS/MERIS/OLCI/VIIRS at 4 km, Sept 1997 → Dec 2024, with per-pixel uncertainties; the standard training/validation target for most ML chl work.
- **PFTs from multispectral colour**: Xi et al. (2025, *Copernicus OSR9*) use a random-forest "machine-learning-based ensemble" to harmonize sensors and report 2002–2023 trends: diatoms and dinoflagellates increasing, haptophytes and prokaryotes decreasing, strongest at high latitudes/coasts; 2023 anomalies +24% diatoms, +9.4% dinoflagellates.
- **PACE / OCI** (launched Feb 2024; >200 bands UV–NIR) is the first global hyperspectral ocean-colour sensor; PVST validation cruises in the northern Indian Ocean and around Africa ran in early 2025 (NASA, July 2026). Early ML products: a 2026 *Int. J. Appl. Earth Obs.* paper on "global estimation of phytoplankton functional types using PACE OCI hyperspectral data and a deep ensemble" and a 2026 *Remote Sens. Environ.* mixture-of-experts + VAE hybrid for estuarine/coastal PFT retrieval **[titles verified; contents unverified — robots-blocked]**. LaHaye, Luis & Gierach (2025/26, *Earth & Space Sci.*) fuse VIIRS/MODIS/Sentinel-3 with PACE-OCI and EMIT hyperspectral data using self-supervised deep belief networks + hierarchical clustering for HAB severity/species (81–100% per-class accuracy in the Gulf of Mexico and Southern California, 2018–19 validation).
- **Ocean-colour foundation model**: **IBM Granite-Geospatial-Ocean** (Dawson et al., arXiv 2509.21273, Sept 2025; IBM Research Europe, STFC Hartree, Exeter, PML; Apache-2.0 on Hugging Face). Prithvi-EO-derived ViT masked autoencoder (~50 M-param encoder), pretrained on ~470k–512k 42×42 px Sentinel-3 OLCI (16 bands) + SLSTR patches, 2017–2021, stratified across 80 Longhurst provinces. Fine-tuned on **188 in-situ HPLC chl points** and **103 primary-production measurements**. Result: at 25% of the fine-tuning data the FM significantly beats a randomly-initialized network for PP; chl RMSE similar but spatial structure better (SSIM 0.88 vs 0.82). This is the existence proof that a self-supervised ocean-colour backbone can be adapted with O(100) labels — but it is still surface-only and retrieval, not forecasting.

### 3.2 Retrieval: in-situ proxies (the "virtual sensor" lineage)
**CANYON-B** (Bittig et al. 2018) Bayesian NN ensemble: T, S, O2, position, date → NO3, PO4, Si, pH, AT, DIC; global RMSE ~0.68 µM NO3, 0.051 µM PO4, 2.3 µM Si — but in the Peruvian upwelling errors grow 12–13× (8.4 µM NO3), motivating regional retrains (CANYON-PU, ~50% lower error; Frontiers 2025). **CONTENT** (Sauzède et al. 2017) and **ESPER** (Carter et al. 2021) are the sibling products **[details unverified]**. These NNs are what turn a BGC-Argo O2 float into a nutrient/carbonate float and underpin the Copernicus CANYON-MULTIOBS product.

**Gridded ML products**: **GOBAI-O2** (Sharp et al. 2023, *ESSD*): random forests + feed-forward NNs (ensemble, 7 regional models) trained on **1,022 O2 floats** (138,180 profiles) + GLODAPv2.2022 (393 cruises, 21,513 profiles) — ~1,800 is the number of oxygen-equipped Argo floats deployed since the mid-2000s, not the number used, mapped onto Roemmich–Gilson T/S; 1°×monthly×58 levels, 0–2 km, 86% of ocean area, 2004–2022; global upper-2 km trend −1.19 ± 0.05 µmol kg-1 per decade (−0.79 ± 0.04 % dec-1). An ML air–sea O2-flux product built on it is in ESSD discussion (2025). ML4O2 (Ito et al. 2024, *JGR-MLC*) is a parallel effort **[unverified]**. Liniger et al. (2025, *GBC*): ANN on SOCCOM nitrate constrained by B-SOSE → Southern Ocean export ~3.9 Pg C yr-1, NCP rising ~1% yr-1, 2004–2022.

### 3.3 Gap-filling and reconstruction
- CNN-based global daily gap-filled chl 2001–2021 (Yu et al. 2023, *ESSD*).
- Ford et al. (2026, *ESSD*): spatially complete OC-CCI v6 record 1997–2024 at 0.25° monthly, using kriging plus a BGC-Argo-derived relationship for the polar-winter gap (not ML; RMSD ~0.4 log10 vs HPLC).
- Mehdipour et al. (2026, *GMD*): DINEOF vs DINCAE for Atlantic PFTs — DINCAE wins cross-validation (66% lower RMSLE for total chl) but **DINEOF wins against independent in-situ data** (68% higher R²). A cautionary result: internal metrics overstate DL gap-fillers.
- Dorffer et al. (2025, arXiv 2503.11532): 4DVarNet trained observation-only on gappy Mediterranean bbp443 — 34% lower RMSLE than DINEOF.

### 3.4 Emulators, hybrid DA and forecasting
- **Smith et al. (2026, *Front. Mar. Sci.*)** — 70 M-param 3-D U-Net emulator of NEMO–BAMHBI (Black Sea; 34 tracers): 32-day input → 16-day forecast; +41% chl / +59% phosphate skill vs baselines; **~1 s on one GPU vs ~1 h on 192 CPU cores**.
- **Skákala et al. (2026, arXiv 2606.27168, PML)** — LSTM and physics-informed 1-D CNN emulators of ERSEM (52 pelagic tracers, 100 layers, NW European shelf) covering 10-day, seasonal and 22-yr (2004–2025) horizons; emulators trained on reanalysis beat the ERSEM forecast skill score for phytoplankton and zooplankton by 50–60%; 1-D only, CNN training unstable.
- **Ouala et al. (2026, *GRL*) "Neural-BGC"**: observation-driven emulator for hybrid physical–BGC modelling **[abstract only; paywalled]**. **Gow-Smith & Séférian (Météo-France)** coupled NEMO to an NN emulator of PISCES (EGU26 abstract, later withdrawn). A 2024 *Ocean Modelling* paper emulated ESM surface chl from physical fields **[unverified]**.
- **Hybrid ML-DA** — Higgs et al. (2026, *Biogeosciences*): ANNs learn state-dependent multivariate covariances (ML-OI) or analysis increments end-to-end (ML-EtE) in 1-D GOTM-FABM-ERSEM; improves updates to unobserved nutrients/PFTs from chl-only observations, mostly at leads <5 days.
- **Equation discovery** — Wang et al. (2026, *GRL*, doi 10.1029/2025GL121380): symbolic regression rediscovers a simpler six-equation colloidal-iron scheme from sparse synthetic samples; full-water-column sampling beats fixed-depth sampling.
- **Pure-DL seasonal chl forecasting** — Park, Park, Ham et al. (EGUsphere 2025-5673): a small CNN forecasts LME chl 1–24 months ahead; significant annual skill in 13 LMEs, comparable to the GFDL-COBALT 12-member system in the Mediterranean and Agulhas, and applied to fish-catch forecasting. **NPPCast** (Li et al. 2025, *Remote Sensing*): causal-dilated CNN pretrained on CESM2 NPP then fine-tuned on satellite NPP, 36-month horizon, 30–56% lower RMSE than U-Net baselines.
- **MHW DL forecasting** — Indian Ocean U-Net (Cambridge *Environmental Data Science*, 2026): ACC >0.5 to week 5–6 vs week 3 for persistence; better Brier skill than ECMWF at short leads, but ECMWF better SEDI for binary events. **Ocean-E2E** (Shu et al., Tsinghua, arXiv 2505.22071): hybrid differentiable-advection + neural assimilation at 0.5° global / 0.25° Pacific, 40–60-day forecasts, ~10% RMSE reduction vs S2S and 15–17% CSI gain for extreme MHWs. Sun et al. (2024, *ERL*) is the earlier "DL improves sub-seasonal MHW forecast" paper **[numbers unverified]**. Context: Copernicus reports ~82% of the global ocean under MHW conditions by end-June 2026 and July 2026 as the most extensive intense-MHW month in 34 years; the new MHW-MAD dataset (ESSD 2025 discussion) provides multi-definition MHW fields 1982–2024 at 0.05°.
- **HABs** — Bnoussaad et al. (2025/26, arXiv 2607.07834): tree ensembles on CMEMS SST, upwelling index, chl and PFTs with 0–45-day lags predict *Pseudo-nitzschia* HAB occurrence along Portugal; ROC-AUC 0.77 ± 0.06 under strict year- and cluster-blocked CV.
- **Fisheries** — Kapur, Adams, Lapeyrolerie & Thorson (NOAA, bioRxiv Mar 2026): LSTMs lower weight-at-age forecast error; CNNs do *not* beat the existing tinyVAST spatio-temporal index; RL finds stabler harvest policies. Framed explicitly as "food for thought", not operational.
- **LLM / "marine ecosystem foundation model"**: as of 1 Sep 2026 no peer-reviewed general-purpose marine-ecosystem foundation model beyond ocean-colour backbones (Granite-Ocean; WEkEO hosting) was found; claims of such should be treated as **[unverified]**.

---

## 4. Data landscape (2026)

| Dataset | Content | Status |
|---|---|---|
| **OC-CCI v6** | Merged chl, Rrs, IOPs, 4 km, 1997–Dec 2024; CCI+ Phase 2 since May 2025 | Backbone climate record |
| **GlobColour / Copernicus OC**, MODIS-Aqua (2002–; degrading), VIIRS, Sentinel-3 OLCI A/B (300 m) | Operational ocean colour | OLCI is the Granite-Ocean pretraining source |
| **PACE OCI** | Hyperspectral (>200 bands), Feb 2024– | Data flowing; PFT products emerging |
| **BGC-Argo** | O2, NO3, pH, chl-a, bbp, Ed. Census (Dec 2022): 1,811 floats ever, ~252k O2 profiles; **556 active BGC floats in June 2025 = 56% of the OneArgo 1,000 target** (Deep Argo 219/1,200; total Argo 4,152) | Only interior BGC time series; pH high-quality fraction just 48% |
| **GLODAPv2.2023** | 1,108 cruises, >1.4 M samples, 13 variables, 1972–2021 | Bottle standard for O2/nutrients/carbonate |
| **World Ocean Atlas 2023** | Climatologies incl. O2, nutrients | |
| **Copernicus BGC reanalysis / forecast** | PISCES 1/4° global; regional ERSEM/BFM/ERGOM | Chl-only assimilation |
| **CMIP6 BGC variables** | chl, intpp, o2, ph, no3, epc100 | 13 ESMs with full BGC (Kwiatkowski 2020) |
| **MHW products** | NOAA OISST-based, Copernicus bulletins, MHW-MAD (0.05°, 1982–2024) | |
| **Tara Oceans, CPR survey, eDNA, MAREDAT** | Omics/composition, zooplankton (CPR since 1931), plankton climatologies | Sparse, campaign-based; almost no ML forecasting uses them yet **[general knowledge]** |

---

## 5. Predictability limits — what is predictable, for how long

1. **Physics sets the ceiling; biology adds noise.** Chl/NPP predictability beyond weeks exists only where a slow physical reservoir controls nutrient supply: ENSO in the tropical Pacific (~12 months), winter re-emergence of subsurface nutrient anomalies in the subtropical/temperate North Atlantic (~24 months), thermocline memory in the tropics (1–3 yr). Where light, temperature or MLD dominate (subpolar Southern Ocean, high-latitude spring blooms), predictability is <1 yr and often <1 season (Park 2019; Krumhardt 2020; Frölicher 2020).
2. **Interior and slow variables are more predictable than surface biology.** Below 300 m, T/O2/pH potential predictability exceeds a decade; pH's forced trend makes it "predictable" at all leads (Koul 2026), while O2 and Ωarag extremes lose skill after ~2 yr.
3. **Timescale table (rule of thumb, from the sources above):** days–10 d: full 3-D BGC state from operational systems, skill mostly inherited from chl assimilation; weeks–2 months: MHWs nearly everywhere, chl in ENSO-forced regions; 3–12 months: MHWs regionally, chl/NPP in tropics and nutrient-driven subtropics; 1–3 yr: NPP anomalies in nutrient-supplied regions, North Atlantic chl over two growing seasons; 5–10+ yr: North Atlantic/Southern Ocean T, O2, pH; surface NPP essentially unpredictable at these leads.
4. **Signal-to-noise.** Forced trends emerge fastest in multivariate Rrs (20 yr, 40% of ocean) and slowest in univariate chl (>30 yr; Cael 2023). CMIP6 cannot agree even on the sign of global NPP change.
5. **Validation is the binding constraint.** Global in-situ NPP databases number a few thousand 14C points; Granite-Ocean fine-tuned on 103 PP and 188 chl points; independent-data tests can reverse DL vs classical rankings (Mehdipour 2026). Surface-chl assimilation alone cannot constrain the interior, hence the OMZ and nitracline biases in the Copernicus system.

---

## 6. Summary table

| Target | Method / model class | Data | Horizon | Skill claim | Reference |
|---|---|---|---|---|---|
| Chl, NO3, O2, pH, NPP (3-D, global) | NEMO-PISCES 1/4° + chl assimilation (SAM2) | OC satellite chl; BGC-Argo for validation | 10 days, daily | chl r = 0.81, RMSD 0.59 log10; NO3 r = 0.98 (RMSD 2.8 µmol/kg); O2 r = 0.96 (RMSD 16.6) | Copernicus GLO-BGC-001-028 QUID |
| Chlorophyll anomalies | Initialized ESM (CM2.1 + COBALT) | SeaWiFS/MODIS 1997–2017 | 1 season–24 months | Skilful ≥1 season in many regions; ~12 mo tropical Pacific; ~24 mo N. Atlantic (productive seasons) | Park et al. 2019, *Science* |
| Chl (LME means) | CNN | OC-CCI chl | 1–24 months | Significant annual skill in 13 LMEs; ≈ COBALT system in Med/Agulhas | Park, Park, Ham et al., EGUsphere 2025 |
| NPP anomalies | CESM-DPLE potential predictability | Model | 1–3 yr | Beats persistence in nutrient-driven regions; low in subpolar SO | Krumhardt et al. 2020, *GBC* |
| NPP | Causal-dilated CNN (NPPCast) | CESM2 pretrain, satellite NPP fine-tune | 36 months | 30–56% RMSE reduction vs U-Nets | Li et al. 2025, *Remote Sens.* |
| SST, pH, O2, NPP | GFDL-ESM2M perfect model | Model | ~3 yr surface; >10 yr below 300 m | Regional >10 yr in N. Atlantic/SO | Frölicher et al. 2020, *BG* |
| Bottom O2, pH, Ωarag (NE US shelf) | MOM6-COBALT-NWA12 downscaling SPEAR | Model + obs | 1–10 yr | pH skilful all leads; O2/Ωarag ~2 yr | Koul et al. 2026 (preprint) |
| MHWs (global) | 73-member NMME dynamical ensemble | OISST | 1–12 months | Significant nearly everywhere to ~2 mo; duration r = 0.83 | Jacox et al. 2022, *Nature* |
| MHWs + Ωarag extremes | CESM-SMYLE | Model + obs | up to 12 months | Skilful (SEDI) to ~1 yr, best E. Pacific | Mogen et al. 2024, *Nat. Geosci.* |
| MHWs (Indian Ocean) | U-Net | SST reanalysis | 1–10 weeks | ACC >0.5 to week 5–6 (persistence: week 3); BSS > ECMWF at short leads | *Env. Data Sci.* 2026 |
| MHWs (global) | Hybrid differentiable advection + neural DA (Ocean-E2E) | SST obs/reanalysis | 40–60 days | ~10% RMSE gain vs S2S; +15–17% CSI extremes | Shu et al. 2025, arXiv |
| Full BGC state (Black Sea) | 3-D U-Net emulator of NEMO-BAMHBI | Model output 1950–2014 | 16 days | +41% chl, +59% PO4 vs baseline; 1 s vs 1 h×192 cores | Smith et al. 2026, *Front. Mar. Sci.* |
| 52 ERSEM tracers (NW shelf, 1-D) | LSTM / physics-informed CNN emulator | Reanalysis | 10 d, seasonal, 22 yr | Beats ERSEM forecast skill by 50–60% for phyto/zoo | Skákala et al. 2026, arXiv |
| Chl, PP retrieval | Ocean-colour FM (Granite-Ocean, ViT-MAE) | 512k Sentinel-3 patches; 188 chl / 103 PP labels | Nowcast | Beats scratch NN at 25% labels (PP); SSIM 0.88 vs 0.82 | Dawson et al. 2025, arXiv 2509.21273 |
| Interior O2 (0–2 km) | RF + FNN ensemble (GOBAI-O2) | Argo O2 + GLODAP | Monthly 2004–2022 (mapping) | Trend −1.19 ± 0.05 µmol kg-1 dec-1 | Sharp et al. 2023, *ESSD* |
| Nutrients/carbonate from T,S,O2 | Bayesian NN (CANYON-B) | GLODAP | Nowcast | NO3 RMSE 0.68 µM global; 12× worse in Peru upwelling | Bittig et al. 2018; Frontiers 2025 |
| PFT gap-filling | DINEOF vs DINCAE | Atlantic PFTs | Reconstruction | DL wins CV; DINEOF wins vs in-situ | Mehdipour et al. 2026, *GMD* |
| *Pseudo-nitzschia* HAB occurrence | Extra-Trees/XGBoost on lagged satellite predictors | CMEMS SST, chl, PFTs, in-situ 2013–23 | Daily nowcast/short-range | ROC-AUC 0.77 ± 0.06 (blocked CV) | Bnoussaad et al. 2025/26, arXiv |
| Marine animal biomass | 9 MEMs × 2 ESMs (FishMIP) | CMIP6 | 2100 | −7% (SSP1-2.6), −19% (SSP5-8.5) | Tittensor et al. 2021, *NCC* |
| Global NPP, O2, pH | 13 CMIP6 ESMs | CMIP6 | 2080–2099 | NPP −3 ± 9% (SSP5-8.5; sign uncertain); pH −0.44 | Kwiatkowski et al. 2020, *BG* |

---

## 7. Open problems — and where a learned joint physics + colour + BGC representation could help

1. **Transferring physical predictability to biology.** The literature is unambiguous that chl/NPP skill at leads >1 month comes from *subsurface* nutrient and heat memory (re-emergence, thermocline depth, MLD), yet ML forecasting of chl is almost entirely trained on surface colour alone, and operational BGC systems assimilate only surface chl. A model with a shared latent state for the physical interior (T, S, MLD, currents) and surface colour could learn the MLD–light–nutrient coupling that Park (2019) and Krumhardt (2020) identify as the mechanism, and inherit the ~2-month-to-multi-year physical predictability that MHW and decadal systems already demonstrate.
2. **Interior constraint from the outside.** Copernicus's nitracline (30 m too shallow) and OMZ (+13 µmol kg-1) biases show what chl-only assimilation cannot fix. Hybrid ML-DA (Higgs 2026) learns multivariate covariances in 1-D; extending this to 3-D with BGC-Argo (556 floats and rising) as the sparse anchor is a natural fine-tuning target for a pretrained joint model.
3. **Few-shot fine-tuning on O(100) labels** is already demonstrated for PP retrieval (Granite-Ocean). The same recipe could target the variables with the worst label budgets — export flux, PFT composition, zooplankton — provided the backbone is pretrained on physically informative inputs (SST, SSH, MLD, PAR, Rrs) rather than colour alone.
4. **Emulation is at the 1-D/regional stage.** Skákala (1-D shelf) and Smith (Black Sea) show large speed-ups and even skill gains over the parent model; the missing step is a 3-D global emulator that respects advection and conservation — the Météo-France NEMO-coupled PISCES emulator was announced then withdrawn, so this remains open as of Sep 2026.
5. **Honest validation.** Independent in-situ tests reverse DL rankings (Mehdipour 2026); global NPP algorithms disagree by ~40%; BGC-Argo pH is only 48% high-quality. Any joint model must be evaluated against held-out floats/cruises, not against the reanalysis it was trained on, and must report lead-dependent skill relative to persistence *and* the dynamical system.
6. **Sign of NPP change and export** remain unresolved in ESMs; ML will not settle this alone, but observation-driven emulators (Neural-BGC) and equation discovery (Wang 2026) point to using data to constrain process formulations rather than only to replace them.
7. **Hyperspectral PACE + BGC-Argo + physics** is a genuinely new data regime (since 2024) that no pretrained backbone yet exploits jointly; the first PACE PFT deep-ensemble products appeared in 2026.

---

## Sources

- Cael et al. 2023, Nature — https://www.nature.com/articles/s41586-023-06321-z ; Author correction (Oct 2024) — https://www.nature.com/articles/s41586-024-08090-9
- Kwiatkowski et al. 2020, Biogeosciences — https://bg.copernicus.org/articles/17/3439/2020/
- Tittensor et al. 2021, Nature Climate Change — https://www.nature.com/articles/s41558-021-01173-9
- Park et al. 2019, Science — https://www.science.org/doi/10.1126/science.aav6634 ; GFDL highlight — https://www.gfdl.noaa.gov/research_highlight/seasonal-to-multi-annual-marine-ecosystems-prediction-with-a-global-earth-system-model/
- Krumhardt et al. 2020, GBC — https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2020GB006531 (NOAA repository copy: https://repository.library.noaa.gov/view/noaa/29788/noaa_29788_DS1.pdf)
- Frölicher et al. 2020, Biogeosciences — https://bg.copernicus.org/articles/17/2061/2020/
- Séférian et al. 2014, PNAS — https://www.pnas.org/doi/10.1073/pnas.1315855111 [unverified fetch]
- Koul et al. 2026, EGUsphere preprint — https://egusphere.copernicus.org/preprints/2026/egusphere-2026-481/egusphere-2026-481.pdf
- Minobe et al. 2022, Front. Mar. Sci. (bottlenecks) — https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2022.855965/full
- Copernicus GLOBAL_ANALYSISFORECAST_BGC_001_028 — https://data.marine.copernicus.eu/product/GLOBAL_ANALYSISFORECAST_BGC_001_028/description ; QUID — https://documentation.marine.copernicus.eu/QUID/CMEMS-GLO-QUID-001-028.pdf
- Grégoire et al. 2026, EGUsphere (Copernicus BGC review) — https://egusphere.copernicus.org/preprints/2026/egusphere-2026-813/
- Jacox et al. 2022, Nature — https://www.nature.com/articles/s41586-022-04573-9
- Mogen et al. 2024, Nature Geoscience — https://www.nature.com/articles/s41561-024-01593-0
- Ren, Liu & Zhang 2026, Nature Communications — https://www.nature.com/articles/s41467-026-69509-7
- Indian Ocean MHW U-Net, Environmental Data Science 2026 — https://pmc.ncbi.nlm.nih.gov/articles/PMC12980662/
- Ocean-E2E (Shu et al. 2025) — https://arxiv.org/html/2505.22071
- Sun et al. 2024, ERL — https://iopscience.iop.org/article/10.1088/1748-9326/ad4616 [robots-blocked]
- Smith et al. 2023, Annu. Rev. Mar. Sci. (MHW biological impacts) — https://www.annualreviews.org/doi/10.1146/annurev-marine-032122-121437
- Copernicus H1-2026 MHW press release — https://marine.copernicus.eu/press/press-releases/persistent-ocean-warmth-and-expanding-marine-heatwaves-mark-first-half-2026 ; Ocean State Report 9 — https://marine.copernicus.eu/news/copernicus-ocean-state-report-9-release ; Bulletins — https://marine.copernicus.eu/bulletins
- MHW-MAD dataset (ESSD discussion 2025) — https://essd.copernicus.org/preprints/essd-2025-590/
- Granite-Geospatial-Ocean: Dawson et al. 2025, arXiv — https://arxiv.org/html/2509.21273v1 ; model card — https://huggingface.co/ibm-granite/granite-geospatial-ocean ; PML news — https://pml.ac.uk/news/pml-collaborates-with-ibm-to-launch-new-ai-model-to-monitor-ocean-health/
- Skákala et al. 2026, arXiv 2606.27168 — https://arxiv.org/html/2606.27168v1
- Smith et al. 2026, Front. Mar. Sci. (Black Sea emulator) — https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2026.1760162/full
- Ouala et al. 2026, GRL (Neural-BGC) — https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2026GL123123 [paywalled]
- Gow-Smith & Séférian, EGU26 abstract (withdrawn) — https://meetingorganizer.copernicus.org/EGU26/EGU26-12174.html
- Higgs et al. 2026, Biogeosciences (hybrid ML-DA) — https://bg.copernicus.org/articles/23/315/2026/
- Wang et al. 2026, GRL via Eos — https://eos.org/research-spotlights/machine-learning-rediscovers-equations-governing-ocean-biogeochemistry
- Park, Park, Ham et al., EGUsphere 2025-5673 — https://egusphere.copernicus.org/preprints/2025/egusphere-2025-5673/egusphere-2025-5673-manuscript-version2.pdf
- NPPCast, Li et al. 2025, Remote Sensing — https://www.mdpi.com/2072-4292/17/23/3806
- Ryan-Keogh et al. 2023, ESSD (multi-model NPP) — https://essd.copernicus.org/articles/15/4829/2023/
- Sharp et al. 2023, ESSD (GOBAI-O2) — https://essd.copernicus.org/articles/15/4481/2023/ ; ML O2 flux (ESSD disc. 2025) — https://essd.copernicus.org/preprints/essd-2025-738/
- Liniger et al. 2025, GBC via MBARI — https://www.mbari.org/news/new-ai-approach-sharpens-picture-of-carbon-export-in-the-southern-ocean/
- CANYON-B context / CANYON-PU, Front. Mar. Sci. 2025 — https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2025.1558747/full
- BGC-Argo data products — https://biogeochemical-argo.org/bgc-data-products.php ; BGC-Argo census 2023 — https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2023.1233289/full ; OneArgo status (June 2025) — https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2025.1593904/full ; Argo status — https://argo.ucsd.edu/about/status/
- GLODAPv2.2023, Lauvset et al. 2024 — https://essd.copernicus.org/articles/16/2047/2024/
- OC-CCI — https://climate.esa.int/en/projects/ocean-colour/
- Ford et al. 2026, ESSD (gap-filled OC-CCI) — https://essd.copernicus.org/articles/18/569/2026/
- Mehdipour et al. 2026, GMD (DINEOF vs DINCAE) — https://gmd.copernicus.org/articles/19/1619/2026/
- Dorffer et al. 2025, arXiv (4DVarNet) — https://arxiv.org/html/2503.11532
- Xi et al. 2025, Copernicus OSR9 (PFT trends) — https://sp.copernicus.org/articles/6-osr9/7/2025/
- NASA PACE field notes, July 2026 — https://science.nasa.gov/blogs/notes-from-the-field/2026/07/07/keeping-pace-with-ocean-change/
- PACE PFT deep ensemble 2026 — https://www.sciencedirect.com/science/article/pii/S156984322600141X [robots-blocked]; PACE coastal MoE-VAE 2026 — https://www.sciencedirect.com/science/article/pii/S0034425726000970 [robots-blocked]
- LaHaye et al. 2025/26 (HAB, hyperspectral SSL) — https://arxiv.org/html/2510.02763v2
- Bnoussaad et al. (Pseudo-nitzschia HAB) — https://arxiv.org/html/2607.07834v1
- Kapur et al. 2026, bioRxiv (AI for fisheries) — https://www.biorxiv.org/content/10.64898/2026.03.13.711664v1.full
