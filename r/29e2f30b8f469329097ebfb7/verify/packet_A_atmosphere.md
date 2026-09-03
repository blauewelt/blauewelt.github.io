# Verification packet A_atmosphere: Framing + Section A (atmosphere: medium range, S2S, observation-native, benchmarks)



==================== SLIDE 2 ====================

--- SLIDE TEXT (as rendered) ---
The questions this deck answers, and how each slide is built
Six prediction questions, one recurring row format, one running theme: where would a coupled ocean-interior representation model change the answer?

Can we predict everything — atmosphere, ocean currents, T/S, sea ice — as one system?
Every system row records

Q1
Sections A, B
Developer · first preprint → latest version
Architecture (GNN / ViT / SFNO / diffusion / hybrid), grid, step, parameters
Training data (reanalysis / simulator / observations, years, levels)
Prognostic variables — and whether the ocean interior is included
Horizon and headline skill vs the physics baseline
Probabilistic? · open weights & licence · operational?
How much will mean air and ocean temperature rise, and what approaches produce that number?

Q2
Section C
How much carbon will the ocean keep absorbing?

Q3
Section D
How will the AMOC develop — decline, hiatus, tipping?

Q4
Section E
Can we predict the ocean biosphere (chl, NPP, O₂, pH, MHWs, fish)?

Q5
Section F
What representation models, data and benchmarks exist to build on?

Q6
Sections G, H

Amber = Earth 2 angle
Honesty rule
Boxes in amber flag where a learned ocean-interior + atmosphere + BGC representation would change the state of the art, or where nobody has tried.
Numbers are quoted from primary sources fetched 1 Sep 2026 (arXiv, Nature/Science/AGU/EGU journals, ECMWF/NOAA/WMO/Copernicus, model cards). Claims that could not be verified at source are hedged in the text or left out; vendor claims (e.g. WindBorne) are labelled as such.
Climate prediction landscape · 1 Sep 2026 · 2
Framing


--- SPEAKER NOTES ---
KEY POINT: Six concrete questions organise the deck; every system is described with the same six facts so they can be compared.
TERMS:
• Architecture (GNN / ViT / SFNO / diffusion / hybrid) — The internal design of a neural network. GNN = graph neural network (works on points connected by edges, good for the sphere). ViT = vision transformer (treats the globe as image patches). SFNO = spherical Fourier neural operator (works in frequency space on the sphere). Diffusion = a generative model that produces samples by removing noise step by step. Hybrid = a classical physics simulator with learned parts inside.
• Training data: reanalysis / simulator / observations — Three sources a model can learn from. Reanalysis = a best reconstruction of past weather made by blending observations with a physics model (ERA5 is the famous one). Simulator output = data produced by running a physics model (e.g. a climate model). Observations = raw measurements from satellites, buoys, floats.
• Prognostic variables — The quantities a model actually predicts forward in time (as opposed to inputs it merely reads). If the ocean interior is not prognostic, the model cannot tell you what happens below the surface.
• Ocean interior — Everything below the sea surface — temperature, salinity and currents at depth. Much harder to observe than the surface and where most heat and carbon storage happens.
• Horizon / lead time — How far ahead a forecast reaches (10 days, 6 weeks, 10 years).
• Probabilistic — A forecast that gives a range of possible outcomes with probabilities rather than a single answer.
• Open weights — The trained model parameters are published so anyone can run the model.
POINTS:
• Q1 is about the whole coupled system (air, sea, ice); Q2–Q5 are the four slow-system questions; Q6 is about the building blocks.
• The honesty rule: numbers come from primary sources fetched that day; anything unverifiable was hedged or dropped, and company claims are labelled as such.


==================== SLIDE 3 ====================

--- SLIDE TEXT (as rendered) ---
One-page map: who leads each (sphere × horizon) cell in September 2026
Cell text = dominant method today; colour = physics-based (grey), ML at parity or better (teal), nothing credible yet (amber)
| Sphere | Days – 2 weeks | Weeks 3–6 · seasonal | Interannual – decadal | Multi-decadal – 2100 |
| --- | --- | --- | --- | --- |
| Atmosphere | ML operational: AIFS v2 (ECMWF), AIGFS/AIGEFS (NOAA), WeatherNext 2 (Google); beats IFS on most targets | Parity: AIFS-SUBS, FuXi-S2S ≈ IFS ENS; MJO +6–8 d; AI Weather Quest won by IFS post-processing | ENSO CNNs to ~17–18 mo; dynamical + DL blends; DCPP/WMO GADCU for 1–10 yr | CMIP ESMs + SCMs (FaIR/MAGICC); ML emulators (ACE2, NeuralGCM) cannot project CO₂ response |
| Ocean physics (surface) | GLONET ready for ops (Mercator); WenHai/XiHe beat GLO12 at day 10 on SST/SLA; AIFS surface ocean +1 d | FuXi-ONS ensemble to 365 d; NeuralOM/HybridOM 60 d; MHW skill 2–12 mo (NMME) | ORCA-DL Niño3.4 r 0.75 at 12 mo; PDO/AMO skill 1–2 yr only | SST projections from ESMs; DLESyM 1000-yr runs but current-climate only |
| Ocean interior | Currents unreliable in all models (ACC<0.6); ML to 640–1500 m; GLO12 physics still needed | Samudra 2 (¼°, 19 lev) 8-yr rollouts; deep layers hardest regime | Initialized ESMs: subpolar OHC skill yr 2–10; AMOC unverifiable | SamudrACE stable centuries, no drift — but emulates one simulator, no forced response |
| Ocean carbon | Copernicus BGC 10-d forecast (chl-only DA) | GCB next-year FFNN projection ±0.4 GtC | Initialized ESM flux skill 2–6 yr; ANN post-processing halves yr-1 error | CMIP6: 0.6 GtC/yr (SSP1-2.6) to 5.4 peak (SSP5-8.5); no ML projection exists |
| AMOC | Graph-NN Argo → 26.5°N transport, R²≈0.8 seasonal | — | US East-Coast sea-level skill 3–5 yr; F\_ovS indicator ~25 yr lead in CESM | AR6: very likely weakens, no collapse (medium conf.); collapse debate open; no ML emulator validated |
| Ocean biosphere | PISCES ¼° 10-d; Granite-Ocean FM retrieval; MHW U-Nets to week 5–6 | Chl skill 1 season; 12 mo trop. Pacific; CNN LME chl 1–24 mo | NPP 1–3 yr where nutrient-limited; >10 yr below 300 m | CMIP6 NPP −3 ± 9 % (sign unknown); pH −0.44 ± 0.005; FishMIP −7/−19 % |
Sources: notes 01–07 (Sources slides). Cells summarise the sections that follow; grey cells are where physics-based systems remain the only credible tool.
Climate prediction landscape · 1 Sep 2026 · 3
Framing


