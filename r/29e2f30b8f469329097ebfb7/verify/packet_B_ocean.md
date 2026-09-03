# Verification packet B_ocean: Section B (ML ocean forecasting, sea ice/waves/DA, coupled emulators)



==================== SLIDE 13 ====================

--- SLIDE TEXT (as rendered) ---
B
Ocean weather and coupled Earth-system emulators
Days-ahead ocean forecasting crossed into operations in 2025; multi-century coupled emulators exist — for the climate they were trained on.
Which architectures forecast currents, T/S, SSH and ice, and how deep do they go?
Do coupled ML emulators reproduce ENSO, the AMOC and the response to CO₂?
What did OceanBench and OceanForecastBench change?
Climate prediction landscape · 1 Sep 2026 · 13


--- SPEAKER NOTES ---
KEY POINT: Section B moves from the air to the sea: forecasting the ocean's own ‘weather’ a few days ahead, and the coupled emulators that try to run the whole climate system for centuries.
TERMS:
• Ocean weather — Day-to-day changes in ocean temperature, salinity, sea level and currents — eddies, fronts and heatwaves — just as the atmosphere has weather.
• Coupled emulator — A machine-learning imitation of a full climate model in which an ML atmosphere and an ML ocean exchange information every step.
• T/S — Temperature and salinity — the two quantities that set seawater density and therefore drive circulation.
• OceanBench / OceanForecastBench — Two 2025 benchmarks that, for the first time, scored ML ocean forecasts against real observations rather than only against the reanalysis they were trained on.
POINTS:
• The section answers three questions: what the ML ocean forecasters can and cannot predict (and how deep); whether coupled emulators reproduce the climate's own variability and its response to CO₂; and what the new benchmarks revealed.


==================== SLIDE 14 ====================

--- SLIDE TEXT (as rendered) ---
Global ocean forecasters: all trained on GLORYS12, all scored against Mercator’s GLO12
Physics baseline GLO12/PSY4: NEMO at 1/12°, 50 levels, assimilating SLA, in-situ T/S, SST, sea ice; 10-day forecast daily
| System | Date / status | Architecture | Training data | Prognostic (interior?) | Range | Skill vs physics | Open |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GLONET (Mercator Ocean) | arXiv Dec 2024 → JGR-MLC 2025; "ready for operational deployment" Dec 2025 | Temporal module + FNO (basin scale) + CNN (small scale); ¼° output from 1/12° training; daily autoregressive, 1-d pretrain → 4-d fine-tune | GLORYS12 1993–2019 | T, S, SSH, U, V; 21 levels to ~640 m; no ice, no BGC | 10 d in <10 s | CLASS4: surface currents better than GLO12 and XiHe; SLA better days 5–9; SST: GLO12 better except day 1 | CC-BY-4.0 weights, EUPL code; first system validated by OceanBench |
| XiHe (NUDT) | arXiv Feb 2024 | Hierarchical transformer with land–ocean mask; local window + global cross-attention; 1/12°, daily | GLORYS12 1993–2020 + ERA5 wind + OSTIA | T, S, SLA, SST, U, V; 23 levels | 10 d (0.36 s); tested to 60 d | Best subsurface in OceanForecastBench; beats PSY4/GIOPS/BLK/FOAM on tested vars | Inference code |
| WenHai (Laoshan Lab) | Nat. Commun. Mar 2025 | Swin-Transformer V2, 10 layers, hidden 768; 1/12°, 23 levels to 643 m; 1-d pretrain → 5-d autoregressive fine-tune | GLORYS12 1993–2018 + ERA5 | SSH, 3D T, 3D S, U, V | 1–10 d | Day 10 vs GLO12v4: SST −8.9 %, SLA −10.7 %, 15-m currents −7 to −10 %, T/S profiles −6 % | GitHub + Zenodo |
| FuXi-Ocean (Tianjin/Fudan) | npj CAS May 2026 | Adaptive multi-temporal window integration to limit error growth; 1/12°, 6-hourly, to 1 500 m | GLORYS-class (not stated) | T, S, U, V, SST, SLA | 10 d | Improves on WenHai on all metrics (2022) — no numbers on abstract page | Not stated |
| NeuralOM (AAAI 2026) · HybridOM (ICML 2026) | May 2025 · Feb 2026 | Physics-guided GNN with progressive residual correction, 0.5°, 13 levels · differentiable QG + conserving tracer core with neural residual, 0.5°/0.25°, 23 layers | GLORYS-class | T, S, U, V (+SSH) | 60 d | NeuralOM: −13.3 % RMSE vs best DL at 60 d · HybridOM: SOTA at 60 d, MHW CSI 0.67, 211–271× faster than GPU POM | MIT · GitHub |
| ORCA-DL (Shanghai AI Lab) | Sci. Adv. Aug 2025 | Transformer, separate T/S/current + wind-stress encoders; 1°, 16 layers to 1 000 m, monthly | 20 CMIP6 models + SODA2/ORAS5; GODAS test | SST, SSH, T/S/U/V; wind held at IC | seasonal–decadal | Niño3.4 r 0.75 at 12 mo; 10-yr stable runs; only multi-model-trained ocean system | GitHub |
| AIFS surface ocean (ECMWF) | arXiv 2604.25559, Apr 2026 | AIFS graph-transformer; atmosphere + waves + sea ice + surface ocean in one shared latent; 6 h | ERA5 + ORAS6 1993–2023 + ecWAM hindcast | SST, SSS, SSH, surface U/V; 5 sea-ice fields; no subsurface | 10 d | ~1 day skill gain vs IFS on marine vars; large ice-edge (IIEE) gains; SSH negative bias | Pre-operational; v2 shipped waves + snow, not ocean |
Sources: arXiv 2412.05454 / JGR-MLC 2025JH000686; arXiv 2402.02995; Nat. Commun. 16:2268; npj CAS s41612-026-01444-2; arXiv 2505.21020, 2602.00598; Sci. Adv. adu2488; arXiv 2604.25559; Mercator press release Dec 2025.
Climate prediction landscape · 1 Sep 2026 · 14
B · Ocean


