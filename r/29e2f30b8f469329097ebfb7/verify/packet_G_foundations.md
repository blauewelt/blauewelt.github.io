# Verification packet G_foundations: Sections G+H (foundation models, latent-space/km-scale, data, benchmarks, synthesis)



==================== SLIDE 38 ====================

--- SLIDE TEXT (as rendered) ---
G
Foundation models, data and benchmarks: what exists to build on
The 2026 novelty is heterogeneous sources and missingness handling, not scale; the ocean interior is still nobody’s pretraining input.
Representation models: pretraining objective, tokenisation, exposed latents, licence
The latent-space forecasting line and km-scale digital twins as the next training corpus
The data landscape with an "ocean interior?" column, and the benchmark ecosystem
Climate prediction landscape · 1 Sep 2026 · 38


--- SPEAKER NOTES ---
KEY POINT: Section G surveys the building blocks a new model can stand on: existing Earth-system foundation models, the data that is actually available, and the benchmarks that would judge it.
TERMS:
• Foundation model — A large model pre-trained once on broad data with a generic objective, then adapted to many specific tasks. The value is reuse: one expensive training, many cheap applications.
• Missingness handling — How a model copes with inputs that are absent — a satellite gap, an ocean depth with no float. Traditional networks need every input every time; 2026 models learn special tokens for ‘not observed’.
• Latent-space forecasting — Running the forecast on the model's compressed internal representation rather than on the raw grid — faster and a natural home for a shared embedding.
• Digital twin — A very high-resolution simulation of the Earth meant to be queried like a replica; the EU's Destination Earth programme is the largest.
• Benchmark — A fixed dataset plus scoring rules that let different models be compared fairly.
POINTS:
• Three parts: the representation models themselves (what they are trained to do, how they cut the data into tokens, what internal representation they expose); the latent-space and km-scale trends; and the data landscape and benchmark ecosystem — with the recurring finding that the ocean interior is nobody's training input.


==================== SLIDE 39 ====================

--- SLIDE TEXT (as rendered) ---
Earth-system representation models: forecasting is the pretext task, missingness is the 2026 frontier
Contrast rows (land EO) included because they are the models Earth 2 was benchmarked against on 31 Aug
| Model | Pretraining objective | Tokenisation / architecture | Corpus | Exposed latent | Downstream | Licence |
| --- | --- | --- | --- | --- | --- | --- |
| ClimaX (Microsoft, ICML 2023) | Next-step forecasting at random lead, MSE | ViT; per-variable patch tokens aggregated by cross-attention; 5.6°/1.4° | CMIP6 (5 ESMs) pretrain; ERA5 fine-tune | ViT tokens | Forecast, S2S, ClimateBench projection, downscaling | MIT |
| AtmoRep (2023) | Masked-token modelling with a statistical (ensemble) loss | Per-field "multiformer" coupled by cross-attention; space-time cubes | ERA5 model levels | Per-field tokens | Nowcasting, interpolation, downscaling, bias correction, counterfactuals | Open code |
| Aurora → Aurora 1.5 (Microsoft, Nature 2025 · Jul 2026) | Next-step forecasting (6 h) + rollout fine-tune; 1.3 B params | Perceiver compresses arbitrary variables/levels into 3 latent pressure levels; 3D Swin-U-Net; 0.25° → 0.1° | >1 M h: ERA5, MERRA-2, HRES, GFS, GEFS, CMIP6 | 3-level 3D latent used by fine-tunes; 1.5 injects ensemble noise into the latent | Weather 0.1°, CAMS AQ, HRES-WAM waves, TC tracks; 1.5: 26 vars, hourly, beats ENS on 88.9 % of targets | MIT code, HF weights |
| Prithvi WxC (IBM/NASA, 2024) | Masked reconstruction (50 %) + forecasting (0–24 h); 2.3 B | Encoder–decoder transformer, local/global attention; MERRA-2 grid | 160 MERRA-2 variables | Encoder tokens | Rollout, downscaling, gravity-wave flux, hurricanes | HF (CDLA-Permissive-2.0 on card) |
| ORBIT / ORBIT-2 (ORNL) | Forecasting / emulation, ViT to 113 B; ORBIT-2 10 B, 65 536 GPUs, downscaling | ViT patches | ~100 yr reanalysis + model data | ViT tokens | S2S to 30 d, downscaling to 0.9 km target | Code open |
| ESFM (ETH/CSCS/EPFL "swiss-ai", arXiv 2605.00850, Apr 2026) | Next-step forecasting with random masking of variables, levels, regions; learnable NaN tokens for missing patches | Per-variable tokens; six-bin multi-resolution patch embedding (≥1.5° … 0.05°) + station tokens; 3D Swin-U-Net with axial inter-variable attention; ~110 M | ERA5, CMIP6 (8 models), MODIS (sparse gridded), stations (ECMWF-11k, Weather-5K) | Backbone latents | 6-h weather, S2S, ensembles, multi-decadal climate, TCs, SSWs | CC BY-NC-SA 4.0 |
| WorldTensor (PoliMi/CMCC, 2026) — dataset | — | 0.25° global, annual 1900–2025; 757 units from ~100 sources incl. ERA5, CAMS, GRACE, MODIS chl-a | — | — | Pretraining substrate; no model yet | CC-BY-4.0, 46 GB |
| Copernicus-FM · TerraMind · AlphaEarth (land EO, contrast) | MIM + distillation · multimodal generative · embedding field | Hypernetwork patch embed for any sensor · 16-px tokens · STP encoder to 10 m | Sentinel-1/2/3/5P, Landsat, … | ViT tokens · explicit 64-D annual embeddings (AlphaEarth product) | Land use, mapping, S5P gases, S3 cloud/biomass | Open / Earth Engine |

