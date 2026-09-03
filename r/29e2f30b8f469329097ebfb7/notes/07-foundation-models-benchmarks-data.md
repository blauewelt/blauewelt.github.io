# 07 — Earth-system foundation models, representation learning, km-scale twins, benchmarks and data (state as of 1 Sep 2026)

Scope: models whose primary claim is a *reusable representation* of the Earth system (vs. single-task forecasters, covered elsewhere), the observation-native line, km-scale digital twins as training-data sources, the benchmark/metric ecosystem, and the data landscape. Numbers were checked against primary sources where possible; anything not re-verified this session is flagged [unverified].

---

## 1. Foundation / representation models

### 1.1 Comparison table

| Model (org, year) | Pretraining objective | Tokenisation | Inputs / corpus | Exposed latents | Downstream tasks shown | Weights / licence |
|---|---|---|---|---|---|---|
| **ClimaX** (Microsoft, ICML 2023) | Next-step forecasting at random lead times, MSE | ViT; per-variable patch tokens aggregated by cross-attention; 5.625°/1.40625° | CMIP6 (5 ESMs) for pretraining; ERA5 for fine-tune | ViT token embeddings | Global/regional forecasting, S2S, climate projection (ClimateBench), downscaling | MIT, open |
| **AtmoRep** (Lessig et al., 2023; Env. Data Sci.) | Self-supervised masked-token modelling with a *statistical (ensemble) loss* — "stochastic model" | Per-field "multiformer": one transformer per variable, coupled by cross-attention; space-time cubes | ERA5 (model-level fields) | Per-field transformer tokens | Nowcasting, temporal interpolation, downscaling, bias correction, counterfactuals, radar-conditioned precip | Code open (Nov 2023); HClimRep follow-on (Helmholtz AI, 2024) |
| **Aurora** (Microsoft, Nature May 2025) | Next-step forecasting (6 h), then rollout fine-tuning; 1.3 B params, 3D Swin-U-Net, Perceiver enc/dec | Perceiver compresses arbitrary variables/levels into 3 latent pressure levels; patch tokens; 0.25°→0.1° | >1 M hours: ERA5, MERRA-2, HRES analysis/forecast, GFS, GEFS reforecast, CMIP6 | Latent 3-level 3D grid (used by fine-tunes) | 0.1° weather (beats HRES on 92 % of targets), CAMS air quality 0.4° (≥ CAMS on 74 %), HRES-WAM ocean waves 0.25° (≥ on 86 %), TC tracks (beats 7 centres) | MIT code; weights on HF; **Aurora 1.5 (9 Jul 2026)**: 4→26 variables, hourly, ensemble via perturbed latent conditioning, fine-tuned on HRES analysis 2018-23; beats ECMWF ENS on 88.9 % of evaluated targets [Microsoft blog] |
| **Prithvi WxC** (IBM/NASA, Sep 2024) | Mixed objective: masked reconstruction (50 % mask ratio) **+** forecasting (lead ∈ {0,6,12,24} h; input Δt ∈ {−3…−12} h); 2.3 B params | Encoder–decoder transformer with local/global attention over patch tokens; MERRA-2 grid 0.5°×0.625° | 160 MERRA-2 variables (surface + pressure levels) | Encoder tokens (used for downscaling, gravity-wave-flux heads) | Rollout forecast, downscaling, gravity-wave flux parameterisation, hurricane/extremes | HF: CDLA-Permissive-2.0 (HF card) — arXiv text says CC BY-NC-ND; check card for current terms |
| **ORBIT** (ORNL, SC24 Gordon Bell finalist) / **ORBIT-2** (2025) | Forecasting/emulation, ViT scaled to **113 B** params on **49 152** Frontier GPUs (6 144 nodes, 1.6 EF mixed precision); ORBIT-2: 10 B params on **65 536** GPUs, 4.1 EF, global downscaling to 0.9 km target, R² 0.98-0.99 at 7 km | ViT patches | ORBIT: ten CMIP6 model outputs spanning 65–100 yr (>1.2 M 6-hourly samples), fine-tuned on ERA5 1.40625° 1979–2020; ORBIT-2: ERA5 1980–2020 + PRISM/Daymet (ORNL's "about a hundred years' worth of data" refers to the CMIP6 simulations, not to reanalysis) | ViT tokens | S2S (up to 30 d), downscaling | ORBIT-2 code MIT (github.com/XiaoWang-Github/ORBIT-2), 9.5 M and 126 M checkpoints on HF; the 10 B and 113 B weights are **not** released [unverified for weights] |
| **Stormer** (UCLA/Microsoft, NeurIPS 2024) | Randomised-dynamics forecasting (multi-Δt), weather-specific ViT recipe | ViT patch tokens, 1.40625° | ERA5 | — | Medium-range; ensemble via multi-Δt | Open |
| **ArchesWeather / ArchesWeatherGen** (INRIA, 2024) | Deterministic 1.5° Swin + flow-matching generative residual | Swin-2D with column attention | ERA5 | — | Cheap medium-range ensembles | Open |
| **WeatherGFM** (2024) | In-context visual prompting ("generalist") across ~10 tasks | Image tokens | ERA5 + satellite | — | Forecast, SR, image translation, post-processing, unseen tasks | Open [unverified licence] |
| **Copernicus-FM** (TUM, ICCV 2025) — contrast, EO | Masked image modelling + continual distillation (DOFA extension) | Dynamic hypernetwork patch embed, any spectral/non-spectral sensor + metadata | Copernicus-Pretrain: 18.7 M aligned images, S1–S5P, ~310 k 0.25° grids | ViT tokens | Copernicus-Bench 15 tasks incl. S5P NO₂/O₃, S3 cloud/biomass | Apache-2.0 code, CC-BY-4.0 weights/data |
| **TerraMind / AlphaEarth** — contrast, land EO | Multimodal generative (TerraMind) / embedding field (AlphaEarth, 10 m annual embeddings) | — | Sentinel/Landsat etc. | Explicit embeddings (AlphaEarth product) | Land use, mapping | Open (TerraMind) / Earth Engine dataset (AlphaEarth) |
| **ESFM** (ETH Zurich / MeteoSwiss / Univ. Cambridge / Swiss Data Science Center, under the Swiss AI Initiative; CSCS provides the compute but is not an author affiliation; arXiv 2605.00850, 20 Apr 2026) | **Next-step forecasting** with random masking of variables, levels and regions; **learnable NaN tokens** for missing patches | Individual-variable tokenisation; **multi-resolution patch embedding** with six resolution bins (≥1.5° … 0.05°) + station tokens; 3D Swin-U-Net backbone with axial inter-variable attention; ~110 M ("ESFM-s" ≈ Aurora-small) | **Pre-training:** CMIP6 (8 models, 0.7–1.9°) followed by ERA5 (5×13 levels + 4 sfc + 3 static). **Fine-tuning / evaluation only (Sec. 5):** MODIS (sparse gridded), stations (ECMWF-11k, Weather-5K), regionally masked dense data | Backbone latents | 6-h weather, S2S, ensembles, multi-decadal climate, TCs, SSWs; baselines Aurora, AIFS, GraphCast, SFNO, FCN3, IFS | **MIT** code (github.com/swiss-ai/ESFM) and MIT-tagged HF checkpoints; CC BY-NC-SA 4.0 applies to the arXiv paper text only |
| **WorldTensor** (PoliMi/CMCC, arXiv 2607.03298, 2026) — *dataset, not model* | — | 0.25° global, **annual** 1900-2025; 757 units (658 temporal families + 99 static) drawn from roughly **36 source products** across 14 domains (the paper gives no source count; it says "hundreds of variables") incl. ERA5, CAMS, GRACE, MODIS chl-a | — | — | Intended as pretraining substrate for ESFMs | CC-BY-4.0, Zenodo, 46 GB |

Notes on lineage: the field is converging on (i) Aurora-style **flexible encoders** (Perceiver / per-variable tokens) so one backbone ingests heterogeneous variable sets; (ii) **forecasting as the pretext task** (ClimaX, Aurora, ESFM) rather than pure MAE — Prithvi WxC's 50 % masked-reconstruction + forecast mix and AtmoRep's statistical masked loss are the main reconstruction-style exceptions; (iii) 2026 additions attack *missingness and multi-source* inputs (ESFM's NaN tokens and resolution bins) rather than scale. No genuine contrastive/JEPA Earth-system model at global scale surfaced in this survey — JEPA activity in 2026 (LeWorldModel, V-JEPA variants) remains in robotics/video [awesome-jepa list]; treat "JEPA for climate" as an open niche.

### 1.2 Ocean / BGC representation and emulation (2025-26)

| Work | What it covers | Interior? | Notes |
|---|---|---|---|
| **AIFS surface-ocean coupling** (Hahner, Zampieri et al., arXiv 2604.25559, Apr 2026) | Joint AIFS with SST, SSS, SSH, surface currents + 5 sea-ice prognostics; trained on ERA5 + **ORAS6 (1993-2023)** + ecWAM hindcast | Surface only | ~1 day skill gain for marine variables vs physics; SSH negative bias from trend; documents ERA5(OSTIA)–ORAS6 forcing inconsistency |
| **AIFS v2 operational** (12 May 2026, with IFS 50r1) | First data-driven wave (11 vars) and snow-cover forecasts; SWH error ~−10 % vs IFS 50r1; 10 hPa added | No | Same graph-transformer core; IFS 50r1 adds NEMO4-SI³ and >40 new ocean/sea-ice variables and fully coupled DA |
| **DLESyM-Ocean** (Espinosa, Durran, Pritchard et al., arXiv 2608.11545, 12 Aug 2026) | Probabilistic global upper ocean + sea ice: SST, SSH, T/S at 50 m and 200 m, SIC, SIT; HEALPix ~1°; trained on ERA5 + UFS-Replay 1994-2018 | Shallow interior (≤200 m) | Stable multi-year runs, low drift; skilful to 90 d vs persistence; forced by 3 atmospheric fields (10 m wind, Z1000, OLR) |
| **NOAA PSL ocean emulator with Mahalanobis loss** (Agarwal, Smith, Frolov, Slivinski, arXiv 2604.18727) | UFS-Replay 1994-2023, 1°, 7 levels to 500 m; SST/SSS/SSH/currents | Yes, to 500 m | Correlation-aware loss gives up to 3-day SST skill gain; skilful 10-15 d |
| **Marine BGC emulators** (Skákala, Higgs, Moffat, arXiv 2606.27168, 2026) | 52 ERSEM pelagic state variables, 1-D (L4 station) LSTM/CNN, 10 d → seasonal → 22 yr | Yes (100 layers, 1-D) | LSTM 50-60 % better than persistence at 10 d; reanalysis-trained emulators beat free-run model |
| **HybridOM** (arXiv 2602.00598, 2026) | Hybrid physics + DL global ocean with downscaling | [unverified] | — |
| **GLONET** (Mercator, operational since NeurIPS 2025), **XiHe**, **WenHai** | ML ocean emulators trained on GLORYS12 (1/12°) | Yes, GLORYS depth levels | Evaluated on OceanBench (§4) |
| **OceanMAE** (TU Berlin, arXiv 2604.08171, Apr 2026) | MAE on Sentinel-2 + bathymetry/chl/Secchi (100 k patches) | No (surface imagery) | ViT-B; CC BY-NC-SA |
| Copernicus-FM, S3 ocean-colour FM, WV-Net (SAR) | EO surface only | No | Contrast class |

**Bottom line:** there is still *no* pretrained representation model whose inputs include Argo/BGC-Argo profiles or the deep ocean; the 2026 "ocean" models are (a) emulators of gridded reanalysis (GLORYS/ORAS6/UFS-Replay) with depth ≤500 m or GLORYS levels, or (b) surface-EO MAEs.

### 1.3 Latent-space ("forecast in representation space") line

| System | Representation | Forecaster | Notes |
|---|---|---|---|
| **LaDCast** (arXiv 2506.09193, 2025) | Autoencoder over ERA5 fields | Transformer diffusion in latent space, hourly init, GeoRoPE | Skill "close to IFS-ENS"; better rare-event/cyclone tracking; open code |
| **OmniCast** (2025) | Masked latent diffusion | Multi-timescale | [unverified details] |
| **Field-Space Autoencoder** (arXiv 2601.15102, Jan 2026) | Spherical compression + field-space attention | Diffusion on latents; joint learning from coarse ensembles and sparse km-scale data; zero-shot SR | Positions latents as the bridge to km-scale emulation |
| **cBottle** (NVIDIA, Jun 2025) | Diffusion "climate in a bottle" generating km-scale global states conditioned on time/SST; ~3 000× compression of a sample | Generative, not autoregressive | Trained on km-scale sims (ICON) + ERA5-class data; infill, bias-correct, super-resolve |
| **Aurora 1.5 ensemble** | Perturbations injected in the *latent conditioning pathway* | Aurora backbone | Explicit use of the latent as the stochastic interface |
| **DYffusion** (NeurIPS 2023), **Stormer** multi-Δt, **ArchesWeatherGen** | Dynamics-informed / residual generative | — | Precursors |
| **Koopman / LIM analogues** | Learned linear latent dynamics; classic LIMs for ENSO | — | Data-driven Koopman for climate remains mostly regional/idealised [unverified 2026 global example] |

Why it matters for a *representation* agenda: latent diffusion decouples the "what is a compact state" question from the "how does it evolve" question — exactly the seam where a multi-sphere embedding could be plugged in.

---

## 2. Observation-native forecasting and DA-as-learning

- **Aardvark Weather** (Allen, Turner et al., Nature, Mar 2025): end-to-end from raw obs (ASCAT, AMSU-A/B, HIRS, IASI, geostationary, ~8 700 stations, ~1 375 radiosonde sites — "~8 % of obs used by NWP") → 1.5° grid, 5 levels → station forecasts; ViT + SetConv (ConvCNP) encoder; ≥ GFS, approaches HRES; ~1 s on 4×A100 vs ~1 000 node-h for HRES. Code and weights public.
- **GraphDOP / AI-DOP** (ECMWF): GNN encoder–processor–decoder operating purely in observation space; ~81 billion observation reports (7 TB) incl. METOP, NPP, IASI, AVHRR; 12 h of input → 4×3 h windows; forecasts any seen obs type anywhere. Newsletter 186 (Feb 2026): 2 m T error 1.8 K vs IFS 2.4 K at day 1 (advantage through day 4), 10 m wind better to day 10; upper air matches IFS to 24-36 h then IFS leads. ECMWF has begun a real-time workflow toward "a potential future operational end-to-end observation-to-forecast system"; hybrids (AIFS + obs) "already showing promise". ECMWF's 2026 events programme centres on AI + DA.
- **NVIDIA HealDA** (Earth-2 family, 26 Jan 2026): generative global DA producing atmospheric initial conditions "in seconds"; released open with Atlas (15-day, 70+ vars) and StormScope (km-scale 0-6 h nowcast).
- **FuXi-DA, FNP, 4DVarNet** [not re-verified this session]: FuXi-DA fuses satellite radiances into FuXi backgrounds; FNP (functional neural process) assimilates arbitrary-resolution obs; 4DVarNet learns a trainable 4D-Var solver — the ocean-SSH interpolation line (Fablet) is the most mature *ocean* learned-DA example.
- **The "reanalysis ceiling" argument:** every model in §1 except Aardvark/GraphDOP is bounded by ERA5/MERRA-2/GLORYS — inheriting their biases, their 0.25-1° resolution, their sparse-ocean-interior constraint (Argo enters only through the reanalysis' own DA), and their delayed availability. The ESFM NaN-token design and ECMWF's ORAS6/ERA6 pipeline are the two 2026 responses: learn from obs *and* reanalysis with explicit missingness, or make better reanalyses.

---

## 3. km-scale simulation and digital twins (training data of the next cycle)

| Programme | Status Sep 2026 | Resolution / output | Relevance to data-driven models |
|---|---|---|---|
| **Destination Earth** | Phase 2 delivered Climate DT, Extremes DT, DT Engine; **Phase 3 confirmed 1 Feb 2026, runs Jun 2026 – Jun 2028**; goal "an AI Earth-system model" + AI-ready datasets for EU AI Factories | Climate DT (GMD 19, 2821, Apr 2026, Doblas-Reyes et al., 118 authors): ICON 5 km all components; IFS-NEMO 4.5 km atm / 1/12° ocean; IFS-FESOM 4.5 km / ~5 km ocean. 1990-2014 hist, 2015-2040 SSP3-7.0, +2 K storylines; ~100 GB per simulated day per model at H1024 HEALPix, >35 TB per wall-clock day; hourly atm/land, daily ocean; GRIB/FDB with Zarr/NetCDF; streaming access | First multi-decadal km-scale *coupled* archive on HEALPix — the natural pretraining corpus for a coupled atmosphere–ocean FM; ML surrogates for land, ocean, sea ice, waves, hydrology already prototyped in Phase 2 |
| **NVIDIA Earth-2** | Open model family (Jan 2026): Atlas, StormScope, HealDA, CorrDiff, FourCastNet 3; cBottle (Jun 2025) | FCN3: 0.25°, 6-h, 60-day rollouts in <4 min/GPU, realistic spectra to 60 d; CorrDiff km-scale downscaling "up to 500×" faster | Provides open probabilistic baselines and km-scale generative priors; Earth2Studio as tooling |
| **nextGEMS / ICON / IFS-FESOM** | nextGEMS cycles produced multi-year global storm-resolving runs (ICON ~5 km, IFS ~4.4 km coupled to FESOM/NEMO); km-scale evaluation papers continue in 2026 (e.g., Köppen-Geiger evaluation of GSRMs) | ~2.5-5 km | Source for cBottle-type training; WarmWorld (Germany) continues ICON km-scale development [not re-verified] |
| **ECMWF IFS 50r1** (12 May 2026) | NEMO4-SI³, >40 new ocean/sea-ice variables, fully coupled atmosphere–ocean–sea-ice DA, HRES/ENS-control duplication removed | operational resolutions unchanged | Richer coupled operational analyses for fine-tuning |
| **EVE (Earth Virtualization Engines)** | Concept for federated km-scale climate information [status not re-verified] | — | — |

What km-scale changes: (1) *resolved* convection and mesoscale eddies in the training data — removing the parameterisation imprint that ERA5-trained models inherit; (2) storage becomes the bottleneck (tens of TB/day), which is exactly what latent compression (§1.3) and HEALPix-native architectures (DLESyM, cBottle) answer; (3) coupled ocean at eddy-resolving 1/12° - 5 km for the first time in a consistent multi-decadal archive.

---

## 4. Benchmarks, metrics, pitfalls

| Benchmark | Domain | Truth / baselines | Metrics | Status |
|---|---|---|---|---|
| **WeatherBench 2** (Google, JAMES 2024) | Global medium-range, 0.25°/1.5° | ERA5; IFS HRES/ENS baselines | RMSE, ACC, bias, CRPS, spread/skill, spectra, SEEPS precip | De-facto standard; 2026 vendor leaderboards (e.g., Jua) still quote WB2 metrics |
| **ChaosBench** (NeurIPS 2024 D&B) | S2S to 44 d, 1.5° daily | ERA5 60 vars/10 levels + ORAS5 21 vars + LRA5 43 vars; UKMO/NCEP/CMA/ECMWF S2S ensembles | RMSE, ACC + **SpecDiv, SpecRes** | Shows collapse to climatology >~15 d and blurring in most models |
| **ClimateBench** (Watson-Parris 2022) | Emissions → climate response (NorESM2) | ScenarioMIP | Spatial/global RMSE | Used by ClimaX; known to be small |
| **ClimSim / ClimSim-Online** (NeurIPS 2023 D&B; 2024) | Sub-grid physics emulation, E3SM-MMF | 5.7 B input/output pairs | MAE/R² offline; **online stability** via containerised coupling | Online framework is the key extension |
| **ClimateLearn** (2023) / **ClimateSet** (NeurIPS 2023 D&B) | Tooling; 36 CMIP6 models for emulation | — | — | Maintenance status [unverified] |
| **OceanBench** (Mercator, NeurIPS 2025 D&B; launched 15 Dec 2025) | Global 1-10 d ocean forecasting | GLORYS12 reanalysis, operational analysis, **CLASS-4 observations**; SSH/T/S/currents over 21 depth levels | RMSE + physics-based process diagnostics; three tracks (to reanalysis, to analysis, to obs) | Leaderboard: GLO12, GLONET, XiHe, WenHai; OceanForecastBench is a separate dataset effort |
| **Neural-LAM** (MET Norway / Oskarsson) | Limited-area | MEPS | RMSE per lead | Toolkit more than a leaderboard |
| **S2S AI Challenge** (WMO 2021) | Weeks 3-4 / 5-6, tercile probabilities | ECMWF S2S | RPSS | Historical; still the reference for S2S protocol |
| **ENSO** | Niño3.4 | Ham et al. 2019 CNN; CMIP-pretrain + SODA/GODAS fine-tune | ACC by lead, spring barrier | No unified 2026 leaderboard [unverified] |
| **PMP-inspired DL-ESM framework** (Pallotta, Ullrich et al., arXiv 2604.06567, 2026) | Climate emulators (ACE2, NeuralGCM) vs CMIP6 | PCMDI Metrics Package | Climatology bias, SAM/NAM/NAO/PNA, MJO, monsoon, Taylor diagrams | ACE2 competitive on T and MJO; NeuralGCM tropical precip overestimation and stability issues |

**Metrics to show on the slide:** RMSE/ACC (deterministic), CRPS + spread/skill + rank histograms (probabilistic), power-spectra / SpecDiv (blurring), energy & mass conservation and **climatology drift** over multi-year rollouts (ACE2, DLESyM, NeuralGCM line), extreme-value metrics (TC track error, return-level bias, SEEPS), and process diagnostics (MJO, ENSO teleconnections, geostrophic balance for ocean).

**Pitfalls (all with current examples):**
1. *ERA5 as truth* — models are graded on the reanalysis they were trained on; Aardvark/GraphDOP are graded against obs and look worse on upper-air but better on 2 m fields, showing the two truths disagree.
2. *Initial conditions from IFS analysis* — most "beats HRES" claims start from ECMWF's own analysis; observation-native systems remove this but lose skill aloft.
3. *Double penalty / blurring* — MSE-trained models win RMSE by smoothing; ChaosBench and WB2 spectra expose this; probabilistic models (GenCast, FCN3, LaDCast) are the fix.
4. *Temporal leakage* — training to 2020 and testing on 2022 is fine for weather but not for climate-trend variables (AIFS-ocean SSH bias from training-period trend is the 2026 example).
5. *Coupled-dataset inconsistency* — ERA5 was forced by OSTIA, not ORAS6; joint training on both introduces a spurious ocean–atmosphere mismatch (Hahner et al. 2026).
6. *Offline vs online* — emulators that pass offline metrics can be unstable coupled (ClimSim-Online rationale; NeuralGCM stability findings in the PMP study).

---

## 5. Data landscape

Values are nominal; "size" is order-of-magnitude for the commonly-used product. Ocean interior column: does the product resolve sub-surface ocean state?

| Dataset | Provider | Variables | Resolution (space / time) | Period | Ocean interior? | Size (approx.) | Access |
|---|---|---|---|---|---|---|---|
| ERA5 | ECMWF/C3S | Full atmosphere, land sfc, waves; 137 model / 37 pressure levels | 0.25° (31 km) / hourly | 1940– | No (SST/SIC forcing from OSTIA/HadISST) | ~PB; WB2 subset ~TBs | CDS, ARCO-ERA5 (GCS) |
| ERA6 | ECMWF/C3S | Next-gen; initialised from ORAS6 | higher res [unverified] | — | — | — | In production 2026 [ECMWF] |
| ERA5-Land | ECMWF/C3S | Land sfc, soil, snow | 0.1° / hourly | 1950– | No | ~100s TB | CDS |
| MERRA-2 | NASA GMAO | Atmosphere + aerosols, 72 levels | 0.5°×0.625° / hourly–3-hourly | 1980– | No | ~100s TB | GES DISC |
| JRA-3Q | JMA | Atmosphere | ~40 km (TL479) / 6-hourly [unverified] | 1947– | No | — | JMA/DIAS, NCAR RDA |
| ORAS5 | ECMWF | Ocean T/S/currents/SSH, sea ice, 75 levels | 0.25° / monthly (daily some) | 1958/1979– | **Yes** | ~TB | CDS |
| ORAS6 | ECMWF | Ensemble ocean/sea-ice reanalysis, NEMO4-SI³, direct SST assimilation, ERA5 hourly forcing | 0.25° [unverified] | 1993– now; back to 1950 by Aug 2026 | **Yes** | — | Member States first (8 Jun 2026 news); feeds ERA6 |
| GLORYS12 | Mercator / CMEMS | T/S/U/V/SSH/sea ice, 50 levels | 1/12° / daily | 1993– | **Yes** | ~100s TB | Copernicus Marine |
| UFS-Replay | NOAA | Coupled atm+ocean replay | 1° subsample used | 1994–2023 | Yes | — | NOAA |
| OISST v2.1 | NOAA | SST, SIC | 0.25° / daily | 1981– | No | small | NCEI |
| OSTIA | UK Met Office / CMEMS | SST, SIC | 0.05° / daily | 2006– | No | small | Copernicus Marine |
| Argo (core) | Argo/GDAC | T, S profiles 0-2000 m | ~3°×3° array, ~10-day cycle | 1999–; 3 M profiles by Jul 2024 | **Yes** | ~GBs–TBs | GDACs; "close to 4 000 active" [Argo status page]; OneArgo target 3 800 core [unverified split] |
| BGC-Argo | Argo | O₂, NO₃, pH, chl, bbp, irradiance | same | 2010s– | **Yes (BGC)** | small | Target 1 000 floats; current count not verified this session [unverified]; chl-a reprocessing Jun 2026 |
| Deep Argo | Argo | T/S to 4 000-6 000 m | — | pilot | Yes | — | Target 1 200 [AOML] |
| SOCAT | SOCAT | Surface fCO₂ | point / synthesis | 1957– | Surface | small | v2026 (16 Jun 2026): 44 M QC'd observations, 1957–2025 |
| GLODAP | GLODAP | Interior carbon/biogeochem bottle data | point | 1972– | **Yes (BGC)** | small | v2.2023 ~1.4 M samples [unverified] |
| RAPID 26.5°N | NOC/RSMAS | AMOC transport | mooring array / 12-hourly | 2004– | Yes | tiny | RAPID |
| OSNAP | Intl. | Subpolar overturning | array / monthly | 2014– | Yes | tiny | OSNAP |
| WOA23 | NOAA NCEI | Climatological T/S/O₂/nutrients | 1° & 0.25° / monthly clim. | 1955–2022 | **Yes** | small | NCEI |
| CMIP6 (Amon/Omon) | WCRP/ESGF | Full ESM output | ~1° / monthly | 1850–2100+ | Yes (Omon) | ~16 PB distinct (~28 PB with replicas, ESGF statistics) | ESGF, Pangeo cloud |
| CMIP7 | WCRP | DECK 9 experiments + AR7 Fast Track | — | — | Yes | — | Forcings published (Durack 2025); submission timelines per centre on CMIP7 site; REF evaluation live (GMD Aug 2026) |
| GFDL OM4/CM4 | GFDL | Ocean 0.25° | — | — | Yes | — | GFDL data portal |
| DestinE Climate DT | ECMWF/EuroHPC | Coupled 4.5-5 km atm, 1/12°-5 km ocean | hourly atm, daily ocean; HEALPix | 1990–2040 | **Yes** | ~100 GB per sim-day per model | DestinE Data Lake / Service Platform (registration) |
| ICON / nextGEMS | MPI-M/DKRZ | Coupled ~5 km | hourly–daily | multi-year | Yes | 100s TB–PB | DKRZ / nextGEMS |
| HRRR | NOAA | CONUS 3 km NWP | 3 km / hourly | 2014– | No | ~PB | AWS/GCS ODR |
| GFS | NOAA | Global NWP | ~13 km (0.25° out) / 3-6 h | ongoing | No | — | NOMADS/AWS |
| GOES-16/18/19 ABI, Himawari-8/9 AHI | NOAA / JMA | 16-band radiances | 0.5-2 km / 10 min (5 min CONUS) | 2017– / 2015– | No | ~PB | AWS ODR |
| IMERG (GPM) | NASA | Precipitation | 0.1° / 30 min | 2000– (V07 back to 1998) | No | ~10s TB | GES DISC |
| GRACE / GRACE-FO | NASA/GFZ | Mass anomalies (TWS, ocean bottom pressure) | ~300 km / monthly | 2002– | Indirect | small | PO.DAAC |
| SWOT | NASA/CNES | KaRIn wide-swath SSH (~2 km), rivers/lakes | 120 km swath / 21-day repeat (1-day fast-sampling phase 2023) | Dec 2022– | Surface (sub-mesoscale SSH) | 10s TB | PO.DAAC/AVISO |
| PACE | NASA | OCI hyperspectral ocean colour (UV–NIR), HARP2/SPEXone polarimetry | ~1 km / 1-2 day | Feb 2024– | Surface BGC | 10s TB/yr | OB.DAAC |
| NISAR | NASA/ISRO | L-band (+S-band) SAR | 12-day repeat | Launched 30 Jul 2025; L-band products public 2026 [Earthdata] | No | PB-class | ASF DAAC |
| Sentinel-3 A/B | ESA/EUMETSAT | OLCI colour, SLSTR SST, SRAL altimetry | 300 m–1 km / 1-2 day | 2016– | Surface | PB | Copernicus Data Space |
| Sentinel-6 MF | ESA/EUMETSAT/NASA | Reference altimetry | 10-day repeat | Nov 2020– | Surface | small | EUMETSAT |
| Copernicus Marine (CMEMS) | Mercator | Analyses/forecasts/reanalyses (GLO12, GLORYS, BGC) | 1/12°–1/4° | 1993– | **Yes** | PB | marine.copernicus.eu |

Immediate reading: the only *interior-ocean* sources are reanalyses (ORAS5/6, GLORYS12, UFS-Replay), Argo/GLODAP point data, and coupled model output (CMIP, DestinE, ICON). All current FMs train on the gridded members of this list; none ingest the point data directly.

---

## 6. Synthesis: who covers which sphere?

| Model | Atmosphere | Ocean surface | Ocean interior | Ocean biosphere (BGC) | Land biosphere | Joint representation? |
|---|---|---|---|---|---|---|
| ClimaX, Stormer, ArchesWeather, AtmoRep, FCN3 | ● | ○ (SST as input in some) | – | – | – | No |
| Aurora / Aurora 1.5 | ● | ● (waves fine-tune; SST input) | – | ○ (CAMS air-quality is atmospheric composition, not ocean BGC) | – | Single backbone, task-specific fine-tunes; not jointly trained |
| Prithvi WxC | ● | – | – | – | – | No |
| ESFM (2026) | ● | ○ (ERA5 sfc) | – | – | ○ (MODIS, stations) | Multi-source *atmosphere*; explicit missingness — closest to a multi-source design |
| AIFS v2 / AIFS-ocean (2026) | ● | ● (SST, SSS, SSH, currents, sea ice, waves) | – | – | ○ (snow, land) | **Yes — jointly trained atm + surface ocean** (research model; operational v2 has waves/snow, not ocean prognostics) |
| DLESyM-Ocean (2026) | ○ (3 forcing fields) | ● | ● to 200 m | – | – | Ocean-only, designed for coupling with DLESyM atmosphere |
| NOAA PSL emulator | – | ● | ● to 500 m | – | – | Ocean-only |
| GLONET / XiHe / WenHai | – | ● | ● (GLORYS levels) | – | – | Ocean-only |
| Skákala BGC emulators | – | – | ● (1-D) | ● (52 ERSEM vars) | – | 1-D physics+BGC, single site |
| cBottle / Field-Space AE | ● (km-scale generative) | ○ | – | – | – | Generative prior, atm |
| Copernicus-FM, OceanMAE, TerraMind, AlphaEarth | ○ (S5P trace gases) | ○ (imagery) | – | ○ (chl-a imagery) | ● | EO-image embeddings only |
| WorldTensor (dataset) | ● annual | ○ | – | ○ (chl-a) | ● | Substrate, no model yet |

● primary  ○ partial/input-only  – absent

**Reading the table:**
- The only *jointly trained* two-sphere systems in 2026 are ECMWF's AIFS surface-ocean experiments (atmosphere + ocean *surface*) and coupled-emulator pairs like DLESyM/DLESyM-Ocean (component models exchanging a handful of fields). Nothing pretrains a shared latent over atmosphere **and** ocean interior.
- Ocean BGC appears only as (a) 1-D emulators, (b) satellite chl-a imagery in EO FMs, (c) a single annual chl-a layer in WorldTensor. No model touches BGC-Argo, GLODAP or SOCAT.
- The DestinE Climate DT archive (coupled, km-scale, HEALPix, 1990-2040) plus ORAS6/ERA6 consistency plus ESFM-style missingness tokens are, together, the first time the *ingredients* for a coupled atmosphere + ocean-interior + BGC representation model all exist. The gap is a model that (i) tokenises depth like pressure levels, (ii) treats Argo/BGC-Argo profiles as native sparse tokens (Aardvark/GraphDOP-style encoders), and (iii) is pretrained with a mixed forecast + masked-reconstruction objective so the embedding is usable for reconstruction/DA as well as prediction. As of 1 Sep 2026 no arXiv entry found in this survey claims that combination.

---

## Sources

- ESFM: https://arxiv.org/abs/2605.00850 ; https://arxiv.org/html/2605.00850v1
- WorldTensor harmonised dataset: https://arxiv.org/abs/2607.03298
- Aurora Nature paper: https://www.nature.com/articles/s41586-025-09005-y ; arXiv https://arxiv.org/abs/2405.13063 ; GitHub https://github.com/microsoft/aurora
- Aurora 1.5 (Microsoft Research blog, 9 Jul 2026): https://www.microsoft.com/en-us/research/blog/aurora-1-5-extending-open-foundation-models-for-weather-and-earth-system-applications/
- Prithvi WxC: https://arxiv.org/abs/2409.13598 ; HF https://huggingface.co/Prithvi-WxC/prithvi.wxc.2300m.v1 ; GitHub https://github.com/NASA-IMPACT/Prithvi-WxC
- ORBIT: https://arxiv.org/abs/2404.14712 ; ORBIT-2 https://arxiv.org/abs/2505.04802 ; ORNL news https://www.ornl.gov/news/fine-tuning-forecasts-orbit-brings-long-range-weather-prediction-within-reach
- AtmoRep: https://arxiv.org/abs/2308.13280 ; https://www.atmorep.org/
- ClimaX: https://arxiv.org/abs/2301.10343
- Stormer: https://arxiv.org/abs/2312.03876 ; ArchesWeather: https://arxiv.org/abs/2405.14527 ; ArchesWeatherGen https://arxiv.org/abs/2412.12971
- WeatherGFM: https://arxiv.org/abs/2411.05420
- Copernicus-FM: https://arxiv.org/abs/2503.11849 ; https://github.com/zhu-xlab/Copernicus-FM
- OceanMAE: https://arxiv.org/abs/2604.08171
- Field-Space Autoencoder: https://arxiv.org/abs/2601.15102
- LaDCast: https://arxiv.org/abs/2506.09193 ; https://github.com/tonyzyl/ladcast
- AIFS surface ocean: https://arxiv.org/html/2604.25559
- IFS 50r1 / AIFS v2 live: https://www.ecmwf.int/en/about/media-centre/news/2026/ifs-cycle-50r1-aifsv2-live ; AIFS v2 newsletter: https://www.ecmwf.int/en/newsletter/187/news/implementation-aifs-v2
- DLESyM-Ocean: https://arxiv.org/html/2608.11545
- NOAA PSL ocean emulator (Mahalanobis loss): https://arxiv.org/html/2604.18727v1
- Marine BGC emulators: https://arxiv.org/abs/2606.27168
- HybridOM: https://arxiv.org/html/2602.00598
- Aardvark Weather: https://www.nature.com/articles/s41586-025-08897-0 ; https://github.com/annavaughan/aardvark-weather-public
- GraphDOP / AI-DOP: https://www.ecmwf.int/en/newsletter/186/earth-system-science/ai-dop-update-medium-range-forecast-scores ; https://www.ecmwf.int/en/newsletter/182/earth-system-science/update-ai-dop-skilful-weather-forecasts-produced-directly ; workshop slides https://events.ecmwf.int/event/428/contributions/4857/attachments/3002/5092/DA-WS_Alexe.pdf ; ECMWF 2026 events https://www.ecmwf.int/node/31053
- NVIDIA Earth-2 open model family (26 Jan 2026): https://www.hpcwire.com/aiwire/2026/01/26/nvidia-launches-earth-2-family-of-open-models-for-for-weather-and-climate-ai/ ; cBottle https://blogs.nvidia.com/blog/earth2-generative-ai-foundation-model-global-climate-kilometer-scale-resolution/ ; FourCastNet 3 https://arxiv.org/abs/2507.12144
- DestinE Phase 3: https://www.ecmwf.int/en/about/media-centre/news/2026/third-phase-destination-earth-confirmed ; https://destination-earth.eu/news/destination-earth-moves-into-phase-three/ ; Climate DT GMD paper https://gmd.copernicus.org/articles/19/2821/2026/ ; Extremes DT https://destine.ecmwf.int/weather-induced-extremes-digital-twin/
- nextGEMS: https://destine.ecmwf.int/news/pioneering-kilometre-scale-climate-simulations-the-nextgems-breakthroughs ; GSRM evaluation https://arxiv.org/html/2604.25447v1
- WeatherBench 2: https://github.com/google-research/weatherbench2 ; https://sites.research.google/gr/weatherbench/
- ChaosBench: https://arxiv.org/html/2402.00712v5
- ClimSim / ClimSim-Online: https://arxiv.org/abs/2306.08754
- OceanBench: https://www.mercator-ocean.eu/ai-oceanbench-launch/ ; https://proceedings.neurips.cc/paper_files/paper/2025/hash/0d1635dfa43efe7477f9b6dab3168fd8-Abstract-Datasets_and_Benchmarks_Track.html ; https://github.com/mercator-ocean/oceanbench ; GLONET operational https://www.mercator-ocean.eu/press-release/mercator-ocean-international-makes-ai-ocean-forecasting-operational-with-glonet-validated-by-oceanbench-at-neurips-2025/
- PMP-inspired DL-ESM evaluation: https://arxiv.org/html/2604.06567v1 ; ACE2 https://www.nature.com/articles/s41612-025-01090-0 ; ACE2/NeuralGCM variability GRL 2026 https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2025GL119877
- ORAS6: https://www.ecmwf.int/en/about/media-centre/news/2026/new-oras6-ocean-reanalysis
- Argo status: https://argo.ucsd.edu/about/status/ ; https://www.aoml.noaa.gov/argo/ ; BGC-Argo https://biogeochemical-argo.org/
- CMIP7: https://wcrp-cmip.org/cmip-phases/cmip7/ ; REF https://gmd.copernicus.org/articles/19/7415/2026/
- NISAR data availability: https://www.earthdata.nasa.gov/data/alerts-outages/nisar-l-band-data-now-publicly-available
- JEPA landscape (contrast): https://github.com/AbdelStark/awesome-jepa
- Survey (IJCAI'26) on DL/FMs for weather: https://github.com/jimengshi/dl-foundation-models-weather