--- SPEAKER NOTES ---
KEY POINT: Every ML ocean forecaster learns from the same French reanalysis and is judged against the same French physics system; they beat it on some surface variables at day 10, but none reaches below about 1 500 m.
TERMS:
• GLORYS12 — Mercator Ocean's global ocean reanalysis: 1/12° (~9 km), 50 depth levels, 1993–present. The ocean's equivalent of ERA5 — the dataset nearly every ML ocean model is trained on.
• GLO12 / PSY4 — Mercator's operational physics forecast system, based on the NEMO ocean model, assimilating satellite sea level, sea-surface temperature and in-situ profiles. The baseline every ML paper compares against.
• Mercator Ocean — The French operational oceanography centre that runs the EU's Copernicus Marine Service.
• NEMO — A widely used European ocean physics model.
• SLA / SSH — Sea-level anomaly / sea-surface height: how high the sea surface sits, measured by satellite altimeters; it reflects heat content and currents.
• U, V — Eastward and northward current components.
• 1/4°, 1/12° — Grid spacing: ~28 km and ~9 km. Ocean eddies are ~50–200 km, so 1/12° resolves them and 1/4° only permits them.
• FNO — Fourier neural operator — a network that learns in frequency space, good at large-scale patterns.
• Land–ocean mask — Telling the network where land is so it does not try to predict ocean over continents.
• Autoregressive fine-tune (1-day → 5-day) — Train first to predict one step, then further train on multi-step rollouts so errors do not compound as fast.
• CLASS4 — Mercator's standard way of scoring forecasts against independent observations (Argo profiles, drifters, altimetry).
• ORAS6 — ECMWF's new (June 2026) ocean reanalysis, built partly to train ML models.
• QG (quasi-geostrophic) — A simplified set of ocean equations used as the physics ‘skeleton’ in HybridOM.
• MHW CSI — Marine-heatwave critical success index — how well heatwave events are detected.
• IIEE — Integrated ice-edge error: distance between forecast and observed sea-ice edge.
POINTS:
• GLONET is the first ML ocean system a national centre has declared ‘ready for operational deployment’ (December 2025), validated on OceanBench.
• WenHai beats GLO12 at day 10 by 6–11 % on temperature, sea level and shallow currents; XiHe is best below the surface.
• ORCA-DL is the only one trained on many climate models (20) — a hint at how to escape dependence on one dataset.
• ECMWF's coupled AIFS adds the ocean surface and sea ice to the atmosphere in one shared representation — but no subsurface.


