# Verification packet F_biosphere: Section F (ocean biosphere predictability, process models, ML)



==================== SLIDE 34 ====================

--- SLIDE TEXT (as rendered) ---
F
Can we predict the ocean biosphere?
Three different problems hide under one question: retrieval of the present state, seasonal forecasting, and centennial projection.
What is predicted and for how long: chlorophyll, NPP, oxygen, pH, marine heatwaves, fish
Process models and CMIP6/FishMIP projections — pH deterministic, NPP sign unknown
Where ML has landed: retrieval, virtual sensors, emulators, MHW forecasting, the first ocean-colour foundation model
Climate prediction landscape · 1 Sep 2026 · 34


--- SPEAKER NOTES ---
KEY POINT: Section F asks whether the living ocean can be predicted. Three different problems hide under that question — estimating the present state, forecasting a season ahead, and projecting a century out — and they have very different answers.
TERMS:
• Retrieval / estimation — Working out what the biology is doing now from indirect measurements (satellite colour, oxygen sensors).
• Seasonal forecasting — Predicting plankton, oxygen or marine heatwaves months ahead.
• Centennial projection — What climate models say the biosphere looks like in 2100.
• Chlorophyll (chl) — The green pigment in plankton, visible from space — the only biological variable with a 28-year global daily record.
• NPP (net primary production) — How much carbon plankton fix by photosynthesis, minus what they respire; the base of the ocean food web.
• Ocean-colour foundation model — A large network pre-trained on satellite ocean-colour imagery and adapted to tasks such as estimating chlorophyll.
POINTS:
• Three parts: what is predictable and for how long; what process-based models and the climate-model ensemble say about 2100 (acidity is predictable, productivity is not even agreed in sign); and where machine learning has actually landed.


==================== SLIDE 35 ====================

--- SLIDE TEXT (as rendered) ---
Biological predictability is borrowed physical memory: what is predictable, where, and for how long
| Target | Predictability & skill | Limits |
| --- | --- | --- |
| Marine heatwaves (SST) | Significant skill nearly everywhere to ~2 months; 3–6 months over large areas; 6–12 months in E. tropical Pacific, California Current, Indo-Pacific; duration r = 0.83 (Jacox et al., Nature 2022, 73-member NMME). Ωarag extremes to ~12 months (Mogen 2024) | Worst in Southern Ocean and western boundary currents |
| Chlorophyll anomalies | One season broadly; ~12 months in the tropical Pacific (ENSO); ~24 months in the subtropical–temperate N. Atlantic via winter re-emergence of subsurface nutrient anomalies (Park et al., Science 2019) | Unpredictable in winter; skill only spring–autumn; downstream skill for annual fish catch in some LMEs |
| NPP anomalies | 1–3 yr where nutrient supply controls (subtropics, tropics; CESM-DPLE, Krumhardt 2020); tropical Pacific multi-year potential predictability exceeds SST (Séférian 2014) | <1 yr in the subpolar Southern Ocean where light/MLD dominate |
| SST, pH, O₂, NPP (surface, global mean) | ~3 yr (GFDL-ESM2M perfect model, Frölicher 2020); >10 yr in N. Atlantic 40–70°N and Southern Ocean for T/O₂/pH | Perfect-model = upper bound |
| Interior (below 300 m) | >10 yr everywhere for T/O₂/pH; NE US shelf: bottom pH skilful at all 10 lead years (trend-dominated), bottom O₂/Ωarag skill gone after ~2 yr (Koul et al. 2026, MOM6-COBALT-NWA12) | Slow variables are more predictable than surface biology |
| Forced-trend detection | Multivariate Rrs trends significant over 40 % of the ocean after 20 yr (Cael 2023, corrected 2024; original said 56 %); univariate chl needs >30 yr | CMIP6 cannot agree on the sign of global NPP change |
| Operational 3-D BGC state | Copernicus GLOBAL BGC: NEMO-PISCES ¼°, 50 levels, 10-day daily forecast since Nov 2025; chl vs satellite r 0.81; NO₃ vs BGC-Argo r 0.98 but nitracline 30 m too shallow; O₂ r 0.96, OMZs +13 µmol/kg | Assimilates surface chlorophyll only; ML "under testing but not yet operational" in any Copernicus BGC system (Grégoire 2026) |