Lineage
Convergence on (i) flexible encoders (Perceiver, per-variable tokens) so one backbone ingests heterogeneous variable sets; (ii) forecasting as pretext (ClimaX, Aurora, ESFM) with Prithvi WxC and AtmoRep as reconstruction-style exceptions; (iii) 2026 additions attack missingness and multi-source inputs. No contrastive/JEPA Earth-system model at global scale surfaced — an open niche.
Sources: arXiv 2301.10343, 2308.13280, 2405.13063 / Nature 2025, Microsoft Research blog 9 Jul 2026, 2409.13598, 2404.14712, 2505.04802, 2605.00850, 2607.03298, 2503.11849, 2504.11171, 2507.22291.
Climate prediction landscape · 1 Sep 2026 · 39
G · Foundations


--- SPEAKER NOTES ---
KEY POINT: Today's Earth-system foundation models almost all pre-train by forecasting the next step; the 2026 novelty is handling many data sources and missing inputs, not sheer size — and none of them touches the ocean interior.
TERMS:
• Pretraining objective / pretext task — The generic task a model is trained on before it is specialised. ‘Next-step forecasting’ = predict the state 6 hours ahead; ‘masked reconstruction’ = hide parts of the input and fill them in.
• Tokenisation — How the data is cut into the pieces the network processes — image patches, per-variable tokens, station points. It determines what the model can ingest.
• Exposed latent — Whether the model's internal representation is available for other tasks to use, or hidden inside a single-purpose pipeline.
• Corpus — The pile of training data.
• Per-variable tokens with cross-attention — Each physical variable (temperature, wind…) becomes its own token stream; attention layers let them exchange information. Lets a model accept any subset of variables.
• Statistical (ensemble) loss — Training against a distribution of outcomes rather than a single target, so the model learns uncertainty.
• Perceiver / 3 latent pressure levels — Aurora compresses any number of input variables and vertical levels into a fixed small set of internal levels.
• MERRA-2 — NASA's atmospheric reanalysis (160 variables), used to train Prithvi WxC.
• 113 B params / 65 536 GPUs — ORBIT's scale: 113 billion parameters trained on the Frontier supercomputer — a systems milestone more than a skill one.
• Learnable NaN tokens — ESFM's device: a special learned vector that stands in for ‘this patch was not observed’.
• Multi-resolution patch embedding — Accepting inputs at several grid spacings (1.5° down to 0.05°) in one model.
• Axial inter-variable attention — Attention applied along the variable axis, so different physical quantities can inform each other.
• Station tokens — Individual weather stations fed in as points, not gridded.
• CC BY-NC-SA — A licence allowing non-commercial reuse with attribution and share-alike.
• WorldTensor — A 2026 harmonised dataset (757 variables, 1900–2025) meant as pre-training material — no model yet.
• MIM + distillation — Masked image modelling plus learning from a teacher model.
• Hypernetwork patch embed — A small network that generates the input layer on the fly so any sensor's bands can be ingested.
• Embedding field (AlphaEarth) — A precomputed 64-number description of every 10 m land pixel per year — the land world's closest analogue to what Earth 2 wants for the ocean.
• Contrastive / JEPA — Self-supervised methods that learn by comparing or predicting representations rather than raw pixels; common in vision and robotics, absent at Earth-system scale.
POINTS:
• Lineage: flexible encoders so one backbone ingests heterogeneous inputs (Aurora, ESFM); forecasting as the pretext task; 2026 work attacking missingness and multi-source data.
• ESFM (ETH/CSCS/EPFL, April 2026) is the closest multi-source design — ERA5 + CMIP6 + MODIS + stations with NaN tokens — but it is atmosphere-only.
• The land models in the last row (AlphaEarth, TerraMind) are the ones Earth 2 was benchmarked against on 31 August; they publish explicit embeddings, which none of the atmosphere models do.


==================== SLIDE 40 ====================

--- SLIDE TEXT (as rendered) ---
Two trends that decide what the next representation model trains on: latent-space dynamics and km-scale twins
| System | Representation → forecaster | Why it matters |
| --- | --- | --- |
| LaDCast (2025) | Autoencoder over ERA5 fields → transformer diffusion in latent space, hourly init, GeoRoPE | Skill "close to IFS-ENS"; better rare-event / cyclone tracking; open code |
| Field-Space Autoencoder (Jan 2026) | Spherical compression + field-space attention; diffusion on latents; joint learning from coarse ensembles and sparse km-scale data | Positions latents as the bridge to km-scale emulation; zero-shot super-resolution |
| cBottle (NVIDIA, 2025) | Cascaded diffusion on HEALPix to ~5 km conditioned on SST/time; ~3 000× compression per sample | Infill, bias-correct, super-resolve — a generative prior, not a dynamical model |
| Aurora 1.5 ensembles | Perturbations injected in the latent conditioning pathway | The latent as the explicit stochastic interface |
| DYffusion · Stormer multi-Δt · ArchesWeatherGen · Koopman/LIM | Dynamics-informed / residual generative; learned linear latent dynamics | Precursors; data-driven Koopman for climate still mostly regional/idealised |