--- SPEAKER NOTES ---
KEY POINT: Machine learning now leads at short horizons and at the surface; physics-based models still own the ocean interior and the century-scale questions — and some cells have nothing credible at all.
TERMS:
• Physics-based model (‘physics model’) — A simulator that steps the equations of fluid motion, heat and moisture forward in time on a 3-D grid — the traditional way weather and climate are predicted. Examples: ECMWF's IFS for weather, CMIP climate models. Slow but grounded in known physics.
• Operational — Running in a national weather centre on a schedule, feeding real forecasts to users — as opposed to a research prototype.
• Parity — Roughly equal skill to the best physics-based system.
• S2S (sub-seasonal to seasonal) — Forecasts for weeks 3–6 and out to a season: too far for classic weather prediction, too near for climate projection. Skill here mostly comes from slow parts of the system such as the ocean.
• MJO — Madden–Julian Oscillation: a pulse of tropical rain and cloud that travels eastward around the globe every 30–60 days; the main source of predictability at 2–6 weeks.
• ENSO / El Niño — El Niño–Southern Oscillation: the Pacific warming/cooling cycle that shifts global weather for a year or more; the single most predictable climate signal.
• Emulator — A machine-learning model trained to imitate a slow physics simulator, so you can run it thousands of times faster.
• ACC (anomaly correlation) — A standard skill score between −1 and 1: how well the forecast's pattern of departures-from-normal matches reality. Below about 0.6 is usually called ‘not useful’.
• OHC — Ocean heat content: the total heat stored in a layer of ocean, usually the top 2 000 m.
• DCPP / decadal prediction — Forecasts 1–10 years ahead made by starting a climate model from today's observed ocean state (DCPP is the coordinated experiment doing this).
• CMIP6, SSP1-2.6, SSP5-8.5 — CMIP6 = the sixth round of the international climate-model comparison project; SSPs are standard future emission scenarios, 1-2.6 being low emissions and 5-8.5 very high.
• GtC/yr — Billions of tonnes of carbon per year, the unit for the ocean sink.
• Sv (sverdrup) — One million cubic metres of water per second — the unit for ocean currents like the AMOC.
• BGC — Biogeochemistry: the chemistry and biology of the ocean (nutrients, oxygen, carbon, plankton).
• Chl, NPP, MHW — Chlorophyll (plankton proxy visible from satellites), net primary production (how much carbon plankton fix), marine heatwave.
POINTS:
• Read across a row to see how skill decays with horizon; read down a column to see which spheres lag.
• The ‘Ocean interior’ row is the striking one: amber (nothing credible) in two of four cells and grey elsewhere — this is the gap Earth 2 targets.
• The bottom-right cells (multi-decadal) are physics-only everywhere: no machine-learning model produces a century-scale projection you would quote.


==================== SLIDE 4 ====================

--- SLIDE TEXT (as rendered) ---
Seven approach families — and what each is actually good for
The field is no longer "physics vs ML"; most 2026 systems are hybrids somewhere on this list
| Family | Representative systems | Good for / limits |
| --- | --- | --- |
| Physics models (NWP, ESMs, GOBMs) | IFS 50r1, GLO12, CMIP6/7, NEMO-PISCES | Only source of internally consistent full-state fields, feedbacks and training data; expensive; ensemble-of-opportunity |
| Hybrid physics-ML | NeuralGCM, HybridOM, ACE2-NEMO, LDEO-HPD, ML parameterisations | Stability, conservation and climate-length integration; learned sub-grid or residuals |
| Data-driven forecasters (analysis-trained) | GraphCast → GenCast → FGN, AIFS, FuXi, GLONET, WenHai | Fast, now operational; skill bounded by the reanalysis they learn from; deterministic → probabilistic (CRPS/diffusion) shift complete |
| Emulators of one simulator | ACE2, Samudra, SamudrACE, DLESyM, cBottle, ArchesClimate, MESMER | Large ensembles, Green’s functions, downscaling at 100–3000× speed; inherit parent biases; no out-of-distribution forcing |
| Observation-native / learned DA | Aardvark, GraphDOP, AIFS-DOP, 4DVarNet, ADAF-Ocean | Skip the reanalysis ceiling; IFS-competitive at ~100 km in 2026; upper-air beyond 36 h still lags |
| Statistical, SCM & constraint methods | FaIR/MAGICC, energy-budget ECS, emergent constraints, LIM, EWS | Carry the assessed sensitivity and uncertainty; pattern-blind; EWS extrapolation unreliable |
| Representation / foundation models | Aurora, Prithvi WxC, ClimaX, ESFM, Granite-Ocean; Earth 2 | One backbone, many heads; 2026 focus = heterogeneous sources & missingness; nobody embeds atmosphere + ocean interior jointly |
Climate prediction landscape · 1 Sep 2026 · 4
Framing


--- SPEAKER NOTES ---
KEY POINT: It is no longer ‘physics versus machine learning’: most 2026 systems combine them, and the seven families differ mainly in what they learn from and what they are good at.
TERMS:
• NWP — Numerical weather prediction: the physics-based approach to weather forecasting.
• ESM — Earth system model: a climate model that includes not just air and ocean but also ice, land, vegetation and the carbon cycle.
• GOBM — Global ocean biogeochemistry model: a physics model of the ocean with the chemistry and plankton added.
• Parameterisation — In a physics model, small processes the grid cannot resolve (clouds, turbulence) are approximated by simplified formulas. ‘Learned parameterisation’ means replacing those formulas with a neural network.
• Deterministic → probabilistic (CRPS / diffusion) — Early ML forecasters produced one best guess (deterministic). The field moved to producing many plausible futures (probabilistic), trained either with the CRPS score (a measure of how well a spread of forecasts brackets the truth) or with diffusion models.
• Ensemble — A set of forecasts started from slightly different conditions; the spread shows the uncertainty.
• Green's function — A way to measure how the system responds to a small nudge in one place (e.g. warming one patch of ocean); cheap emulators make thousands of such experiments affordable.
• Downscaling — Turning a coarse forecast into a fine-grained one.
• Data assimilation (DA) — The process of blending raw observations with a model to estimate the current state of the system — the starting point of every forecast. ‘Learned DA’ means doing this with a neural network.
• Reanalysis ceiling — If a model learns only from reanalysis, it can never be better than the reanalysis it copied.
• SCM (simple climate model) — A tiny model of the global energy budget (a few equations) that gives global-mean temperature quickly; FaIR and MAGICC are the standard ones.
• Energy-budget ECS, emergent constraints, LIM, EWS — Statistical methods: estimating climate sensitivity from the observed energy budget; using relationships across models to narrow projections; linear inverse models (a statistical forecast built from correlations); early-warning signals (statistical signs a system is approaching a tipping point).
• Foundation model — A large model pre-trained once on broad data and then adapted (‘fine-tuned’) to many tasks — the term borrowed from language models.
POINTS:
• Rows 1–2 are where physical understanding and training data come from; rows 3–5 are the data-driven families; row 6 is the statistical toolkit that carries assessed uncertainty.
• The last row is where Earth 2 sits: one backbone, many downstream heads — and today nobody has trained one across the atmosphere and the ocean interior together.