The gap in one sentence
Every source of seasonal-plus chlorophyll skill is subsurface (MLD, nutricline, thermocline memory) — yet ML chlorophyll forecasting is trained almost entirely on surface colour and operational DA assimilates surface chlorophyll only. That is exactly what a joint physics-interior + colour + BGC representation would supply.
Sources: Nature s41586-022-04573-9; Nat. Geosci. 2024 (Mogen); Science aav6634; GBC 2020GB006531; BG 17:2061; EGUsphere 2026-481; Nature s41586-023-06321-z + correction; Copernicus QUID 001-028; EGUsphere 2026-813.
Climate prediction landscape · 1 Sep 2026 · 35
F · Biosphere


--- SPEAKER NOTES ---
KEY POINT: Ocean biology is predictable only where slow physics feeds it: a season for chlorophyll in most places, up to two years in the North Atlantic, over a decade for temperature and oxygen at depth — and today's models and forecasts use almost none of that subsurface memory.
TERMS:
• Marine heatwave (MHW) — Anomalously warm sea temperature persisting for days to months; the most predictable biological stressor because it is really a physics quantity.
• NMME — A multi-model ensemble of seasonal physics forecasts (73 members here).
• Ωarag extremes — Episodes of low aragonite saturation — water corrosive to shells.
• Winter re-emergence — Nutrient anomalies stored below the summer mixed layer come back to the surface next winter, giving a second season of predictability.
• Nutrient-limited vs light-limited — Where growth is capped by nutrient supply (predictable, tied to ocean physics) versus by light or mixed-layer depth (not predictable beyond weeks).
• Perfect-model predictability — How far ahead a model can predict itself — an upper bound, not achieved skill.
• Trend-dominated — When the long-term trend is so strong (as for acidity) that a forecast is ‘skilful’ just by following it.
• Rrs (remote-sensing reflectance) — The raw colour spectrum a satellite measures; multivariate colour trends emerge faster than chlorophyll trends.
• Time of emergence — How many years of data are needed before a climate-change trend stands out from natural variability.
• PISCES — A widely used ocean biogeochemistry model (French).
• Nitracline / OMZ — The depth where nitrate concentration rises sharply; oxygen-minimum zones at mid-depth.
• Chlorophyll-only assimilation — The operational system corrects itself using only satellite surface chlorophyll; nothing constrains the interior.
POINTS:
• Skill horizons: MHWs ~2 months nearly everywhere, 6–12 in some regions; chlorophyll one season (12 months in the tropical Pacific, 24 in the North Atlantic); NPP 1–3 years where nutrient-limited; interior temperature/oxygen/pH >10 years.
• The operational Copernicus system forecasts the full 3-D biogeochemistry 10 days ahead, but its nitracline is 30 m too shallow and its oxygen-minimum zones too oxygenated — what surface-only assimilation cannot fix.
• The gap in one sentence: every source of seasonal-plus biological skill is subsurface, yet ML chlorophyll forecasting is trained on surface colour alone.


==================== SLIDE 36 ====================

--- SLIDE TEXT (as rendered) ---
Process models and centennial projections: pH is deterministic, NPP has no agreed sign
CMIP6 BGC models: NEMO-PISCES, MOM6-COBALT, HAMOCC, MEDUSA, MARBL, ERSEM, Darwin — 20–50+ tracers, 2–4 phytoplankton classes
| Variable (2080–99 vs 1870–99, 13 ESMs) | SSP1-2.6 | SSP5-8.5 | Reading |
| --- | --- | --- | --- |
| Surface pH | −0.16 ± 0.002 | −0.44 ± 0.005 | Near-deterministic function of CO₂ |
| SST | +1.42 ± 0.32 °C | +3.47 ± 0.78 °C | Robust sign, magnitude spread |
| Subsurface O₂ (100–600 m) | −6.4 ± 2.9 mmol m⁻³ | −13.3 ± 5.3 mmol m⁻³ | Robust sign |
| Euphotic nitrate | −0.52 ± 0.23 | −1.06 ± 0.45 mmol m⁻³ | Robust sign |
| Global NPP | −0.56 ± 4.12 % | −2.99 ± 9.11 % | Inter-model SD straddles zero; spread grew vs CMIP5; model uncertainty > scenario uncertainty |