Destination Earth, Phase 3
NVIDIA Earth-2 · ECMWF pipeline
What km-scale changes
Confirmed 1 Feb 2026, runs Jun 2026 – Jun 2028 with an explicit "AI Earth-system model" goal. Climate DT (GMD Apr 2026, 135 authors): ICON 5 km all components; IFS-NEMO 4.5 km / 1/12° ocean; IFS-FESOM 4.5 km / ~5 km ocean; 1990–2014 historical, 2015–2040 SSP3-7.0 + storylines; ~100 GB per simulated day per model on HEALPix, hourly atmosphere, daily ocean. The first multi-decadal km-scale coupled archive — the natural pretraining corpus for a coupled atmosphere–ocean model.
Earth-2 open family (Jan 2026): Atlas (15 d, 70+ vars), StormScope (km-scale nowcast), HealDA (generative DA), CorrDiff, FourCastNet 3; cBottle on NGC. ECMWF: IFS 50r1 (May 2026) with NEMO4-SI³ and fully coupled atmosphere–ocean–ice DA; ORAS6 released Jun 2026 explicitly to train ML models and seed ERA6; nextGEMS/ICON multi-year storm-resolving runs continue.
Resolved convection and mesoscale eddies in the training data — removing the parameterisation imprint ERA5-trained models inherit.
Storage becomes the bottleneck (tens of TB/day) — exactly what latent compression and HEALPix-native architectures answer.
Coupled, eddy-resolving ocean (1/12° – 5 km) in a consistent multi-decadal archive, for the first time.
Latent diffusion decouples "what is a compact state" from "how does it evolve" — the seam where a multi-sphere embedding plugs in.
Sources: arXiv 2506.09193, 2601.15102, 2505.06474; Microsoft blog Jul 2026; ECMWF news 1 Feb & 12 May & 8 Jun 2026; GMD 19:2821 (2026); HPCwire 26 Jan 2026; DestinE/nextGEMS pages.
Climate prediction landscape · 1 Sep 2026 · 40
G · Foundations


--- SPEAKER NOTES ---
KEY POINT: Two trends decide what the next representation model will train on: forecasting in a learned latent space, and kilometre-scale coupled simulations that are about to produce the first eddy-resolving multi-decade archive.
TERMS:
• Autoencoder — A network that compresses data to a small latent and reconstructs it; the latent is the representation.
• Transformer diffusion in latent space — Run the generative forecast on the compressed representation rather than the full grid — much cheaper.
• GeoRoPE — A positional encoding adapted to the sphere.
• Field-space attention — Attention that operates on continuous fields rather than fixed grids, so resolution can change.
• Zero-shot super-resolution — Producing finer output than the training data without extra training.
• ~3 000× compression — cBottle stores a global 5 km atmospheric state in 1/3000 of the raw size.
• Latent conditioning pathway — Where Aurora 1.5 injects noise to make an ensemble — the latent used as the uncertainty interface.
• Koopman / LIM — Methods that find coordinates in which dynamics are linear; classical linear inverse models are the statistical ancestors.
• Destination Earth (DestinE) — The EU programme building digital twins of the Earth; Phase 3 runs mid-2026 to mid-2028 with an explicit AI Earth-system-model goal.
• Climate DT — DestinE's climate digital twin: ICON at 5 km, IFS-NEMO at 4.5 km / 1/12° ocean, IFS-FESOM at ~5 km, 1990–2040.
• HEALPix — An equal-area pixelisation of the sphere; the storage grid for these archives.
• Storylines — Scenario runs exploring specific ‘what if’ futures rather than a full ensemble.
• Atlas, StormScope, HealDA, CorrDiff — NVIDIA's open Earth-2 models: 15-day forecast, km-scale nowcast, generative data assimilation, diffusion downscaler.
• IFS 50r1, NEMO4-SI³ — ECMWF's May 2026 physics upgrade with a new ocean and sea-ice model and fully coupled data assimilation.
• ERA6 — The successor reanalysis to ERA5, in production 2026, initialised from the new ORAS6 ocean reanalysis.
• nextGEMS / ICON — European storm-resolving global simulations at ~5 km.
• Parameterisation imprint — Biases inherited from the simplified physics in coarse models; km-scale data resolves the processes instead.
POINTS:
• Latent diffusion separates ‘what is a compact state’ from ‘how does it evolve’ — exactly the seam where a multi-sphere embedding plugs in.
• Destination Earth's Climate DT is the first multi-decadal km-scale coupled archive: ~100 GB per simulated day per model. Storage becomes the bottleneck, which latent compression answers.
• ORAS6 was released explicitly ‘for training ML models’; the ecosystem is now producing data with ML consumers in mind.


==================== SLIDE 41 ====================