==================== SLIDE 15 ====================

--- SLIDE TEXT (as rendered) ---
How deep does ML go? Interior reach of 2026 systems versus what the questions need
Bars: deepest prognostic level (m). Physics systems (GLO12, NEMO in ACE2-NEMO) resolve the full water column.
DEEPEST PROGNOSTIC LEVEL (m)

OceanBench (Mercator, NeurIPS 2025) & OceanForecastBench (NUDT, Nov 2025)
0
AIFS ocean
Three tracks: vs reanalysis, vs analysis, vs CLASS-4 observations; round 1: GLO12, GLONET, XiHe, WenHai — "no single best model".
OceanForecastBench scores ~1e8 observation points (EN4, drifters, CMEMS L3): XiHe best subsurface; PSY4 best short-range SST; all skill decays past 7–10 d; surface currents unreliable for every model (ACC < 0.6).
Mercator’s verdict: "high-resolution physics-based systems remain essential for fine-scale and high-frequency ocean processes".
200
DLESyM-Ocean

300
Ola

500
NOAA PSL

640
GLONET

Why ML wins at days 5–10
643
WenHai

Smoother fields score better on SLA/currents RMSE at longer leads; the same smoothing loses eddies and high-frequency variability — the ocean version of the blurring problem.
1,000
ORCA-DL

1,500
FuXi-Ocean

Earth 2 angle
6,000
Samudra / SamudrACE

The interior below ~1 000 m — where AMOC, heat and carbon storage live — is covered only by Samudra-class emulators of a simulator. No forecaster and no representation model ingests Argo profiles directly.
5,500
GLO12 (physics)

Sources: system papers (previous slide); arXiv 2511.18732 (OceanForecastBench); Mercator OceanBench launch (15 Dec 2025); arXiv 2608.11545, 2604.18727, 2406.08632, 2412.03795.
Climate prediction landscape · 1 Sep 2026 · 15
B · Ocean


--- SPEAKER NOTES ---
KEY POINT: Machine-learning ocean models reach a few hundred metres to 1 500 m; only emulators of a physics simulator reach the deep ocean — and the two new benchmarks show that currents are unreliable in every model, ML or physics.
TERMS:
• Deepest prognostic level — The lowest depth at which the model actually predicts temperature, salinity and currents. Below that it knows nothing.
• Argo — A global fleet of ~4 000 free-drifting floats that dive to 2 000 m every 10 days and report temperature and salinity profiles — the main source of interior ocean data since the 2000s.
• Reanalysis vs analysis vs observations (three tracks) — Scoring a forecast against (1) the historical reanalysis it learned from, (2) the operational analysis of the day, or (3) raw independent measurements. Only the third is truly independent.
• EN4, drifters, CMEMS L3 — Independent observation sets: EN4 = quality-controlled temperature/salinity profiles; drifters = surface floats that trace currents; L3 = satellite along-track sea-level data.
• Eddies / mesoscale — Swirls 50–200 km across that carry most of the ocean's kinetic energy; smoothing them away loses real physics even if it improves an error score.
• Samudra / SamudrACE — A 2024–26 ML ocean emulator (and its coupled version) trained on a GFDL physics model, with 19 levels down to 6 000 m.
POINTS:
• The bars split into two groups: forecasters trained on GLORYS (0–1 500 m) and the Samudra family (full depth) — plus GLO12, the physics system, which resolves the whole column.
• OceanForecastBench's finding that surface-current skill is below ACC 0.6 for every model is a warning for anyone who wants to predict ‘ocean currents’: nobody does it well yet.
• ML wins at days 5–10 largely because smooth fields score better on error metrics — the same blurring effect seen in the atmosphere.
• Earth 2 angle: the layer below ~1 000 m is where the AMOC, most stored heat and most stored carbon live, and no forecaster or representation model ingests the Argo profiles that observe it.


==================== SLIDE 16 ====================

