// Part 1: framing + Section A (atmosphere: medium range → S2S)
module.exports = function (pres, h) {
  const { base, title, table, card, stat, text, tag, divider, sourceLine, C, HF, BF } = h;

  // ---------- 1. Title ----------
  {
    const s = base(null, { dark: true });
    s.addText('Climate prediction: the research landscape', { x: 0.8, y: 0.75, w: 11.7, h: 1.5, fontFace: HF, fontSize: 38, bold: true, color: C.white, isTextBox: true, margin: 0, valign: 'top' });
    s.addText('What has been tried, with which architectures and data, and how well it works — from ocean weather to warming trajectories, the ocean carbon sink, the AMOC and the marine biosphere', { x: 0.8, y: 2.35, w: 11.7, h: 0.95, fontFace: BF, fontSize: 16, color: 'CFE0EC', isTextBox: true, margin: 0, valign: 'top' });
    s.addText('State of play as of 1 September 2026 · Earth 2 representation-model research', { x: 0.8, y: 3.6, w: 11.7, h: 0.4, fontFace: BF, fontSize: 13, color: '7FB3CC', isTextBox: true, margin: 0 });
    const cols = [
      ['A', 'Atmosphere', 'days → weeks 3–6'],
      ['B', 'Ocean weather & coupled emulators', 'days → centuries'],
      ['C', 'Warming trajectories', 'air + ocean, 2026 → 2100'],
      ['D', 'Ocean carbon sink', 'estimate · predict · project'],
      ['E', 'AMOC', 'state · trend · tipping'],
      ['F', 'Ocean biosphere', 'chl, NPP, O₂, pH, MHWs'],
      ['G', 'Foundation models, data, benchmarks', 'what exists to build on'],
      ['H', 'Synthesis for Earth 2', 'gaps → design'],
    ];
    cols.forEach((c, i) => {
      const x = 0.8 + (i % 4) * 2.95, y = 4.45 + Math.floor(i / 4) * 1.1;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.8, h: 0.95, fill: { color: '123E5E' }, line: { color: '123E5E' }, rectRadius: 0.08 });
      s.addText(c[0], { x: x + 0.12, y: y + 0.1, w: 0.4, h: 0.4, fontFace: HF, fontSize: 18, bold: true, color: '7FB3CC', isTextBox: true, margin: 0 });
      s.addText(c[1], { x: x + 0.5, y: y + 0.12, w: 2.25, h: 0.45, fontFace: BF, fontSize: 11.5, bold: true, color: C.white, isTextBox: true, margin: 0, valign: 'top' });
      s.addText(c[2], { x: x + 0.5, y: y + 0.55, w: 2.25, h: 0.35, fontFace: BF, fontSize: 9.5, color: 'A9C3D6', isTextBox: true, margin: 0, valign: 'top' });
    });
  }

  // ---------- 2. Questions & how to read ----------
  {
    const s = base('Framing');
    title(s, 'The questions this deck answers, and how each slide is built', 'Six prediction questions, one recurring row format, one running theme: where would a coupled ocean-interior representation model change the answer?');
    const qs = [
      ['Q1', 'Can we predict everything — atmosphere, ocean currents, T/S, sea ice — as one system?', 'Sections A, B'],
      ['Q2', 'How much will mean air and ocean temperature rise, and what approaches produce that number?', 'Section C'],
      ['Q3', 'How much carbon will the ocean keep absorbing?', 'Section D'],
      ['Q4', 'How will the AMOC develop — decline, hiatus, tipping?', 'Section E'],
      ['Q5', 'Can we predict the ocean biosphere (chl, NPP, O₂, pH, MHWs, fish)?', 'Section F'],
      ['Q6', 'What representation models, data and benchmarks exist to build on?', 'Sections G, H'],
    ];
    qs.forEach((q, i) => {
      const y = 1.6 + i * 0.62;
      tag(s, q[0], { x: 0.5, y: y + 0.08, w: 0.6, h: 0.32, fill: C.navy });
      text(s, q[1], { x: 1.25, y: y + 0.06, w: 6.2, h: 0.5, fontSize: 12 });
      text(s, q[2], { x: 7.5, y: y + 0.08, w: 1.4, h: 0.4, fontSize: 10.5, color: C.teal, bold: true });
    });
    card(s, { x: 9.2, y: 1.55, w: 3.63, h: 3.65, head: 'Every system row records', fs: 10, body: [
      'Developer · first preprint → latest version',
      'Architecture (GNN / ViT / SFNO / diffusion / hybrid), grid, step, parameters',
      'Training data (reanalysis / simulator / observations, years, levels)',
      'Prognostic variables — and whether the ocean interior is included',
      'Horizon and headline skill vs the physics baseline',
      'Probabilistic? · open weights & licence · operational?',
    ], bullets: true });
    card(s, { x: 9.2, y: 5.35, w: 3.63, h: 1.3, fill: C.amberLight, head: 'Amber = Earth 2 angle', headColor: C.amber, fs: 10, body: 'Boxes in amber flag where a learned ocean-interior + atmosphere + BGC representation would change the state of the art, or where nobody has tried.' });
    card(s, { x: 0.5, y: 5.45, w: 8.4, h: 1.2, fill: C.tealLight, head: 'Honesty rule', fs: 10, body: 'Numbers are quoted from primary sources fetched 1 Sep 2026 (arXiv, Nature/Science/AGU/EGU journals, ECMWF/NOAA/WMO/Copernicus, model cards). Claims that could not be verified at source are hedged in the text or left out; vendor claims (e.g. WindBorne) are labelled as such.' });
  }

  // ---------- 3. Landscape map: horizon × sphere ----------
  {
    const s = base('Framing');
    title(s, 'One-page map: who leads each (sphere × horizon) cell in September 2026', 'Cell text = dominant method today; colour = physics-based (grey), ML at parity or better (teal), nothing credible yet (amber)');
    const P = { fill: 'ECEFF2' }, M = { fill: C.tealLight }, G = { fill: C.amberLight };
    const rows = [
      ['Atmosphere',
        { text: 'ML operational: AIFS v2 (ECMWF), AIGFS/AIGEFS (NOAA), WeatherNext 2 (Google); beats IFS on most targets', opts: M },
        { text: 'Parity: AIFS-SUBS, FuXi-S2S ≈ IFS ENS; MJO +6–8 d; AI Weather Quest won by IFS post-processing', opts: M },
        { text: 'ENSO CNNs to ~17–18 mo; dynamical + DL blends; DCPP/WMO GADCU for 1–10 yr', opts: M },
        { text: 'CMIP ESMs + SCMs (FaIR/MAGICC); ML emulators (ACE2, NeuralGCM) not validated for out-of-distribution CO₂ forcing', opts: P }],
      ['Ocean physics (surface)',
        { text: 'GLONET ready for ops (Mercator); WenHai/XiHe beat GLO12 at day 10 on SST/SLA; AIFS surface ocean +1 d', opts: M },
        { text: 'FuXi-ONS ensemble to 365 d; NeuralOM/HybridOM 60 d; MHW skill 2–12 mo (NMME)', opts: M },
        { text: 'ORCA-DL Niño3.4 r 0.75 at 12 mo; PDO/AMO skill 1–2 yr only', opts: M },
        { text: 'SST projections from ESMs; DLESyM 1000-yr runs but current-climate only', opts: P }],
      ['Ocean interior',
        { text: 'Currents unreliable in all models (ACC<0.6); most ML models stop at 640–1 500 m (GLONET coarse to 5 274 m); GLO12 physics still needed', opts: G },
        { text: 'Samudra 2 (¼°, 19 lev) 8-yr rollouts; deep layers still worse than a mean baseline', opts: G },
        { text: 'Initialized ESMs: subpolar OHC skill yr 2–10; AMOC unverifiable', opts: P },
        { text: 'SamudrACE stable centuries, no drift — but emulates one simulator, no forced response', opts: G }],
      ['Ocean carbon',
        { text: 'Copernicus BGC 10-d forecast (chl-only DA)', opts: P },
        { text: 'GCB next-year FFNN projection ±0.4 GtC', opts: M },
        { text: 'Initialized ESM flux skill 2–6 yr; ANN post-processing halves yr-1 error', opts: M },
        { text: 'CMIP6: 0.6 GtC/yr (SSP1-2.6) to 5.4 peak (SSP5-8.5); no ML projection exists', opts: G }],
      ['AMOC',
        { text: 'Graph-NN Argo → 26.5°N transport, R²≈0.8 seasonal', opts: M },
        { text: '—', opts: P },
        { text: 'US East-Coast sea-level skill 3–5 yr; F_ovS indicator ~25 yr lead in CESM', opts: P },
        { text: 'AR6: very likely weakens, no collapse (medium conf.); collapse debate open; no ML emulator validated', opts: G }],
      ['Ocean biosphere',
        { text: 'PISCES ¼° 10-d; Granite-Ocean FM retrieval; MHW U-Nets to week 5–6', opts: P },
        { text: 'Chl skill 1 season; 12 mo trop. Pacific; CNN LME chl 1–24 mo', opts: M },
        { text: 'NPP 1–3 yr where nutrient-limited; >10 yr below 300 m', opts: P },
        { text: 'CMIP6 NPP −3 ± 9 % (sign unknown); pH −0.44 ± 0.005; FishMIP −7/−19 %', opts: P }],
    ];
    table(s, ['Sphere', 'Days – 2 weeks', 'Weeks 3–6 · seasonal', 'Interannual – decadal', 'Multi-decadal – 2100'], rows,
      { y: 1.5, colW: [1.55, 2.7, 2.7, 2.7, 2.68], fs: 11.5 });
    sourceLine(s, 'Sources: notes 01–07 (Sources slides). Cells summarise the sections that follow; grey cells are where physics-based systems remain the only credible tool.');
  }

  // ---------- 4. Approach families ----------
  {
    const s = base('Framing');
    title(s, 'Seven approach families — and what each is actually good for', 'The field is no longer "physics vs ML"; most 2026 systems are hybrids somewhere on this list');
    const fam = [
      ['Physics models (NWP, ESMs, GOBMs)', 'IFS 50r1, GLO12, CMIP6/7, NEMO-PISCES', 'Only source of internally consistent full-state fields, feedbacks and training data; expensive; ensemble-of-opportunity'],
      ['Hybrid physics-ML', 'NeuralGCM, HybridOM, ACE2-NEMO, LDEO-HPD, ML parameterisations', 'Stability, conservation and climate-length integration; learned sub-grid or residuals'],
      ['Data-driven forecasters (analysis-trained)', 'GraphCast → GenCast → FGN, AIFS, FuXi, GLONET, WenHai', 'Fast, now operational; skill bounded by the reanalysis they learn from; deterministic → probabilistic (CRPS/diffusion) shift complete'],
      ['Emulators of one simulator', 'ACE2, Samudra, SamudrACE, DLESyM, cBottle, ArchesClimate, MESMER', 'Large ensembles, Green’s functions, downscaling at 100–3000× speed; inherit parent biases; no out-of-distribution forcing'],
      ['Observation-native / learned DA', 'Aardvark, GraphDOP, AIFS-DOP, 4DVarNet, ADAF-Ocean', 'Skip the reanalysis ceiling; IFS-competitive at ~100 km in 2026; upper-air beyond 36 h still lags'],
      ['Statistical, SCM & constraint methods', 'FaIR/MAGICC, energy-budget ECS, emergent constraints, LIM, EWS', 'Carry the assessed sensitivity and uncertainty; pattern-blind; EWS extrapolation unreliable'],
      ['Representation / foundation models', 'Aurora, Prithvi WxC, ClimaX, ESFM, Granite-Ocean; Earth 2', 'One backbone, many heads; 2026 focus = heterogeneous sources & missingness; nobody embeds atmosphere + ocean interior jointly'],
    ];
    table(s, ['Family', 'Representative systems', 'Good for / limits'], fam.map((r, i) => [{ text: r[0], opts: { bold: true } }, r[1], i === 6 ? { text: r[2], opts: { fill: C.amberLight } } : r[2]]),
      { y: 1.5, colW: [3.0, 4.0, 5.33], fs: 12.5 });
  }

  // ---------- Section A divider ----------
  divider('A', 'Atmosphere: medium range to weeks 3–6', 'ML weather forecasting went operational in 2025; the 2026 frontier is observation-native training, coupling, and S2S.', [
    'Which architectures won, and why did the field move from MSE to CRPS/diffusion training?',
    'What data do they learn from — and what is the reanalysis ceiling?',
    'Is ML better than ECMWF at weeks 3–6? (Short answer: at parity, not ahead.)',
  ]);

  // ---------- 5. Timeline ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'Four years from FourCastNet to operational ML ensembles at ECMWF and NOAA', 'Milestones 2022 → Aug 2026 (research preprint ▲, operational ■)');
    const ev = [
      ['2022', 'FourCastNet (AFNO, 0.25°) · Pangu-Weather · GraphCast', C.mute],
      ['2023', 'GraphCast in Science: beats HRES on 90 % of targets · FuXi · FengWu · SFNO · NeuralGCM (hybrid) · GenCast (diffusion)', C.mute],
      ['2024', 'AIFS preprint · Aurora (1.3 B) · FuXi-S2S/ENS · GraphDOP (obs-space) · GenCast in Nature', C.mute],
      ['2025', '■ AIFS Single op. 25 Feb · Aardvark in Nature (Mar) · ■ AIFS ENS op. 1 Jul (51 mem., CRPS) · FCN3 (710 M) · FGN/WeatherNext 2 (Nov) · ■ NOAA AIGFS/AIGEFS/HGEFS 17 Dec', C.teal],
      ['2026', 'AI Weather Quest yr-1 (Mar) · AIFS surface ocean (Apr) · ■ AIFS v2 with waves+snow 12 May · WeatherMesh-6 (Jun) · AIFS-DOP obs-only (Jun) · AIFS-SUBS S2S (Jul) · Aurora 1.5 (Jul) · WeatherNext 2 open-sourced 6 Aug', C.teal],
    ];
    ev.forEach((e, i) => {
      const y = 1.6 + i * 0.98;
      s.addShape(pres.shapes.OVAL, { x: 0.55, y: y + 0.12, w: 0.28, h: 0.28, fill: { color: e[2] }, line: { color: e[2] } });
      if (i < ev.length - 1) s.addShape(pres.shapes.LINE, { x: 0.69, y: y + 0.4, w: 0, h: 0.7, line: { color: C.line, width: 1.5 } });
      text(s, e[0], { x: 1.0, y: y + 0.05, w: 0.8, h: 0.4, fontFace: HF, fontSize: 16, bold: true, color: C.navy });
      text(s, e[1], { x: 1.9, y: y + 0.08, w: 7.0, h: 0.85, fontSize: 10.5 });
    });
    stat(s, { x: 9.3, y: 1.6, w: 3.5, value: '5–15 %', label: 'error reduction of AIFS vs IFS in the medium range (ECMWF forecast-performance report 2025, NL 187); up to 25 % upper-air CRPS gain for AIFS ENS (NL 185)' });
    stat(s, { x: 9.3, y: 3.0, w: 3.5, value: '99.3 %', label: 'of CRPS targets where FGN / WeatherNext 2 beats ECMWF ENS (avg −10.8 %); 99.9 % vs GenCast, 8× faster' });
    stat(s, { x: 9.3, y: 4.4, w: 3.5, value: '+2–8 %', label: 'day-10 ACC of AIFS-DOP over IFS (NH / tropics) — trained on 40 yr of gridded observations only, no reanalysis' });
    stat(s, { x: 9.3, y: 5.8, w: 3.5, h: 0.85, value: 'Open weights', label: 'are the norm — CC-BY (ECMWF, WeatherNext 2), Apache/MIT (NVIDIA, Microsoft), CDLA (IBM/NASA); GraphCast/GenCast/Pangu weights are non-commercial (CC BY-NC-SA)', vfs: 20 });
    sourceLine(s, 'Sources: ECMWF NL 185/186/187 and news 12 May 2026; NOAA 17 Dec 2025; Google DeepMind blog 17 Nov 2025 & 6 Aug 2026; arXiv 2506.10772, 2606.19093, 2607.05100.');
  }

  // ---------- 6. Medium-range table 1: deterministic generation ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'Medium-range systems I — the deterministic generation (2022–2024)', 'Mostly trained on ERA5 at 0.25°, 6-h steps; all deterministic (per-pixel loss) and therefore blur with lead time');
    const rows = [
      ['FourCastNet → SFNO → FCN3 (NVIDIA)', 'AFNO ViT → Spherical Fourier NO → group-conv spherical NO, 710.9 M params, CRPS-trained hidden-Markov ensemble (FCN3)', 'ERA5 1980–2015', '15 d; spectra realistic to 60 d', 'FCN3: rivals diffusion ensembles, 8–60× faster', 'Apache-2.0; Earth-2'],
      ['Pangu-Weather (Huawei)', '3D Earth-specific Swin transformer; 1/3/6/24-h models + hierarchical aggregation; 13 levels', 'ERA5 1979–2017', '7 d', 'First to beat HRES on upper-air RMSE; better TC tracks', 'Weights, non-commercial'],
      ['GraphCast (DeepMind)', 'GNN encode–process–decode on 6-level icosahedral multi-mesh; 37 levels; 12-step rollout fine-tune', 'ERA5 1979–2017', '10 d', 'Beats HRES on 90 % of 1 380 targets; <1 min/forecast', 'Weights CC BY-NC-SA 4.0, code Apache-2.0; basis of NOAA AIGFS/AIGEFS (op. Dec 2025)'],
      ['FuXi (Fudan)', 'Cascade of 3 Swin-U-Nets (short/medium/long); 13 levels', 'ERA5 39 yr', '15 d', 'Matches ECMWF ensemble-mean RMSE/ACC to 15 d', 'Research licence'],
      ['FengWu (Shanghai AI Lab)', 'Multi-modal encoders + cross-modal fusion; uncertainty loss; replay buffer against drift; 37 levels', 'ERA5 39 yr', '10+ d', 'Z500 ACC > 0.6 to 10.75 d; beats GraphCast on 80 % of 880 predictands', 'Code; partial weights'],
      ['Aurora (Microsoft)', '3D Swin-U-Net (48 layers) + Perceiver enc/dec; 1.3 B params; multi-source pretraining >1 M h; per-task fine-tune', 'ERA5, HRES, IFS ENS, GFS, GEFS, CMIP6, MERRA-2, CAMS', '10 d @ 0.1°; waves; AQ 5 d', 'Beats HRES on 92 % of targets at 0.1°; HRES-WAM on 86 % (waves); CAMS on 74 %', 'MIT code, HF weights; Aurora 1.5 (Jul 2026) adds ensembles, 26 vars'],
      ['Stormer · ArchesWeather', 'Plain ViT with multi-Δt training (1.4°) · Pangu-lite Swin at 1.5° (~9 V100-days)', 'ERA5 (WB2)', '7–15 d', 'Competitive at coarse resolution with tiny compute', 'Open'],
      ['Prithvi WxC (IBM/NASA) · ORBIT (ORNL)', '2.3 B MAE transformer, 50 % masking + forecast pretext · ViT scaled to 113 B on Frontier (49 152 GPUs)', 'MERRA-2 (160 vars) · reanalysis + model data', 'Fine-tune dependent', 'Foundation-model framing; no headline vs HRES', 'CDLA-Permissive-2.0 weights, MIT code · partial'],
    ];
    table(s, ['System', 'Architecture', 'Training data', 'Range', 'Headline skill claim', 'Open / status'], rows,
      { y: 1.5, colW: [1.9, 3.5, 1.7, 1.2, 2.5, 1.53], fs: 10.5 });
    sourceLine(s, 'Sources: arXiv 2202.11214, 2306.03838, 2507.12144, 2211.02556, 2212.12794 (Science 2023), 2306.12873, 2304.02948, 2405.13063 (Nature 2025), 2312.03876, 2412.12971, 2409.13598, 2404.14712.');
  }

  // ---------- 7. Medium-range table 2: probabilistic + operational ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'Medium-range systems II — the probabilistic, operational generation (2024–2026)', 'Three ways to get an ensemble: diffusion sampling, direct (fair-)CRPS training with injected noise, or stochastic hybrid physics');
    const rows = [
      ['GenCast (DeepMind)', 'Conditional diffusion, graph-transformer denoiser; 12-h step; >80 vars', 'ERA5 1979–2018', 'Diffusion', 'Beats ENS on 97.4 % of 1 320 targets; 15-d forecast in 8 min (1 TPU)', 'Weights CC BY-NC-SA 4.0, code Apache-2.0 · Google products'],
      ['FGN / WeatherNext 2 (DeepMind)', 'Functional Generative Network: noise in model parameters; 4 models × 14 members; ~180 M params each; trained on per-location CRPS', 'ERA5 1979–2018 + HRES-fc0 2016–22 fine-tune', 'Param-noise ensemble', 'Beats ENS on 99.3 % (−10.8 % CRPS), GenCast on 99.9 % (−6.5 %); <1 min on 1 TPU', 'Open-sourced 6 Aug 2026 (CC-BY-4.0) · Search/Maps'],
      ['AIFS Single v1 → v2 (ECMWF)', 'Graph-transformer enc/dec, sliding-window transformer processor; N320 (~31 km) I/O, O96 (~1°) latent; 13 → 14 levels; v2 adds 11 wave vars + snow', 'ERA5 1979–2022 + IFS analyses 2018–24', 'Deterministic', '5–15 % error reduction vs IFS; ~0.5–1 d gain in precipitation', 'CC-BY-4.0 · operational 25 Feb 2025 / v2 12 May 2026'],
      ['AIFS ENS / AIFS-CRPS (ECMWF)', 'Same backbone, 229 M params, 16 layers, 1024-d; almost-fair CRPS (α = 0.95), 72-h rollout; 50 + 1 members', 'ERA5 1979–2022 + IFS analyses 2018–24 (v2)', 'Direct CRPS', '5–20 % CRPS/RMSE gains, up to 25 % upper-air; some wind-speed degradations; ~1 min per 15-d forecast', 'CC-BY-4.0 · operational 1 Jul 2025 / v2 May 2026'],
      ['FuXi-ENS (Fudan)', 'VAE-style learned flow-dependent perturbations; loss = CRPS + KL', 'ERA5', 'Learned perturbations', 'Better CRPS than ENS on 98.1 % of 360 var/lead combos', 'Partial'],
      ['ArchesWeatherGen (INRIA)', 'Flow matching on residuals of a 1.5° deterministic model; ~45 V100-days', 'ERA5', 'Flow matching', 'Beats IFS ENS and NeuralGCM on all WB2 headline vars except Z (NeuralGCM)', 'Open'],
      ['NeuralGCM (Google)', 'Differentiable spectral dynamical core + learned column physics; 2.8°/1.4°/0.7°; stochastic physics', 'ERA5', 'Stochastic hybrid', '1.4° ensemble ≈ ENS for days 1–15; 22 of 37 40-yr AMIP runs stable', 'Apache-2.0 code; weights CC BY-SA 4.0'],
      ['WeatherMesh-6 (WindBorne)', 'Proprietary latent model + ensemble ML data assimilation over 11 obs types incl. own balloons; 0.25° + 3 km regional; 128 members', 'Reanalysis + real-time obs', 'Ensemble DA', 'Company claim: up to 38 % lower ens-mean RMSE than IFS, 32 % than AIFS — not independently verified', 'Closed, commercial'],
    ];
    table(s, ['System', 'Architecture', 'Training data', 'Ensemble via', 'Headline skill claim', 'Open / status'], rows,
      { y: 1.5, colW: [1.9, 3.6, 1.7, 1.15, 2.6, 1.38], fs: 10.5 });
    sourceLine(s, 'Sources: arXiv 2312.15796 (Nature 2024), 2506.10772, 2406.01465, 2412.15832 (npj AI 2026), 2405.05925, 2412.12971, 2311.07222 (Nature 2024); HF ecmwf/aifs-*-2.0; windbornesystems.com (Jun 2026).');
  }

  // ---------- 8. Lessons ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'What four years taught the field: blur, ceilings, drift — and the fixes that stuck');
    card(s, { x: 0.5, y: 1.35, w: 4.0, h: 2.55, head: '1 · Deterministic MSE blurs', fs: 10, body: [
      'Per-pixel MSE converges to the conditional mean: spectra fall off with lead, extremes are under-forecast, double penalty is avoided by smoothing.',
      'ChaosBench: weather-scale ML models collapse to climatology at S2S leads.',
      'Fix: probabilistic training. Diffusion/flow (GenCast, ArchesGen, CorrDiff) · direct CRPS with noise (AIFS-CRPS, FCN3, FGN, FuXi-ENS) · stochastic hybrid physics (NeuralGCM). FGN’s marginal-CRPS training still yields correct joint structure; AIFS uses almost-fair CRPS (α = 0.95) to avoid spread collapse.',
    ] });
    card(s, { x: 4.67, y: 1.35, w: 4.0, h: 2.55, head: '2 · The reanalysis ceiling', fs: 10, body: [
      'Nearly everything trains on ERA5 1979–2022, then fine-tunes on operational analyses to close the analysis-vs-reanalysis gap.',
      'Skill is bounded by what ERA5 resolves (effective resolution < 0.25°, weak convective content), by ~45 years of samples (few extremes) and by ERA5 biases (precipitation).',
      'Responses: multi-source pretraining (Aurora), simulator data (CMIP6, km-scale ICON/SCREAM), and going straight to observations (Aardvark → GraphDOP → AIFS-DOP).',
    ] });
    card(s, { x: 8.83, y: 1.35, w: 4.0, h: 2.55, head: '3 · Autoregressive drift', fs: 10, body: [
      'What worked: multi-step rollout losses (GraphCast 12 steps, AIFS 72 h), replay buffers (FengWu), longer base steps for long leads (GenCast 12 h; AIFS-SUBS/Aardvark 24 h; FuXi cascade), spherical geometry (SFNO, FCN3, HEALPix in DLESyM), noise-in-normalisation ensembles.',
      'FCN3 keeps realistic spectra to 60 d; NeuralGCM and DLESyM run for decades to a millennium.',
    ] });
    card(s, { x: 0.5, y: 4.05, w: 4.0, h: 2.6, head: '4 · Shared-latent coupling works', fs: 10, body: [
      'AIFS surface-ocean/sea-ice/waves in one encoder–processor–decoder: coupling emerges from data, ~1 day of skill gain on marine variables; operational ML waves since AIFS v2.',
      'But the SSH negative bias shows conservation-type failure modes — adding channels is not the same as closing budgets.',
    ] });
    card(s, { x: 4.67, y: 4.05, w: 4.0, h: 2.6, head: '5 · km-scale: data is the limit', fs: 10, body: [
      'Paths: 0.1° global via multi-source pretraining (Aurora); diffusion downscaling (CorrDiff); regional–global coupling (ScaleMixer 5 km, WeatherMesh 3 km); direct convection-permitting emulation.',
      'STRATA (Jun 2026): global 4.9 km / 10-min DiT emulator of SCREAM — trained on 17 days of output.',
    ] });
    card(s, { x: 8.83, y: 4.05, w: 4.0, h: 2.6, fill: C.amberLight, headColor: C.amber, head: 'Earth 2 angle', fs: 10, body: [
      'Every strong system is encoder → latent (O96 graph, multi-mesh, HEALPix, spherical harmonics) → decoder, but the latent is per-model and per-grid. No shared, reusable Earth-state embedding exists across components or centres.',
      'Slow-component memory (ocean, sea ice, soil, stratosphere) is what S2S skill is made of — and operational medium-range models carry almost none of it prognostically (snow cover since AIFS v2; SST/sea ice only in research extensions).',
    ] });
  }

  // ---------- 9. Observation-native ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'Observation-native forecasting: from curiosity to IFS-competitive in 18 months', 'Learn the DA + forecast + post-processing chain jointly, from raw observations, with no reanalysis intermediary');
    const rows = [
      ['Aardvark Weather (Cambridge/Turing/MSR/ECMWF)', 'Nature, 20 Mar 2025', 'SetConv encoder → ViT processor (24-h steps) → station decoder; raw satellite (scatterometer, MW/IR sounders, IASI, GEO) + in-situ; ~8 % of NWP’s obs volume', '1.5°, 5 levels', 'Outperforms GFS for several variables and leads, approaches HRES; ~1 s on 4×A100 vs ~1 000 node-h for HRES', 'Code + weights public'],
      ['GraphDOP / AI-DOP (ECMWF)', 'Dec 2024 → NL 186, Feb 2026', 'GNN encode–process–decode purely in observation space; >250 billion obs reports, ~2.5 TB (ECMWF NL 182); 12 h of input → 4 × 3-h windows; predicts any seen obs type anywhere', 'O96 (~1°)', 'T2m NH RMSE 1.8 K vs IFS 2.4 K at day 1 (lead to day 4); 10-m wind better to day 10; upper air ≈ IFS at 12 h; IFS leads beyond 24–36 h', 'Real-time workflow started toward an operational end-to-end system'],
      ['AIFS-DOP (ECMWF)', 'arXiv 2606.19093, 17 Jun 2026', 'Graph-attention enc/dec + sliding-window transformer; trained only on 1980–2022 harmonised, gridded obs (HIRS/AMSU/ATMS radiances, GEO imagery, sondes, aircraft, ships, buoys)', '~100 km, 6 h, 10 d', 'vs IFS (Jun 2021–Jun 2022): NH day-10 ACC +2–3 %, tropics +5–8 %, T error 0.1–0.5 K lower; <1 min/forecast. Companion: 42-yr obs-only reanalysis in one day (arXiv 2607.07879)', 'Research'],
      ['WeatherMesh-6 (WindBorne)', 'Jun 2026', 'ML ensemble DA over 11 observation types incl. proprietary balloons', '0.25° / 3 km', 'Company claims only', 'Commercial'],
      ['Learned DA (ocean): 4DVarNet, ADAF-Ocean, HealDA', '2023–2026', '4DVarNet: trainable 4D-Var for SSH from nadir + SWOT · ADAF-Ocean: neural-process map from raw multi-source obs to 0.25° state (+20 d skill when feeding a DL forecaster) · NVIDIA HealDA: generative global DA in seconds', 'Ocean surface / atmosphere', 'Templates for an ocean analogue of AIFS-DOP', 'Open'],
    ];
    table(s, ['System', 'Date', 'Architecture & inputs', 'Resolution', 'Headline result', 'Status'], rows,
      { y: 1.5, colW: [2.0, 1.15, 3.9, 1.05, 3.0, 1.23], fs: 10.5 });
    card(s, { x: 0.5, y: 5.45, w: 12.33, h: 1.2, fill: C.amberLight, headColor: C.amber, head: 'Why this matters for a representation model', fs: 10, body: 'A latent can be learned from heterogeneous, sparse, time-varying instrument sets without a reanalysis in between — exactly the situation of the ocean interior (Argo, gliders, moorings, SWOT swaths). No observation-only ocean-interior embedding exists as of Sep 2026; AIFS-DOP’s obs-only reanalysis is the closest template. Open: how to encode channel selection, bias and gaps into a stationary embedding.' });
    sourceLine(s, 'Sources: Nature s41586-025-08897-0; arXiv 2412.15687; ECMWF NL 186; arXiv 2606.19093, 2607.07879; GMD 16:2119 (4DVarNet); arXiv 2511.06041; NVIDIA Earth-2 (Jan 2026).');
  }

  // ---------- 10. S2S & seasonal ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'Weeks 3–6 and seasonal: parity with ECMWF, ahead on the MJO, and the surprise winner', 'ML S2S models are 100–200× cheaper and match IFS ENS probabilistic skill; broad, significant gains over IFS remain undemonstrated');
    const rows = [
      ['FuXi-S2S (Fudan)', 'Nat. Commun. Jul 2024', 'Encoder–decoder transformer with VAE-style flow-dependent perturbations; 1.5°, daily, 51 members', 'ERA5 1950–2016', '42 d', 'Beats ECMWF S2S on TP and OLR; skilful MJO (bivariate r ≥ 0.5) extended 30 → 36 d'],
      ['AIFS-CRPS subseasonal mode (ECMWF)', 'npj AI Feb 2026', 'Same 229 M model, 8 members', 'ERA5 + analyses', '46 d', '"Competitive or superior" to IFS extended range; improved MJO'],
      ['AIFS-SUBS (ECMWF)', 'arXiv 2607.05100, Jul 2026', 'AIFS-CRPS with 24-h step, extra stratospheric levels, TOA radiation predictors; two variants (analysis fine-tune / ERA5-only)', 'ERA5 (+ analyses)', 'weeks 2–6', 'Matches IFS probabilistic skill, fewer systematic biases; MJO convective skill +8 d vs IFS; ~200× less energy'],
      ['ENSO CNN (Ham et al.) · dynamical–DL blend (Chen et al.)', 'Nature 2019 · Nat. Commun. Apr 2025', 'CNN with CMIP5 → SODA/GODAS transfer · CNN + 3D-Geoformer blended with 8 NMME models', 'CMIP + reanalysis', 'to 18–23 mo', 'r > 0.5 to ~17 mo (2019); DL alone ACC 0.5 at 16–18 mo, beats 75 % of NMME models; blend crosses the spring barrier'],
      ['ORCA-DL (Shanghai AI Lab / Fudan)', 'Sci. Adv. Aug 2025', 'Transformer with separate ocean/wind encoders; 1°, 16 layers to 1 000 m, monthly step; 10-seed ensemble', '20 CMIP6 models + SODA2/ORAS5', 'seasonal–decadal', 'Niño3.4 r 0.75 at 12 mo, skill to 20 mo; PDO/IPO/AMO skill only 1–2 yr'],
      ['FuXi-ONS (Fudan)', 'arXiv 2603.19591, Mar 2026', 'First ML ocean ensemble: learned physically structured perturbations + atmospheric encoding; 1°', 'GLORYS-class', '5-d steps to 365 d', 'Competitive with seasonal references for SST / Niño3.4'],
      ['AI model-analogs (NOAA/CSU)', 'arXiv 2506.14022', 'NN-learned weight masks for analog selection', 'CMIP6 library', 'months 1–2', '"In line with operational S2S"; larger gains for extremes'],
    ];
    table(s, ['System', 'Date', 'Architecture', 'Training data', 'Range', 'Skill vs dynamical baseline'], rows,
      { y: 1.5, colW: [2.1, 1.35, 3.5, 1.5, 1.0, 2.88], fs: 9 });
    card(s, { x: 0.5, y: 5.2, w: 6.05, h: 1.45, head: 'AI Weather Quest (ECMWF/WMO), year-1 results Mar 2026', fs: 9.5, body: '42 teams, 74 models; RPSS on quintile probabilities of T2m, TP, MSLP for days 19–25 and 26–32 (weeks 3 and 4). Winner MicroDuet — ensemble-transformer post-processing of IFS — beat IFS on every variable and lead. Best pure data-driven (AIFShera) and hybrid (FengshunHybrid) entries: "limited significant improvements over the dynamical system, except for precipitation".' });
    card(s, { x: 6.78, y: 5.2, w: 6.05, h: 1.45, head: 'Independent evaluations, 2026', fs: 9.5, body: 'Peings et al. (JGR, Jan 2026): SFNO-HENS and NeuralGCM hindcasts 2004–23 competitive with ECMWF at week 3+, realistic MJO teleconnections. Hwang et al. (JGR, Jul 2026): IFS/NeuralGCM/Pangu all reproduce N. Pacific blocking frequency at weeks 1–2, diverge by weeks 3–4; useful skill ~2 weeks. Relaxation experiments (Li et al. 2026) show ML models respond physically to tropical forcing.' });
    sourceLine(s, 'Sources: Nat. Commun. s41467-024-50714-1; npj AI s44387-026-00073-7; arXiv 2607.05100; Nature s41586-019-1559-7; Nat. Commun. s41467-025-59173-8; Sci. Adv. adu2488; ECMWF science blog 2026 (AI Weather Quest); JGR 2025JD044910, 2026JD046695.');
  }

  // ---------- 11. Benchmarks (weather) ----------
  {
    const s = base('A · Atmosphere');
    title(s, 'How atmospheric systems are scored — and the six pitfalls behind "beats HRES"');
    const rows = [
      ['WeatherBench 2 (Google, JAMES 2024)', 'Global medium range, 0.25°/1.5°; ERA5 2020 test year; Z500, T850, Q700, U/V850, T2m, 10-m wind, MSLP, 24-h TP', 'Lat-weighted RMSE, ACC, bias, SEEPS, power spectra; CRPS, spread/skill, rank histograms', 'De-facto standard behind every "% of targets" claim'],
      ['ChaosBench (NeurIPS D&B 2024)', 'S2S to 44 d, 1.5° daily; ERA5 + ORAS5 + LRA5; UKMO/NCEP/CMA/ECMWF S2S baselines', 'RMSE, ACC, MS-SSIM; CRPS, spread-skill; physics-based SpecDiv / SpecRes', 'Exposed collapse-to-climatology and blurring'],
      ['ECMWF scorecards & forecast-performance reports', 'AIFS vs IFS HRES/ENS and v2 vs v1, verified against own analysis and observations (SYNOP, sondes)', 'RMSE, ACC, CRPS, spread, SEEPS, TC track/intensity, jumpiness, large-error counts', 'Gold standard for operational claims'],
      ['AI Weather Quest (ECMWF/WMO 2025–)', 'Days 19–25 and 26–32 (weeks 3–4); T2m, TP, MSLP quintiles', 'RPSS vs climatology; per-region leaderboards', 'Post-processing of IFS wins; pure ML ≈ IFS'],
      ['PMP-inspired DL-ESM framework (Pallotta, Ullrich et al. 2026)', 'Climate emulators (ACE2, NeuralGCM) vs CMIP6', 'Climatology bias, SAM/NAM/NAO/PNA, MJO, monsoon, Taylor diagrams', 'ACE2 competitive on T and MJO; NeuralGCM tropical-precip and stability issues'],
    ];
    table(s, ['Benchmark', 'Scope & truth', 'Metrics', 'What it changed'], rows, { y: 1.35, colW: [2.5, 4.2, 3.4, 2.23], fs: 11 });
    const pits = [
      ['ERA5 as truth', 'models are graded on the reanalysis they trained on; obs-verified systems look worse aloft, better at 2 m'],
      ['ICs from IFS analysis', 'most "beats HRES" runs start from ECMWF’s own analysis'],
      ['Double penalty', 'MSE models win RMSE by smoothing; spectra and CRPS expose it'],
      ['Temporal leakage', 'fine for weather, fatal for trend variables (AIFS-ocean SSH bias)'],
      ['Coupled-dataset inconsistency', 'ERA5 was forced by OSTIA, not ORAS6 — joint training imports a spurious mismatch'],
      ['Offline vs online', 'emulators that pass offline metrics can be unstable coupled (ClimSim-Online)'],
    ];
    pits.forEach((p, i) => {
      const x = 0.5 + (i % 3) * 4.16, y = 4.75 + Math.floor(i / 3) * 0.95;
      card(s, { x, y, w: 4.0, h: 0.85, head: p[0], headFs: 10.5, fs: 9, body: p[1] });
    });
    sourceLine(s, 'Sources: arXiv 2308.15560, 2402.00712, 2604.06567; ECMWF NL 187; ECMWF AI Weather Quest blog (Mar 2026); arXiv 2604.25559 (dataset inconsistency).');
  }
};