--- SLIDE TEXT (as rendered) ---
The data landscape: only reanalyses, Argo/GLODAP point data and coupled-model output reach the ocean interior
All current foundation models train on the gridded members of this list; none ingests the point data directly
| Dataset | Provider | Variables | Resolution / period | Interior? | Note |
| --- | --- | --- | --- | --- | --- |
| ERA5 → ERA6 | ECMWF/C3S | Full atmosphere, land, waves; 137 levels | 0.25° / hourly; 1940– | no | ERA6 in production 2026, initialised from ORAS6 |
| MERRA-2 · JRA-3Q | NASA · JMA | Atmosphere (+ aerosols) | 0.5°×0.625° / hourly; ~40 km / 6 h | no | Prithvi WxC corpus · 1947– |
| ORAS5 → ORAS6 | ECMWF | Ocean T/S/currents/SSH, sea ice, 75 levels | 0.25° / monthly–daily; 1958– · 1993– (1950– by Aug 2026) | yes | ORAS6: ensemble, direct SST DA, "for training ML models" |
| GLORYS12 | Mercator / CMEMS | T/S/U/V/SSH/ice, 50 levels | 1/12° / daily; 1993– | yes | The ocean "ERA5": GLONET, XiHe, WenHai, OceanBench |
| UFS-Replay · OM4/CM4 · E3SMv3 | NOAA · GFDL · DOE | Coupled reanalysis / model output | 1° (used); 1994–2023 · ¼° native | yes | DLESyM-Ocean · Samudra · SamudrACE |
| Argo core · Deep · BGC | Argo GDACs | T, S to 2 000 m (Deep: 4–6 km); O₂, NO₃, pH, chl, bbp, Ed | ~3°×3°, 10-day; 1999–; 3 M profiles by Jul 2024 | yes | 4 152 floats total, 556 BGC active (Jun 2025; 56 % of the 1 000 target), Deep 219/1 200 |
| SOCAT v2026 · GLODAPv2.2023 | SOCAT · GLODAP | Surface fCO₂ · interior carbonate/nutrient bottle data | >50 M obs 1957–2025 · 1 108 cruises, >1.4 M samples 1972–2021 | surface · yes | Coverage back at mid-2000s levels |
| RAPID · OSNAP · MOVE · SAMBA | NOC/RSMAS · intl. · GEOMAR · AOML | Overturning transports | mooring arrays; 2004– · 2014– · 2000– · 2009– | yes | Tiny but the only direct AMOC truth |
| OISST · OSTIA · OSI-SAF | NOAA · UKMO · EUMETSAT | SST, sea-ice concentration | 0.25° / 0.05° daily; 1981– / 2006– | surface | Verification standards |
| SWOT · Sentinel-3/-6 · PACE · NISAR | NASA/CNES · ESA/EUMETSAT · NASA · NASA/ISRO | Wide-swath SSH (~2 km) · colour/SST/altimetry · hyperspectral colour (>200 bands) · L-band SAR | 21-day · 1–2 day · 1–2 day (Feb 2024–) · 12-day (Jul 2025–) | surface | New regimes no pretrained backbone exploits jointly |
| OC-CCI v6 · GlobColour | ESA · Copernicus | Merged chl, Rrs, IOPs | 4 km / daily; Sep 1997 – Dec 2024 | surface | Granite-Ocean pretrained on Sentinel-3 OLCI |
| CMIP6 (Amon/Omon) → CMIP7 | WCRP / ESGF | Full ESM output incl. fgco2, dissic, msftmz, intpp, o2, ph | ~1° / monthly; 1850–2100+; ~20+ PB | yes | CMIP7 forcings published; Fast Track output 2026–27 |
| DestinE Climate DT · ICON/nextGEMS | ECMWF/EuroHPC · MPI-M/DKRZ | Coupled km-scale | 4.5–5 km atm, 1/12°–5 km ocean; hourly/daily; 1990–2040 | yes | HEALPix; ~100 GB per simulated day per model |
Sources: ECMWF (ORAS6, ERA6); Copernicus Marine; Argo status / OneArgo (Front. Mar. Sci. 2025); SOCAT v2026; ESSD 16:2047; RAPID/OSNAP data pages; GMD 19:2821; NASA Earthdata (NISAR, PACE); WCRP CMIP7.
Climate prediction landscape · 1 Sep 2026 · 41
G · Data


--- SPEAKER NOTES ---
KEY POINT: Only three kinds of data reach the ocean interior — ocean reanalyses, Argo and ship point measurements, and coupled-model output — and every current foundation model trains only on the gridded members of this list, never on the point data.
TERMS:
• Reanalysis — A best reconstruction of the past made by blending observations into a physics model; gridded, complete, but inheriting the model's biases.
• ERA5 / ERA6, MERRA-2, JRA-3Q — Atmospheric reanalyses from Europe, NASA and Japan.
• ORAS5 / ORAS6, GLORYS12 — Ocean reanalyses (ECMWF and Mercator) — the main gridded sources of interior temperature, salinity and currents.
• UFS-Replay, OM4/CM4, E3SMv3 — US coupled reanalysis and model outputs used to train specific emulators.
• Argo core / Deep / BGC — Floats profiling to 2 000 m (core), to 4–6 km (Deep), and with biogeochemical sensors (BGC). ~4 150 floats in total; 556 BGC; 219 Deep against a target of 1 200.
• SOCAT, GLODAP — Surface CO₂ and interior chemistry databases (see slide 28).
• RAPID, OSNAP, MOVE, SAMBA — The overturning mooring arrays (slide 31).
• OISST, OSTIA, OSI-SAF — Sea-surface temperature and sea-ice products used as verification standards.
• SWOT, Sentinel-3/-6, PACE, NISAR — New satellites: wide-swath sea level, colour/SST/altimetry, hyperspectral ocean colour (2024), L-band radar (2025).
• OC-CCI, GlobColour — Merged multi-satellite ocean-colour records.
• Amon / Omon — CMIP output tables: monthly atmosphere and monthly ocean variables (e.g. fgco2 = air–sea CO₂ flux, msftmz = overturning streamfunction, intpp = primary production).
• PB (petabyte) — A million gigabytes; CMIP6 is ~20+ PB.
POINTS:
• The ‘Interior?’ column is the point of the slide: yes only for the reanalyses, the point data, the arrays and model output.
• Point data are small in bytes but unique in content — Argo is the only observation of the interior at scale — and no model ingests them directly.
• SWOT, PACE and BGC-Argo together form a new data regime that no pre-trained backbone exploits jointly.


==================== SLIDE 42 ====================

