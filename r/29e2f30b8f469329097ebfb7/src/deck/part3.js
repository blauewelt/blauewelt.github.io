// Part 3: Section D (ocean carbon sink), E (AMOC), F (ocean biosphere)
module.exports = function (pres, h) {
  const { base, title, table, card, stat, text, tag, divider, barChart, sourceLine, C, HF, BF } = h;

  // ================= D. Ocean carbon sink =================
  divider('D', 'The ocean carbon sink: how much will the ocean keep absorbing?', 'Every reference surface-flux product is already a statistical or machine-learning fit to SOCAT (7 of 9 are neural-network/ML methods); the open problems are bias, the interior and decadal prediction.', [
    'State: Global Carbon Budget 2025, the model–product discrepancy, and the 2023 stall',
    'Methods: pCO₂ interpolation products, interior-carbon inversions, autonomous platforms',
    'Prediction: ESM projections to 2100, emergent constraints, initialized decadal skill — and what ML has not done',
  ]);

  // ---------- State: GCB2025 numbers + chart ----------
  {
    const s = base('D · Carbon sink');
    title(s, 'State of the sink: Global Carbon Budget 2025 — 3.2 ± 0.4 GtC/yr, "stagnant since 2016"', 'Bars: un-adjusted ensembles by decade, GtC/yr (GCB2025 Table 6). GOBMs = 10 global ocean biogeochemistry models; products = 9 SOCAT-trained fCO₂ interpolations.');
    const labels = ['1990s', '2000s', '2010s', '2015–2024', '2024'];
    barChart(s, {
      x: 0.5, y: 1.55, w: 6.6, h: 3.6, labels, axis: 'OCEAN SINK BY DECADE (GtC/yr)', labW: 1.15, valW: 0.4,
      colors: [C.teal, C.amber, C.purple], fmt: v => v.toFixed(1),
      series: [
        { name: 'fCO₂ products (statistical/ML, 9)', values: [2.3, 2.5, 3.1, 3.3, 3.5] },
        { name: 'GOBMs (10)', values: [2.0, 2.2, 2.6, 2.7, 2.9] },
        { name: 'Atmospheric O₂', values: [2.0, 2.8, 3.4, 3.5, null] },
      ],
    });
    text(s, 'Product–GOBM offset grew from 0.28 (1990s) to 0.59 GtC/yr (2015–2024); trends since 2002 differ 1.6× (0.27 vs 0.46 GtC/yr/decade). GCB2025 now scales GOBMs up 10 % (interior-carbon, O₂ and inversion evidence) and adds a +0.18 × 7/9 GtC/yr warm-layer/cool-skin correction to products.', { x: 0.5, y: 5.2, w: 6.6, h: 0.9, fontSize: 9, color: C.mute, italic: true });
    stat(s, { x: 7.35, y: 1.55, w: 2.65, h: 1.3, value: '3.4 ± 0.4', label: 'GtC/yr in 2024; 3.2 ± 0.4 for 2015–2024 = 29 % of anthropogenic emissions; 2025 projection 3.2', color: C.teal, vfs: 22 });
    stat(s, { x: 10.15, y: 1.55, w: 2.68, h: 1.3, value: '200 ± 35', label: 'GtC cumulative 1850–2024 (27 % of emissions); ocean-borne fraction shows "no evidence of a sustained decrease"', color: C.teal, vfs: 22 });
    stat(s, { x: 7.35, y: 3.0, w: 2.65, h: 1.3, value: '−0.27 ± 0.13', label: 'PgC/yr: 2023 non-polar sink weaker than expected despite El Niño — record subtropical N. Atlantic SST (Müller et al., Nat. Clim. Change 2025)', color: C.amber, vfs: 20 });
    stat(s, { x: 10.15, y: 3.0, w: 2.68, h: 1.3, value: '−7.1 %', label: 'climate-change effect on the 2015–2024 sink in GOBMs (−0.20 ± 0.05 GtC/yr vs CO₂-only runs)', color: C.amber, vfs: 22 });
    card(s, { x: 7.35, y: 4.45, w: 5.48, h: 2.2, head: 'Why they disagree', headFs: 11.5, fs: 9.5, body: [
      'Extra-tropical products show a larger sink since ~2002; Southern Ocean winter under-sampling biases FFNN reconstructions high by 16–29 %; subsampling inflates product trends 20–35 % globally, 50–130 % in the Southern Ocean.',
      'Eddy resolution: a 0.1° Southern Ocean run raises anthropogenic uptake 10 % (Patara et al. 2026). Hybrid constraint (Mayot et al. 2024): 2000–2022 trend 0.42 ± 0.06 GtC/yr/decade.',
      'SOCAT v2026: 44 M observations (1957–2025), but GCB2025 finds coverage back to mid-2000s levels.',
    ], bullets: true });
    sourceLine(s, 'Sources: Friedlingstein et al., ESSD 18:3211 (GCB2025, final 13 May 2026); Nat. Clim. Change s41558-025-02380-4; Nat. Commun. 2024 (Mayot); J. Climate 2026 (Patara); Phil. Trans. A 2023 (Hauck); Commun. Earth Environ. 2024 (Zhong); SOCAT v2026 release.');
  }

  // ---------- Methods table ----------
  {
    const s = base('D · Carbon sink');
    title(s, 'How the sink is estimated: ML interpolation at the surface, tracer regressions in the interior', 'Common inputs for surface products: SST, SSS, MLD, chlorophyll, atmospheric xCO₂, position/time; fluxes harmonised via SeaFlux');
    const rows = [
      ['VLIZ/MPI-SOMFFN', 'Self-organising map (provinces) + FFNN per province', 'SOCAT fCO₂ + drivers', '1°, monthly, 1982–', 'Landschützer 2016'],
      ['CSIR-ML6', 'Ensemble of 6 (2 clusterings × FFNN / SVR / gradient boosting)', 'as above', '1°, monthly', 'Gregor 2019'],
      ['OceanSODA-ETHZ v2', 'GRaCER cluster-ensemble regression; full carbonate system (pH, Ω)', 'SOCAT + GLODAP TA', '1°, monthly, 1985–', 'Gregor & Gruber 2021; Gregor 2024'],
      ['CMEMS-LSCE-FFNNv2', '100-member FFNN ensemble, open + coastal, per-pixel σ', 'SOCAT; reanalysis + satellite', '1° (Chau 2022); 0.25° version (Chau 2024)', 'Chau 2022; Chau 2024'],
      ['LDEO-HPD', 'Hybrid physics + data: XGBoost on GOBM–SOCAT residuals', 'GOBM output + SOCAT', '1°, monthly, 1959–', 'Gloege 2022'],
      ['pCO₂-Residual (in LDEO-HPD) · Jena-MLS · NIES-ML3 · JMA-MLR · UExP-FNN-U', 'Thermal component removed then XGBoost · mixed-layer scheme (not ML) · ML with modelled trends · multiple linear regression with skin correction · FFNN on skin-corrected SOCAT', 'SOCAT', '1°', 'Bennington 2022; Rödenbeck 2022; Zeng 2022; Iida 2021; Watson 2020 / Ford 2024'],
      ['SJTU-AViT (vision-transformer product)', 'Vision transformer, 10 blocks, 16 heads, ~115 M params; inputs + sensitivity derivatives', 'SST/SSS/Chl/MLD/xCO₂', '1°, monthly, 1982–2023; RMSE 18.3 µatm, R² 0.82', 'Zhang 2025 (ESSD)'],
      ['GOBM ensemble (10 models)', 'NEMO-PISCES, MOM6-COBALT, MPIOM-HAMOCC, FESOM-REcoM, CESM-ETHZ (BEC), PlankTOM12, …', 'Atmospheric reanalysis forcing + xCO₂', '≈1°, 1959–; systematic low bias 10–20 %', 'GCB2025'],
      ['eMLR(C*) interior inversion', 'Regression on tracer combinations from repeat hydrography', 'GLODAP (current archive v2.2023: 1 108 cruises, >1.4 M samples, 1972–2021)', 'ΔC_ant per decade: 34 ± 4 PgC 1994–2007; 15 ± 11 % below CO₂-proportional expectation 2004–14', 'Gruber 2019; Müller 2023'],
      ['MOBO-DIC · CANYON-B · GOBAI', 'ML mapping of DIC to 1 500 m · Bayesian NN ensemble T,S,O₂ → nutrients, TA, DIC, pH, pCO₂ · RF+FNN gridded O₂', 'GLODAP; BGC-Argo (556 floats with ≥2 BGC sensors, Jun 2025)', 'DIC increase 3.2 ± 0.7 PgC/yr 2004–19', 'Keppler 2023; Bittig 2018; Sharp 2023'],
      ['Atmospheric O₂/N₂ · inversions', 'Mass balance on APO · Bayesian transport inversion', 'APO records · atmospheric CO₂', 'Global decadal ±0.4–0.5 · ±0.3–0.4 GtC/yr', 'GCB2025 Table 6'],
    ];
    table(s, ['Method / product', 'Model class', 'Inputs', 'Output / period / uncertainty', 'Reference'], rows, { y: 1.5, colW: [2.3, 3.6, 2.2, 2.6, 1.63], fs: 9.5 });
    sourceLine(s, 'Sources: GCB2025 §2.5 and Table 6; ESSD 17:6071 (SJTU-AViT); ESSD 16:2047 (GLODAPv2.2023); Science aau5153; AGU Adv. 2023AV000875; GBC 2022GB007677; Front. Mar. Sci. 2018 (CANYON-B); ESSD 15:4481; OneArgo status Jun 2025.');
  }

  // ---------- Projection & prediction ----------
  {
    const s = base('D · Carbon sink');
    title(s, 'Predicting the sink: ESM projections, emergent constraints, 2–6 years of initialized skill — and no ML projection');
    const rows = [
      ['CMIP6 ESMs to 2100 (AR6 Ch. 5)', 'Sink declines to 0.6 ± 0.2 GtC/yr by 2100 under SSP1-2.6; peaks ~2080 at 5.4 ± 0.4 GtC/yr under SSP5-8.5; cumulative uptake since 1850 saturates at ~290 ± 30 (SSP1-2.6) vs 520 ± 40 GtC (SSP5-8.5)', 'Mechanisms: rising Revelle factor (buffer loss), warming (solubility, stratification), MOC weakening; AMOC hosing gives ~linear uptake reduction (Schaumann & Alastrué de Asenjo, PNAS 2025); biological-pump response low confidence'],
      ['Emergent constraint (Terhaar et al. 2022)', 'Southern Ocean SSS + AMOC at 26.5°N + global Revelle factor → cumulative 2020–2100 uptake 173 ± 8 (SSP1-2.6), 277 ± 9 (SSP2-4.5), 445 ± 12 PgC (SSP5-8.5)', '9–11 % larger than unconstrained; uncertainty cut 32–62 %'],
      ['Net zero / overshoot (ZECMIP; AR6)', 'ZEC50 after 1 000 PgC: −0.36 to +0.29 °C (mean −0.07); the ocean keeps absorbing after emissions cease', 'Under strong overshoot (SSP5-3.4-OS) land and ocean switch to a transient source (medium confidence)'],
      ['Initialized decadal prediction (Li 2019; Lovenduski 2019; Ilyina 2021)', 'Global flux skill ~2 yr in single systems, up to 6 yr multi-model; longer regionally (N. Atlantic, subpolar Southern Ocean)', 'Skill inherited from the initialized physical state (DIC/TA memory), not from initialized BGC'],
      ['ML post-processing (Sospedra-Alfonso et al., AIES 2025)', 'Encoder–decoder ANN correcting CanESM5 emission-driven flux forecasts', 'Year-1 RMSE halved to ~0.5 PgC/yr; <1.0 PgC/yr for 5 yr; ACC > 0.5 (yr 1), > 0.3 (yrs 1–4)'],
      ['GCB annual projection', 'FFNN (2–5 neurons; inputs atmospheric CO₂, spring ONI, fossil emissions) averaged with ESM decadal-prediction systems', '2025: 3.2 ± 0.4 GtC/yr'],
      ['ML emulators of ocean BGC', 'O2EMU (Zhang, Ito & Bracco, ERL 2026) replaces ESM O₂ parameterisations with learned relationships: inter-model spread −70–75 %, RMSE −50–60 %', 'No verified ML projection of the 2100 ocean sink by scenario exists; atmospheric ML emulators carry no carbon cycle'],
      ['mCDR monitoring (OAE MRV)', 'Removal cannot be measured directly (signal ≪ variability; equilibration displaced in space and time); MRV is model-based with observational anchoring', 'Detectability thresholds TA >10 µmol/kg, pH >0.01, fCO₂ >10 µatm (Subhas et al. 2025) — the same regional pCO₂/DIC forecasting problem at higher resolution'],
    ];
    table(s, ['Approach', 'Result', 'Notes'], rows, { y: 1.35, colW: [2.6, 5.2, 4.53], fs: 9.5 });
    card(s, { x: 0.5, y: 5.55, w: 12.33, h: 1.1, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle', headFs: 11.5, fs: 9.5, body: 'Four open problems map onto one object: bias-aware interpolation where SOCAT is empty (a latent that already knows SST/SSS/SSH/MLD, colour and interior BGC); separating thermal from non-thermal pCO₂ and variability from trend; closing surface flux against interior DIC/TA accumulation (GCB’s 10 % GOBM scaling is a placeholder for this); and 2–6-year regional predictability inherited from initialized physics.' });
    sourceLine(s, 'Sources: IPCC AR6 WGI Ch. 5; Biogeosciences 19:4431 (2022); BG 17:2987 (ZECMIP); Sci. Adv. aav6471; ESD 10:45; GRL 2020GL090695; AIES 2024-0107; ERL 2026 (O2EMU); PNAS 2419543122; BG 22:5511 (2025).');
  }

  // ================= E. AMOC =================
  divider('E', 'The AMOC: decline, hiatus or tipping?', 'Direct measurement is barely two decades old; the 2026 literature splits on whether a 20th-century decline has happened at all.', [
    'Observations: RAPID, OSNAP, the 2026 western-boundary synthesis, fingerprints',
    'Projections: AR6 baseline, "weakened-but-stable" vs "on tipping course", statistical early warning and its critics',
    'Prediction methods, ML contributions, and what a learned interior representation could add',
  ]);

  // ---------- Observations ----------
  {
    const s = base('E · AMOC');
    title(s, 'What is actually measured: 17 Sv at 26.5°N, a marginal trend, and contested fingerprints');
    stat(s, { x: 0.5, y: 1.35, w: 2.95, h: 1.3, value: '17.0 ± 2.8 Sv', label: 'RAPID-MOCHA-WBTS 26.5°N mean and SD, Apr 2004–Jan 2023 (data v2023.1; v2024.1 to Mar 2024 released Sep 2025)', color: C.teal, vfs: 20 });
    stat(s, { x: 3.6, y: 1.35, w: 2.95, h: 1.3, value: '−1.0 Sv/decade', label: '[−0.4 to −1.6], 2004–2023, significant at 95 % ("only marginally" per Volkov 2024); 2011–21 essentially flat (−0.1 Sv/decade)', color: C.amber, vfs: 20 });
    stat(s, { x: 6.78, y: 1.35, w: 2.95, h: 1.3, value: '16.5 ± 3.3 Sv', label: 'OSNAP subpolar MOC, Aug 2014–Jul 2022, no weakening trend; overturning mostly east of Greenland', color: C.teal, vfs: 20 });
    stat(s, { x: 9.88, y: 1.35, w: 2.95, h: 1.3, value: 'early 2040s', label: 'when RAPID’s signal-to-noise ratio exceeds 2 at the current rate (2042 Ekman-removed, 2052 raw; McCarthy et al. 2025); a ~5 Sv/decade collapse would show in 10–15 yr', color: C.purple, vfs: 22 });
    const rows = [
      ['Mooring arrays', 'RAPID 26.5°N (2004–); OSNAP (2014–); MOVE 16.5°N (2000–); SAMBA/AXMOC 34.5°S 17.0 ± 1.6 Sv; overturning freshwater transport F_ov −0.15 ± 0.08 Sv (total −0.02; Pita 2024)', 'Direct; 20 yr too short; deep eastern moorings removed 2022 and replaced by climatology; Florida Current geomagnetic correction cut the 2004–22 trend by ~40 %'],
      ['Western-boundary synthesis (Xing et al., Sci. Adv. Apr 2026)', 'MOVE −0.67 ± 0.13, RAPID −0.26 ± 0.07, Line W −0.45 ± 0.17, Scotian −0.10 ± 0.17 Sv/yr: "meridionally consistent decline" in deep western overturning, shoaling ~1.7 m/yr', 'Western boundary ≠ total AMOC; partly offset by eastern compensation'],
      ['Heat-flux fingerprint (Terhaar, Vogt & Foukal, Nat. Commun. Jan 2025)', '24 CMIP6 ESMs relate decadal air–sea heat flux to AMOC; applied to ERA5/JRA-55: no weakening at 26.5°N over 1963–2017', 'Uncertainty ±2 Sv (2σ), possible ~1 Sv low bias recently; decadal-to-centennial scales only'],
      ['SST / proxy fingerprints (Caesar 2018, 2021)', 'Subpolar cold blob + Gulf Stream warming → ~3 ± 1 Sv (15 %) weakening since mid-20th century; "weakest in the last millennium"', 'Kilbourne 2022: proxy selection incomplete; McMonigal 2025: fingerprints forcing-dependent; Rahmstorf & Caesar 2026 Bayesian "opinion" (~2 ± 1 Sv) declined by the Ocean Science editor after two negative referee reports'],
      ['Water-mass transformation (Li et al., preprint Mar 2026)', 'IAPv4.2/EN4/Ishii/Argo + flux reanalyses since 1940: declines 8.3 Sv/century at 26°N, 13.7 at 34.5°S (16–23 %), accelerating post-2004', 'Not peer reviewed; mixing assumptions'],
      ['Reanalyses (GloSea, ORAS5, ECCO, GLORYS)', 'Disagree on multidecadal trends; F_ovS declining −1.20 mSv/yr over 40 yr (van Westen 2024)', 'Initialisation shock; no consensus trend'],
    ];
    table(s, ['Approach', 'Result', 'Limitation'], rows, { y: 2.8, colW: [2.7, 5.6, 4.03], fs: 9.5 });
    sourceLine(s, 'Sources: RAPID README Jan 2026; GRL 2025GL115055 (McCarthy); Nat. Commun. s41467-024-54903-w (Lee), s41467-024-51879-5 (Volkov), s41467-024-55297-5 (Terhaar); Sci. Adv. adz7738 (Xing); GRL 2025 (Fu/Lozier); Front. Mar. Sci. 2024 (Pita); Nature 2018, Nat. Geosci. 2021/2022; EGUsphere 2026-2110.');
  }

  // ---------- Projections & tipping debate ----------
  {
    const s = base('E · AMOC');
    title(s, 'Projections and the tipping debate: AR6 baseline, two camps, and the statistics that do not hold up', 'IPCC AR6: very likely to weaken over the 21st century; medium confidence of no abrupt collapse before 2100; CMIP6 weakening ~24 % (low) to ~39 % (high emissions)');
    card(s, { x: 0.5, y: 1.5, w: 6.05, h: 2.65, fill: C.tealLight, headColor: C.navy, head: '"Weakened but stable"', headFs: 12, fs: 9.3, body: [
      'Baker et al. (Nature, Feb 2025): 34 CMIP6 models at 4×CO₂ + 7 under 0.3 Sv hosing weaken 20–81 % (mean 54 %) but wind-driven Southern Ocean upwelling sustains 2–13 Sv; a Pacific MOC emerges in ~91 % of runs. Critics: the surviving cell is not the density-driven part; runs short, non-eddying.',
      'Greenland melt (Mehling & Dijkstra, GRL 2026, 0.1° POP): realistic runoff adds only 0.6 ± 0.2 Sv extra weakening by 2100 — background stratification matters more than resolution.',
      'Observational: Terhaar 2025, Volkov 2024, OSNAP — no strong forced decline detected yet.',
    ], bullets: true });
    card(s, { x: 6.78, y: 1.5, w: 6.05, h: 2.65, fill: C.redLight, headColor: C.red, head: '"On tipping course"', headFs: 12, fs: 9.3, body: [
      'van Westen, Kliphuis & Dijkstra (Sci. Adv. 2024): CESM quasi-equilibrium hosing → collapse; freshwater transport at 34°S (F_ovS) minimum leads tipping by ~25 yr; reanalysis F_ovS falling. Collapse reproduced at 0.1° (GRL 2025); Gulf Stream jumps 219 km in 2 yr ~25 yr before collapse (2026).',
      'Rate-induced tipping (van Westen, Börner & Dijkstra, Nat. Clim. Change, Aug 2026): AMOC survives to +5.5 °C at +0.5 ppm/yr but collapses near +2 °C at ≥2.5 ppm/yr (real world ~2.6). Depends on artificial hosing / model freshwater bias.',
      'Drijfhout et al. (ERL 2025): deep mixing collapses mid-century; northern overturning <6 Sv after 2100 in all SSP5-8.5 models. Oh et al. (Nat. Commun. 2025): noise-induced tipping even after CO₂ stabilises. Holden/Lenton et al. (preprint Jun 2026): ~10 % (23 % with more Greenland melt) already committed.',
    ], bullets: true });
    card(s, { x: 0.5, y: 4.3, w: 6.05, h: 2.35, head: 'Statistical early warning — and why it is distrusted', headFs: 11.5, fs: 9.3, body: [
      'Ditlevsen & Ditlevsen (Nat. Commun. 2023): variance/autocorrelation of an SST fingerprint extrapolated to a saddle-node → collapse best estimate 2057–2065, 95 % CI 2037–2109 (press release: 2025–2095).',
      'Ben-Yami et al. (Sci. Adv. 2024): same method, different SST datasets/fingerprints → 2037–2085 (HadISST) but 2131–2915 (HadCRUT5) and 3047–4781 (ERSSTv5): "uncertainties too large to reliably estimate tipping times". Rietkerk et al. (2025): EWS trends arise without tipping.',
      'Hansen et al. 2025 ("shutdown likely within 20–30 years") rests on ice-melt scenarios, not new AMOC observations; mainstream reactions place imminent shutdown outside the plausible range.',
    ], bullets: true });
    card(s, { x: 6.78, y: 4.3, w: 6.05, h: 2.35, fill: C.amberLight, headColor: C.amber, head: 'Where the two camps actually disagree', headFs: 11.5, fs: 9.3, body: [
      'Model freshwater bias: 34.5°S observations (AXMOC, Pita 2024) show southward F_ovS (bistable regime) — opposite to most CMIP models, which are biased stable.',
      'Eddies and boundary currents (collapse survives at 0.1°; Greenland impact background-dominated) and run length (Baker’s 4×CO₂ runs are short).',
      'Forcing trajectory is now a state variable (rate-induced tipping) — systems conditioning on current state only will miss it.',
      'Sub-polar gyre convection collapse is a separate, faster tipping element (Swingedouw 2021; Drijfhout 2025).',
    ], bullets: true });
    sourceLine(s, 'Sources: IPCC AR6 WGI Ch. 9; Nature s41586-024-08544-0; GRL 2026GL122545; Sci. Adv. adk1189; Commun. Earth Environ. s43247-026-03309-1; Nat. Clim. Change s41558-026-02730-w; ERL 20:094062; Nat. Commun. s41467-025-66494-1; EarthArXiv 13698; Nat. Commun. s41467-023-39810-w; Sci. Adv. adl4841; Nat. Clim. Change s41558-025-02328-8.');
  }

  // ---------- Prediction methods & ML ----------
  {
    const s = base('E · AMOC');
    title(s, 'Predicting the AMOC: initialized systems, physical indicators, and the first ML reconstructions');
    const rows = [
      ['Initialized decadal prediction (DePreSys, CESM-DPLE, CMIP6 DCPP)', 'Coupled ESM from observed state', 'Multi-year state', '2–10 yr', 'Skill for subpolar OHC at lead years 2–10; AMOC itself rarely verified — record too short', 'Carmo-Costa 2025; Yeager 2018'],
      ['Sea-level fingerprint (GFDL SPEAR)', 'US East-Coast coastal sea level', 'AMOC-linked component', '3–5 yr practical (5–7 perfect-model)', 'Skilful multi-year coastal sea-level prediction', 'Commun. Earth Environ. 2023'],
      ['Physics-based indicators', 'F_ovS (34°S overturning freshwater transport); eastern-subpolar freshwater convergence; Gulf Stream latitude; Irminger/Nordic mixed-layer depth', 'Tipping proximity', '~25 yr lead (CESM)', 'Observed F_ovS trend negative; optimal observation locations for EWS mapped (Smolders 2025)', 'van Westen 2024/2026; Shin 2025'],
      ['ML state reconstruction (Wölker, Rath, Renz & Biastoch, Ocean Sci. 2025)', 'SUSTeR graph NN on unstructured Argo profiles + wind stress + boundary currents, trained on VIKING20X, applied at 26.5°N', 'Monthly–seasonal transport', 'now-cast', '~80 % explained variance at seasonal scale, errors <1 Sv; 74 % monthly; weak at 10-day and decadal scales (training samples)', 'OS 21:3541'],
      ['DL reconstruction since 1900 (Michel et al., ERL 2025)', 'Surface fields → AMOC 20–60°N, trained on climate models', 'Trend', 'hindcast', 'Agrees with RAPID at 26.5°N where proxy indices are criticised; "confirms" projected 21st-century decline', 'ERL 20:064036'],
      ['ML tipping precursors (Huang 2024; Zhang 2025; Nathaniel 2026)', 'CNN classifiers for rate-induced tipping; CNN transition probabilities in a calibrated AMOC model; Koopman EWS with learned embeddings', 'P(transition)', 'tens of model years', 'Beat classical critical-slowing-down indicators in models; no observational validation', 'Nat. Mach. Intell. 2024; arXiv 2509.06450, 2608.14716'],
      ['Emulators / digital twins', '—', '—', '—', 'No peer-reviewed AMOC-specific ML emulator with verified skill found as of Sep 2026; Samudra carries full-depth velocity so AMOC is diagnosable but unvalidated', '—'],
    ];
    table(s, ['Method', 'Signal / model', 'Estimates', 'Horizon', 'Result', 'Reference'], rows, { y: 1.35, colW: [2.5, 3.0, 1.2, 1.15, 3.2, 1.28], fs: 9.5 });
    card(s, { x: 0.5, y: 5.55, w: 12.33, h: 1.15, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle', headFs: 11.5, fs: 9.3, body: 'Sparse-to-transport inversion is the natural read-out for an interior-ocean representation: array-independent AMOC estimates at any latitude (incl. 34.5°S, where F_ovS matters and SAMBA is intermittent); separating boundary redistribution from basin-wide change; forced-vs-internal attribution learned across CMIP6/OMIP ensembles; and physically grounded, jointly tracked indicators instead of extrapolated variance. Verification must run through DCPP subpolar-OHC and US-East-Coast sea-level hindcasts — the only quantities with demonstrated 3–10-year skill.' });
    sourceLine(s, 'Sources: ESD 16:1001; BAMS 2018; NOAA climate.gov (SPEAR); Sci. Adv. adk1189; arXiv 2503.22111; GRL 2025GL116242; OS 21:3541; ERL add7f0; Nat. Mach. Intell. s42256-024-00937-0; arXiv 2509.06450, 2608.14716.');
  }

  // ================= F. Ocean biosphere =================
  divider('F', 'Can we predict the ocean biosphere?', 'Three different problems hide under one question: retrieval of the present state, seasonal forecasting, and centennial projection.', [
    'What is predicted and for how long: chlorophyll, NPP, oxygen, pH, marine heatwaves, fish',
    'Process models and CMIP6/FishMIP projections — pH deterministic, NPP sign unknown',
    'Where ML has landed: retrieval, virtual sensors, emulators, MHW forecasting, the first ocean-colour foundation model',
  ]);

  // ---------- Predictability horizons ----------
  {
    const s = base('F · Biosphere');
    title(s, 'Biological predictability is borrowed physical memory: what is predictable, where, and for how long');
    const rows = [
      ['Marine heatwaves (SST)', 'Significant skill nearly everywhere to ~2 months; 3–6 months over large areas; 6–12 months in E. tropical Pacific, parts of the Indian Ocean / Indo-Pacific and high-latitude E. Pacific; duration r = 0.83 (Jacox et al., Nature 2022, 73-member NMME). Ωarag extremes to ~12 months (Mogen 2024)', 'Worst in Southern Ocean and western boundary currents'],
      ['Chlorophyll anomalies', 'One season broadly; ~12 months in the tropical Pacific (ENSO); ~24 months in the subtropical–temperate N. Atlantic via winter re-emergence of subsurface nutrient anomalies (Park et al., Science 2019)', 'Unpredictable in winter; skill only spring–autumn; downstream skill for annual fish catch in some LMEs'],
      ['NPP anomalies', '1–3 yr where nutrient supply controls (subtropics, tropics; CESM-DPLE, Krumhardt 2020); tropical Pacific NPP hindcast skill ~3 yr vs 1 yr for SST (Séférian 2014)', '<1 yr in the subpolar Southern Ocean where light/MLD dominate'],
      ['SST, pH, O₂, NPP (surface, global mean)', '~3 yr (GFDL-ESM2M perfect model, Frölicher 2020); >10 yr for T/O₂ in the Southern Ocean and T/O₂/pH in the N. Atlantic 40–70°N', 'Perfect-model = upper bound'],
      ['Interior (below 300 m)', '>10 yr for T/O₂/pH below the thermocline, except 3–5 yr in the tropical Pacific and Indian Oceans; NE US shelf: bottom pH skilful at all 10 lead years (trend-dominated), bottom O₂/Ωarag skill gone after ~2 yr (Koul et al. 2026, MOM6-COBALT-NWA12)', 'Slow variables are more predictable than surface biology'],
      ['Forced-trend detection', 'Multivariate Rrs trends significant over 40 % of the ocean after 20 yr (Cael 2023, corrected 2024; original said 56 %); univariate chl needs >30 yr', 'CMIP6 cannot agree on the sign of global NPP change'],
      ['Operational 3-D BGC state', 'Copernicus GLOBAL BGC: NEMO-PISCES ¼°, 50 levels, 10-day daily forecast since Nov 2025; chl vs satellite r 0.81; NO₃ vs BGC-Argo r 0.98 but nitracline 30 m too shallow; O₂ r 0.96, OMZs +13 µmol/kg', 'Assimilates surface chlorophyll only; AI prediction "now under testing in different MFCs but is not yet operational" (Grégoire 2026)'],
    ];
    table(s, ['Target', 'Predictability & skill', 'Limits'], rows, { y: 1.35, colW: [2.2, 6.6, 3.53], fs: 9.5 });
    card(s, { x: 0.5, y: 5.6, w: 12.33, h: 1.05, fill: C.amberLight, headColor: C.amber, head: 'The gap in one sentence', headFs: 11.5, fs: 9.5, body: 'Every source of seasonal-plus chlorophyll skill is subsurface (MLD, nutricline, thermocline memory) — yet ML chlorophyll forecasting is trained almost entirely on surface colour and operational DA assimilates surface chlorophyll only. That is exactly what a joint physics-interior + colour + BGC representation would supply.' });
    sourceLine(s, 'Sources: Nature s41586-022-04573-9; Nat. Geosci. 2024 (Mogen); Science aav6634; GBC 2020GB006531; BG 17:2061; EGUsphere 2026-481; Nature s41586-023-06321-z + correction; Copernicus QUID 001-028; EGUsphere 2026-813.');
  }

  // ---------- Process models & projections ----------
  {
    const s = base('F · Biosphere');
    title(s, 'Process models and centennial projections: pH is deterministic, NPP has no agreed sign', 'Process BGC models (CMIP6 and regional): NEMO-PISCES, MOM6-COBALT, HAMOCC, MEDUSA, MARBL; ERSEM, Darwin — 20–50+ tracers, 2–4 phytoplankton classes');
    const rows = [
      ['Surface pH', '−0.16 ± 0.002', '−0.44 ± 0.005', 'Near-deterministic function of CO₂'],
      ['SST', '+1.42 ± 0.32 °C', '+3.47 ± 0.78 °C', 'Robust sign, magnitude spread'],
      ['Subsurface O₂ (100–600 m)', '−6.4 ± 2.9 mmol m⁻³', '−13.3 ± 5.3 mmol m⁻³', 'Robust sign'],
      ['Euphotic nitrate', '−0.52 ± 0.23', '−1.06 ± 0.45 mmol m⁻³', 'Robust sign'],
      [{ text: 'Global NPP', opts: { bold: true } }, { text: '−0.56 ± 4.12 %', opts: { fill: C.amberLight } }, { text: '−2.99 ± 9.11 %', opts: { fill: C.amberLight } }, { text: 'Inter-model SD straddles zero; spread grew vs CMIP5; model uncertainty > scenario uncertainty', opts: { fill: C.amberLight } }],
    ];
    table(s, ['Variable (2080–99 vs 1870–99, 13 ESMs)', 'SSP1-2.6', 'SSP5-8.5', 'Reading'], rows, { y: 1.5, colW: [3.0, 1.6, 1.7, 3.2], fs: 11 });
    text(s, 'Kwiatkowski et al., Biogeosciences 17:3439 (2020)', { x: 0.5, y: 4.2, w: 9.5, h: 0.3, fontSize: 9, color: C.mute, italic: true });
    card(s, { x: 10.2, y: 1.5, w: 2.63, h: 2.95, fill: C.card, head: 'FishMIP', headFs: 11.5, fs: 9.3, body: 'Nine marine ecosystem models × two ESMs: global animal biomass −7 % (SSP1-2.6) / −19 % (SSP5-8.5) by 2099; >80 % model agreement in most regions but ~50 % in subtropical gyres; ~29 % of cells flipped sign between CMIP5 and CMIP6 forcing (15 % decrease→increase, 14 % the reverse) (Tittensor et al., Nat. Clim. Change 2021).' });
    card(s, { x: 0.5, y: 4.65, w: 4.0, h: 2.0, head: 'Seasonal-to-decadal systems', headFs: 11, fs: 9.3, body: 'GFDL CM2.1 + COBALT initialized hindcasts (Park 2019); CESM-DPLE (Krumhardt 2020); CESM-SMYLE for MHW and Ωarag extremes (Mogen 2024); MOM6-COBALT-NWA12 downscaling SPEAR (Koul 2026). Bottleneck (Minobe et al. 2022): most S2S systems publish only SST, not MLD/currents/subsurface — throttling ecological forecasting.' });
    card(s, { x: 4.67, y: 4.65, w: 4.0, h: 2.0, head: 'Operational BGC forecasting', headFs: 11, fs: 9.3, body: 'Copernicus GLOBAL_ANALYSISFORECAST_BGC: PISCES at ¼°, 10-day 3-D forecasts of chl, NO₃, PO₄, Si, Fe, O₂, NPP, phyto/zoo, pH, pCO₂; surface-chl-only assimilation (SAM2, weekly) with 1-year climatological relaxation for nutrients, O₂ and carbonate. Seven production centres reviewed by Grégoire et al. (2026); some regional systems still run without any BGC assimilation.' });
    card(s, { x: 8.83, y: 4.65, w: 4.0, h: 2.0, fill: C.amberLight, headColor: C.amber, head: 'Where the physics helps and stops', headFs: 11, fs: 9.3, body: 'Ren, Liu & Zhang (Nat. Commun. 2026): ocean dynamics lengthen and intensify MHWs (E. tropical Pacific +45 % duration) and give the N. Atlantic ~5-yr AMOC-linked potential predictability. Ocean physics is the carrier of biological predictability; the biology adds noise and unresolved process uncertainty (sign of NPP).' });
    sourceLine(s, 'Sources: BG 17:3439; Nat. Clim. Change s41558-021-01173-9; Science aav6634; GBC 2020; Nat. Geosci. 2024; EGUsphere 2026-481; Front. Mar. Sci. 2022 (Minobe); Copernicus QUID 001-028; EGUsphere 2026-813; Nat. Commun. s41467-026-69509-7.');
  }

  // ---------- ML approaches ----------
  {
    const s = base('F · Biosphere');
    title(s, 'Where ML has actually landed in marine BGC: retrieval, virtual sensors, regional emulators, MHW nets');
    const rows = [
      ['Ocean-colour foundation model', 'Granite-Geospatial-Ocean (IBM/STFC/Exeter/PML, Sep 2025)', 'Prithvi-EO ViT-MAE, ~50 M params; ~512k 42×42 px Sentinel-3 OLCI+SLSTR patches 2017–21, stratified over 80 Longhurst provinces', 'Fine-tuned on 188 in-situ HPLC chl and 103 PP points; beats scratch NN at 25 % labels (PP); SSIM 0.88 vs 0.82', 'Surface-only retrieval, not forecasting; Apache-2.0'],
      ['Virtual sensors', 'CANYON-B (Bittig 2018); CONTENT; ESPER', 'Bayesian NN ensemble: T, S, O₂, position, date → NO₃, PO₄, Si, pH, AT, DIC', 'NO₃ RMSE 0.68 µM globally; 12× worse in Peru upwelling → regional retrains (CANYON-PU)', 'Turns a BGC-Argo O₂ float into a nutrient/carbonate float'],
      ['Gridded interior products', 'GOBAI-O₂ (Sharp 2023); Liniger 2025 (Southern Ocean export)', 'RF + FNN ensemble on ~1 000 O₂ floats (138k profiles) + 393 GLODAP cruises, mapped on Argo T/S; 1°, monthly, 0–2 km, 2004–22', 'Upper-2-km O₂ trend −1.19 ± 0.05 µmol kg⁻¹ per decade; SO export ~3.9 PgC/yr, NCP rising ~1 %/yr', 'Mapping, not prediction'],
      ['Emulators of BGC models', 'Black Sea 3-D U-Net (Smith 2026); ERSEM 1-D LSTM/CNN (Skákala 2026, PML); Neural-BGC (Ouala 2026)', '70 M-param U-Net, 16 input fields → one target (chl or a nutrient) at a time, 32-d input → 16-d forecast · LSTM over 52 tracers, 100 layers, 10 d → 22 yr', '+41 % chl / +59 % PO₄ skill vs climatology; <1 s per 16-d forecast on one GPU (NEMO-BAMHBI: ~1 h × 192 cores per model year) · beats ERSEM forecast skill 50–60 % for phyto/zoo', 'Regional / 1-D only; the global NEMO-coupled PISCES emulator (Météo-France) was announced then withdrawn (Aug 2026)'],
      ['MHW forecasting', 'Indian Ocean U-Net (Env. Data Sci. 2026); Ocean-E2E hybrid (Shu 2025)', 'U-Net on GLORYS SST + SSH · differentiable advection + neural DA, 0.5° global', 'ACC > 0.5 to week 5–6 (persistence: week 3); BSS > ECMWF at short leads · ~10 % RMSE gain vs ECMWF S2S; +15–17 % CSI for extremes vs the best DL baseline', 'Context: ~82 % of the ocean experienced MHW conditions in H1 2026 (Copernicus)'],
      ['Chl / NPP forecasting', 'CNN on LME chl (Park, Park, Ham 2025); NPPCast (Li 2025)', 'Small CNN, 1–24 months · causal-dilated CNN pretrained on CESM2 NPP, fine-tuned on satellite NPP', 'Significant annual skill in 13 LMEs, ≈ COBALT system in Med/Agulhas · 30–56 % lower RMSE than U-Nets over a 36-month horizon', 'Surface-colour inputs only'],
      ['Gap-filling & hybrid DA', 'DINCAE vs DINEOF (Mehdipour, GMD 2026); 4DVarNet bbp (Dorffer 2025); ML-OI / ML-EtE (Higgs, BG 2026)', 'CNN autoencoder vs EOF; learned variational solver; ANN-learned multivariate covariances in 1-D', 'DINCAE wins cross-validation (−66 % RMSLE for chl, −16 % for PFTs) but DINEOF wins against independent in-situ PFTs (+68 % R²)', 'Internal metrics overstate DL — validate on held-out floats and cruises'],
      ['HABs & fisheries', 'Pseudo-nitzschia HAB (Bnoussaad 2026); NOAA fisheries AI (Kapur 2026)', 'Tree ensembles on lagged CMEMS SST/upwelling/chl/PFTs · LSTM weight-at-age, CNN indices, RL harvest', 'ROC-AUC 0.77 ± 0.06 under blocked CV · CNNs do not beat tinyVAST; framed as "food for thought"', 'No general marine-ecosystem foundation model exists'],
    ];
    table(s, ['Task', 'System', 'Architecture & data', 'Result', 'Caveat'], rows, { y: 1.35, colW: [1.6, 2.6, 3.3, 3.0, 1.83], fs: 9.5 });
    sourceLine(s, 'Sources: arXiv 2509.21273; Front. Mar. Sci. 2018/2025; ESSD 15:4481; GBC 2025 (Liniger); Front. Mar. Sci. 2026 (Smith); arXiv 2606.27168; PMC12980662; arXiv 2505.22071; EGUsphere 2025-5673; Remote Sens. 17:3806; GMD 19:1619; arXiv 2503.11532; BG 23:315; arXiv 2607.07834; bioRxiv 2026.03.13.711664; Copernicus H1-2026 MHW release.');
  }
};