==================== SLIDE 5 ====================

--- SLIDE TEXT (as rendered) ---
A
Atmosphere: medium range to weeks 3–6
ML weather forecasting went operational in 2025; the 2026 frontier is observation-native training, coupling, and S2S.
Which architectures won, and why did the field move from MSE to CRPS/diffusion training?
What data do they learn from — and what is the reanalysis ceiling?
Is ML better than ECMWF at weeks 3–6? (Short answer: at parity, not ahead.)
Climate prediction landscape · 1 Sep 2026 · 5


--- SPEAKER NOTES ---
KEY POINT: Section A covers the fastest time scale — atmospheric forecasts from a day to six weeks ahead — where machine learning has already become operational.
TERMS:
• Medium range — Forecasts from about 3 to 15 days ahead.
• Weeks 3–6 — The sub-seasonal range, beyond classic weather forecasting.
• Observation-native training — Training a model directly on raw measurements instead of on a reanalysis.
• Coupling — Letting the atmosphere, ocean and sea ice influence each other inside one model instead of treating them separately.
• MSE vs CRPS training — MSE (mean squared error) training rewards a single average-looking answer and blurs detail; CRPS training rewards a well-calibrated spread of possible outcomes.
POINTS:
• Three questions frame the section: which designs won and why the training objective changed; what the models learn from and the ceiling that imposes; and whether ML beats the physics systems at weeks 3–6 (answer: parity, not superiority).


==================== SLIDE 6 ====================

--- SLIDE TEXT (as rendered) ---
Four years from FourCastNet to operational ML ensembles at ECMWF and NOAA
Milestones 2022 → Aug 2026 (research preprint ▲, operational ■)

2022
FourCastNet (AFNO, 0.25°) · Pangu-Weather · GraphCast
5–15 %

error reduction of AIFS vs IFS in the medium range (ECMWF forecast-performance report 2025); up to 25 % upper-air CRPS gain for AIFS ENS
2023
GraphCast in Science: beats HRES on 90 % of targets · FuXi · FengWu · SFNO · NeuralGCM (hybrid) · GenCast (diffusion)

99.3 %
2024
of CRPS targets where FGN / WeatherNext 2 beats ECMWF ENS (avg −10.8 %); 99.9 % vs GenCast, 8× faster
AIFS preprint · Aurora (1.3 B) · FuXi-S2S/ENS · GraphDOP (obs-space) · GenCast in Nature

+2–8 %
2025
■ AIFS Single op. 25 Feb · Aardvark in Nature (Mar) · ■ AIFS ENS op. 1 Jul (51 mem., CRPS) · FCN3 (710 M) · FGN/WeatherNext 2 (Nov) · ■ NOAA AIGFS/AIGEFS/HGEFS 17 Dec

day-10 ACC of AIFS-DOP over IFS (NH / tropics) — trained on 40 yr of raw observations only, no reanalysis
2026
AI Weather Quest yr-1 (Mar) · AIFS surface ocean (Apr) · ■ AIFS v2 with waves+snow 12 May · WeatherMesh-6 (Jun) · AIFS-DOP obs-only (Jun) · AIFS-SUBS S2S (Jul) · Aurora 1.5 (Jul) · WeatherNext 2 open-sourced 6 Aug

CC-BY 4.0
Open weights are the norm (DeepMind, ECMWF, NVIDIA, Microsoft, IBM/NASA)
Sources: ECMWF NL 185/186/187 and news 12 May 2026; NOAA 17 Dec 2025; Google DeepMind blog 17 Nov 2025 & 6 Aug 2026; arXiv 2506.10772, 2606.19093, 2607.05100.
Climate prediction landscape · 1 Sep 2026 · 6
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: In four years the field went from a first research model to machine-learning ensembles running operationally at the two biggest weather centres, and the 2026 frontier is learning straight from observations.
TERMS:
• ECMWF — European Centre for Medium-Range Weather Forecasts — widely regarded as the world's best weather centre. Its physics model is the IFS; its ML model is the AIFS.
• NOAA — The US weather and ocean agency; its ML models AIGFS/AIGEFS are built on Google's GraphCast.
• HRES and ENS — ECMWF's two flagship products: HRES is the single high-resolution forecast, ENS the 51-member ensemble.
• GraphCast, GenCast, WeatherNext — Google DeepMind's models: GraphCast (deterministic, 2022), GenCast (diffusion ensemble, 2023), WeatherNext 2 / FGN (2025, the current best).
• FGN (Functional Generative Network) — WeatherNext 2's method: it makes an ensemble by adding noise to the model's own parameters rather than to the input.
• AIFS Single / AIFS ENS — ECMWF's operational ML forecasts: one deterministic (‘Single’, since February 2025) and one 51-member ensemble (since July 2025); version 2 (May 2026) added ocean waves and snow.
• AIFS-DOP — ‘Direct Observation Prediction’: an AIFS trained only on 40 years of raw satellite and station observations — no reanalysis at all.
• Day-10 ACC — The anomaly-correlation skill score at a 10-day lead.
• CRPS — Continuous Ranked Probability Score: the standard measure of how good a probabilistic forecast is (lower is better).
• CC-BY 4.0 / open weights — A licence letting anyone download and use the trained model.
POINTS:
• The numbers on the right are the headline evidence: AIFS cuts errors 5–15 % versus the physics IFS; WeatherNext 2 beats ECMWF's ensemble on 99.3 % of measured targets; AIFS-DOP beats IFS at day 10 without ever seeing a reanalysis.
• Open weights are the norm — the exception is WindBorne's commercial WeatherMesh, whose claims are not independently verified.