--- SLIDE TEXT (as rendered) ---
Benchmarks across spheres: nothing spans medium range → S2S → seasonal with coupled ocean, ice and BGC targets
| Benchmark | Scope | Truth / baselines | Metrics | Status |
| --- | --- | --- | --- | --- |
| WeatherBench 2 (2024) | Atmosphere, medium range | ERA5 2020; IFS HRES/ENS | RMSE, ACC, CRPS, spread/skill, spectra, SEEPS | Standard |
| ChaosBench (2024) | Atmosphere + ORAS5 + LRA5, S2S to 44 d | ERA5; UKMO/NCEP/CMA/ECMWF S2S | + SpecDiv, SpecRes | Standard for S2S |
| AI Weather Quest (2025–) | Weeks 3–6 terciles | IFS extended range | RPSS | Live competition |
| OceanBench (Mercator, NeurIPS 2025) | Ocean 1–10 d, 21 levels | GLORYS12, operational analysis, CLASS-4 obs | RMSE + physical process diagnostics | First operational-grade ocean ML benchmark |
| OceanForecastBench (NUDT, 2025) | Ocean 1–10 d, 23 levels | ~1e8 observations (EN4, drifters, L3 SLA) | RMSE, ACC vs obs | Showed currents unreliable in all models |
| IceBench-S2S (2026) | Daily Arctic SIC, 180 d | OSI-SAF / reanalysis | IIEE, RMSE | New |
| ClimateBench (2022) · ClimateSet (2023) | Emissions → climate response | NorESM2 · 36 CMIP6 models | Spatial / global RMSE | Small; used by ClimaX |
| ClimSim / ClimSim-Online (2023–24) | Sub-grid physics emulation | E3SM-MMF, 5.7 B pairs | MAE/R² offline; online stability via coupling | Online test is the key extension |
| PMP-inspired DL-ESM framework (2026) | Climate emulators vs CMIP6 | PCMDI metrics | Climatology bias, modes, MJO, monsoon | First standard climate-emulator scorecard |
| Carbon / AMOC / BGC testbeds | Large-ensemble subsampling testbeds (Gloege 2021; Heimdal 2024); DCPP hindcasts; held-out floats/cruises | Model truth; RAPID/OSNAP; BGC-Argo, GLODAP | Reconstruction error vs sampling; ACC by lead | Ad hoc — no shared leaderboard |

Metrics that should appear on any Earth 2 read-out
Evaluation gap
Deterministic RMSE/ACC by lead against persistence, damped persistence and climatology; CRPS + spread/skill; power spectra; OHC drift per century; AMOC index, Niño spectra and water-mass census on long rolls; observation-based CLASS-4 scoring; held-out floats/cruises for BGC.
No public benchmark has an ocean-state task for representation models, none spans the coupled system across timescales, and independent evaluation of vendor claims is absent. Whatever Earth 2 releases would define the protocol as much as the model.
Sources: arXiv 2308.15560, 2402.00712; ECMWF AI Weather Quest; NeurIPS 2025 D&B (OceanBench); arXiv 2511.18732, 2602.02567; JAMES 2022 (ClimateBench); arXiv 2306.08754; arXiv 2604.06567; GBC 2021 (Gloege); BG 2024 (Heimdal).
Climate prediction landscape · 1 Sep 2026 · 42
G · Benchmarks


--- SPEAKER NOTES ---
KEY POINT: Benchmarks exist for medium-range weather, for weeks 3–6, and now for ten-day ocean forecasts — but nothing spans the coupled system across time scales, and nothing tests a representation model on an ocean-state task.
TERMS:
• WeatherBench 2, ChaosBench — The standard medium-range and sub-seasonal atmospheric benchmarks.
• AI Weather Quest — ECMWF/WMO's live weeks-3–6 competition.
• OceanBench, OceanForecastBench — The two 2025 ocean-forecast benchmarks; the second scores against ~100 million observations.
• IceBench-S2S — A 2026 benchmark for 180-day daily Arctic sea-ice forecasts.
• ClimateBench, ClimateSet — Benchmarks for emulating climate-model response to emissions.
• ClimSim / ClimSim-Online — A benchmark for learning sub-grid physics, with an ‘online’ mode that tests stability when the learned part runs inside the full model.
• PMP-inspired DL-ESM framework — A 2026 scorecard applying the standard climate-model metrics (PCMDI) to ML emulators.
• Large-ensemble subsampling testbeds — Take a climate model's full carbon field, sample it where real ships went, and check whether the reconstruction recovers the truth.
• IIEE — Ice-edge error metric.
• Persistence / damped persistence / climatology — The three ‘null’ forecasts any skill must beat: today's state carries forward; today's anomaly decays toward normal; the long-term average.
• Spread/skill, rank histogram — Ensemble-calibration checks (slide 12).
• Water-mass census — Accounting of how much water of each temperature-salinity class the ocean holds — a classic diagnostic of a long ocean run.
• CLASS-4 scoring — Verification against independent observations (slide 14).
POINTS:
• The metrics any Earth 2 read-out should carry: deterministic scores by lead against three nulls; probabilistic scores; spectra; ocean-heat drift per century; AMOC index and ENSO spectrum on long runs; observation-based scoring; held-out floats for biology.
• Evaluation gap: no benchmark has an ocean-state task for representation models and none spans the coupled system — whatever Earth 2 releases will define the protocol as much as the model.


==================== SLIDE 43 ====================

--- SLIDE TEXT (as rendered) ---
H
Synthesis for Earth 2
Mapping the six questions onto what exists, what is missing, and what a coupled ocean-interior representation model would change.
Who covers which sphere — and that nobody pretrains a shared latent over atmosphere and ocean interior
Question-by-question gap map
Design implications and an honest list of what has not been done
Climate prediction landscape · 1 Sep 2026 · 43


