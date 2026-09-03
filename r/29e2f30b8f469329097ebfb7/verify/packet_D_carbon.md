# Verification packet D_carbon: Section D (ocean carbon sink: GCB2025, estimation methods, projection)



==================== SLIDE 26 ====================

--- SLIDE TEXT (as rendered) ---
D
The ocean carbon sink: how much will the ocean keep absorbing?
Every reference surface-flux product is already a machine-learning fit to SOCAT; the open problems are bias, the interior and decadal prediction.
State: Global Carbon Budget 2025, the model–product discrepancy, and the 2023 stall
Methods: pCO₂ interpolation products, interior-carbon inversions, autonomous platforms
Prediction: ESM projections to 2100, emergent constraints, initialized decadal skill — and what ML has not done
Climate prediction landscape · 1 Sep 2026 · 26


--- SPEAKER NOTES ---
KEY POINT: Section D asks how much CO₂ the ocean will keep absorbing. The surprising fact: the reference estimates are already produced by machine learning — the open problems are bias, the deep ocean, and prediction.
TERMS:
• Surface-flux product — A gridded map of CO₂ exchange between air and sea, built by statistically filling gaps between ship measurements.
• SOCAT — Surface Ocean CO₂ Atlas: the global database of ship- and buoy-measured surface CO₂, the raw material for every flux product.
• pCO₂ / fCO₂ — The partial pressure (or fugacity) of CO₂ in seawater; when it is lower than in the air, the ocean absorbs CO₂.
• Interior-carbon inversion — Estimating how much human CO₂ has accumulated in the deep ocean from repeated ship surveys of water chemistry.
• Emergent constraint — Using a relationship that holds across many climate models, together with an observed quantity, to narrow the projected range.
• Initialised decadal skill — How many years ahead the ocean sink can be predicted when starting from the observed ocean state.
POINTS:
• Three parts: the current state (Global Carbon Budget 2025 and the model-versus-data disagreement), how the sink is estimated, and how it is projected — including what ML has not done.


==================== SLIDE 27 ====================

--- SLIDE TEXT (as rendered) ---
State of the sink: Global Carbon Budget 2025 — 3.2 ± 0.4 GtC/yr, "stagnant since 2016"
Bars: un-adjusted ensembles by decade, GtC/yr (GCB2025 Table 6). GOBMs = 10 global ocean biogeochemistry models; products = 9 SOCAT-trained fCO₂ interpolations.
OCEAN SINK BY DECADE (GtC/yr)

3.4 ± 0.4
200 ± 35
2.3

1990s
2.0

GtC/yr in 2024; 3.2 ± 0.4 for 2015–2024 = 29 % of anthropogenic emissions; 2025 projection 3.2
GtC cumulative 1850–2024 (27 % of emissions); ocean-borne fraction shows "no evidence of a sustained decrease"
2.0

2.5

2000s
2.2

2.8

3.1
−0.27 ± 0.13
−7.1 %

2010s
2.6

3.4

PgC/yr: 2023 non-polar sink weaker than expected despite El Niño — record subtropical N. Atlantic SST (Müller et al., Nat. Clim. Change 2025)
climate-change effect on the 2015–2024 sink in GOBMs (−0.20 ± 0.05 GtC/yr vs CO₂-only runs)
3.3

2015–2024
2.7

3.5

3.5

2024

2.9

Why they disagree
fCO₂ products (ML, 9)
GOBMs (10)
Atmospheric O₂

Extra-tropical products show a larger sink since ~2002; Southern Ocean winter under-sampling biases FFNN reconstructions high by 16–29 %; subsampling inflates product trends 20–35 % globally, 50–130 % in the Southern Ocean.
Eddy resolution: a 0.1° Southern Ocean run raises anthropogenic uptake 10 % (Patara et al. 2026). Hybrid constraint (Mayot et al. 2024): 2000–2022 trend 0.42 ± 0.06 GtC/yr/decade.
SOCAT v2026: >50 M observations, but coverage back to mid-2000s levels.
Product–GOBM offset grew from 0.28 (1990s) to 0.59 GtC/yr (2015–2024); trends since 2002 differ 1.6× (0.27 vs 0.46 GtC/yr/decade). GCB2025 now scales GOBMs up 10 % (interior-carbon, O₂ and inversion evidence) and adds +0.18 GtC/yr skin-temperature correction to products.
Sources: Friedlingstein et al., ESSD 18:3211 (GCB2025, final 13 May 2026); Nat. Clim. Change s41558-025-02380-4; Nat. Commun. 2024 (Mayot); J. Climate 2026 (Patara); Phil. Trans. A 2023 (Hauck); Commun. Earth Environ. 2024 (Zhong); SOCAT v2026 release.
Climate prediction landscape · 1 Sep 2026 · 27
D · Carbon sink