==================== SLIDE 7 ====================

--- SLIDE TEXT (as rendered) ---
Medium-range systems I — the deterministic generation (2022–2024)
All trained on ERA5 at 0.25°, 6-h steps; all optimise per-pixel error and therefore blur with lead time
| System | Architecture | Training data | Range | Headline skill claim | Open / status |
| --- | --- | --- | --- | --- | --- |
| FourCastNet → SFNO → FCN3 (NVIDIA) | AFNO ViT → Spherical Fourier NO → group-conv spherical NO, 710.9 M params, CRPS-trained hidden-Markov ensemble (FCN3) | ERA5 1980–2015 | 15 d; spectra realistic to 60 d | FCN3: rivals diffusion ensembles, 8–60× faster | Apache-2.0; Earth-2 |
| Pangu-Weather (Huawei) | 3D Earth-specific Swin transformer; 1/3/6/24-h models + hierarchical aggregation; 13 levels | ERA5 1979–2017 | 7 d | First to beat HRES on upper-air RMSE; better TC tracks | Weights, non-commercial |
| GraphCast (DeepMind) | GNN encode–process–decode on 6-level icosahedral multi-mesh; 37 levels; 12-step rollout fine-tune | ERA5 1979–2017 | 10 d | Beats HRES on 90 % of 1 380 targets; <1 min/forecast | CC-BY-4.0; basis of NOAA AIGFS/AIGEFS (op. Dec 2025) |
| FuXi (Fudan) | Cascade of 3 Swin-U-Nets (short/medium/long); 13 levels | ERA5 39 yr | 15 d | Matches ECMWF ensemble-mean RMSE/ACC to 15 d | Research licence |
| FengWu (Shanghai AI Lab) | Multi-modal encoders + cross-modal fusion; uncertainty loss; replay buffer against drift; 37 levels | ERA5 39 yr | 10+ d | Z500 ACC > 0.6 to 10.75 d; beats GraphCast on 80 % of 880 predictands | Code; partial weights |
| Aurora (Microsoft) | 3D Swin-U-Net (48 layers) + Perceiver enc/dec; 1.3 B params; multi-source pretraining >1 M h; per-task fine-tune | ERA5, HRES, GFS, GEFS, CMIP6, MERRA-2, CAMS | 10 d @ 0.1°; waves; AQ 5 d | Beats HRES on 92 % of targets at 0.1°; HRES-WAM on 86 % (waves); CAMS on 74 % | MIT code, HF weights; Aurora 1.5 (Jul 2026) adds ensembles, 26 vars |
| Stormer · ArchesWeather | Plain ViT with multi-Δt training (1.4°) · Pangu-lite Swin at 1.5° (~9 V100-days) | ERA5 (WB2) | 7–15 d | Competitive at coarse resolution with tiny compute | Open |
| Prithvi WxC (IBM/NASA) · ORBIT (ORNL) | 2.3 B MAE transformer, 50 % masking + forecast pretext · ViT scaled to 113 B on Frontier (49 152 GPUs) | MERRA-2 (160 vars) · reanalysis + model data | Fine-tune dependent | Foundation-model framing; no headline vs HRES | Apache-2.0 (HF) · partial |
Sources: arXiv 2202.11214, 2306.03838, 2507.12144, 2211.02556, 2212.12794 (Science 2023), 2306.12873, 2304.02948, 2405.13063 (Nature 2025), 2312.03876, 2412.12971, 2409.13598, 2404.14712.
Climate prediction landscape · 1 Sep 2026 · 7
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: The first generation of ML weather models all learned from the same reanalysis and all optimised a single best guess — which is why they beat physics on error scores but produced blurry, over-smooth forecasts.
TERMS:
• ERA5 — ECMWF's reanalysis: hourly, global, 1940–present, 31 km resolution. Almost every ML weather model is trained on it.
• 0.25° / 6-h step — Grid spacing of a quarter degree (~28 km) and a forecast that advances six hours per step.
• Pressure levels (e.g. 13, 37 levels) — Vertical layers of the atmosphere at which variables are predicted.
• Autoregressive rollout — Feeding the model's own output back in to go further ahead, step by step. Errors compound, which is why stability matters.
• Params (parameters) — The learned numbers inside the network; 36.7 M = 36.7 million, 1.3 B = 1.3 billion.
• Multi-mesh icosahedron — GraphCast's way of representing the sphere: a set of nested triangular meshes so that information can travel both locally and globally.
• Swin transformer / AFNO / neural operator — Families of network design: Swin processes shifting windows of an image; AFNO mixes information in Fourier space; a neural operator learns mappings between whole fields.
• Perceiver encoder — A component that compresses inputs of any size and type into a fixed-size latent, letting Aurora ingest many different datasets.
• Masked autoencoder (MAE) — Pre-training by hiding parts of the input and asking the model to fill them in.
• Fine-tune — Further training of a pre-trained model on a specific task.
• TC track — Tropical cyclone track: the forecast path of a hurricane/typhoon.
• Blur / per-pixel error — Optimising average error at each grid point pushes a model toward the conditional mean — a smooth compromise that scores well but loses sharp features and extremes.
POINTS:
• GraphCast (Dec 2022) was the turning point: better than HRES on 90 % of targets, running in under a minute. NOAA's operational models are built on it.
• Aurora shows the other route to skill: 1.3 billion parameters pre-trained on a million hours of mixed data, then fine-tuned per task.
• All of these are deterministic. The blur problem they share is what the next generation fixed.


==================== SLIDE 8 ====================