--- SPEAKER NOTES ---
KEY POINT: Section H turns the survey into a plan: who covers which part of the Earth system today, what is missing for each of the six questions, and what that implies for how the Earth 2 model should be built.
TERMS:
• Sphere — One of the interacting parts of the Earth system: atmosphere, ocean surface, ocean interior, ocean biology, land biology.
• Shared latent — A single internal representation carrying more than one sphere, so the model can relate them.
• Gap map — For each question: the best current method, what it cannot do, and what the new model would add.
POINTS:
• Three parts: the sphere-coverage matrix; the question-by-question gap map; and design implications plus an honest list of things nobody has done.


==================== SLIDE 44 ====================

--- SLIDE TEXT (as rendered) ---
Who represents which sphere? Nothing pretrains a shared latent over atmosphere and ocean interior
● primary · ○ partial / input-only · – absent
| Model | Atmosphere | Ocean surface | Ocean interior | Ocean BGC | Land biosphere | Joint representation? |
| --- | --- | --- | --- | --- | --- | --- |
| ClimaX, Stormer, ArchesWeather, AtmoRep, FCN3, GraphCast/GenCast/FGN | ● | ○ | – | – | – | No |
| Aurora / Aurora 1.5 | ● | ● | – | ○ | – | Single backbone, task-specific fine-tunes; not jointly trained |
| Prithvi WxC · ORBIT | ● | – | – | – | – | No |
| ESFM (2026) | ● | ○ | – | – | ○ | Multi-source atmosphere with explicit missingness — closest multi-source design |
| AIFS v2 / AIFS surface ocean (2026) | ● | ● | – | – | ○ | Yes — jointly trained atmosphere + ocean surface (research model) |
| DLESyM-Ocean · NOAA PSL emulator | ○ | ● | ● to 200 / 500 m | – | – | Ocean-only, built for component coupling |
| GLONET · XiHe · WenHai · FuXi-Ocean | – | ● | ● to 640–1 500 m | – | – | Ocean-only forecasters |
| Samudra · SamudrACE | ○ | ● | ● full depth | – | – | Emulator of one simulator (OM4/CM4, E3SMv3) |
| Skákala / Smith BGC emulators | – | – | ● 1-D / regional | ● | – | Regional physics + BGC, single sites |
| Granite-Geospatial-Ocean · OceanSAR · OceanMAE | – | ○ | – | ○ | – | Surface EO embeddings; Granite fine-tuned on 188 chl / 103 PP points |
| Copernicus-FM · TerraMind · AlphaEarth · TESSERA | ○ | ○ | – | ○ | ● | Land EO image embeddings |
| cBottle · Field-Space AE · WorldTensor | ● | ○ | – | ○ | ● | Generative priors / substrate |
| Earth 2 (target) | ○ as forcing | ● | ● incl. Argo T/S at depth | ● stage 2 | ○ stage 4 | The only design with the interior; sequencing: interior → colour/BGC → atmosphere as forcing → land |
Sources: note 07 §6; geofm-stencil-survey-2026-08-31 (Earth 2 four-sphere sequencing). Ocean BGC appears only as 1-D emulators, satellite chl imagery in EO FMs and one annual chl layer in WorldTensor; no model touches BGC-Argo, GLODAP or SOCAT.
Climate prediction landscape · 1 Sep 2026 · 44
H · Synthesis


--- SPEAKER NOTES ---
KEY POINT: Laid out sphere by sphere, every existing model is either atmosphere-only, ocean-only, or a fine-tuned surface model; nothing pre-trains one representation over the atmosphere and the ocean interior together.
TERMS:
• ● primary / ○ partial / – absent — Whether the sphere is a core prognostic part of the model, merely an input, or not present.
• Jointly trained — Both spheres learned together in one network, as opposed to separate models bolted together afterwards.
• Component coupling — Separate atmosphere and ocean models exchanging a few fields (DLESyM style).
• EO (Earth observation) embeddings — Representations learned from satellite imagery of the land or sea surface.
• Generative prior — A model that can produce plausible states (cBottle) but does not carry an explicit reusable embedding.
• Stage 2 / stage 4 — Earth 2's planned sequencing: ocean interior first, then colour/biogeochemistry, then atmosphere as forcing, then land.
POINTS:
• Only two rows have any joint training across spheres: ECMWF's AIFS surface-ocean experiments (atmosphere + ocean surface) and the DLESyM component pair.
• Ocean biology appears only as 1-D emulators, satellite imagery in land-style models, and a single chlorophyll layer in WorldTensor. No model touches BGC-Argo, GLODAP or SOCAT.
• The Earth 2 row is the only design with the interior as a primary sphere — and the sequencing (interior → colour/BGC → atmosphere as forcing → land) follows from where the gaps are.


==================== SLIDE 45 ====================