FishMIP
Nine marine ecosystem models × two ESMs: global animal biomass −7 % (SSP1-2.6) / −19 % (SSP5-8.5) by 2099; >80 % model agreement in most regions but ~50 % in subtropical gyres; 15 % of cells flipped sign between CMIP5 and CMIP6 forcing (Tittensor et al., Nat. Clim. Change 2021).
Kwiatkowski et al., Biogeosciences 17:3439 (2020)

Seasonal-to-decadal systems
Operational BGC forecasting
Where the physics helps and stops
GFDL CM2.1 + COBALT initialized hindcasts (Park 2019); CESM-DPLE (Krumhardt 2020); CESM-SMYLE for MHW and Ωarag extremes (Mogen 2024); MOM6-COBALT-NWA12 downscaling SPEAR (Koul 2026). Bottleneck (Brodie 2022): most S2S systems publish only SST, not MLD/currents/subsurface — throttling ecological forecasting.
Copernicus GLOBAL_ANALYSISFORECAST_BGC: PISCES at ¼°, 10-day 3-D forecasts of chl, NO₃, PO₄, Si, Fe, O₂, NPP, phyto/zoo, pH, pCO₂; surface-chl-only assimilation (SAM2, weekly) with 1-year climatological relaxation for nutrients, O₂ and carbonate. Seven production centres reviewed by Grégoire et al. (2026); some regional systems still run without any BGC assimilation.
Ren, Liu & Zhang (Nat. Commun. 2026): ocean dynamics lengthen and intensify MHWs (E. tropical Pacific +45 % duration) and give the N. Atlantic ~5-yr AMOC-linked potential predictability. Ocean physics is the carrier of biological predictability; the biology adds noise and unresolved process uncertainty (sign of NPP).
Sources: BG 17:3439; Nat. Clim. Change s41558-021-01173-9; Science aav6634; GBC 2020; Nat. Geosci. 2024; EGUsphere 2026-481; Front. Mar. Sci. 2022 (Brodie); Copernicus QUID 001-028; EGUsphere 2026-813; Nat. Commun. s41467-026-69509-7.
Climate prediction landscape · 1 Sep 2026 · 36
F · Biosphere


--- SPEAKER NOTES ---
KEY POINT: For 2100 the climate-model ensemble agrees on acidity (a near-mechanical result of CO₂) and on the direction of warming, oxygen loss and nutrient decline — but cannot even agree on the sign of the change in ocean productivity.
TERMS:
• NPZD model — Nutrient–phytoplankton–zooplankton–detritus: the classic structure of ocean ecosystem models embedded in climate models.
• Tracers — Quantities the model carries and transports (nitrate, oxygen, carbon, plankton biomass…); 20–50 of them in modern models.
• Phytoplankton / zooplankton classes — Plankton grouped into a few functional types (e.g. diatoms, small phytoplankton) rather than species.
• Surface pH −0.44 — A large acidification: pH is logarithmic, so −0.44 is roughly a 175 % increase in acidity.
• mmol m⁻³ — Millimoles per cubic metre — concentration units for oxygen and nutrients.
• Inter-model SD straddles zero — The spread between models is larger than the average change, so the ensemble does not know whether productivity rises or falls.
• FishMIP / marine ecosystem models (MEMs) — A project running nine fish/ecosystem models on climate-model output to project animal biomass.
• Cells flipped sign — Grid boxes where the projected direction of change reversed between CMIP5 and CMIP6 forcing.
• SMYLE, SPEAR, NWA12 — US seasonal-to-multiyear prediction systems and a high-resolution North-West Atlantic downscaling.
• Downscaling (regional) — Running a fine regional ocean model driven by a coarse global forecast.
• SAM2 / Kalman filter — Data-assimilation schemes that blend observations into the running model.
• Climatological relaxation — Gently nudging model nutrients and oxygen toward long-term averages to stop them drifting — an admission that observations do not constrain them.
POINTS:
• Kwiatkowski et al. (13 CMIP6 models): pH −0.44 ± 0.005; SST +3.5 °C; subsurface oxygen −13 mmol m⁻³; NPP −3 ± 9 % under high emissions — and the NPP uncertainty grew relative to CMIP5.
• FishMIP: marine animal biomass −7 % (low) to −19 % (high emissions) by 2099, excluding fishing.
• Operational reality: seven Copernicus production centres, chlorophyll-only assimilation, ML ‘under testing but not operational’.
• Ocean physics is the carrier of biological predictability; the biology adds noise and unresolved process uncertainty.


