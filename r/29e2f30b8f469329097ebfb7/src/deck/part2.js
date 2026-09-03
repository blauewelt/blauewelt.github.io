// Part 2: Section B (ocean weather + coupled emulators) and Section C (warming trajectories)
module.exports = function (pres, h) {
  const { base, title, table, card, stat, text, tag, divider, barChart, sourceLine, C, HF, BF } = h;

  divider('B', 'Ocean weather and coupled Earth-system emulators', 'Days-ahead ML ocean forecasting was declared ready for operations in 2025; multi-century coupled emulators exist — for the climate they were trained on.', [
    'Which architectures forecast currents, T/S, SSH and ice, and how deep do they go?',
    'Do coupled ML emulators reproduce ENSO, the AMOC and the response to CO₂?',
    'What did OceanBench and OceanForecastBench change?',
  ]);

  // ---------- Ocean forecasters table ----------
  {
    const s = base('B · Ocean');
    title(s, 'Global ocean forecasters: all trained on GLORYS12, all scored against Mercator’s GLO12', 'Physics baseline GLO12/PSY4: NEMO at 1/12°, 50 levels, assimilating SLA, in-situ T/S, SST, sea ice; 10-day forecast daily');
    const rows = [
      ['GLONET (Mercator Ocean)', 'arXiv Dec 2024 → JGR-MLC 2025; "ready for operational deployment" Dec 2025', 'Temporal module + FNO (basin scale) + CNN (small scale); ¼° output from 1/12° training; daily autoregressive, 1-d pretrain → 4-d fine-tune', 'GLORYS12 1993–2019', 'T, S, SSH, U, V; 21 levels 0.49–5 274 m (coarse below 1 000 m); no ice, no BGC', '10 d in <10 s', 'CLASS4: SLA and surface currents better than XiHe, better than GLO12 at days 5–9; SST: GLO12 better except day 1', 'CC-BY-4.0 weights, EUPL code; first system validated by OceanBench'],
      ['XiHe (NUDT)', 'arXiv Feb 2024', 'Hierarchical transformer with land–ocean mask; local window + global cross-attention; 1/12°, daily', 'GLORYS12 1993–2020 + ERA5 wind + OSTIA', 'T, S, SLA, SST, U, V; 23 levels', '10 d (0.36 s); tested to 60 d', 'Best subsurface in OceanForecastBench; beats PSY4/GIOPS/BLK/FOAM on tested vars', 'Inference code'],
      ['WenHai (Laoshan Lab)', 'Nat. Commun. Mar 2025', 'Swin-Transformer V2, 10 layers, hidden 768; 1/12°, 23 levels to 643 m; 1-d pretrain → 5-d autoregressive fine-tune', 'GLORYS12 1993–2018 + ERA5', 'SSH, 3D T, 3D S, U, V', '1–10 d', 'Day 10 vs GLO12v4: SST −8.9 %, SLA −10.7 %, 15-m currents −7 to −10 %, T/S profiles −6 %', 'GitHub + Zenodo'],
      ['FuXi-Ocean (Tianjin/Fudan)', 'npj CAS May 2026', 'Adaptive multi-temporal window integration to limit error growth; 1/12°, 6-hourly, to 1 500 m', 'GLORYS-class (not stated)', 'T, S, U, V, SST, SLA', '10 d', 'Improves on WenHai on all metrics (2022) — no numbers on abstract page', 'Not stated'],
      ['NeuralOM (AAAI 2026) · HybridOM (ICML 2026)', 'May 2025 · Feb 2026', 'Physics-guided GNN with progressive residual correction, 0.5°, 23 levels to 644 m · differentiable QG + conserving tracer core with neural residual, 0.5° (23 layers) / 0.25° (12 layers)', 'GLORYS12 1993–2017 · 1993–2020', 'T, S, U, V (+SSH)', '60 d', 'NeuralOM: −13.3 % RMSE vs best DL at 60 d · HybridOM: SOTA at 60 d, MHW CSI 0.67, 211–271× faster than GPU POM', 'MIT · GitHub'],
      ['ORCA-DL (Shanghai AI Lab)', 'Sci. Adv. Aug 2025', 'Transformer, separate T/S/current + wind-stress encoders; 1°, 16 layers to 1 000 m, monthly', '20 CMIP6 models + SODA2/ORAS5; GODAS test', 'SST, SSH, T/S/U/V; wind held at IC', 'seasonal–decadal', 'Niño3.4 r 0.75 at 12 mo; 10-yr stable runs; only multi-model-trained ocean system', 'GitHub'],
      ['AIFS surface ocean (ECMWF)', 'arXiv 2604.25559, Apr 2026', 'AIFS graph-transformer; atmosphere + waves + sea ice + surface ocean in one shared latent; 6 h', 'ERA5 + ORAS6 1993–2023 + ecWAM hindcast', 'SST, SSS, SSH, surface U/V; 5 sea-ice quantities (6 fields); no subsurface', '10 d', '~1 day skill gain vs IFS on marine vars; large ice-edge (IIEE) gains; SSH negative bias', 'Research system; not in AIFS v2'],
    ];
    table(s, ['System', 'Date / status', 'Architecture', 'Training data', 'Prognostic (interior?)', 'Range', 'Skill vs physics', 'Open'], rows,
      { y: 1.5, colW: [1.55, 1.35, 2.75, 1.4, 1.6, 0.85, 2.03, 0.8], fs: 9 });
    sourceLine(s, 'Sources: arXiv 2412.05454 / JGR-MLC 2025JH000686; arXiv 2402.02995; Nat. Commun. 16:2268; npj CAS s41612-026-01444-2; arXiv 2505.21020, 2602.00598; Sci. Adv. adu2488; arXiv 2604.25559; Mercator press release Dec 2025.');
  }

  // ---------- Depth reach chart + benchmark findings ----------
  {
    const s = base('B · Ocean');
    title(s, 'How deep does ML go? Interior reach of 2026 systems versus what the questions need', 'Bars: deepest prognostic level (m). Physics systems (GLO12, NEMO in ACE2-NEMO) resolve the full water column.');
    const labels = ['AIFS ocean', 'DLESyM-Ocean', 'Ola', 'NOAA PSL', 'WenHai', 'ORCA-DL', 'FuXi-Ocean', 'GLONET (coarse >1 km)', 'GLO12 (physics)', 'Samudra / SamudrACE'];
    const vals = [0, 200, 300, 500, 643, 1000, 1500, 5274, 5728, 6000];
    barChart(s, {
      x: 0.5, y: 1.5, w: 7.2, h: 5.0, labels, colors: [C.teal], axis: 'DEEPEST PROGNOSTIC LEVEL (m)',
      series: [{ name: 'Deepest prognostic level (m)', values: vals }],
    });
    card(s, { x: 7.9, y: 1.5, w: 4.93, h: 2.35, head: 'OceanBench (Mercator, NeurIPS 2025) & OceanForecastBench (NUDT, Nov 2025)', headFs: 11, fs: 9.5, body: [
      'Three tracks: vs reanalysis, vs analysis, vs CLASS-4 observations; round 1: GLO12, GLONET, XiHe, WenHai — "no single best model".',
      'OceanForecastBench scores ~1e8 observation points (EN4, drifters, CMEMS L3): XiHe best subsurface; PSY4 best short-range SST; skill falls monotonically to day 10 and physics error growth accelerates after ~6–7 d; surface currents unreliable for every model tested (ACC < 0.6).',
      'Mercator’s verdict: "high-resolution physics-based systems remain essential for fine-scale and high-frequency ocean processes".',
    ] });
    card(s, { x: 7.9, y: 4.0, w: 4.93, h: 1.25, head: 'Why ML wins at days 5–10', headFs: 11, fs: 9.5, body: 'Smoother fields score better on SLA/currents RMSE at longer leads; the same smoothing loses eddies and high-frequency variability — the ocean version of the blurring problem.' });
    card(s, { x: 7.9, y: 5.4, w: 4.93, h: 1.25, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle', headFs: 11, fs: 9.5, body: 'The interior below ~1 000 m — where AMOC, heat and carbon storage live — is carried only by Samudra-class emulators of a simulator and by GLONET’s nine coarse deep levels; none is validated there against observations. No forecaster and no representation model ingests Argo profiles directly.' });
    sourceLine(s, 'Sources: system papers (previous slide); arXiv 2511.18732 (OceanForecastBench); Mercator OceanBench launch (15 Dec 2025); arXiv 2608.11545, 2604.18727, 2406.08632, 2412.03795.');
  }

  // ---------- Sea ice, waves, DA ----------
  {
    const s = base('B · Ocean');
    title(s, 'Sea ice, waves and learned data assimilation: the components that are already operational or close');
    const rows = [
      ['Sea ice, seasonal', 'IceNet (BAS/Turing, Nat. Commun. 2021)', 'Ensemble of 25 U-Nets (~44 M params), 25 km EASE2; 3-class SIC probabilities 1–6 months', '2 220 CMIP6 years + OSI-SAF 1979–2011', 'Beats SEAS5 at leads of 2–6 months (largest gains Aug–Oct)'],
      ['Sea ice, medium range', 'ECMWF / DestinE ML sea ice (Jan 2026), parallel to the joint AIFS surface-ocean model', 'Sliding-window transformer, 0.25°, 6-hourly, driven by AIFS at inference', 'ORAS6 1993–2022 + ERA5', '≈15–20 % of total error removed by day 10 (~1.5 days of skill) at both poles'],
      ['Sea ice, S2S benchmark', 'IceBench-S2S (arXiv 2602.02567, Jan 2026)', 'Latent-space compression + temporal backbones for daily 180-day Arctic SIC', 'OSI-SAF / reanalysis', 'First S2S daily sea-ice benchmark'],
      ['Waves', 'AIFS v2 (ECMWF, operational 12 May 2026)', '11 wave variables inside AIFS Single and ENS', 'ecWAM hindcast ~9 km', 'ECMWF’s first operational data-driven wave forecasts; SWH error ~−10 % vs IFS 50r1'],
      ['Waves', 'OceanCastNet (JAMES 2025) · Aurora wave fine-tune', 'Wind → Hs, period, direction · Aurora on HRES-WAM', 'ERA5/ECWAM · HRES-WAM', 'Beat ECWAM at 24 vs 10 stations · matches or beats HRES-WAM on 86 % of wave variables'],
      ['Learned DA, ocean', '4DVarNet family (Beauchamp, Fablet et al., GMD 2023 →)', 'End-to-end trainable variational solver for nadir + SWOT SSH; ensemble UQ, multimodal SST–SSH', 'OSSE + real altimetry', 'Most mature ocean learned-DA line'],
      ['Learned DA, ocean', 'ADAF-Ocean (arXiv 2511.06041, Nov 2025)', 'Neural-process map from raw multi-source obs (in-situ to 4-km swaths) to 0.25° state', 'Multi-source obs', 'Extends forecast skill by up to 20 days when feeding a DL forecaster'],
      ['ML inside 4D-Var', 'ECMWF IFS 49r1 (NL 177)', 'ML emissivity / sea-ice-concentration retrieval inside 4D-Var', 'Satellite radiances', 'Operational in Cycle 49r1 (Nov 2024); removed 48–72-h latency'],
      ['Obs-only reanalysis template', 'AIFS-DOP reanalysis (arXiv 2607.07879, Jul 2026)', '42-yr atmospheric reanalysis from observations alone in one day; SST analysed from buoys and radiances, no ocean interior', 'Raw observations', 'Template for an ocean analogue — none exists yet'],
    ];
    table(s, ['Area', 'System', 'Architecture', 'Training data', 'Result'], rows, { y: 1.35, colW: [1.5, 2.7, 3.6, 1.9, 2.63], fs: 11 });
    sourceLine(s, 'Sources: Nat. Commun. s41467-021-25257-4; DestinE blog Jan 2026; arXiv 2602.02567; ECMWF news 12 May 2026; arXiv 2406.03848; GMD 16:2119; arXiv 2511.06041; ECMWF NL 177; arXiv 2607.07879.');
  }

  // ---------- Coupled / climate-length emulators table ----------
  {
    const s = base('B · Ocean');
    title(s, 'Coupled and climate-length emulators: stable for centuries, faithful to one simulator', 'Modal design: 1°, 8 atmospheric layers, 19 ocean levels, 6-h atmosphere / 5-d ocean step, coupled fine-tuning');
    const rows = [
      ['ACE2 (Ai2), npj CAS 2025', 'SFNO, 450 M params, 1°, 8 layers, 6 h; exact dry-mass & moisture conservation; ~1 500 SYPD', 'ERA5 1940–95 & 2011–19; SHiELD AMIP; SST & CO₂ as forcing', 'No ocean (prescribed SST/SIC)', '1 000-yr climatological run, no drift; 80-yr historical trends', '"Sensitivities to separately changing SST and CO₂ are not entirely realistic"; ACE2S (Dec 2025 paper, weights Jun 2026) adds stochasticity', 'Apache-2.0'],
      ['ACE2-SOM (Ai2), JGR-MLC 2025', 'ACE2 + slab ocean', 'SHiELD-SOM equilibria at 1×–4× CO₂', 'Slab', 'Multi-decade equilibria', 'Correct equilibrium ΔT/ΔP patterns; 2 %/yr ramp → unphysical jumps; abrupt 4×CO₂ violates global energy conservation', 'Apache-2.0'],
      ['Samudra v1 → Samudra 2 (NYU/GFDL), Dec 2024 → Jun 2026', 'ConvNeXt U-Net, 135 M; 1° (v2: ½°, ¼°), 19 levels 2.5–6 000 m, 5-d step; variance-weighted loss (v2)', 'OM4p25 forced run 1975–2013/14; test 2014–22', 'Full depth; no sea ice', 'v1: 400+ yr stable; v2: ~8-yr rollouts', 'v1 damps forced trends 20–50 %; v2: upper-ocean R² 0.56 → 0.87, deep error ↓ 7–10×, yet deep layers "remain worse than a simple temporal mean baseline"', 'Apache-2.0 code; MIT (v1) / CC-BY-4.0 (v2) weights on HF'],
      ['SamudrACE (Ai2/NYU/GFDL/LDEO), GRL 2026', 'ACE2 (6 h, 8 lev) + Samudra (5 d, 19 lev) + prognostic SIC/SIT; column-local coupler; 1 500 SYPD on one H100 (CM4: 16)', 'CM4 piControl 200 yr (155/5/40)', 'Full depth + sea ice', '40-yr test; centuries', 'Coupled fine-tune cut SST RMSE 2.27 → 0.36 K; no OHC drift; ENSO peak ≈ CM4 but spectrum too fast, weak La Niña; "not expected to generalize to unseen forcing"', 'Apache-2.0; E3SMv3 stochastic variant Aug 2026'],
      ['ACE2-NEMO (Oxford/ECMWF/BSC), arXiv Mar 2026', 'ACE2 atmosphere + dynamical NEMO 3.6 ORCA1 (75 levels) via OASIS; ~10 SYPD', 'ACE2 as released; NEMO from EC-Earth3P', 'Full-depth dynamical', '70-yr historical; "stable for hundreds of years"', 'Niño 3.4 "extremely muted" (weak Bjerknes feedback); post-1980 cooling from overestimated cloud-SW feedback — our reading: prescribed-SST training hides flux-feedback errors', 'GitHub'],
      ['DLESyM · DLESyM-Ocean (UW; +NVIDIA for ocean), AGU Adv. 2025 · Aug 2026', 'Two U-Nets on HEALPix ~110 km; atmos 12 h, ocean 4 d; 3.5 M + 2.5 M params · Ocean: 3.1 M params, 50-member noise-in-LayerNorm ensembles', 'ERA5 1983–2016 · ERA5 + UFS-Replay 1994–2018', 'SST only · SST, SSH, T/S at 50 & 200 m, SIC, SIT', '1 000 yr in ~12 h on one A100 · 5-yr free runs', 'T2m drift 100× smaller than CMIP piControl; ENSO too weak; "current climate only" · reproduces 2023 El Niño onset & MHWs', '—'],
      ['NeuralGCM (Google) · LUCIE-3D · Spherical DYffusion', 'Hybrid spectral core + learned physics · SFNO with hard-constrained integrator · two SFNOs (interpolator + forecaster)', 'ERA5 · ERA5 (2–30 yr) · FV3GFS', 'None (prescribed SST)', '40-yr AMIP · 40 yr (2-D LUCIE: 100 yr) · 100 yr', 'No coupled ocean as of Sep 2026 · CO₂ forcing gives surface warming + stratospheric cooling · bias 49 % above internal-variability floor', 'Open'],
      ['cBottle (NVIDIA) · ArchesClimate (INRIA/IPSL)', 'Cascaded diffusion on HEALPix to ~5 km, conditioned on monthly SST — a sampler, not a dynamical model · Swin U-Net + flow matching, monthly, GHG scalars as inputs', 'ICON 5 km + ERA5 · IPSL-CM6A-LR DCPP', 'None · 7 ocean vars incl. OHC (no vertical structure)', 'n/a · 10-yr ensembles', 'Zero-shot bias correction, downscaling, infilling · interchangeable with IPSL ensembles (CRPS); GHG response explored in an appendix, left for further work', 'NGC eval licence · GitHub'],
    ];
    table(s, ['System', 'Components · grid · step', 'Training data', 'Ocean interior / ice', 'Length shown', 'Variability & forced response; failures', 'Open'], rows,
      { y: 1.5, colW: [1.75, 2.6, 1.6, 1.15, 1.25, 3.13, 0.85], fs: 8.5 });
    sourceLine(s, 'Sources: npj CAS s41612-025-01090-0; arXiv 2412.04418; arXiv 2412.03795, 2606.02610; arXiv 2509.12490 / GRL 2025GL119340; arXiv 2603.28704; arXiv 2409.16247 / AGU Adv. 2025AV001706; arXiv 2608.11545; 2311.07222; 2509.02061; 2406.14798; 2505.06474; 2509.15942.');
  }

  // ---------- Coupled emulators: answers & lessons ----------
  {
    const s = base('B · Ocean');
    title(s, 'Can coupled ML emulators do climate? Stable — yes. Variability — partly. Forced response — not yet.');
    const answers = [
      ['Stable for centuries?', 'Yes, when engineered: ACE2 and DLESyM 1 000 yr, Samudra 400+ yr, SamudrACE "centuries" with no OHC drift, ACE2-NEMO "hundreds of years". Stability came from short multi-step rollout losses, spectral regularisers, conservation pinning (dry mass, moisture), variance-weighted losses and coupled fine-tuning.', C.greenLight, C.green],
      ['Climate variability?', 'ENSO qualitatively everywhere, quantitatively wrong somewhere: too weak with an SST-only ocean (DLESyM) or a weak Bjerknes feedback (ACE2-NEMO); spectrally too fast in SamudrACE. PDO/IPO/AMO skill 1–2 yr (ORCA-DL). No ML emulator paper validates AMOC strength or variability.', C.amberLight, C.amber],
      ['Response to CO₂ / warming?', 'Only partially. ACE2-SOM learns equilibrium sensitivity from multi-CO₂ training but breaks under transient ramps (energy non-conservation). Samudra damps forced trends 20–50 %. SamudrACE, DLESyM, ACE2-NEMO are explicitly "training climate only". No system has shown a credible ocean-interior response to a future scenario.', C.redLight, C.red],
    ];
    answers.forEach((a, i) => card(s, { x: 0.5, y: 1.35 + i * 1.32, w: 7.4, h: 1.2, fill: a[2], headColor: a[3], head: a[0], headFs: 12, fs: 9.5, body: a[1] }));
    card(s, { x: 8.1, y: 1.35, w: 4.73, h: 3.84, head: 'Lessons that generalise', headFs: 12, fs: 9.5, body: [
      'Ocean step ≠ atmosphere step: 5-d (Samudra), 4-d (DLESyM), 48-h (Ola), monthly (ORCA-DL). Daily 1/12° needs multi-step fine-tuning; FuXi-Ocean’s 6-h step needed a multi-window architecture.',
      'Coupling strategy beats component skill: one-way SST forcing gives climatology but no ENSO; two-way column-local exchange + a coupled fine-tuning stage is the working recipe (SST RMSE 2.27 → 0.36 K).',
      'Conservation must be imposed: ACE2 pins mass/moisture; HybridOM keeps a differentiable conserving core; ACE2-SOM’s transient failure is an energy-budget failure.',
      'Variance collapse and cross-variable "imprinting" are the deep-ocean failure modes; there is an unresolved stability-vs-sensitivity trade-off.',
      '"Emulate one simulator" is both the strength and the ceiling: parent biases are inherited; only ORCA-DL trains across 20 models.',
    ], bullets: true });
    card(s, { x: 0.5, y: 5.35, w: 12.33, h: 1.3, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle: what a representation model must add', headFs: 12, fs: 9.5, body: 'Multi-rate latents that span 6-h atmosphere → monthly mixed layer → decadal abyss; objectives that value low-variance, long-memory modes (AMOC, deep water masses) instead of variance-weighted patches; conservation as linear functionals of the latent; training across simulators and observations so the embedding is not welded to one model’s climate.' });
    sourceLine(s, 'Sources: as previous slide; Ai2 blog (LLNL 2 200 yr of ACE2 in 33 h; Met Office ACE2-ERA5 seasonal hindcasts).');
  }

  // ---------- Section C ----------
  divider('C', 'Warming trajectories: how much will air and ocean warm?', 'Six approach families, one assessed sensitivity range, and a live debate about acceleration.', [
    'ESM ensembles (CMIP6 → CMIP7), simple climate models, emulators, observational constraints, initialized decadal prediction, direct ML',
    'Where the numbers stand on 1 Sep 2026 — and why the Earth energy imbalance is the best-constrained target',
    'What ML has and has not contributed',
  ]);

  // ---------- Approach families ----------
  {
    const s = base('C · Warming');
    title(s, 'Six ways to produce a warming number — and where representation learning could enter each');
    const rows = [
      ['ESM / CMIP multi-model ensemble', 'Full 3-D climate incl. GMST, OHC, SST, extremes, per scenario', '2025–2100 (–2300)', 'Emission/concentration, aerosol, land-use forcing; ICs', 'AR6 very-likely range ≈ ±0.4–1.2 °C depending on scenario by 2081–2100; spread set by cloud feedback / ECS; "hot models" weighted by TCR', 'Learned parameterisations, hybrid cores (NeuralGCM), fast emulators for large ensembles'],
      ['Simple climate models (FaIR, MAGICC7, Hector, OSCAR, 2-layer EBM)', 'GMST, ERF, concentrations, OHC — probabilistic', '1750–2500', 'Emissions; calibration to observed GMST, OHC, ERF and assessed ECS/TCR (fair-calibrate v1.4.1)', '5–95 % ≈ ±0.5–1 °C by 2100 per pathway; pattern-blind', 'Learn state-dependent feedback / ocean-uptake efficiency from ESMs + obs'],
      ['Emulators & pattern scaling (MESMER v1.0.0 Jun 2026, ClimateBench, FaIRGP)', 'Spatial fields conditional on GMST or emissions, with variability', 'as parent ESM', 'ESM output; GMST or emission trajectories', 'Inherit parent ESM sensitivity; 100 realisations in 20 s–2 min (MESMER, 58 CMIP6 models)', 'Core use case: forced pattern + variability manifold; conditional generative models'],
      ['Observational constraints (energy budget, emergent constraints, EEI tracking)', 'ECS/TCR distributions, attributable warming, EEI trend', 'diagnostic', 'CERES, Argo OHC, GMST records, forcing inventories, paleo', 'ECS likely 2.5–4 °C (AR6); Sherwood 2020 66 % range 2.6–3.9 K; EEI ±0.2 W m⁻² absolute', 'Detection/attribution networks; fingerprints separating forced vs internal; multi-sensor fusion'],
      ['Initialized decadal prediction (DCPP, WMO Lead Centre)', 'Annual GMST 1–10 yr ahead, threshold probabilities', '1–10 yr', 'Ocean/atmosphere initial state + near-term forcing', 'WMO 2026–2030: 1.3–1.9 °C; ENSO phase is the swing factor', 'Model-analog networks, learned initialisation, ML ENSO feeding years 1–3'],
      ['Direct statistical / ML (trend statistics, ANN time-to-threshold)', 'Warming rate, acceleration, year of 1.5 / 2 °C', 'diagnostic + 5–30 yr', 'Observed GMST maps/series; CMIP6 for training', '±5 yr on the 1.5 °C crossing; acceleration significance contested', 'Transfer ESM → obs; spatial fingerprints more detectable than the global mean'],
    ];
    table(s, ['Approach', 'What it predicts', 'Horizon', 'Key inputs', 'Typical uncertainty / status', 'Where ML representation helps'], rows,
      { y: 1.35, colW: [2.3, 2.0, 1.0, 2.3, 2.6, 2.13], fs: 10 });
    card(s, { x: 0.5, y: 5.75, w: 12.33, h: 0.9, fill: C.tealLight, head: 'Status of ML in the headline number', headFs: 11, fs: 9.5, body: 'As of Sep 2026 no ML or foundation model is used to produce headline global-warming projections. ACE2’s authors: "we do not expect ACE2 to be able to properly simulate the response to strong climate change". ML is used as SST-forced atmospheric emulator, downscaler, variability generator and post-processor.' });
    sourceLine(s, 'Sources: IPCC AR6 WGI SPM; Sherwood et al. Rev. Geophys. 2020; Smith et al. GMD 2024 (fair-calibrate); MESMER GMD 19:5669 (2026); npj CAS 2025 (ACE2); WMO GADCU 2026–2035; Diffenbaugh & Barnes PNAS 2023.');
  }

  // ---------- Numbers today ----------
  {
    const s = base('C · Warming');
    title(s, 'Where the numbers stand on 1 September 2026', 'Multi-dataset means (WMO, IGCC) run 0.03–0.1 °C cooler than ERA5, mainly because of ocean-dataset and baseline choices, not method');
    const st = [
      ['1.60 °C', '2024 vs 1850–1900 in ERA5 — first calendar year above 1.5 °C; 1.51 ± 0.13 °C in the IGCC multi-dataset mean', C.teal],
      ['1.44 ± 0.13 °C', '2025 (WMO 8-dataset mean; 2nd or 3rd warmest); ERA5 1.47 °C; 2023–25 three-year mean 1.48 °C', C.teal],
      ['1.37 °C', 'human-induced warming in 2025, rising at 0.27 [0.2–0.4] °C per decade over 2016–2025 (Indicators of Global Climate Change 2025)', C.teal],
      ['130 GtCO₂', 'remaining 50 % carbon budget for 1.5 °C from 1 Jan 2026 (~3 years of emissions); 2 °C: 1 050 GtCO₂', C.amber],
      ['1.04 W m⁻²', 'Earth energy imbalance 2006–2025 (IGCC), >2× 1976–95; CERES-based 1.8 W m⁻² in 2023, trend +0.45 W m⁻² per decade (Mauritsen et al. 2025)', C.purple],
      ['+23 ± 8 ZJ', '0–2 000 m ocean heat content gain in 2025, another record; trend 0.32 ± 0.14 W m⁻² per decade for 2005–2025 vs 0.14 for 1960–2025 (Pan, Cheng et al. 2026)', C.purple],
      ['21.1 °C', 'record daily extrapolar SST on 22 Aug 2026, beating Mar 2024; July 2026 the joint-warmest July (NOAA); El Niño strengthening', C.amber],
      ['75 %', 'chance the 2026–2030 five-year mean exceeds 1.5 °C (WMO annual-to-decadal update, 28 May 2026); 91 % at least one year; <1 % any year above 2 °C', C.teal],
    ];
    st.forEach((v, i) => {
      const x = 0.5 + (i % 4) * 3.1, y = 1.5 + Math.floor(i / 4) * 1.55;
      stat(s, { x, y, w: 2.95, h: 1.42, value: v[0], label: v[1], color: v[2], vfs: 22, lfs: 9 });
    });
    const rows = [
      ['Assessed sensitivity (AR6)', 'ECS 3 °C (likely 2.5–4, very likely 2–5); TCR 1.8 °C (likely 1.4–2.2)'],
      ['2100 warming, policy-based', 'UNEP EGR 2025: current policies up to 2.8 °C; NDCs 2.3–2.5 °C. CAT (Nov 2025): current policies 2.6 °C; pledges & targets 2.2 °C (1.8–2.8)'],
      ['1.5 °C crossing (20-yr mean)', 'IGCC: human-induced warming reaches 1.5 °C around 2030; AR6/UNEP: early 2030s; Diffenbaugh & Barnes ANN: 2033–2035'],
      ['Institutional clock', 'CMIP7 Fast Track runs began spring 2026, first output expected late 2026; IPCC AR7 timeline still undecided after IPCC-64 (Mar 2026), deferred to IPCC-65 (Oct 2026)'],
    ];
    table(s, ['Quantity', 'Value'], rows, { y: 4.75, colW: [2.6, 9.73], fs: 10.5 });
    sourceLine(s, 'Sources: C3S (14 Jan 2026, Aug 2026 bulletin); WMO (14 Jan, 23 Mar, 28 May, 12 Aug 2026); Forster et al. ESSD 18:3889 (2026); Pan/Cheng AAS 2026; Mauritsen AGU Adv. 2025; UNEP EGR 2025; CAT Nov 2025; IISD ENB IPCC-64.');
  }

  // ---------- CMIP7 scenarios chart ----------
  {
    const s = base('C · Warming');
    title(s, 'CMIP7 scenarios: no more no-policy baselines, and no future without 1.5 °C overshoot', 'ScenarioMIP-CMIP7 (van Vuuren, O’Neill, Tebaldi et al., GMD Apr 2026). Bars = indicative 2100 warming from simple-model estimates (Carbon Brief explainer). All seven are Tier 1.');
    const labels = ['VL · Very Low', 'LN · Low-to-Negative', 'L · Low', 'ML · Medium-to-Low', 'HL · High-to-Low', 'M · Medium (2025 policies frozen)', 'H · High'];
    const vals = [1.6, 1.7, 1.8, 2.3, 2.8, 2.9, 3.3];
    barChart(s, {
      x: 0.5, y: 1.55, w: 7.0, h: 4.35, labels, axis: 'INDICATIVE 2100 WARMING (°C)', labW: 2.6, valW: 0.42,
      colors: [C.navy, C.teal, C.teal, C.teal, C.teal, C.teal, C.navy],
      series: [{ name: 'Indicative 2100 warming (°C)', values: vals }], fmt: v => v.toFixed(1),
    });
    text(s, 'All seven emission-driven scenarios are Tier 1 (only concentration-driven HC/LC are Tier 2); navy = H and VL, which the Fast Track guidance says to run first. Ranges: VL 1.1–2.5, L 1.3–2.7, M 2.2–3.9, H 2.6–4.4 °C.', { x: 0.5, y: 6.0, w: 7.0, h: 0.5, fontSize: 9, color: C.mute, italic: true });
    card(s, { x: 7.7, y: 1.55, w: 5.13, h: 1.6, head: 'What changed vs CMIP6', headFs: 11.5, fs: 9.5, body: 'Emissions span −10 to −20 GtCO₂ yr⁻¹ (VL) to one-third above today (H); the highest scenario is ~1.5 °C cooler than SSP5-8.5/RCP8.5; M freezes 2025 policies; WCRP: "there are no longer any plausible scenarios that remain below 1.5°C" — even VL overshoots by 0.2–0.3 °C.' });
    card(s, { x: 7.7, y: 3.3, w: 5.13, h: 1.5, head: 'Status & evaluation', headFs: 11.5, fs: 9.5, body: 'Assessment Fast Track: DECK + ScenarioMIP + attribution experiments; historical runs to end-2021; runs began spring 2026, first output expected late 2026. The Rapid Evaluation Framework (ESMValTool + PCMDI + ILAMB + IOMB) benchmarks output as it lands. WCRP: no definitive timeline until IPCC fixes the WGI schedule.' });
    card(s, { x: 7.7, y: 4.95, w: 5.13, h: 1.55, head: 'The hot-model problem', headFs: 11.5, fs: 9.5, body: 'A subset of CMIP6 models has ECS above the AR6 likely range; Hausfather, Marvel, Schmidt, Nielsen-Gammon & Zelinka (Nature 2022) argue for TCR-consistent weighting and analysis by global-warming level. AR6 itself did not use the raw ensemble for headline GSAT — it used observationally constrained assessments and calibrated emulators.' });
    sourceLine(s, 'Sources: GMD 19:2627 (2026); WCRP CMIP7 explainer (22 May 2026); Carbon Brief CMIP7 scenarios explainer; GMD 18:6671 (2025), 19:7415 (2026); Nature d41586-022-01192-2.');
  }

  // ---------- Acceleration debate ----------
  {
    const s = base('C · Warming');
    title(s, 'The acceleration debate: has warming sped up beyond what CMIP6 expected — and why?', 'The Earth energy imbalance has doubled in two decades; the surface-temperature acceleration is real but only marginally detectable');
    card(s, { x: 0.5, y: 1.5, w: 4.0, h: 3.6, fill: C.redLight, headColor: C.red, head: '"Yes, and faster than models"', headFs: 12, fs: 9.5, body: [
      'Hansen et al. (Environment, 2025): +0.4 °C in two years; ~half El Niño, most of the rest ship-aerosol cuts; IPCC understates aerosol cooling and hence sensitivity.',
      'Foster & Rahmstorf (GRL, Mar 2026): after removing ENSO, volcanic and solar signals, rate rose from <0.2 °C/decade (1970–2015) to ~0.35 °C/decade since 2013–15, significant at >98 %.',
      'Mauritsen et al. (AGU Adv. 2025): EEI more than doubled in two decades to 1.8 W m⁻² in 2023 — twice what models predict (CERES trend 0.45 W m⁻²/decade); left the model-variability envelope after 2020.',
    ], bullets: true });
    card(s, { x: 4.67, y: 1.5, w: 4.0, h: 3.6, fill: C.amberLight, headColor: C.amber, head: '"Yes, but roughly as expected"', headFs: 12, fs: 9.5, body: [
      'Forster et al. (IGCC 2025): human-induced rate 0.27 [0.2–0.4] °C/decade over 2016–2025; decade 0.32 °C warmer than the previous.',
      'Hausfather (2025): acceleration ~90 % confident (>95 % after removing variability) but within expectations (IPCC-assessed 0.24 / CMIP6 SSP2-4.5 ensemble 0.29 °C/decade); driver is aerosol decline; OHC and EEI show it more clearly than GMST.',
      'Forcing side: aerosol ERF −1.06 → −0.96 W m⁻²; IMO 2020 shipping cap +0.073 W m⁻² (Skeie et al. 2024); East-Asian SO₂ cuts +0.07 ± 0.05 °C (Samset et al. 2025).',
    ], bullets: true });
    card(s, { x: 8.83, y: 1.5, w: 4.0, h: 3.6, fill: C.tealLight, headColor: C.navy, head: '"Not yet detectable"', headFs: 12, fs: 9.5, body: [
      'Beaulieu et al. (Commun. Earth Environ. 2024): changepoint analysis of four GMST records finds no rate change since the 1970s; a ≥55 % trend increase would be needed for detection now.',
      'Bugajski et al. (2026): Bayesian spatio-temporal acceleration (quadratic-trend) model — acceleration emerges first at high latitudes; global averaging delays detection.',
      'Goessling, Rackow & Jung (Science 2024): 2023 drivers fall ~0.2 K short; record-low planetary albedo from reduced low cloud — internal variability, aerosols, or an emerging feedback.',
    ], bullets: true });
    card(s, { x: 0.5, y: 5.25, w: 12.33, h: 1.4, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle', headFs: 11.5, fs: 9.5, body: 'Autocorrelated noise makes a ~35–40 % rate change (from 2010) undetectable in the global mean until the mid-2030s (Beaulieu 2024), yet spatial fingerprints (high latitudes, OHC, EEI) carry the signal earlier. A learned representation should predict OHC/EEI and derive surface temperature through a learned ocean-heat-uptake operator, and must carry SST-pattern and cloud-radiative state — the pattern effect is why historical constraints under-estimate sensitivity.' });
    sourceLine(s, 'Sources: Hansen et al. 2025 (tandfonline 00139157.2025.2434494); GRL 2025GL118804; AGU Adv. 2024AV001636; ESSD 18:3889; theclimatebrink.com (30 Jun 2025); ACP 24:13361; Commun. Earth Environ. s43247-025-02527-3, s43247-024-01711-1; arXiv 2606.18806; Science adq7280.');
  }

  // ---------- Ocean warming ----------
  {
    const s = base('C · Warming');
    title(s, 'Ocean warming: the ocean sets the transient response — and holds >90 % of the excess energy');
    card(s, { x: 0.5, y: 1.35, w: 6.05, h: 2.5, head: 'Why the ocean sets the pace', headFs: 12, fs: 10, body: [
      'Two-layer picture: ΔT ≈ F / (λ + κ) during the transient, where κ is the ocean heat-uptake efficiency (W m⁻² K⁻¹) — how fast the deep ocean removes heat per degree of surface warming. Hence TCR < ECS.',
      'The pattern effect: where heat is taken up (Southern Ocean, East Pacific) changes global feedbacks, coupling κ and λ — the main reason historical energy-budget ECS estimates run low.',
      'OHC integrates EEI: it keeps rising for decades after net-zero CO₂ (committed thermosteric sea-level rise).',
    ], bullets: true });
    card(s, { x: 6.78, y: 1.35, w: 6.05, h: 2.5, head: 'Observed and projected', headFs: 12, fs: 10, body: [
      '>90 % of excess energy since the 1970s is in the ocean; 13-product consolidation 1960–2024 shows product choice (0.21 W m⁻²) dominates over method (Minière et al. 2026).',
      '0–2 000 m gained 23 ± 8 ZJ in 2025; the annual uptake is ~18× human energy use (WMO).',
      'AR6: 21st-century ocean warming 2–4× the 1971–2018 change under SSP1-2.6, 4–8× under SSP5-8.5.',
      'Marine heatwaves: ~10 % of the ocean hit record temperatures in 2023–24; MHW days more than tripled 1991–2025 (65 days in 2025); end-century projections 20–50× more frequent.',
    ], bullets: true });
    stat(s, { x: 0.5, y: 4.0, w: 2.95, h: 1.3, value: '0.32 W m⁻²', label: 'per decade: 0–2 000 m OHC warming-rate increase 2005–2025 (vs 0.14 for 1960–2025)', color: C.purple, vfs: 20 });
    stat(s, { x: 3.6, y: 4.0, w: 2.95, h: 1.3, value: '21.1 °C', label: 'daily extrapolar SST record, 22 Aug 2026; the past four years (2023–26) are the warmest on record at the ocean surface', color: C.amber, vfs: 20 });
    stat(s, { x: 6.78, y: 4.0, w: 2.95, h: 1.3, value: '×3', label: 'global marine-heatwave days between 1991 and 2025 (IGCC 2025)', color: C.amber, vfs: 20 });
    stat(s, { x: 9.88, y: 4.0, w: 2.95, h: 1.3, value: '2–4× / 4–8×', label: '21st-century ocean warming relative to 1971–2018 under SSP1-2.6 / SSP5-8.5 (AR6)', color: C.teal, vfs: 20 });
    card(s, { x: 0.5, y: 5.45, w: 12.33, h: 1.2, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle', headFs: 11.5, fs: 9.5, body: 'Samudra-class emulators capture the sign of OHC trends when forced by atmospheric reanalysis but underestimate them by 20–50 % — a learned ocean-heat-uptake operator is within reach but not yet accurate. The ocean interior — Argo T/S at depth — is where κ is measured; a representation that carries it can turn the best-constrained quantity (OHC/EEI) into the surface number.' });
    sourceLine(s, 'Sources: Forster et al. ESSD 2026; Minière, von Schuckmann & Speich ESSD-D 2026; Pan, Cheng et al. AAS 2026; WMO SoGC 2025; IPCC AR6 WGI SPM B.5.1; Smith et al. Nat. Clim. Change 2025; C3S Climate Pulse / Aug 2026 bulletin; arXiv 2412.03795.');
  }

  // ---------- Decadal prediction & direct ML ----------
  {
    const s = base('C · Warming');
    title(s, 'Near-term: initialized decadal prediction and direct ML estimates of time-to-threshold');
    const rows = [
      ['WMO Global Annual-to-Decadal Update 2026–2035 (28 May 2026; 13 institutes)', 'Initialized ESMs (DCPP protocol) from observed ocean/atmosphere state; 1–10 yr', 'Annual GMST 2026–2030 1.3–1.9 °C; 86 % chance a year beats 2024; 91 % a year >1.5 °C; 75 % five-year mean >1.5 °C; <1 % any year >2 °C; El Niño predicted for end-2026'],
      ['CMIP6 DCPP multi-model; CESM-DPLE; DePreSys', 'Skill from ocean memory + forced trend', 'Positive skill for subpolar North Atlantic OHC at lead years 2–10; initialisation shock degrades subpolar-gyre skill'],
      ['ML model-analog (Fernandez & Barnes, arXiv 2502.17583)', 'NN weights precursor regions to select analogs from 465 CMIP6 simulations (>100 000 annual states)', '1–10-yr T2m skill "broadly similar" to bias-corrected initialized ESMs, with better spread'],
      ['ANN time-to-threshold (Diffenbaugh & Barnes, PNAS 2023)', 'ANNs trained on CMIP6 annual temperature maps, applied to observations', '1.5 °C central estimate 2033–2035 (±~5 yr) across scenarios; 2 °C ~2049–2054; substantial probability of 2 °C even under SSP1-2.6'],
      ['Trend / changepoint statistics (Foster & Rahmstorf 2026; Beaulieu 2024; Bugajski 2026)', 'Piecewise/quadratic fits after removing ENSO, volcanic, solar; Bayesian spatial acceleration', 'Rate change 2013–15 to ~0.35 °C/decade (>98 %) vs not yet detectable in unadjusted records'],
      ['ML on decadal forecasts (npj 2026: DCPP post-processing, Eurasia; Gordon & Diffenbaugh: CNN "warming jumps" from CMIP6)', 'Deep-learning bias correction of initialized hindcasts; CNNs trained on CMIP6 for decadal jumps', 'Regional gains; none supersedes dynamical systems for GMST'],
    ];
    table(s, ['System / paper', 'Method', 'Result'], rows, { y: 1.35, colW: [3.4, 3.6, 5.33], fs: 10.5 });
    card(s, { x: 0.5, y: 5.2, w: 12.33, h: 1.45, fill: C.amberLight, headColor: C.amber, head: 'Open problems for a data-driven warming predictor', headFs: 11.5, fs: 9.5, body: 'A short, non-stationary record (satellite era ~47 yr, CERES since 2000, Argo since ~2005) with one or two regime transitions; forced-vs-internal separation (ENSO/PDO/AMV project ±0.1–0.2 °C onto GMST); out-of-distribution forcing (aerosols collapsing, overshoot and net-negative scenarios in CMIP7); sensitivity that is not learnable from the ensemble alone (the assessed ECS came from evidence external to CMIP); and no held-out future — only CMIP7 REF, DCPP hindcasts and leave-one-model-out tests. The value of ML is highest in the 1–20-year window and in conditional emulation given a scenario.' });
    sourceLine(s, 'Sources: WMO GADCU 2026–2035; WCRP DCPP; ESD 16:1001 (2025); arXiv 2502.17583; PNAS 2207183120; GRL 2025GL118804; Commun. Earth Environ. 2024; arXiv 2606.18806.');
  }
};