--- SLIDE TEXT (as rendered) ---
Question-by-question gap map: state of the art, what is missing, what Earth 2 would add
| Question | State of the art (Sep 2026) | What is missing | What Earth 2 would add |
| --- | --- | --- | --- |
| Q1 Coupled weather (atm + ocean + ice) | AIFS v2 operational (waves, snow); AIFS surface ocean +1 d; GLONET/WenHai beat GLO12 at day 10; SamudrACE stable for centuries | Interior currents unreliable (ACC < 0.6); no shared latent atm + interior; conservation-type biases when channels are just added | A latent that carries the interior state and exposes it to atmospheric, ice and BGC heads; multi-rate tokens by sphere (dependency cones) |
| Q2 Warming trajectories | CMIP7 Fast Track running; FaIR/MAGICC carry assessed ECS; WMO decadal update; IGCC 1.37 °C, 0.27 °C/decade | No ML model produces the headline number; emulators cannot do CO₂; pattern effect and EEI acceleration under-modelled | Predict OHC/EEI from the interior and derive surface warming via a learned heat-uptake operator; forced-vs-internal fingerprints trained across ensembles |
| Q3 Ocean carbon uptake | All GCB products are ML fits to SOCAT (3.2 ± 0.4 GtC/yr); 2–6 yr initialized skill; Terhaar constraint to 2100 | GOBM–product gap 0.59 GtC/yr; SOCAT coverage at mid-2000s level; no interior closure; no ML projection | Bias-aware pCO₂ reconstruction from a physics + colour + BGC latent; DIC/TA at depth; regional decadal prediction; mCDR MRV |
| Q4 AMOC | RAPID 17.0 Sv, marginal trend; F\_ovS indicator; DCPP subpolar-OHC skill; graph-NN Argo reconstruction R² ≈ 0.8 | Decline vs hiatus unresolved; tipping statistics unreliable; no validated ML AMOC emulator; sim-to-real gap | Array-independent transport at any latitude from Argo + altimetry; physically grounded EWS; cross-model-invariant embedding fine-tuned on observations |
| Q5 Ocean biosphere | Chl skill 1 season – 24 mo via subsurface memory; MHW skill 2–12 mo; Granite-Ocean few-shot retrieval; regional BGC emulators | ML chl forecasting is surface-only; DA assimilates surface chl only; no 3-D global BGC emulator; NPP sign unknown | Transfer physical predictability to biology through the MLD–light–nutrient coupling; BGC-Argo as few-shot anchor; held-out-float validation |
| Q6 Representation models | Aurora, ESFM, Prithvi WxC; missingness tokens; DestinE km-scale archive; ORAS6/ERA6 | No model ingests Argo/BGC-Argo/GLODAP/SOCAT; no ocean-state benchmark; no obs-only ocean-interior embedding | Depth tokenised like pressure levels; profiles as native sparse tokens; mixed forecast + masked objective; a released ocean-interior embedding product |
Each cell is a compression of the corresponding section; sources there.
Climate prediction landscape · 1 Sep 2026 · 45
H · Synthesis


--- SPEAKER NOTES ---
KEY POINT: For every one of the six questions the pattern repeats: the state of the art stops at the ocean surface or at one simulator, and what is missing is a reusable description of the ocean interior that can be read out for weather, heat, carbon, the AMOC and biology alike.
TERMS:
• Multi-rate tokens / dependency cones — Earth 2's design idea: each physical channel gets an input window sized to how fast it moves — winds need wide area and short history, currents narrow area and long history.
• Learned heat-uptake operator — A learned function from surface forcing to interior heat storage (slide 24).
• Forced-vs-internal fingerprints — Patterns that separate human-caused change from natural swings, learned across many model runs.
• Bias-aware reconstruction — Gap-filling that knows where and how the data are sampled, so it does not inflate trends where ships never went.
• Array-independent transport — An AMOC estimate that does not depend on one mooring line.
• Cross-model-invariant embedding — A representation that means the same thing regardless of which simulator produced the training data.
• MLD–light–nutrient coupling — The mechanism by which mixed-layer depth controls light and nutrient supply, and hence plankton growth.
• Few-shot anchor — A small set of high-quality measurements (BGC-Argo floats) used to fine-tune a pre-trained model.
• Depth tokenised like pressure levels — Treat ocean depth the way atmospheric models treat altitude — as a first-class axis of the representation.
• Native sparse tokens — Feeding individual float profiles into the model as points, not first gridding them.
• Mixed forecast + masked objective — Pre-train both by predicting the future and by filling in hidden parts, so the embedding serves prediction and reconstruction.
POINTS:
• Q1–Q2: the interior state and a learned heat-uptake operator would connect the best-constrained quantity (ocean heat) to surface weather and warming.
• Q3–Q4: bias-aware carbon reconstruction and array-independent AMOC estimates are read-outs of the same latent.
• Q5–Q6: transferring physical predictability to biology through the interior, and releasing an actual ocean-interior embedding product, which does not exist today.


==================== SLIDE 46 ====================

--- SLIDE TEXT (as rendered) ---
Design implications for the Earth 2 representation model
What the landscape says a coupled ocean-interior + atmosphere + BGC embedding must get right

1 · Multi-rate, multi-scale tokens
2 · Depth as a first-class axis
3 · Objectives for slow, low-variance modes
Atmosphere at 6 h / 100 km, mixed layer at days, thermocline at months, abyss at decades. No current model learns a shared latent across these rates; SamudrACE/DLESyM hard-code asynchronous steps. Per-sphere (v, τ) dependency cones with L-shaped unions for coupled channels is the Earth 2 formalism for this.
Tokenise depth like pressure levels (ESFM/Aurora do it for the atmosphere); make Argo, Deep Argo, BGC-Argo and hydrography native sparse tokens with masked-vs-never-measured semantics (Aardvark/GraphDOP/ESFM precedents).
Variance-weighted patch losses (Samudra 2) are a band-aid; AMOC and deep water masses are tiny in variance and dominant in memory. Mixed forecast + masked-reconstruction pretext so the latent serves DA and prediction.

4 · Conservation-aware latents
5 · Train across simulators and obs
6 · Verification ladder before claims
Heat, salt, mass as linear functionals of the state (ACE2 pinning, HybridOM core); otherwise transient responses go unphysical (ACE2-SOM) and SSH drifts (AIFS-ocean).
ORCA-DL (20 CMIP6 models) is the only multi-model ocean trainer; DestinE Climate DT, ORAS6/ERA6, OM4/CM4 and GLORYS12 plus obs-only routes (AIFS-DOP template) break the one-simulator ceiling and the sim-to-real gap that both AMOC camps argue about.
Nulls (persistence, damped persistence, LIM, nearest analogue), terminal holdout, lead-decay as falsifier; then DCPP subpolar-OHC and sea-level hindcasts, OceanBench CLASS-4, held-out floats/cruises. Independent in-situ tests reverse DL rankings (Mehdipour 2026).
Cross-references: geofm-stencil-survey-2026-08-31 (cones, four-sphere sequencing, pixel-year arm); ml/plans/PROTOCOL_RESET.md and REBOOT_PLAN.md (null ladder, terminal holdout).
Climate prediction landscape · 1 Sep 2026 · 46
H · Synthesis