==================== SLIDE 37 ====================

--- SLIDE TEXT (as rendered) ---
Where ML has actually landed in marine BGC: retrieval, virtual sensors, regional emulators, MHW nets
| Task | System | Architecture & data | Result | Caveat |
| --- | --- | --- | --- | --- |
| Ocean-colour foundation model | Granite-Geospatial-Ocean (IBM/STFC/Exeter/PML, Sep 2025) | Prithvi-EO ViT-MAE, ~50 M encoder; ~512k 42×42 px Sentinel-3 OLCI+SLSTR patches 2017–21, stratified over 80 Longhurst provinces | Fine-tuned on 188 in-situ HPLC chl and 103 PP points; beats scratch NN at 25 % labels (PP); SSIM 0.88 vs 0.82 | Surface-only retrieval, not forecasting; Apache-2.0 |
| Virtual sensors | CANYON-B (Bittig 2018); CONTENT; ESPER | Bayesian NN ensemble: T, S, O₂, position, date → NO₃, PO₄, Si, pH, AT, DIC | NO₃ RMSE 0.68 µM globally; 12× worse in Peru upwelling → regional retrains (CANYON-PU) | Turns a BGC-Argo O₂ float into a nutrient/carbonate float |
| Gridded interior products | GOBAI-O₂ (Sharp 2023); Liniger 2025 (Southern Ocean export) | RF + FNN ensemble on ~1 800 O₂ floats + GLODAP, mapped on Argo T/S; 1°, monthly, 0–2 km, 2004–22 | Upper-2-km O₂ trend −1.19 ± 0.05 µmol kg⁻¹ per decade; SO export ~3.9 PgC/yr, NCP rising ~1 %/yr | Mapping, not prediction |
| Emulators of BGC models | Black Sea 3-D U-Net (Smith 2026); ERSEM 1-D LSTM/CNN (Skákala 2026, PML); Neural-BGC (Ouala 2026) | 70 M-param U-Net over 34 tracers, 32-d input → 16-d forecast · LSTM over 52 tracers, 100 layers, 10 d → 22 yr | +41 % chl / +59 % PO₄ skill, ~1 s vs 1 h × 192 cores · beats ERSEM forecast skill 50–60 % for phyto/zoo | Regional / 1-D only; the global NEMO-coupled PISCES emulator (Météo-France) was announced then withdrawn (Aug 2026) |
| MHW forecasting | Indian Ocean U-Net (Env. Data Sci. 2026); Ocean-E2E hybrid (Shu 2025) | U-Net on SST reanalysis · differentiable advection + neural DA, 0.5° global | ACC > 0.5 to week 5–6 (persistence: week 3); BSS > ECMWF at short leads · ~10 % RMSE gain vs S2S, +15–17 % CSI for extremes | Context: ~82 % of the ocean under MHW conditions by end-June 2026 (Copernicus) |
| Chl / NPP forecasting | CNN on LME chl (Park, Park, Ham 2025); NPPCast (Li 2025) | Small CNN, 1–24 months · causal-dilated CNN pretrained on CESM2 NPP, fine-tuned on satellite NPP | Significant annual skill in 13 LMEs, ≈ COBALT system in Med/Agulhas · 30–56 % lower RMSE than U-Nets at 36 months | Surface-colour inputs only |
| Gap-filling & hybrid DA | DINCAE vs DINEOF (Mehdipour, GMD 2026); 4DVarNet bbp (Dorffer 2025); ML-OI / ML-EtE (Higgs, BG 2026) | CNN autoencoder vs EOF; learned variational solver; ANN-learned multivariate covariances in 1-D | DINCAE wins cross-validation (−66 % RMSLE) but DINEOF wins against independent in-situ PFTs (+68 % R²) | Internal metrics overstate DL — validate on held-out floats and cruises |
| HABs & fisheries | Pseudo-nitzschia HAB (Bnoussaad 2026); NOAA fisheries AI (Kapur 2026) | Tree ensembles on lagged CMEMS SST/upwelling/chl/PFTs · LSTM weight-at-age, CNN indices, RL harvest | ROC-AUC 0.77 ± 0.06 under blocked CV · CNNs do not beat tinyVAST; framed as "food for thought" | No general marine-ecosystem foundation model exists |
Sources: arXiv 2509.21273; Front. Mar. Sci. 2018/2025; ESSD 15:4481; GBC 2025 (Liniger); Front. Mar. Sci. 2026 (Smith); arXiv 2606.27168; PMC12980662; arXiv 2505.22071; EGUsphere 2025-5673; Remote Sens. 17:3806; GMD 19:1619; arXiv 2503.11532; BG 23:315; arXiv 2607.07834; bioRxiv 2026.03.13.711664; Copernicus H1-2026 MHW release.
Climate prediction landscape · 1 Sep 2026 · 37
F · Biosphere