--- SPEAKER NOTES ---
KEY POINT: The ocean absorbed 3.4 billion tonnes of carbon in 2024 — about a quarter of emissions — but the sink has been flat since 2016, and data-driven estimates and physics models disagree by a widening margin.
TERMS:
• Global Carbon Budget (GCB) — The annual accounting of where human CO₂ goes: air, land, ocean. Published each November by ~100 scientists.
• GtC vs GtCO₂ — Billion tonnes of carbon vs billion tonnes of CO₂ (1 GtC = 3.67 GtCO₂).
• fCO₂ products (‘products’) — Nine statistical/ML reconstructions of ocean CO₂ from SOCAT measurements.
• GOBMs — Ten global ocean biogeochemistry models — physics-based simulators with ocean chemistry.
• Atmospheric O₂ (APO) method — When the ocean takes up CO₂ it also releases/absorbs oxygen; precise air measurements of O₂/N₂ give an independent estimate of the sink.
• Un-adjusted ensembles — The raw averages before the GCB applies its corrections.
• Skin-temperature correction — The top fraction of a millimetre of the ocean is slightly cooler than the water just below; CO₂ dissolves better in it, so the true sink is larger than bulk measurements suggest.
• Ocean-borne fraction — The share of total emissions the ocean absorbs — has stayed near 27 % for decades.
• El Niño and the sink — El Niño reduces upwelling of CO₂-rich water in the Pacific, which normally strengthens the sink.
• Non-polar ocean — 50°S–65°N — the part with enough data to assess year by year.
• Winter under-sampling — Ships avoid the stormy Southern Ocean in winter, so the data miss the season when it releases CO₂; statistical fills then overestimate the sink.
• Eddy resolution (0.1°) — A model fine enough to resolve ocean eddies takes up ~10 % more carbon in the Southern Ocean.
POINTS:
• GCB 2025: 3.2 ± 0.4 GtC/yr for 2015–2024 (29 % of emissions); cumulative 200 GtC since 1850.
• The bar chart is the controversy: ML products (teal) show a larger and faster-growing sink than physics models (amber); the atmospheric-oxygen method (purple) sides with the products. GCB now scales the models up 10 %.
• 2023 stall: despite El Niño, the sink was 0.27 PgC/yr weaker than expected because of record North Atlantic warmth.
• Data coverage is back to mid-2000s levels — the reconstructions are getting harder, not easier.


==================== SLIDE 28 ====================