--- SPEAKER NOTES ---
KEY POINT: Six design rules follow from the survey: represent multiple time scales, treat depth as a first-class axis, value slow low-variance modes, build conservation in, train across simulators and observations, and verify against strong null forecasts before claiming anything.
TERMS:
• Multi-rate, multi-scale tokens — Different parts of the representation evolve at different speeds: hours for the atmosphere, days for the mixed layer, months for the thermocline, decades for the abyss.
• Thermocline / abyss — The layer of rapid temperature change below the mixed layer (~100–1 000 m); the deep ocean below.
• (v, τ) dependency cones — Earth 2's formalism: for each channel, the area (set by propagation speed v) and history (span τ) that influence one pixel.
• Masked-vs-never-measured semantics — Distinguishing ‘this was hidden for training’ from ‘this depth/place has never been observed’ — both are gaps but they mean different things.
• Variance-weighted patch losses — Training penalties scaled so quiet regions are not ignored — a patch (slide 17), not a principle.
• Low-variance, long-memory modes — Signals that barely move year to year but carry the system's memory — the AMOC, deep water masses.
• Conservation-aware latents — Making heat, salt and mass simple functions of the representation so they can be constrained.
• Sim-to-real gap — Models trained on simulation not transferring to reality — the objection both AMOC camps raise against each other.
• Null ladder (persistence, damped persistence, LIM, nearest analogue) — The sequence of trivial-to-simple forecasts a new method must beat, in order.
• Terminal holdout — Testing on the final years of the record only, never on years interleaved with training — the honest test for trend-carrying variables.
• Lead-decay as falsifier — Real skill decays with forecast lead; skill that does not decay is a sign of memorisation.
• DCPP hindcasts, OceanBench CLASS-4, held-out floats — The external yardsticks: decadal-prediction archives, observation-based ocean scoring, biology validated on floats and cruises not used in training.
POINTS:
• Rules 1–2 are about representation (time scales and depth); rule 3 about the objective; rule 4 about physics; rule 5 about data; rule 6 about evidence.
• Rule 6 is highlighted because it is where this programme has already been burned: the nulls and the terminal holdout come from Earth 2's own protocol reset.
• Cross-references: the stencil survey of 31 August (cones, four-sphere sequencing) and the ml/plans documents (null ladder, terminal holdout).


==================== SLIDE 47 ====================

--- SLIDE TEXT (as rendered) ---
An honest list: what nobody has done as of 1 September 2026
Absence claims from the seven research notes — each checked by search; treat as "not found", not "proven absent"

No ML projection of the 2100 ocean carbon sink by scenario
No ML AMOC emulator with validated strength or variability; no observational validation of ML tipping classifiers

D

E

No pretrained latent shared across atmosphere and ocean interior; joint training stops at the ocean surface (AIFS)
No observation-only ocean-interior embedding (AIFS-DOP exists for the atmosphere only)

G

A/B

No 3-D global neural BGC emulator; the NEMO-coupled PISCES emulator was withdrawn in Aug 2026
No pure-ML S2S system with broad, significant gains over IFS ENS at weeks 3–6; the operational winners post-process IFS

F

A

No coupled ML emulator with a credible ocean-interior response to a future scenario; ACE2-SOM breaks under transient CO₂
No ML or foundation model behind any headline global-warming projection (IPCC, WMO, UNEP, CAT)

B

C

No public benchmark with an ocean-state task for representation models; no coupled multi-timescale benchmark
No model ingesting Argo, BGC-Argo, GLODAP or SOCAT profiles directly as pretraining input

G

G

No contrastive / JEPA Earth-system model at global scale
No precomputed ocean-interior embedding product (land has AlphaEarth, TESSERA)

G

G
Letters = section where the search was made. Several are precisely the objects Earth 2 is set up to produce.
Climate prediction landscape · 1 Sep 2026 · 47
H · Synthesis


--- SPEAKER NOTES ---
KEY POINT: Twelve things nobody has done as of 1 September 2026 — each checked by search — and several of them are precisely the objects the Earth 2 programme is set up to produce.
TERMS:
• Absence claim — A statement that something was not found; it means ‘not found by searching’, not ‘proven not to exist’.
• ML projection of the 2100 sink — A machine-learning model that outputs the ocean carbon sink under a future scenario — none exists.
• Validated AMOC emulator — An ML model whose AMOC strength and variability have been checked against observations or a reference model — none exists.
• Observation-only ocean-interior embedding — A representation learned from Argo and other raw interior observations without a reanalysis in between — done for the atmosphere (AIFS-DOP), not the ocean.
• 3-D global neural BGC emulator — A learned global model of ocean biogeochemistry in three dimensions; the one announced was withdrawn.
• Precomputed embedding product — A downloadable dataset of embeddings for every location and time — exists for land (AlphaEarth, TESSERA), not for the ocean.
POINTS:
• The letters give the section where each search was made.
• Half the list is about the ocean interior in one form or another — the shared latent, the observation-only embedding, the benchmark, the embedding product.
• The list is also a research agenda: each item is a paper that could be written.