--- SPEAKER NOTES ---
KEY POINT: Machine learning in marine biogeochemistry is mature for estimating the present state — satellite retrieval and ‘virtual sensors’ — but forecasting is regional or one-dimensional, and internal test scores have been shown to flatter the deep-learning methods.
TERMS:
• Granite-Geospatial-Ocean — IBM's ocean-colour foundation model: a vision transformer pre-trained on half a million Sentinel-3 image patches, then fine-tuned on only ~200 in-situ measurements.
• Sentinel-3 OLCI / SLSTR — European satellite instruments measuring ocean colour and sea-surface temperature.
• Longhurst provinces — A classic division of the ocean into ~50–80 ecological regions.
• HPLC chlorophyll — Laboratory-measured chlorophyll from water samples — the ground truth.
• SSIM — Structural similarity index — an image-quality metric; higher means better spatial structure.
• Few-shot fine-tuning — Adapting a pre-trained model with very few labelled examples.
• Virtual sensor — A neural network that infers an unmeasured variable (nitrate, pH) from measured ones (temperature, salinity, oxygen).
• Peru upwelling — A region where CANYON-B's global fit fails badly, motivating regional retraining.
• GOBAI-O₂ — A gridded monthly oxygen product to 2 km depth built by random forests and neural networks on float and ship data.
• NCP / export — Net community production and carbon export — the carbon the ecosystem sends to depth.
• ERSEM, BAMHBI — European shelf-sea and Black Sea ecosystem models (52 and 34 tracers).
• LSTM — Long short-term memory network — a recurrent network for time series.
• Neural-BGC — An observation-driven emulator of biogeochemistry coupled to a physics model.
• Ocean-E2E — A hybrid: a differentiable advection scheme (physics) with neural data assimilation, for marine heatwaves.
• BSS, SEDI, CSI — Brier skill score, symmetric extremal dependence index, critical success index — scores for probabilistic and extreme-event forecasts.
• LME — Large marine ecosystem — 66 standard coastal regions.
• DINEOF vs DINCAE — A classical gap-filling method (empirical orthogonal functions) versus a convolutional autoencoder; the classical one won against independent field data.
• Blocked cross-validation — Holding out whole years or regions when testing, to avoid leakage from neighbouring data.
• tinyVAST — An existing statistical spatio-temporal model for fisheries that CNNs failed to beat.
POINTS:
• Granite-Ocean is the existence proof that a self-supervised ocean backbone can be adapted with O(100) labels — but it is surface-only and does retrieval, not forecasting.
• Regional emulators (Black Sea U-Net; ERSEM LSTM) run in seconds instead of hours and even beat the parent model's forecast skill; the global NEMO-coupled emulator was announced and then withdrawn.
• Caution from Mehdipour et al.: the deep-learning gap-filler won cross-validation but lost against independent measurements. Validate on held-out floats and cruises.
• No general marine-ecosystem foundation model exists; the PACE hyperspectral satellite (2024) plus BGC-Argo is a new data regime nobody has trained on jointly.