--- SLIDE TEXT (as rendered) ---
Sea ice, waves and learned data assimilation: the components that are already operational or close
| Area | System | Architecture | Training data | Result |
| --- | --- | --- | --- | --- |
| Sea ice, seasonal | IceNet (BAS/Turing, Nat. Commun. 2021) | Ensemble of 25 U-Nets (~44 M params), 25 km EASE2; 3-class SIC probabilities 1–6 months | 2 220 CMIP6 years + OSI-SAF 1979–2011 | Beats SEAS5 at 2–4-month leads |
| Sea ice, medium range | ECMWF / DestinE ML sea ice (Jan 2026) → folded into AIFS surface-ocean | Sliding-window transformer, 0.25°, 6-hourly, driven by AIFS at inference | ORAS6 1993–2022 + ERA5 | ≈15–20 % of total error removed by day 10 (~1.5 days of skill) at both poles |
| Sea ice, S2S benchmark | IceBench-S2S (arXiv 2602.02567, Jan 2026) | Latent-space compression + temporal backbones for daily 180-day Arctic SIC | OSI-SAF / reanalysis | First S2S daily sea-ice benchmark |
| Waves | AIFS v2 (ECMWF, operational 12 May 2026) | 11 wave variables inside AIFS Single and ENS | ecWAM hindcast ~9 km | ECMWF’s first operational data-driven wave forecasts; SWH error ~−10 % vs IFS 50r1 |
| Waves | OceanCastNet (JAMES 2025) · Aurora wave fine-tune | Wind → Hs, period, direction · Aurora on HRES-WAM | ERA5/ECWAM · HRES-WAM | Beat ECWAM at 24 vs 10 stations · beats HRES-WAM on 86 % of wave variables |
| Learned DA, ocean | 4DVarNet family (Fablet et al., GMD 2023 →) | End-to-end trainable variational solver for nadir + SWOT SSH; ensemble UQ, multimodal SST–SSH | OSSE + real altimetry | Most mature ocean learned-DA line |
| Learned DA, ocean | ADAF-Ocean (arXiv 2511.06041, Nov 2025) | Neural-process map from raw multi-source obs (in-situ to 4-km swaths) to 0.25° state | Multi-source obs | "+20 days" forecast skill when feeding a DL forecaster |
| ML inside 4D-Var | ECMWF IFS 49r1 (NL 177) | ML emissivity / sea-ice-concentration retrieval inside 4D-Var | Satellite radiances | Operational; removed 48-h latency |
| Obs-only reanalysis template | AIFS-DOP reanalysis (arXiv 2607.07879, Jul 2026) | 42-yr atmospheric reanalysis from observations alone in one day; SST as input only | Raw observations | Template for an ocean analogue — none exists yet |
Sources: Nat. Commun. s41467-021-25257-4; DestinE blog Jan 2026; arXiv 2602.02567; ECMWF news 12 May 2026; arXiv 2406.03848; GMD 16:2119; arXiv 2511.06041; ECMWF NL 177; arXiv 2607.07879.
Climate prediction landscape · 1 Sep 2026 · 16
B · Ocean


--- SPEAKER NOTES ---
KEY POINT: Some pieces of the coupled system are already operational or close: ML sea-ice and wave forecasts at ECMWF, and several learned data-assimilation systems that map raw ocean observations to a gridded state.
TERMS:
• SIC / SIT — Sea-ice concentration (fraction of area covered) and sea-ice thickness.
• EASE2 grid, 25 km — A polar map projection used for sea-ice products.
• SEAS5 — ECMWF's physics seasonal forecast system — the baseline IceNet beat.
• OSI-SAF — The satellite sea-ice concentration record used for training and scoring.
• U-Net — A network shape (contract, then expand with skip connections) that is a workhorse for image-like data.
• Hs (significant wave height) — The average height of the highest third of waves — the standard wave forecast variable.
• ecWAM / HRES-WAM — ECMWF's physics wave model and its high-resolution product.
• Nadir altimetry — Satellites that measure sea level directly below them along a track; SWOT adds a wide swath.
• Variational solver — The optimisation at the heart of data assimilation; 4DVarNet makes it trainable.
• Emissivity retrieval — Estimating how strongly the surface emits microwave radiation — needed to interpret satellite data over sea ice.
POINTS:
• IceNet (2021) beat the physics seasonal system at 2–4 months using an ensemble of U-Nets trained on climate-model output.
• ECMWF's ML sea-ice model removes 15–20 % of the error by day 10; ML waves went operational in AIFS v2 in May 2026.
• ADAF-Ocean is notable: it goes from raw multi-source ocean observations to a 0.25° state, and feeding that state to an ML forecaster adds about 20 days of skill.
• AIFS-DOP's ‘42-year reanalysis from observations alone in one day’ is the template for an ocean equivalent that does not yet exist.