--- SLIDE TEXT (as rendered) ---
How the sink is estimated: ML interpolation at the surface, tracer regressions in the interior
Common inputs for surface products: SST, SSS, MLD, chlorophyll, atmospheric xCO₂, position/time; fluxes harmonised via SeaFlux
| Method / product | Model class | Inputs | Output / period / uncertainty | Reference |
| --- | --- | --- | --- | --- |
| VLIZ/MPI-SOMFFN | Self-organising map (provinces) + FFNN per province | SOCAT fCO₂ + drivers | 1°, monthly, 1982– | Landschützer 2016 |
| CSIR-ML6 | Ensemble of 6 (2 clusterings × FFNN / SVR / gradient boosting) | as above | 1°, monthly | Gregor 2019 |
| OceanSODA-ETHZ v2 | GRaCER cluster-ensemble regression; full carbonate system (pH, Ω) | SOCAT + GLODAP TA | 1°, monthly, 1985– | Gregor & Gruber 2021 |
| CMEMS-LSCE-FFNNv2 | 100-member FFNN ensemble, open + coastal, per-pixel σ | SOCAT; reanalysis + satellite | 0.25°, monthly | Chau 2022 |
| LDEO-HPD | Hybrid physics + data: XGBoost on GOBM–SOCAT residuals | GOBM output + SOCAT | 1°, monthly, 1959– | Gloege 2022 |
| fCO₂-Residual · Jena-MLS · NIES-ML3 · JMA-MLR · UExP-FNN-U | Thermal component removed then XGBoost · mixed-layer scheme · ML with modelled trends · MLR with skin correction · FFNN on skin-corrected SOCAT | SOCAT | 1° | Bennington 2022; Rödenbeck 2022; Zeng 2022; Iida 2021; Watson 2020 / Ford 2024 |
| SJTU-AViT (first ViT product) | Vision transformer, 10 blocks, 16 heads, ~115 M params; inputs + sensitivity derivatives | SST/SSS/Chl/MLD/xCO₂ | 1°, monthly, 1982–2023; RMSE 18.3 µatm, R² 0.82 | Zhang 2025 (ESSD) |
| GOBM ensemble (10 models) | NEMO-PISCES, MOM6-COBALT, MPIOM-HAMOCC, FESOM-REcoM, CESM/MARBL, PlankTOM12, … | Atmospheric reanalysis forcing + xCO₂ | ≈1°, 1959–; systematic low bias 10–20 % | GCB2025 |
| eMLR(C\*) interior inversion | Regression on tracer combinations from repeat hydrography | GLODAPv2.2023: 1 108 cruises, >1.4 M samples, 1972–2021 | ΔC\_ant per decade: 34 ± 4 PgC 1994–2007; 15 ± 11 % below CO₂-proportional expectation 2004–14 | Gruber 2019; Müller 2023 |
| MOBO-DIC · CANYON-B · GOBAI | ML mapping of DIC to 1 500 m · Bayesian NN ensemble T,S,O₂ → nutrients, TA, DIC, pH, pCO₂ · RF+FNN gridded O₂ | GLODAP; BGC-Argo (556 active floats, Jun 2025) | DIC increase 3.2 ± 0.7 PgC/yr 2004–19 | Keppler 2023; Bittig 2018; Sharp 2023 |
| Atmospheric O₂/N₂ · inversions | Mass balance on APO · Bayesian transport inversion | APO records · atmospheric CO₂ | Global decadal ±0.4–0.5 · ±0.3–0.4 GtC/yr | GCB2025 Table 6 |
Sources: GCB2025 §2.5 and Table 6; ESSD 17:6071 (SJTU-AViT); ESSD 16:2047 (GLODAPv2.2023); Science aau5153; AGU Adv. 2023AV000875; GBC 2022GB007677; Front. Mar. Sci. 2018 (CANYON-B); ESSD 15:4481; OneArgo status Jun 2025.
Climate prediction landscape · 1 Sep 2026 · 28
D · Carbon sink