--- SLIDE TEXT (as rendered) ---
Medium-range systems II — the probabilistic, operational generation (2024–2026)
Three ways to get an ensemble: diffusion sampling, direct (fair-)CRPS training with injected noise, or stochastic hybrid physics
| System | Architecture | Training data | Ensemble via | Headline skill claim | Open / status |
| --- | --- | --- | --- | --- | --- |
| GenCast (DeepMind) | Conditional diffusion, graph-transformer denoiser; 12-h step; >80 vars | ERA5 1979–2018 | Diffusion | Beats ENS on 97.4 % of 1 320 targets; 15-d forecast in 8 min (1 TPU) | CC-BY-4.0 · Google products |
| FGN / WeatherNext 2 (DeepMind) | Functional Generative Network: noise in model parameters; 4 models × 14 members; ~180 M params each; trained on per-location CRPS | ERA5 1979–2018 + HRES-fc0 2016–22 fine-tune | Param-noise ensemble | Beats ENS on 99.3 % (−10.8 % CRPS), GenCast on 99.9 % (−6.5 %); <1 min on 1 TPU | Open-sourced 6 Aug 2026 (CC-BY-4.0) · Search/Maps |
| AIFS Single v1 → v2 (ECMWF) | Graph-transformer enc/dec, sliding-window transformer processor; N320 (~31 km) I/O, O96 (~1°) latent; 14 levels; v2 adds 11 wave vars + snow | ERA5 1979–2022 + IFS analyses 2018–24 | Deterministic | 5–15 % error reduction vs IFS; ~0.5–1 d gain in precipitation | CC-BY-4.0 · operational 25 Feb 2025 / v2 12 May 2026 |
| AIFS ENS / AIFS-CRPS (ECMWF) | Same backbone, 229 M params, 16 layers, 1024-d; almost-fair CRPS (α = 0.95), 72-h rollout; 50 + 1 members | ERA5 + IFS analyses 2016–24 | Direct CRPS | 5–20 % CRPS/RMSE gains, up to 25 % upper-air; some wind-speed degradations; ~1 min per 15-d forecast | CC-BY-4.0 · operational 1 Jul 2025 / v2 May 2026 |
| FuXi-ENS (Fudan) | VAE-style learned flow-dependent perturbations; loss = CRPS + KL | ERA5 | Learned perturbations | Better CRPS than ENS on 98.1 % of 360 var/lead combos | Partial |
| ArchesWeatherGen (INRIA) | Flow matching on residuals of a 1.5° deterministic model; ~45 V100-days | ERA5 | Flow matching | Beats IFS ENS and NeuralGCM on all WB2 headline vars except Z (NeuralGCM) | Open |
| NeuralGCM (Google) | Differentiable spectral dynamical core + learned column physics; 2.8°/1.4°/0.7°; stochastic physics | ERA5 | Stochastic hybrid | 1.4° ensemble ≈ ENS for days 1–15; multi-decade AMIP runs stable | Apache-2.0 (JAX) |
| WeatherMesh-6 (WindBorne) | Proprietary latent model + ensemble ML data assimilation over 11 obs types incl. own balloons; 0.25° + 3 km regional; 128 members | Reanalysis + real-time obs | Ensemble DA | Company claim: up to 38 % lower ens-mean RMSE than IFS, 32 % than AIFS — not independently verified | Closed, commercial |
Sources: arXiv 2312.15796 (Nature 2024), 2506.10772, 2406.01465, 2412.15832 (npj AI 2026), 2405.05925, 2412.12971, 2311.07222 (Nature 2024); HF ecmwf/aifs-*-2.0; windbornesystems.com (Jun 2026).
Climate prediction landscape · 1 Sep 2026 · 8
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: The current generation is probabilistic and operational: three different tricks produce an ensemble, and ECMWF's ML ensemble has been running live since July 2025.
TERMS:
• Diffusion model — A generative network that starts from noise and repeatedly denoises it into a realistic forecast; sampling many times gives an ensemble. Accurate but slow per member.
• Direct CRPS training — Train the network to minimise the ensemble score itself, using injected noise to create spread. Much faster than diffusion.
• Almost-fair CRPS (α = 0.95) — A small correction to the CRPS objective that stops the ensemble collapsing to too little spread.
• Flow matching — A close cousin of diffusion that learns a smooth path from noise to data.
• VAE-style perturbations — Using a variational autoencoder to learn how to perturb the state so the ensemble has realistic diversity.
• Stochastic hybrid (NeuralGCM) — A physics core with learned physics that includes randomness, giving an ensemble the way traditional models do.
• Latent — An internal compressed representation. AIFS works on a coarse ~1° internal grid and decodes to ~31 km.
• Graph-transformer / sliding-window transformer — Network designs that mix graph and attention components; ‘sliding window’ limits attention to neighbourhoods for speed.
• HRES-fc0 / IFS analyses — ECMWF's operational analyses (the best current-state estimate); models are fine-tuned on these to match the data they will run on.
• TPU / A100 — Google's and NVIDIA's accelerator chips.
• Ensemble DA — Estimating the current state with an ensemble of model runs blended with observations.
POINTS:
• GenCast (diffusion) beat ENS on 97.4 % of targets; FGN replaced it because it is 8× faster and better still (99.3 % vs ENS).
• ECMWF's AIFS ENS: 229 M parameters, trained with almost-fair CRPS, 5–20 % better than the physics ensemble, one minute per 15-day forecast.
• WindBorne's numbers are company claims; treat them as unverified.


==================== SLIDE 9 ====================

--- SLIDE TEXT (as rendered) ---
What four years taught the field: blur, ceilings, drift — and the fixes that stuck

1 · Deterministic MSE blurs
2 · The reanalysis ceiling
3 · Autoregressive drift
Per-pixel MSE converges to the conditional mean: spectra fall off with lead, extremes are under-forecast, double penalty is avoided by smoothing.
ChaosBench: weather-scale ML models collapse to climatology at S2S leads.
Fix: probabilistic training. Diffusion/flow (GenCast, ArchesGen, CorrDiff) · direct CRPS with noise (AIFS-CRPS, FCN3, FGN, FuXi-ENS) · stochastic hybrid physics (NeuralGCM). FGN’s marginal-CRPS training still yields correct joint structure; AIFS uses almost-fair CRPS (α = 0.95) to avoid spread collapse.
Nearly everything trains on ERA5 1979–2022, then fine-tunes on operational analyses to close the analysis-vs-reanalysis gap.
Skill is bounded by what ERA5 resolves (effective resolution < 0.25°, weak convective content), by ~45 years of samples (few extremes) and by ERA5 biases (precipitation).
Responses: multi-source pretraining (Aurora), simulator data (CMIP6, km-scale ICON/SCREAM), and going straight to observations (Aardvark → GraphDOP → AIFS-DOP).
What worked: multi-step rollout losses (GraphCast 12 steps, AIFS 72 h), replay buffers (FengWu), longer base steps for long leads (GenCast 12 h; AIFS-SUBS/Aardvark 24 h; FuXi cascade), spherical geometry (SFNO, FCN3, HEALPix in DLESyM), noise-in-normalisation ensembles.
FCN3 keeps realistic spectra to 60 d; NeuralGCM and DLESyM run for decades to a millennium.