==================== SLIDE 17 ====================

--- SLIDE TEXT (as rendered) ---
Coupled and climate-length emulators: stable for centuries, faithful to one simulator
Modal design: 1°, 8 atmospheric layers, 19 ocean levels, 6-h atmosphere / 5-d ocean step, coupled fine-tuning
| System | Components · grid · step | Training data | Ocean interior / ice | Length shown | Variability & forced response; failures | Open |
| --- | --- | --- | --- | --- | --- | --- |
| ACE2 (Ai2), npj CAS 2025 | SFNO, 450 M params, 1°, 8 layers, 6 h; exact dry-mass & moisture conservation; ~1 500 SYPD | ERA5 1940–95 & 2011–19; SHiELD AMIP; SST & CO₂ as forcing | No ocean (prescribed SST/SIC) | 1 000-yr climatological run, no drift; 80-yr historical trends | "Sensitivities to separately changing SST and CO₂ are not entirely realistic"; ACE2S (Jun 2026) adds stochasticity | Apache-2.0 |
| ACE2-SOM (Ai2), JGR-MLC 2025 | ACE2 + slab ocean | SHiELD-SOM equilibria at 1×–4× CO₂ | Slab | Multi-decade equilibria | Correct equilibrium ΔT/ΔP patterns; 2 %/yr ramp → unphysical jumps; abrupt 4×CO₂ violates global energy conservation | Apache-2.0 |
| Samudra v1 → Samudra 2 (NYU/GFDL), Dec 2024 → Jun 2026 | ConvNeXt U-Net, 135 M; 1° (v2: ½°, ¼°), 19 levels 2.5–6 000 m, 5-d step; variance-weighted loss (v2) | OM4p25 forced run 1975–2013/14; test 2014–22 | Full depth; no sea ice | v1: 400+ yr stable; v2: ~8-yr rollouts | v1 damps forced trends 20–50 %; v2: upper-ocean R² 0.56 → 0.87, deep error ↓ 7–10×, "deepest layers remain the hardest regime" | Apache-2.0 / HF |
| SamudrACE (Ai2/NYU/GFDL/LDEO), GRL 2026 | ACE2 (6 h, 8 lev) + Samudra (5 d, 19 lev) + prognostic SIC/SIT; column-local coupler; 1 500 SYPD on one H100 (CM4: 16) | CM4 piControl 200 yr (155/5/40) | Full depth + sea ice | 40-yr test; centuries | Coupled fine-tune cut SST RMSE 2.27 → 0.36 K; no OHC drift; ENSO peak ≈ CM4 but spectrum too fast, weak La Niña; "not expected to generalize to unseen forcing" | Apache-2.0; E3SMv3 stochastic variant Aug 2026 |
| ACE2-NEMO (Oxford/ECMWF/BSC), arXiv Mar 2026 | ACE2 atmosphere + dynamical NEMO 3.6 ORCA1 (75 levels) via OASIS; ~10 SYPD | ACE2 as released; NEMO from EC-Earth3P | Full-depth dynamical | 70-yr historical; "stable for hundreds of years" | ENSO "unrealistically muted" (weak Bjerknes feedback); post-1980 cooling from cloud-SW error — prescribed-SST training hides flux-feedback errors | GitHub |
| DLESyM · DLESyM-Ocean (UW/NVIDIA), AGU Adv. 2025 · Aug 2026 | Two U-Nets on HEALPix ~110 km; atmos 12 h, ocean 4 d; 3.5 M + 2.5 M params · Ocean: 3.1 M params, 50-member noise-in-LayerNorm ensembles | ERA5 1983–2016 · ERA5 + UFS-Replay 1994–2018 | SST only · SST, SSH, T/S at 50 & 200 m, SIC, SIT | 1 000 yr in ~12 h on one A100 · 5-yr free runs | T2m drift 100× smaller than CMIP piControl; ENSO too weak; "current climate only" · reproduces 2023 El Niño onset & MHWs | — |
| NeuralGCM (Google) · LUCIE-3D · Spherical DYffusion | Hybrid spectral core + learned physics · SFNO with hard-constrained integrator · two SFNOs (interpolator + forecaster) | ERA5 · ERA5 (2–30 yr) · FV3GFS | None (prescribed SST) | 40-yr AMIP · 100 yr · 100 yr | No coupled ocean as of Sep 2026 · CO₂ forcing gives surface warming + stratospheric cooling · bias 49 % above internal-variability floor | Open |
| cBottle (NVIDIA) · ArchesClimate (INRIA/IPSL) | Cascaded diffusion on HEALPix to ~5 km, conditioned on monthly SST — a sampler, not a dynamical model · Swin U-Net + flow matching, monthly, GHG scalars as inputs | ICON 5 km + ERA5 · IPSL-CM6A-LR DCPP | None · 7 ocean vars + OHC | n/a · 10-yr ensembles | Zero-shot bias correction, downscaling, infilling · interchangeable with IPSL ensembles (CRPS); GHG response "needs further investigation" | NGC eval licence · GitHub |
Sources: npj CAS s41612-025-01090-0; arXiv 2412.04418; arXiv 2412.03795, 2606.02610; arXiv 2509.12490 / GRL 2025GL119340; arXiv 2603.28704; arXiv 2409.16247 / AGU Adv. 2025AV001706; arXiv 2608.11545; 2311.07222; 2509.02061; 2406.14798; 2505.06474; 2509.15942.
Climate prediction landscape · 1 Sep 2026 · 17
B · Ocean