--- SPEAKER NOTES ---
KEY POINT: At the surface, the ocean sink is estimated by a family of machine-learning interpolations of sparse ship data; in the interior, by chemical regressions on repeat ship surveys and neural networks that act as ‘virtual sensors’.
TERMS:
• Interpolation — Filling in a map where there are no measurements, using relationships to variables that are measured everywhere (temperature, salinity, chlorophyll).
• Self-organising map (SOM) — An unsupervised method that groups the ocean into provinces with similar behaviour; a separate neural network is then fitted per province.
• FFNN — Feed-forward neural network — the basic multilayer network.
• SVR, gradient boosting, XGBoost — Classical machine-learning regressors (support-vector regression and boosted decision trees).
• Cluster-ensemble regression — Fit many regressions on random clusterings of the data and average them.
• MLD — Mixed-layer depth — how deep the wind-stirred surface layer reaches; controls how much CO₂-rich deep water is exposed.
• xCO₂ — The CO₂ mole fraction in the air above the ocean.
• Carbonate system (pH, Ω) — The chemistry of dissolved CO₂: pH is acidity; Ω (omega) is the saturation state that determines whether shells can form.
• Hybrid physics + data (LDEO-HPD) — Take a physics model's output and learn only its errors against the data.
• Vision transformer (ViT) product — The first pCO₂ map produced by a transformer trained on satellite-like inputs.
• eMLR(C*) — Extended multiple linear regression on the tracer C* — a chemical bookkeeping method that isolates human-added carbon from natural variability between two ship surveys.
• GLODAP — Global Ocean Data Analysis Project: the quality-controlled archive of ship-based interior chemistry (1 108 cruises, >1.4 million samples).
• DIC / TA — Dissolved inorganic carbon and total alkalinity — the two master variables of ocean carbon chemistry.
• CANYON-B — A Bayesian neural network that predicts nutrients and carbon chemistry from temperature, salinity and oxygen — turning an oxygen sensor on a float into a nutrient and CO₂ sensor.
• BGC-Argo — Argo floats fitted with biogeochemical sensors (oxygen, nitrate, pH, chlorophyll); 556 active in mid-2025 against a target of 1 000.
• Revelle factor — A measure of how much the ocean's chemistry resists further CO₂ uptake; it rises as the ocean absorbs more.
• Inversion (atmospheric) — Working backwards from measured atmospheric CO₂ and winds to infer where the sources and sinks are.
POINTS:
• All nine GCB ‘products’ are machine-learning fits to SOCAT — which is why sampling bias directly becomes sink bias.
• The interior methods find human carbon accumulating ~15 % slower than the rise in atmospheric CO₂ would imply, a first sign of saturating chemistry.
• The independent checks — atmospheric oxygen, inversions — are what the GCB uses to arbitrate between products and models.


==================== SLIDE 29 ====================

--- SLIDE TEXT (as rendered) ---
Predicting the sink: ESM projections, emergent constraints, 2–6 years of initialized skill — and no ML projection
| Approach | Result | Notes |
| --- | --- | --- |
| CMIP6 ESMs to 2100 (AR6 Ch. 5) | Sink declines to 0.6 ± 0.2 GtC/yr by 2100 under SSP1-2.6; peaks ~2080 at 5.4 ± 0.4 GtC/yr under SSP5-8.5; cumulative uptake since 1850 saturates at ~290 ± 30 (SSP1-2.6) vs 520 ± 40 GtC (SSP5-8.5) | Mechanisms: rising Revelle factor (buffer loss), warming (solubility, stratification), MOC weakening; AMOC hosing gives ~linear uptake reduction (Schaumann & Alastrué de Asenjo, PNAS 2025); biological-pump response low confidence |
| Emergent constraint (Terhaar et al. 2022) | Southern Ocean SSS + AMOC at 26.5°N + global Revelle factor → cumulative 2020–2100 uptake 173 ± 8 (SSP1-2.6), 277 ± 9 (SSP2-4.5), 445 ± 12 PgC (SSP5-8.5) | 9–11 % larger than unconstrained; uncertainty cut 32–62 % |
| Net zero / overshoot (ZECMIP; AR6) | ZEC50 after 1 000 PgC: −0.36 to +0.29 °C (mean −0.07); the ocean keeps absorbing after emissions cease | Under strong overshoot (SSP5-3.4-OS) land and ocean switch to a transient source (medium confidence) |
| Initialized decadal prediction (Li 2019; Lovenduski 2019; Ilyina 2021) | Global flux skill ~2 yr in single systems, up to 6 yr multi-model; longer regionally (N. Atlantic, subpolar Southern Ocean) | Skill inherited from the initialized physical state (DIC/TA memory), not from initialized BGC |
| ML post-processing (Sospedra-Alfonso et al., AIES 2025) | Encoder–decoder ANN correcting CanESM5 emission-driven flux forecasts | Year-1 RMSE halved to ~0.5 PgC/yr; <1.0 PgC/yr for 5 yr; ACC > 0.5 (yr 1), > 0.3 (yrs 1–4) |
| GCB annual projection | FFNN (2–5 neurons; inputs atmospheric CO₂, spring ONI, fossil emissions) averaged with ESM decadal-prediction systems | 2025: 3.2 ± 0.4 GtC/yr |
| ML emulators of ocean BGC | O2EMU (Zhang, Ito & Bracco, ERL 2026) replaces ESM O₂ parameterisations with learned relationships: inter-model spread −70–75 %, RMSE −50–60 % | No verified ML projection of the 2100 ocean sink by scenario exists; atmospheric ML emulators carry no carbon cycle |
| mCDR monitoring (OAE MRV) | Removal cannot be measured directly (signal ≪ variability; equilibration displaced in space and time); MRV is model-based with observational anchoring | Detectability thresholds TA >10 µmol/kg, pH >0.01, fCO₂ >10 µatm (Subhas et al. 2025) — the same regional pCO₂/DIC forecasting problem at higher resolution |