4 · Shared-latent coupling works
5 · km-scale: data is the limit
Earth 2 angle
AIFS surface-ocean/sea-ice/waves in one encoder–processor–decoder: coupling emerges from data, ~1 day of skill gain on marine variables; operational ML waves since AIFS v2.
But the SSH negative bias shows conservation-type failure modes — adding channels is not the same as closing budgets.
Paths: 0.1° global via multi-source pretraining (Aurora); diffusion downscaling (CorrDiff); regional–global coupling (ScaleMixer 5 km, WeatherMesh 3 km); direct convection-permitting emulation.
STRATA (Jun 2026): global 4.9 km / 10-min DiT emulator of SCREAM — trained on 17 days of output.
Every strong system is encoder → latent (O96 graph, multi-mesh, HEALPix, spherical harmonics) → decoder, but the latent is per-model and per-grid. No shared, reusable Earth-state embedding exists across components or centres.
Slow-component memory (ocean, sea ice, soil, stratosphere) is what S2S skill is made of — and medium-range models carry none of it prognostically.
Climate prediction landscape · 1 Sep 2026 · 9
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: Four hard-won lessons: single-answer training blurs, reanalysis is a ceiling, long rollouts drift, and putting several Earth-system components into one shared representation works — but does not close physical budgets by itself.
TERMS:
• Conditional mean — The average of all plausible outcomes — what an MSE-trained model converges to. Averaging many possible storm positions gives a smeared-out storm.
• Power spectra — A breakdown of a field by spatial scale; a falling spectrum at small scales means detail has been lost.
• Double penalty — Scoring quirk: a sharp forecast that puts a storm slightly in the wrong place is penalised twice (missed here, false alarm there), so smooth forecasts score better on error metrics.
• Effective resolution — The smallest features a dataset really resolves, usually coarser than its grid spacing.
• Convective scale — Thunderstorm scale (a few km) — below what ERA5 resolves.
• Replay buffer — Training trick: store past model outputs and train on them so the model learns to correct its own errors.
• Spherical geometry / HEALPix — Network designs that respect the sphere's shape; HEALPix is an equal-area pixelisation of the sphere used in astronomy.
• Shared latent — One internal representation into which atmosphere, ocean surface, sea ice and waves are all encoded, so they can influence each other.
• SSH — Sea surface height — sensitive to the ocean's heat content and currents.
• Conservation / budgets — Physical laws that mass, energy and moisture cannot appear or vanish. Neural networks do not obey them unless forced to.
• km-scale / convection-permitting — Models fine enough (few km) to represent thunderstorms directly instead of approximating them.
• CorrDiff, STRATA — NVIDIA's diffusion downscaler; a 2026 emulator of a 5 km global model trained on just 17 days of output.
POINTS:
• Fix for blur: probabilistic training — the whole field converged on it within two years.
• Fix for the ceiling: multi-source pre-training (Aurora), simulator data, and going straight to observations (next slide).
• The Earth 2 angle: every strong system has an encoder → latent → decoder structure, but each latent is private to one model and one grid. No shared, reusable Earth-state embedding exists — and the slow components that carry sub-seasonal predictability (ocean, ice, soil) are absent from the medium-range models entirely.


==================== SLIDE 10 ====================

--- SLIDE TEXT (as rendered) ---
Observation-native forecasting: from curiosity to IFS-competitive in 18 months
Learn the DA + forecast + post-processing chain jointly, from raw observations, with no reanalysis intermediary
| System | Date | Architecture & inputs | Resolution | Headline result | Status |
| --- | --- | --- | --- | --- | --- |
| Aardvark Weather (Cambridge/Turing/MSR/ECMWF) | Nature, 20 Mar 2025 | SetConv encoder → ViT processor (24-h steps) → station decoder; raw satellite (scatterometer, MW/IR sounders, IASI, GEO) + in-situ; ~8 % of NWP’s obs volume | 1.5°, 5 levels | Matches/outperforms GFS at most leads, approaches HRES; ~1 s on 4×A100 vs ~1 000 node-h for HRES | Code + weights public |
| GraphDOP / AI-DOP (ECMWF) | Dec 2024 → NL 186, Feb 2026 | GNN encode–process–decode purely in observation space; ~81 billion obs reports (7 TB); 12 h of input → 4 × 3-h windows; predicts any seen obs type anywhere | O96 (~1°) | T2m NH RMSE 1.8 K vs IFS 2.4 K at day 1 (lead to day 4); 10-m wind better to day 10; upper air ≈ IFS to 24–36 h, then IFS leads | Real-time workflow started toward an operational end-to-end system |
| AIFS-DOP (ECMWF) | arXiv 2606.19093, 17 Jun 2026 | Graph-attention enc/dec + sliding-window transformer; trained only on 1980–2022 raw obs (HIRS/AMSU/ATMS radiances, GEO imagery, sondes, aircraft, ships, buoys) | ~100 km, 6 h, 10 d | vs IFS (Jun 2021–Jun 2022): NH day-10 ACC +2–3 %, tropics +5–8 %, T error 0.1–0.5 K lower; <1 min/forecast. Companion: 42-yr obs-only reanalysis in one day (arXiv 2607.07879) | Research |
| WeatherMesh-6 (WindBorne) | Jun 2026 | ML ensemble DA over 11 observation types incl. proprietary balloons | 0.25° / 3 km | Company claims only | Commercial |
| Learned DA (ocean): 4DVarNet, ADAF-Ocean, HealDA | 2023–2026 | 4DVarNet: trainable 4D-Var for SSH from nadir + SWOT · ADAF-Ocean: neural-process map from raw multi-source obs to 0.25° state (+20 d skill when feeding a DL forecaster) · NVIDIA HealDA: generative global DA in seconds | Ocean surface / atmosphere | Templates for an ocean analogue of AIFS-DOP | Open |