--- SPEAKER NOTES ---
KEY POINT: Coupled machine-learning emulators can now run the climate system for centuries without drifting — but each one is a fast copy of a single physics simulator, and none has shown a trustworthy ocean-interior response to a future CO₂ pathway.
TERMS:
• Emulator of one simulator — Trained on the output of a specific climate model (CM4, E3SM, ICON…), it reproduces that model's climate — including its biases — and cannot know what that model does not.
• Drift — A slow, unphysical wander of the climate state in a long run (e.g. the whole ocean slowly warming for no reason). No drift over 1 000 years is a strong stability result.
• SYPD — Simulated years per day — how many model years a system produces in 24 hours of compute; 1 500 SYPD vs 16 for the physics model is roughly 100× faster.
• piControl — A pre-industrial control run: the climate model with CO₂ fixed at 1850 levels, used to study natural variability.
• AMIP run — An atmosphere-only run with the observed sea-surface temperature prescribed as input.
• Slab ocean (SOM) — A crude ocean: a shallow mixed layer with no currents, used to study equilibrium warming.
• Prescribed SST/SIC — Sea-surface temperature and sea-ice are given as input rather than predicted — so the atmosphere cannot feed back on the ocean.
• Column-local coupler — The atmosphere and ocean exchange fluxes only vertically at each grid column, mimicking how physics models couple.
• Coupled fine-tuning — After training the parts separately, train them together so that errors at the interface shrink (this cut SamudrACE's temperature error six-fold).
• Bjerknes feedback — The wind–SST–thermocline loop that amplifies El Niño; if a model's atmosphere responds weakly to SST, ENSO comes out muted.
• OASIS — A software coupler used to link separate physics-model components.
• ConvNeXt — A modern convolutional network design.
• Variance-weighted loss — Weighting the training error so that quiet regions (the deep ocean) are not ignored in favour of noisy ones.
• Energy conservation violated — The emulator gained or lost energy the physical system could not — a sign its response to strong forcing is not physical.
• cBottle — A generative model that samples plausible 5 km global atmospheric states given the sea-surface temperature — not a forecast model.
POINTS:
• Modal design: 1° grid, 8 atmospheric layers, 19 ocean levels, 6-hour atmosphere and 5-day ocean step.
• ACE2-SOM learns equilibrium warming but fails under gradually rising CO₂; Samudra under-predicts forced trends by 20–50 %; SamudrACE is explicitly ‘not expected to generalise to unseen forcing’.
• Only Samudra/SamudrACE cover the full depth; NeuralGCM still has no coupled ocean as of September 2026.


==================== SLIDE 18 ====================

--- SLIDE TEXT (as rendered) ---
Can coupled ML emulators do climate? Stable — yes. Variability — partly. Forced response — not yet.

Stable for centuries?
Lessons that generalise
Yes, when engineered: ACE2 and DLESyM 1 000 yr, Samudra 400+ yr, SamudrACE "centuries" with no OHC drift, ACE2-NEMO "hundreds of years". Stability came from short multi-step rollout losses, spectral regularisers, conservation pinning (dry mass, moisture), variance-weighted losses and coupled fine-tuning.
Ocean step ≠ atmosphere step: 5-d (Samudra), 4-d (DLESyM), 48-h (Ola), monthly (ORCA-DL). Daily 1/12° needs multi-step fine-tuning; FuXi-Ocean’s 6-h step needed a multi-window architecture.
Coupling strategy beats component skill: one-way SST forcing gives climatology but no ENSO; two-way column-local exchange + a coupled fine-tuning stage is the working recipe (SST RMSE 2.27 → 0.36 K).
Conservation must be imposed: ACE2 pins mass/moisture; HybridOM keeps a differentiable conserving core; ACE2-SOM’s transient failure is an energy-budget failure.
Variance collapse and cross-variable "imprinting" are the deep-ocean failure modes; there is an unresolved stability-vs-sensitivity trade-off.
"Emulate one simulator" is both the strength and the ceiling: parent biases are inherited; only ORCA-DL trains across 20 models.

Climate variability?
ENSO qualitatively everywhere, quantitatively wrong somewhere: too weak with an SST-only ocean (DLESyM) or a weak Bjerknes feedback (ACE2-NEMO); spectrally too fast in SamudrACE. PDO/IPO/AMO skill 1–2 yr (ORCA-DL, ArchesClimate). No ML emulator paper validates AMOC strength or variability.

Response to CO₂ / warming?
Only partially. ACE2-SOM learns equilibrium sensitivity from multi-CO₂ training but breaks under transient ramps (energy non-conservation). Samudra damps forced trends 20–50 %. SamudrACE, DLESyM, ACE2-NEMO are explicitly "training climate only". No system has shown a credible ocean-interior response to a future scenario.

Earth 2 angle: what a representation model must add
Multi-rate latents that span 6-h atmosphere → monthly mixed layer → decadal abyss; objectives that value low-variance, long-memory modes (AMOC, deep water masses) instead of variance-weighted patches; conservation as linear functionals of the latent; training across simulators and observations so the embedding is not welded to one model’s climate.
Sources: as previous slide; Ai2 blog (LLNL 2 200 yr of ACE2 in 33 h; Met Office ACE2-ERA5 seasonal hindcasts).
Climate prediction landscape · 1 Sep 2026 · 18
B · Ocean


--- SPEAKER NOTES ---
KEY POINT: Verdict on coupled ML emulators: stable for centuries — yes; realistic natural variability — partly; a credible response to rising CO₂ — not yet.
TERMS:
• ENSO spectrum — How El Niño's energy is distributed across periods (2–7 years). ‘Too fast’ means the emulator's El Niños recur too often.
• La Niña — The cold phase of ENSO.
• Stride / step length — How far each model step advances in time; the ocean needs long strides (days) because it changes slowly.
• One-way vs two-way coupling — One-way: SST drives the atmosphere but not vice versa. Two-way: each responds to the other, which is required for ENSO to appear.
• Conservation pinning — Forcing the network's output to conserve total mass or moisture exactly.
• Variance collapse / imprinting — Failure modes in the deep ocean: the emulator's fields become too smooth, or one variable's pattern leaks into another.
• Stability-vs-sensitivity trade-off — The tricks that keep a long run stable also pull it toward the average climate, which damps its response to a real forcing.
• Multi-rate latent — A representation whose different parts evolve on different time scales (hours for weather, decades for the abyss).
• Linear functionals of the latent — Making conserved quantities (heat, salt, mass) simple weighted sums of the internal representation, so they can be tracked and constrained.
POINTS:
• Stability came from engineering: multi-step training, spectral regularisers, conservation pinning, variance weighting, coupled fine-tuning.
• ENSO is present in all coupled emulators but wrong somewhere in each — too weak, too fast, or missing La Niña. No emulator has been checked for a realistic AMOC.
• The failure under forcing is the important limit for climate change questions: an emulator of the current climate cannot tell you about 2100.
• Earth 2 angle: what a representation model must add — latents spanning hours to decades, objectives that value the quiet but long-memory deep modes, conservation built in, and training across simulators and observations so it is not welded to one model's climate.