Earth 2 angle
Four open problems map onto one object: bias-aware interpolation where SOCAT is empty (a latent that already knows SST/SSS/SSH/MLD, colour and interior BGC); separating thermal from non-thermal pCO₂ and variability from trend; closing surface flux against interior DIC/TA accumulation (GCB’s 10 % GOBM scaling is a placeholder for this); and 2–6-year regional predictability inherited from initialized physics.
Sources: IPCC AR6 WGI Ch. 5; Biogeosciences 19:4431 (2022); BG 17:2987 (ZECMIP); Sci. Adv. aav6471; ESD 10:45; GRL 2020GL090695; AIES 2024-0107; ERL 2026 (O2EMU); PNAS 2419543122; BG 22:5511 (2025).
Climate prediction landscape · 1 Sep 2026 · 29
D · Carbon sink


--- SPEAKER NOTES ---
KEY POINT: By 2100 the ocean sink either dwindles to a fifth of today's (low emissions) or nearly doubles (high emissions); it can be predicted 2–6 years ahead from the ocean's physical state — and there is no machine-learning projection of it at all.
TERMS:
• Concentration-driven — Climate-model runs where atmospheric CO₂ is prescribed rather than computed from emissions.
• Buffer capacity — The ocean's chemical ability to absorb CO₂ without large pH change; it declines as CO₂ accumulates (rising Revelle factor).
• Stratification — Warmer surface water is lighter and mixes less with the deep, slowing carbon transfer downward.
• MOC / ventilation — The overturning circulation carries surface carbon into the deep (‘ventilating’ the interior); weakening it slows uptake.
• Hosing experiment — Adding fresh water to the North Atlantic in a model to weaken the AMOC and see what happens.
• Biological pump — Plankton fix carbon at the surface and sink; the process moves carbon to depth.
• Cumulative uptake — Total carbon absorbed over a period, e.g. 2020–2100.
• ZECMIP / ZEC50 — Zero Emissions Commitment experiments: what happens to temperature in the 50 years after emissions stop (answer: roughly flat).
• SSP5-3.4-OS — A strong-overshoot scenario in which emissions peak high then go sharply negative; land and ocean then temporarily release carbon.
• Perfect-model / potential predictability — The upper bound on predictability when a model predicts itself; realised skill against real data is lower.
• Encoder–decoder ANN post-processing — A neural network that corrects a physics model's decadal carbon-flux forecast.
• ONI — Oceanic Niño Index — the ENSO state used as a predictor for next year's sink.
• O2EMU — A 2026 emulator that replaces a model's oxygen scheme with learned relationships, shrinking model disagreement 70 %.
• mCDR / OAE / MRV — Marine carbon-dioxide removal; ocean alkalinity enhancement (adding minerals to absorb more CO₂); measurement, reporting and verification.
POINTS:
• Projection: 0.6 GtC/yr by 2100 under low emissions, peaking at 5.4 around 2080 under high — driven by chemistry, warming and circulation.
• Prediction: ~2 years of skill for the global flux, up to 6 in multi-model systems; skill comes from the initialised physics (heat, circulation), not the biology.
• An ML post-processor halves the year-1 error of a physics forecast — the pattern seen elsewhere: ML wins as a corrector, not yet as a projector.
• Earth 2 angle: four problems (gap-filling bias, trend-vs-variability attribution, surface-vs-interior closure, regional decadal skill) all reduce to having a consistent latent of physics, colour and interior chemistry.