Why this matters for a representation model
A latent can be learned from heterogeneous, sparse, time-varying instrument sets without a reanalysis in between — exactly the situation of the ocean interior (Argo, gliders, moorings, SWOT swaths). No observation-only ocean-interior embedding exists as of Sep 2026; AIFS-DOP’s obs-only reanalysis is the closest template. Open: how to encode channel selection, bias and gaps into a stationary embedding.
Sources: Nature s41586-025-08897-0; arXiv 2412.15687; ECMWF NL 186; arXiv 2606.19093, 2607.07879; GMD 16:2119 (4DVarNet); arXiv 2511.06041; NVIDIA Earth-2 (Jan 2026).
Climate prediction landscape · 1 Sep 2026 · 10
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: Models trained directly on raw observations — skipping the reanalysis entirely — went from a curiosity to matching ECMWF's physics forecast in eighteen months, and this is the template for how an ocean-interior model could be trained.
TERMS:
• End-to-end / observation-native — One network takes raw measurements in and produces forecasts out, learning the whole data-assimilation-plus-forecast chain jointly.
• Scatterometer, MW/IR sounders, IASI, GEO — Satellite instruments: scatterometers measure sea-surface wind; microwave and infrared sounders measure temperature and humidity profiles; IASI is a high-resolution infrared sounder; GEO = geostationary weather satellites.
• Radiosonde — A weather balloon.
• Radiances — The raw signal a satellite measures (energy at given wavelengths), before it is converted into temperature or humidity.
• SetConv / neural process — Network components that can take an irregular scattering of points as input — needed because observations are not on a grid.
• Observation space — Working with the quantities instruments actually measure rather than gridded model fields.
• Node-hours — Compute cost: one supercomputer node running for one hour.
• 4D-Var — The classical data-assimilation algorithm used by ECMWF (a large optimisation over a time window).
• SWOT — A 2022 satellite measuring sea-surface height in a wide swath at ~2 km.
• 4DVarNet, ADAF-Ocean, HealDA — Learned data-assimilation systems: a trainable 4D-Var for sea-surface height; a neural-process map from raw ocean observations to a gridded state; NVIDIA's generative atmospheric assimilation.
POINTS:
• Aardvark (Nature, March 2025) used only 8 % of the observations a weather centre uses and matched the US GFS model, running in about a second.
• AIFS-DOP (June 2026), trained on nothing but 40 years of raw observations, beats the physics IFS at day 10 in the tropics by 5–8 % — the remaining gap is in upper-air dynamics beyond 1–2 days.
• Why it matters for Earth 2: the ocean interior is observed by sparse, irregular, time-varying instruments (Argo floats, gliders, moorings). These results show a latent can be learned from exactly that kind of data — and no one has yet done it for the ocean.


==================== SLIDE 11 ====================

--- SLIDE TEXT (as rendered) ---
Weeks 3–6 and seasonal: parity with ECMWF, ahead on the MJO, and the surprise winner
ML S2S models are 100–200× cheaper and match IFS ENS probabilistic skill; broad, significant gains over IFS remain undemonstrated
| System | Date | Architecture | Training data | Range | Skill vs dynamical baseline |
| --- | --- | --- | --- | --- | --- |
| FuXi-S2S (Fudan) | Nat. Commun. Jul 2024 | Encoder–decoder transformer with VAE-style flow-dependent perturbations; 1.5°, daily, 51 members | ERA5 1950–2016 | 42 d | Beats ECMWF S2S on TP and OLR; skilful MJO (bivariate r ≥ 0.5) extended 30 → 36 d |
| AIFS-CRPS subseasonal mode (ECMWF) | npj AI Feb 2026 | Same 229 M model, 8 members | ERA5 + analyses | 46 d | "Competitive or superior" to IFS extended range; improved MJO |
| AIFS-SUBS (ECMWF) | arXiv 2607.05100, Jul 2026 | AIFS-CRPS with 24-h step, extra stratospheric levels, TOA radiation predictors; two variants (analysis fine-tune / ERA5-only) | ERA5 (+ analyses) | weeks 2–6 | Matches IFS probabilistic skill, fewer systematic biases; MJO convective skill +8 d vs IFS; ~200× less energy |
| ENSO CNN (Ham et al.) · dynamical–DL blend (Chen et al.) | Nature 2019 · Nat. Commun. Apr 2025 | CNN with CMIP5 → SODA/GODAS transfer · CNN + 3D-Geoformer blended with 8 NMME models | CMIP + reanalysis | to 18–23 mo | r > 0.5 to ~17 mo (2019); DL alone ACC 0.5 at 16–18 mo, beats 75 % of NMME models; blend crosses the spring barrier |
| ORCA-DL (Shanghai AI Lab / Fudan) | Sci. Adv. Aug 2025 | Transformer with separate ocean/wind encoders; 1°, 16 layers to 1 000 m, monthly step; 10-seed ensemble | 20 CMIP6 models + SODA2/ORAS5 | seasonal–decadal | Niño3.4 r 0.75 at 12 mo, skill to 20 mo; PDO/IPO/AMO skill only 1–2 yr |
| FuXi-ONS (Fudan) | arXiv 2603.19591, Mar 2026 | First ML ocean ensemble: learned physically structured perturbations + atmospheric encoding; 1° | GLORYS-class | 5-d steps to 365 d | Competitive with seasonal references for SST / Niño3.4 |
| AI model-analogs (NOAA/CSU) | arXiv 2506.14022 | NN-learned weight masks for analog selection | CMIP6 library | months 1–2 | "In line with operational S2S"; larger gains for extremes |

AI Weather Quest (ECMWF/WMO), year-1 results Mar 2026
Independent evaluations, 2026
42 teams, 74 models; RPSS on tercile probabilities of T2m, TP, MSLP at weeks 3–4 and 5–6. Winner MicroDuet — ensemble-transformer post-processing of IFS — beat IFS on every variable and lead. Best pure data-driven (AIFShera) and hybrid (FengshunHybrid) entries: "limited significant improvements over the dynamical system, except for precipitation".
Peings et al. (JGR, Jan 2026): SFNO-HENS and NeuralGCM hindcasts 2004–23 competitive with ECMWF at week 3+, realistic MJO teleconnections. Hwang et al. (JGR, Jul 2026): IFS/NeuralGCM/Pangu all reproduce N. Pacific blocking to weeks 3–4, frequencies diverge; useful skill ~2 weeks. Relaxation experiments (Li et al. 2026) show ML models respond physically to tropical forcing.
Sources: Nat. Commun. s41467-024-50714-1; npj AI s44387-026-00073-7; arXiv 2607.05100; Nature s41586-019-1559-7; Nat. Commun. s41467-025-59173-8; Sci. Adv. adu2488; ECMWF science blog 2026 (AI Weather Quest); JGR 2025JD044910, 2026JD046695.
Climate prediction landscape · 1 Sep 2026 · 11
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: At weeks 3–6 the best machine-learning systems match ECMWF's ensemble and beat it on the tropical MJO — but no pure ML system has shown a broad, significant advantage, and a year-long open competition was won by post-processing the physics forecast.
TERMS:
• Extended range — ECMWF's name for its weeks-1-to-6 forecast.
• Bivariate correlation ≥ 0.5 (MJO skill) — The standard threshold for a useful MJO forecast; skill extended from 30 to 36 days means six more days of useful prediction.
• OLR — Outgoing longwave radiation — a satellite measure of cloudiness and tropical convection.
• TP — Total precipitation.
• Stratospheric levels, TOA radiation — The layer above ~10 km, and the radiation budget at the top of the atmosphere — both carry slow signals useful at longer leads.
• Transfer learning (CMIP → reanalysis) — Pre-train on many years of climate-model output, then fine-tune on the short observational record.
• NMME — The North American Multi-Model Ensemble of seasonal physics forecasts.
• Spring barrier — ENSO forecasts made in northern spring are notoriously poor; ‘crossing’ it means keeping skill through that season.
• Niño3.4 — The standard ENSO index: sea-surface temperature averaged over a central-Pacific box.
• PDO / IPO / AMO — Slower ocean oscillations (Pacific decadal, interdecadal Pacific, Atlantic multidecadal); much harder to predict than ENSO.
• Model-analog — Forecasting by finding past states in a big simulation library that resemble today and seeing what followed.
• RPSS, tercile probabilities — Ranked probability skill score: how well a forecast assigns probabilities to ‘below / near / above normal’ categories.
• Post-processing — Statistically correcting an existing physics forecast rather than replacing it.
• Hindcast — A forecast made retrospectively for past dates to measure skill.
• Blocking — Persistent high-pressure systems that stall weather patterns for days to weeks.
POINTS:
• FuXi-S2S and AIFS-SUBS: parity with ECMWF on large-scale probabilistic scores; MJO skill +6 and +8 days; 100–200× cheaper.
• ORCA-DL: the only system trained on 20 different climate models; ENSO skill to 20 months, but the slower oscillations only 1–2 years.
• AI Weather Quest (42 teams): MicroDuet won by post-processing IFS; the best pure-ML entries showed ‘limited significant improvements’ except for precipitation.
• Bottom line: at these horizons the skill is in slow components the atmospheric models do not carry — which is the case for including the ocean.


==================== SLIDE 12 ====================

--- SLIDE TEXT (as rendered) ---
How atmospheric systems are scored — and the six pitfalls behind "beats HRES"
| Benchmark | Scope & truth | Metrics | What it changed |
| --- | --- | --- | --- |
| WeatherBench 2 (Google, JAMES 2024) | Global medium range, 0.25°/1.5°; ERA5 2020 test year; Z500, T850, Q700, U/V850, T2m, 10-m wind, MSLP, 24-h TP | Lat-weighted RMSE, ACC, bias, SEEPS, power spectra; CRPS, spread/skill, rank histograms | De-facto standard behind every "% of targets" claim |
| ChaosBench (NeurIPS D&B 2024) | S2S to 44 d, 1.5° daily; ERA5 + ORAS5 + LRA5; UKMO/NCEP/CMA/ECMWF S2S baselines | RMSE, ACC, MS-SSIM; CRPS, spread-skill; physics-based SpecDiv / SpecRes | Exposed collapse-to-climatology and blurring |
| ECMWF scorecards & forecast-performance reports | AIFS vs IFS HRES/ENS and v2 vs v1, verified against own analysis and observations (SYNOP, sondes) | RMSE, ACC, CRPS, spread, SEEPS, TC track/intensity, jumpiness, large-error counts | Gold standard for operational claims |
| AI Weather Quest (ECMWF/WMO 2025–) | Weeks 3–4 and 5–6; T2m, TP, MSLP terciles | RPSS vs climatology; per-region leaderboards | Post-processing of IFS wins; pure ML ≈ IFS |
| PMP-inspired DL-ESM framework (Pallotta, Ullrich et al. 2026) | Climate emulators (ACE2, NeuralGCM) vs CMIP6 | Climatology bias, SAM/NAM/NAO/PNA, MJO, monsoon, Taylor diagrams | ACE2 competitive on T and MJO; NeuralGCM tropical-precip and stability issues |

ERA5 as truth
ICs from IFS analysis
Double penalty
models are graded on the reanalysis they trained on; obs-verified systems look worse aloft, better at 2 m
most "beats HRES" runs start from ECMWF’s own analysis
MSE models win RMSE by smoothing; spectra and CRPS expose it

Temporal leakage
Coupled-dataset inconsistency
Offline vs online
fine for weather, fatal for trend variables (AIFS-ocean SSH bias)
ERA5 was forced by OSTIA, not ORAS6 — joint training imports a spurious mismatch
emulators that pass offline metrics can be unstable coupled (ClimSim-Online)
Sources: arXiv 2308.15560, 2402.00712, 2604.06567; ECMWF NL 187; ECMWF AI Weather Quest blog (Mar 2026); arXiv 2604.25559 (dataset inconsistency).
Climate prediction landscape · 1 Sep 2026 · 12
A · Atmosphere


--- SPEAKER NOTES ---
KEY POINT: Every ‘beats HRES’ headline rests on a benchmark with known blind spots; knowing the six pitfalls is what lets you read the claims on the previous slides correctly.
TERMS:
• WeatherBench 2 — The community benchmark for medium-range ML weather: fixed test year (2020), fixed variables, public leaderboard.
• ChaosBench — A benchmark for weeks 3–6 that added physics-based metrics and showed early ML models decay to climatology.
• RMSE, ACC, bias — Root-mean-square error (size of errors), anomaly correlation (pattern agreement), bias (systematic offset).
• SEEPS — A precipitation skill score that handles dry/light/heavy categories fairly.
• Spread/skill ratio, rank histogram — Checks that an ensemble's spread matches its actual error — i.e. that it is neither over- nor under-confident.
• SpecDiv / SpecRes — Spectral divergence/residual: measures of how much fine-scale structure a forecast has lost.
• Climatology — The long-term average for a date and place; a forecast that ‘collapses to climatology’ has stopped saying anything specific.
• SYNOP — Surface weather stations.
• Jumpiness — How much consecutive forecasts flip-flop; ML forecasts turn out to be less jumpy.
• Initial conditions (ICs) — The starting state of a forecast.
• Temporal leakage — Testing on years too close to the training years, which flatters trend-dependent variables.
• OSTIA vs ORAS6 — Two different sea-surface products; ERA5 was forced with OSTIA, so mixing it with the ORAS6 ocean reanalysis introduces a spurious mismatch.
• Offline vs online — Judging a learned component on its own (offline) versus running inside a full model (online), where instabilities appear.
POINTS:
• Most ML models are trained on ERA5 and then graded against ERA5 — models trained on observations look worse aloft but better at the surface, showing the two ‘truths’ disagree.
• Most ‘beats HRES’ runs start from ECMWF's own analysis; observation-native systems remove that dependence.
• Independent evaluation frameworks now exist for climate emulators too (the PMP-inspired scorecard), which is what a serious Earth 2 read-out should adopt.