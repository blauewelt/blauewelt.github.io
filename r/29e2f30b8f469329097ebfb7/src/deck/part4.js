// Part 4: Section G (foundation models, data, benchmarks) and H (synthesis for Earth 2) + sources
module.exports = function (pres, h) {
  const { base, title, table, card, stat, text, tag, divider, sourceLine, C, HF, BF } = h;

  divider('G', 'Foundation models, data and benchmarks: what exists to build on', 'The 2026 novelty is heterogeneous sources and missingness handling, not scale; the ocean interior is still nobody’s pretraining input.', [
    'Representation models: pretraining objective, tokenisation, exposed latents, licence',
    'The latent-space forecasting line and km-scale digital twins as the next training corpus',
    'The data landscape with an "ocean interior?" column, and the benchmark ecosystem',
  ]);

  // ---------- FM table ----------
  {
    const s = base('G · Foundations');
    title(s, 'Earth-system representation models: forecasting is the pretext task, missingness is the 2026 frontier', 'Contrast rows (land EO) included because they are the models Earth 2 was benchmarked against on 31 Aug');
    const rows = [
      ['ClimaX (Microsoft, ICML 2023)', 'Next-step forecasting at random lead, MSE', 'ViT; per-variable patch tokens aggregated by cross-attention; 5.6°/1.4°', 'CMIP6 (5 ESMs) pretrain; ERA5 fine-tune', 'ViT tokens', 'Forecast, S2S, ClimateBench projection, downscaling', 'MIT'],
      ['AtmoRep (2023)', 'Masked-token modelling with a statistical (ensemble) loss', 'Per-field "multiformer" coupled by cross-attention; space-time cubes', 'ERA5 model levels', 'Per-field tokens', 'Nowcasting, interpolation, downscaling, bias correction, counterfactuals', 'Open code'],
      ['Aurora → Aurora 1.5 (Microsoft, Nature 2025 · Jul 2026)', 'Next-step forecasting (6 h) + rollout fine-tune; 1.3 B params', 'Perceiver compresses arbitrary variables/levels into 3 latent pressure levels; 3D Swin-U-Net; 0.25° → 0.1°', '>1 M h: ERA5, MERRA-2, HRES, GFS, GEFS, CMIP6', '3-level 3D latent used by fine-tunes; 1.5 injects ensemble noise into the latent', 'Weather 0.1°, CAMS AQ, HRES-WAM waves, TC tracks; 1.5: 26 vars, hourly, beats ENS on 88.9 % of targets', 'MIT code, HF weights'],
      ['Prithvi WxC (IBM/NASA, 2024)', 'Masked reconstruction (50 %) + forecasting (0–24 h); 2.3 B', 'Encoder–decoder transformer, local/global attention; MERRA-2 grid', '160 MERRA-2 variables', 'Encoder tokens', 'Rollout, downscaling, gravity-wave flux, hurricanes', 'HF (CDLA-Permissive-2.0 on card)'],
      ['ORBIT / ORBIT-2 (ORNL)', 'Forecasting / emulation, ViT to 113 B; ORBIT-2 10 B, 65 536 GPUs, downscaling', 'ViT patches', '10 CMIP6 models (65–100 yr) + ERA5 fine-tune; ORBIT-2: ERA5 + PRISM/Daymet', 'ViT tokens', 'S2S to 30 d, downscaling to 0.9 km target', 'ORBIT-2 code MIT; large weights not released'],
      [{ text: 'ESFM (ETH/MeteoSwiss/SDSC, Swiss AI Initiative, arXiv 2605.00850, Apr 2026)', opts: { bold: true } }, 'Next-step forecasting with random masking of variables, levels, regions; learnable NaN tokens for missing patches', 'Per-variable tokens; six-bin multi-resolution patch embedding (≥1.5° … 0.05°) + station tokens; 3D Swin-U-Net with axial inter-variable attention; ~110 M', 'Pretrain: CMIP6 (8 models) then ERA5; fine-tune/eval: MODIS (sparse), stations (ECMWF-11k, Weather-5K)', 'Backbone latents', '6-h weather, S2S, ensembles, multi-decadal climate, TCs, SSWs', 'MIT code + HF weights'],
      ['WorldTensor (PoliMi/CMCC, 2026) — dataset', '—', '0.25° global, annual 1900–2025; 757 units (658 variable families + 99 static) from a few dozen products across 14 domains incl. ERA5, CAMS, GRACE, MODIS chl-a', '—', '—', 'Pretraining substrate; no model yet', 'CC-BY-4.0, 46 GB'],
      ['Copernicus-FM · TerraMind · AlphaEarth (land EO, contrast)', 'MIM + distillation · multimodal generative · embedding field', 'Hypernetwork patch embed for any sensor · 16-px tokens · STP encoder to 10 m', 'Sentinel-1/2/3/5P, Landsat, …', 'ViT tokens · explicit 64-D annual embeddings (AlphaEarth product)', 'Land use, mapping, S5P gases, S3 cloud/biomass', 'Open / Earth Engine'],
    ];
    table(s, ['Model', 'Pretraining objective', 'Tokenisation / architecture', 'Corpus', 'Exposed latent', 'Downstream', 'Licence'], rows, { y: 1.5, colW: [1.95, 2.0, 2.6, 1.7, 1.45, 1.75, 0.88], fs: 8 });
    card(s, { x: 0.5, y: 5.62, w: 12.33, h: 0.95, fill: C.tealLight, head: 'Lineage', headFs: 10.5, fs: 9, body: 'Convergence on (i) flexible encoders (Perceiver, per-variable tokens) so one backbone ingests heterogeneous variable sets; (ii) forecasting as pretext (ClimaX, Aurora, ESFM) with Prithvi WxC and AtmoRep as reconstruction-style exceptions; (iii) 2026 additions attack missingness and multi-source inputs. No contrastive/JEPA Earth-system model at global scale surfaced — an open niche.' });
    sourceLine(s, 'Sources: arXiv 2301.10343, 2308.13280, 2405.13063 / Nature 2025, Microsoft Research blog 9 Jul 2026, 2409.13598, 2404.14712, 2505.04802, 2605.00850, 2607.03298, 2503.11849, 2504.11171, 2507.22291.');
  }

  // ---------- Latent-space line + km-scale ----------
  {
    const s = base('G · Foundations');
    title(s, 'Two trends that decide what the next representation model trains on: latent-space dynamics and km-scale twins');
    const rows = [
      ['LaDCast (2025)', 'Autoencoder over ERA5 fields → transformer diffusion in latent space, hourly init, GeoRoPE', 'Skill "close to IFS-ENS"; better rare-event / cyclone tracking; open code'],
      ['Field-Space Autoencoder (Jan 2026)', 'Spherical compression + field-space attention; diffusion on latents; joint learning from coarse ensembles and sparse km-scale data', 'Positions latents as the bridge to km-scale emulation; zero-shot super-resolution'],
      ['cBottle (NVIDIA, 2025)', 'Cascaded diffusion on HEALPix to ~5 km conditioned on SST/time; ~3 000× compression per sample', 'Infill, bias-correct, super-resolve — a generative prior, not a dynamical model'],
      ['Aurora 1.5 ensembles', 'Perturbations injected in the latent conditioning pathway', 'The latent as the explicit stochastic interface'],
      ['DYffusion · Stormer multi-Δt · ArchesWeatherGen · Koopman/LIM', 'Dynamics-informed / residual generative; learned linear latent dynamics', 'Precursors; data-driven Koopman for climate still mostly regional/idealised'],
    ];
    table(s, ['System', 'Representation → forecaster', 'Why it matters'], rows, { y: 1.35, colW: [2.3, 5.2, 4.83], fs: 10 });
    card(s, { x: 0.5, y: 3.95, w: 4.0, h: 2.7, head: 'Destination Earth, Phase 3', headFs: 11.5, fs: 9.3, body: 'Confirmed 1 Feb 2026, runs Jun 2026 – Jun 2028 with an explicit "AI Earth-system model" goal. Climate DT (GMD Apr 2026, 118 authors): ICON 5 km all components; IFS-NEMO 4.5 km / 1/12° ocean; IFS-FESOM 4.5 km / ~5 km ocean; 1990–2014 historical, 2015–2040 SSP3-7.0 + storylines; ~100 GB per simulated day per model on HEALPix, hourly atmosphere, daily ocean. The first multi-decadal km-scale coupled archive — the natural pretraining corpus for a coupled atmosphere–ocean model.' });
    card(s, { x: 4.67, y: 3.95, w: 4.0, h: 2.7, head: 'NVIDIA Earth-2 · ECMWF pipeline', headFs: 11.5, fs: 9.3, body: 'Earth-2 open family (Jan 2026): Atlas (15 d, 70+ vars), StormScope (km-scale nowcast), HealDA (generative DA), CorrDiff, FourCastNet 3; cBottle on NGC. ECMWF: IFS 50r1 (May 2026) with NEMO4-SI³ and fully coupled atmosphere–ocean–ice DA; ORAS6 released Jun 2026, already used to train ECMWF’s data-driven models and to seed ERA6; nextGEMS/ICON multi-year storm-resolving runs continue.' });
    card(s, { x: 8.83, y: 3.95, w: 4.0, h: 2.7, fill: C.amberLight, headColor: C.amber, head: 'What km-scale changes', headFs: 11.5, fs: 9.3, body: [
      'Resolved convection and mesoscale eddies in the training data — removing the parameterisation imprint ERA5-trained models inherit.',
      'Storage becomes the bottleneck (tens of TB/day) — exactly what latent compression and HEALPix-native architectures answer.',
      'Coupled, eddy-resolving ocean (1/12° – 5 km) in a consistent multi-decadal archive, for the first time.',
      'Latent diffusion decouples "what is a compact state" from "how does it evolve" — the seam where a multi-sphere embedding plugs in.',
    ], bullets: true });
    sourceLine(s, 'Sources: arXiv 2506.09193, 2601.15102, 2505.06474; Microsoft blog Jul 2026; ECMWF news 1 Feb & 12 May & 8 Jun 2026; GMD 19:2821 (2026); HPCwire 26 Jan 2026; DestinE/nextGEMS pages.');
  }

  // ---------- Data landscape ----------
  {
    const s = base('G · Data');
    title(s, 'The data landscape: only reanalyses, Argo/GLODAP point data and coupled-model output reach the ocean interior', 'All current foundation models train on the gridded members of this list; none ingests the point data directly');
    const Y = { text: 'yes', opts: { bold: true, color: C.teal } }, N = 'no', S = 'surface';
    const rows = [
      ['ERA5 → ERA6', 'ECMWF/C3S', 'Full atmosphere, land, waves; 137 levels', 'ERA5 0.25° / hourly; 1940– (ERA6 ~14 km)', N, 'ERA6 in production since Mar 2026, initialised from ORAS6; first decades end-2027'],
      ['MERRA-2 · JRA-3Q', 'NASA · JMA', 'Atmosphere (+ aerosols)', '0.5°×0.625° / hourly; ~40 km / 6 h', N, 'Prithvi WxC corpus · 1947–'],
      ['ORAS5 → ORAS6', 'ECMWF', 'Ocean T/S/currents/SSH, sea ice, 75 levels', '0.25° / monthly–daily; 1958– · 1993– (1950 extension announced)', Y, 'ORAS6: ensemble, direct SST DA; already used to train ECMWF ML models'],
      ['GLORYS12', 'Mercator / CMEMS', 'T/S/U/V/SSH/ice, 50 levels', '1/12° / daily; 1993–', Y, 'The ocean "ERA5": GLONET, XiHe, WenHai, OceanBench'],
      ['UFS-Replay · OM4/CM4 · E3SMv3', 'NOAA · GFDL · DOE', 'Coupled reanalysis / model output', '1° (used); 1994–2023 · ¼° native', Y, 'DLESyM-Ocean · Samudra · SamudrACE'],
      ['Argo core · Deep · BGC', 'Argo GDACs', 'T, S to 2 000 m (Deep: 4–6 km); O₂, NO₃, pH, chl, bbp, Ed', '~3°×3°, 10-day; 1999–; 3 M profiles by Jul 2024', Y, '4 152 floats total, 556 BGC active (Jun 2025; 56 % of the 1 000 target), Deep 219/1 200'],
      ['SOCAT v2026 · GLODAPv2.2023', 'SOCAT · GLODAP', 'Surface fCO₂ · interior carbonate/nutrient bottle data', '44 M obs 1957–2025 · 1 108 cruises, >1.4 M samples 1972–2021', { text: 'surface · yes', opts: { bold: true, color: C.teal } }, 'Coverage back at mid-2000s levels'],
      ['RAPID · OSNAP · MOVE · SAMBA', 'NOC/RSMAS · intl. · Scripps · AOML', 'Overturning transports', 'mooring arrays; 2004– · 2014– · 2000– · 2009– (full 2014–)', Y, 'Tiny but the only direct AMOC truth'],
      ['OISST · OSTIA · OSI-SAF', 'NOAA · UKMO · EUMETSAT', 'SST, sea-ice concentration', '0.25° / 0.05° daily; 1981– / 2006–', S, 'Verification standards'],
      ['SWOT · Sentinel-3/-6 · PACE · NISAR', 'NASA/CNES · ESA/EUMETSAT · NASA · NASA/ISRO', 'Wide-swath SSH (~2 km) · colour/SST/altimetry · hyperspectral colour (>200 bands) · L-band SAR', '21-day · 1–2 day (S-3), 10-day (S-6) · 1–2 day (Feb 2024–) · 12-day (Jul 2025–)', S, 'New regimes no pretrained backbone exploits jointly'],
      ['OC-CCI v6 · GlobColour', 'ESA · Copernicus', 'Merged chl, Rrs, IOPs', '4 km / daily; Sep 1997 – Dec 2024', S, 'Granite-Ocean pretrained on Sentinel-3 OLCI'],
      ['CMIP6 (Amon/Omon) → CMIP7', 'WCRP / ESGF', 'Full ESM output incl. fgco2, dissic, msftmz, intpp, o2, ph', '~1° / monthly; 1850–2100+; ~16 PB distinct (~28 PB with replicas)', Y, 'CMIP7 forcings published; Fast Track output 2026–27'],
      ['DestinE Climate DT · ICON/nextGEMS', 'ECMWF/EuroHPC · MPI-M/DKRZ', 'Coupled km-scale', '4.5–5 km atm, 1/12°–5 km ocean; hourly/daily; 1990–2040', Y, 'HEALPix; ~100 GB per simulated day per model'],
    ];
    table(s, ['Dataset', 'Provider', 'Variables', 'Resolution / period', 'Interior?', 'Note'], rows, { y: 1.5, colW: [2.1, 1.7, 2.9, 2.6, 0.85, 2.18], fs: 8.5 });
    sourceLine(s, 'Sources: ECMWF (ORAS6, ERA6); Copernicus Marine; Argo status / OneArgo (Front. Mar. Sci. 2025); SOCAT v2026; ESSD 16:2047; RAPID/OSNAP data pages; GMD 19:2821; NASA Earthdata (NISAR, PACE); WCRP CMIP7.');
  }

  // ---------- Benchmarks across spheres ----------
  {
    const s = base('G · Benchmarks');
    title(s, 'Benchmarks across spheres: nothing spans medium range → S2S → seasonal with coupled ocean, ice and BGC targets');
    const rows = [
      ['WeatherBench 2 (2024)', 'Atmosphere, medium range', 'ERA5 2020; IFS HRES/ENS', 'RMSE, ACC, CRPS, spread/skill, spectra, SEEPS', 'Standard'],
      ['ChaosBench (2024)', 'Atmosphere + ORAS5 + LRA5, S2S to 44 d', 'ERA5; UKMO/NCEP/CMA/ECMWF S2S', '+ SpecDiv, SpecRes', 'Standard for S2S'],
      ['AI Weather Quest (2025–)', 'Weeks 3–4 quintiles (T2m, MSLP, TP)', 'IFS extended range', 'RPSS vs climatology', 'Live competition'],
      ['OceanBench (Mercator, NeurIPS 2025)', 'Ocean 1–10 d, 21 levels', 'GLORYS12, operational analysis, CLASS-4 obs', 'RMSE + physical process diagnostics', 'First operational-grade ocean ML benchmark'],
      ['OceanForecastBench (NUDT, 2025)', 'Ocean 1–10 d, 23 levels', '~1e8 observations (EN4, drifters, L3 SLA)', 'RMSE, ACC vs obs', 'Showed currents unreliable in every baseline tested'],
      ['IceBench-S2S (2026)', 'Daily Arctic SIC, 180 d', 'NSIDC CDR SIC (25 km)', 'RMSE, MAE, ACC, SSIM', 'New'],
      ['ClimateBench (2022) · ClimateSet (2023)', 'Emissions → climate response', 'NorESM2 · 36 CMIP6 models', 'Spatial / global RMSE', 'Small; used by ClimaX'],
      ['ClimSim / ClimSim-Online (2023–24)', 'Sub-grid physics emulation', 'E3SM-MMF, 5.7 B pairs', 'MAE/R² offline; online stability via coupling', 'Online test is the key extension'],
      ['PMP-inspired DL-ESM framework (2026)', 'Climate emulators vs CMIP6', 'PCMDI metrics', 'Climatology bias, modes, MJO, monsoon', 'First standard climate-emulator scorecard'],
      ['Carbon / AMOC / BGC testbeds', 'Large-ensemble subsampling testbeds (Gloege 2021; Heimdal 2024); DCPP hindcasts; held-out floats/cruises', 'Model truth; RAPID/OSNAP; BGC-Argo, GLODAP', 'Reconstruction error vs sampling; ACC by lead', 'Ad hoc — no shared leaderboard'],
    ];
    table(s, ['Benchmark', 'Scope', 'Truth / baselines', 'Metrics', 'Status'], rows, { y: 1.35, colW: [2.7, 2.6, 2.9, 2.6, 1.53], fs: 9.5 });
    card(s, { x: 0.5, y: 5.45, w: 6.05, h: 1.2, head: 'Metrics that should appear on any Earth 2 read-out', headFs: 11, fs: 9.3, body: 'Deterministic RMSE/ACC by lead against persistence, damped persistence and climatology; CRPS + spread/skill; power spectra; OHC drift per century; AMOC index, Niño spectra and water-mass census on long rolls; observation-based CLASS-4 scoring; held-out floats/cruises for BGC.' });
    card(s, { x: 6.78, y: 5.45, w: 6.05, h: 1.2, fill: C.amberLight, headColor: C.amber, head: 'Evaluation gap', headFs: 11, fs: 9.3, body: 'No public benchmark has an ocean-state task for representation models, none spans the coupled system across timescales, and independent evaluation of vendor claims is absent. Whatever Earth 2 releases would define the protocol as much as the model.' });
    sourceLine(s, 'Sources: arXiv 2308.15560, 2402.00712; ECMWF AI Weather Quest; NeurIPS 2025 D&B (OceanBench); arXiv 2511.18732, 2602.02567; JAMES 2022 (ClimateBench); arXiv 2306.08754; arXiv 2604.06567; GBC 2021 (Gloege); BG 2024 (Heimdal).');
  }

  // ================= H. Synthesis =================
  divider('H', 'Synthesis for Earth 2', 'Mapping the six questions onto what exists, what is missing, and what a coupled ocean-interior representation model would change.', [
    'Who covers which sphere — and that nobody pretrains a shared latent over atmosphere and ocean interior',
    'Question-by-question gap map',
    'Design implications and an honest list of what has not been done',
  ]);

  // ---------- Sphere coverage matrix ----------
  {
    const s = base('H · Synthesis');
    title(s, 'Who represents which sphere? Nothing pretrains a shared latent over atmosphere and ocean interior', '● primary · ○ partial / input-only · – absent');
    const P = { text: '●', opts: { bold: true, color: C.teal } }, O = { text: '○', opts: { color: C.mute } }, X = '–';
    const rows = [
      ['ClimaX, Stormer, ArchesWeather, AtmoRep, FCN3, GraphCast/GenCast/FGN', P, O, X, X, X, 'No'],
      ['Aurora / Aurora 1.5', P, P, X, O, X, 'Single backbone, task-specific fine-tunes; not jointly trained'],
      ['Prithvi WxC · ORBIT', P, X, X, X, X, 'No'],
      ['ESFM (2026)', P, O, X, X, O, 'Multi-source atmosphere with explicit missingness — closest multi-source design'],
      ['AIFS v2 / AIFS surface ocean (2026)', P, P, X, X, O, 'Yes — jointly trained atmosphere + ocean surface (research model)'],
      ['DLESyM-Ocean · NOAA PSL emulator', O, P, { text: '● to 200 / 500 m', opts: { bold: true, color: C.teal } }, X, X, 'Ocean-only, built for component coupling'],
      ['GLONET · XiHe · WenHai · FuXi-Ocean', X, P, { text: '● 640–1 500 m (GLONET coarse to 5 274 m)', opts: { bold: true, color: C.teal } }, X, X, 'Ocean-only forecasters'],
      ['Samudra · SamudrACE', O, P, { text: '● full depth', opts: { bold: true, color: C.teal } }, X, X, 'Emulator of one simulator (OM4/CM4, E3SMv3)'],
      ['Skákala / Smith BGC emulators', X, X, { text: '● 1-D / regional', opts: { bold: true, color: C.teal } }, P, X, 'Regional physics + BGC, single sites'],
      ['Granite-Geospatial-Ocean · OceanSAR · OceanMAE', X, O, X, O, X, 'Surface EO embeddings; Granite fine-tuned on 188 chl / 103 PP points'],
      ['Copernicus-FM · TerraMind · AlphaEarth · TESSERA', O, O, X, O, P, 'Land EO image embeddings'],
      ['cBottle · Field-Space AE · WorldTensor', P, O, X, O, P, 'Generative priors / substrate'],
      [{ text: 'Earth 2 (target)', opts: { bold: true, fill: C.amberLight } }, { text: '○ as forcing', opts: { fill: C.amberLight } }, { text: '●', opts: { bold: true, color: C.amber, fill: C.amberLight } }, { text: '● incl. Argo T/S at depth', opts: { bold: true, color: C.amber, fill: C.amberLight } }, { text: '● stage 2', opts: { bold: true, color: C.amber, fill: C.amberLight } }, { text: '○ stage 4', opts: { fill: C.amberLight } }, { text: 'The only design with the interior; sequencing: interior → colour/BGC → atmosphere as forcing → land', opts: { fill: C.amberLight } }],
    ];
    table(s, ['Model', 'Atmosphere', 'Ocean surface', 'Ocean interior', 'Ocean BGC', 'Land biosphere', 'Joint representation?'], rows, { y: 1.5, colW: [3.1, 1.0, 1.1, 1.6, 1.0, 1.1, 3.43], fs: 10.5 });
    sourceLine(s, 'Sources: note 07 §6; geofm-stencil-survey-2026-08-31 (Earth 2 four-sphere sequencing). Ocean BGC appears only as 1-D emulators, satellite chl imagery in EO FMs and one annual chl layer in WorldTensor; no model touches BGC-Argo, GLODAP or SOCAT.');
  }

  // ---------- Gap map ----------
  {
    const s = base('H · Synthesis');
    title(s, 'Question-by-question gap map: state of the art, what is missing, what Earth 2 would add');
    const rows = [
      ['Q1 Coupled weather (atm + ocean + ice)', 'AIFS v2 operational (waves, snow); AIFS surface ocean +1 d; GLONET/WenHai beat GLO12 at day 10; SamudrACE stable for centuries', 'Interior currents unreliable (ACC < 0.6); no shared latent atm + interior; conservation-type biases when channels are just added', 'A latent that carries the interior state and exposes it to atmospheric, ice and BGC heads; multi-rate tokens by sphere (dependency cones)'],
      ['Q2 Warming trajectories', 'CMIP7 Fast Track running; FaIR/MAGICC carry assessed ECS; WMO decadal update; IGCC 1.37 °C, 0.27 °C/decade', 'No ML model produces the headline number; emulators cannot do CO₂; pattern effect and EEI acceleration under-modelled', 'Predict OHC/EEI from the interior and derive surface warming via a learned heat-uptake operator; forced-vs-internal fingerprints trained across ensembles'],
      ['Q3 Ocean carbon uptake', 'All GCB products are ML fits to SOCAT (3.2 ± 0.4 GtC/yr); 2–6 yr initialized skill; Terhaar constraint to 2100', 'GOBM–product gap 0.59 GtC/yr; SOCAT coverage at mid-2000s level; no interior closure; no ML projection', 'Bias-aware pCO₂ reconstruction from a physics + colour + BGC latent; DIC/TA at depth; regional decadal prediction; mCDR MRV'],
      ['Q4 AMOC', 'RAPID 17.0 Sv, marginal trend; F_ovS indicator; DCPP subpolar-OHC skill; graph-NN Argo reconstruction R² ≈ 0.8', 'Decline vs hiatus unresolved; tipping statistics unreliable; no validated ML AMOC emulator; sim-to-real gap', 'Array-independent transport at any latitude from Argo + altimetry; physically grounded EWS; cross-model-invariant embedding fine-tuned on observations'],
      ['Q5 Ocean biosphere', 'Chl skill 1 season – 24 mo via subsurface memory; MHW skill 2–12 mo; Granite-Ocean few-shot retrieval; regional BGC emulators', 'ML chl forecasting is surface-only; DA assimilates surface chl only; no 3-D global BGC emulator; NPP sign unknown', 'Transfer physical predictability to biology through the MLD–light–nutrient coupling; BGC-Argo as few-shot anchor; held-out-float validation'],
      ['Q6 Representation models', 'Aurora, ESFM, Prithvi WxC; missingness tokens; DestinE km-scale archive; ORAS6/ERA6', 'No model ingests Argo/BGC-Argo/GLODAP/SOCAT; no ocean-state benchmark; no obs-only ocean-interior embedding', 'Depth tokenised like pressure levels; profiles as native sparse tokens; mixed forecast + masked objective; a released ocean-interior embedding product'],
    ];
    table(s, ['Question', 'State of the art (Sep 2026)', 'What is missing', { text: 'What Earth 2 would add', opts: {} }].map(x => typeof x === 'string' ? x : x.text), rows.map(r => [{ text: r[0], opts: { bold: true } }, r[1], r[2], { text: r[3], opts: { fill: C.amberLight } }]), { y: 1.35, colW: [1.9, 3.6, 3.3, 3.53], fs: 10.5 });
    sourceLine(s, 'Each cell is a compression of the corresponding section; sources there.');
  }

  // ---------- Design implications ----------
  {
    const s = base('H · Synthesis');
    title(s, 'Design implications for the Earth 2 representation model', 'What the landscape says a coupled ocean-interior + atmosphere + BGC embedding must get right');
    const items = [
      ['Multi-rate, multi-scale tokens', 'Atmosphere at 6 h / 100 km, mixed layer at days, thermocline at months, abyss at decades. No current model learns a shared latent across these rates; SamudrACE/DLESyM hard-code asynchronous steps. Per-sphere (v, τ) dependency cones with L-shaped unions for coupled channels is the Earth 2 formalism for this.'],
      ['Depth as a first-class axis', 'Tokenise depth like pressure levels (ESFM/Aurora do it for the atmosphere); make Argo, Deep Argo, BGC-Argo and hydrography native sparse tokens with masked-vs-never-measured semantics (Aardvark/GraphDOP/ESFM precedents).'],
      ['Objectives for slow, low-variance modes', 'Variance-weighted patch losses (Samudra 2) are a band-aid; AMOC and deep water masses are tiny in variance and dominant in memory. Mixed forecast + masked-reconstruction pretext so the latent serves DA and prediction.'],
      ['Conservation-aware latents', 'Heat, salt, mass as linear functionals of the state (ACE2 pinning, HybridOM core); otherwise transient responses go unphysical (ACE2-SOM) and SSH drifts (AIFS-ocean).'],
      ['Train across simulators and obs', 'ORCA-DL (20 CMIP6 models) is the only multi-model ocean trainer; DestinE Climate DT, ORAS6/ERA6, OM4/CM4 and GLORYS12 plus obs-only routes (AIFS-DOP template) break the one-simulator ceiling and the sim-to-real gap that both AMOC camps argue about.'],
      ['Verification ladder before claims', 'Nulls (persistence, damped persistence, LIM, nearest analogue), terminal holdout, lead-decay as falsifier; then DCPP subpolar-OHC and sea-level hindcasts, OceanBench CLASS-4, held-out floats/cruises. Independent in-situ tests reverse DL rankings (Mehdipour 2026).'],
    ];
    items.forEach((it, i) => {
      const x = 0.5 + (i % 3) * 4.16, y = 1.5 + Math.floor(i / 3) * 2.6;
      card(s, { x, y, w: 4.0, h: 2.45, head: `${i + 1} · ${it[0]}`, headFs: 11.5, fs: 9.3, body: it[1], fill: i === 5 ? C.amberLight : C.card, headColor: i === 5 ? C.amber : C.navy });
    });
    sourceLine(s, 'Cross-references: geofm-stencil-survey-2026-08-31 (cones, four-sphere sequencing, pixel-year arm); ml/plans/PROTOCOL_RESET.md and REBOOT_PLAN.md (null ladder, terminal holdout).');
  }

  // ---------- What has not been done ----------
  {
    const s = base('H · Synthesis');
    title(s, 'An honest list: what nobody has done as of 1 September 2026', 'Absence claims from the seven research notes — each checked by search; treat as "not found", not "proven absent"');
    const nd = [
      ['No ML projection of the 2100 ocean carbon sink by scenario', 'D'],
      ['No ML AMOC emulator with validated strength or variability; no observational validation of ML tipping classifiers', 'E'],
      ['No pretrained latent shared across atmosphere and ocean interior; joint training stops at the ocean surface (AIFS)', 'G'],
      ['No observation-only ocean-interior embedding (AIFS-DOP exists for the atmosphere only)', 'A/B'],
      ['No 3-D global neural BGC emulator; the NEMO-coupled PISCES emulator was withdrawn in Aug 2026', 'F'],
      ['No pure-ML S2S system with broad, significant gains over IFS ENS at weeks 3–6; the operational winners post-process IFS', 'A'],
      ['No coupled ML emulator with a credible ocean-interior response to a future scenario; ACE2-SOM breaks under transient CO₂', 'B'],
      ['No ML or foundation model behind any headline global-warming projection (IPCC, WMO, UNEP, CAT)', 'C'],
      ['No public benchmark with an ocean-state task for representation models; no coupled multi-timescale benchmark', 'G'],
      ['No model ingesting Argo, BGC-Argo, GLODAP or SOCAT profiles directly as pretraining input', 'G'],
      ['No contrastive / JEPA Earth-system model at global scale', 'G'],
      ['No precomputed ocean-interior embedding product (land has AlphaEarth, TESSERA)', 'G'],
    ];
    nd.forEach((it, i) => {
      const x = 0.5 + (i % 2) * 6.2, y = 1.5 + Math.floor(i / 2) * 0.82;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 6.05, h: 0.72, fill: { color: C.card }, line: { color: C.card }, rectRadius: 0.08 });
      tag(s, it[1], { x: x + 0.12, y: y + 0.2, w: 0.5, h: 0.3, fill: C.amber, fs: 9 });
      text(s, it[0], { x: x + 0.75, y: y + 0.1, w: 5.2, h: 0.55, fontSize: 10.5, valign: 'middle' });
    });
    sourceLine(s, 'Letters = section where the search was made. Several are precisely the objects Earth 2 is set up to produce.');
  }

  // ---------- Sources 1 ----------
  {
    const s = base('Sources');
    title(s, 'Sources I — atmosphere, ocean, coupled emulators (all fetched 1 Sep 2026)');
    const cols = [
      ['A · Atmosphere', [
        'GraphCast arXiv:2212.12794 / Science adi2336 · GenCast arXiv:2312.15796 / Nature 2024 · FGN arXiv:2506.10772; github.com/google-deepmind/weathernext (6 Aug 2026)',
        'AIFS Single arXiv:2406.01465 · AIFS-CRPS arXiv:2412.15832 / npj AI s44387-026-00073-7 · ECMWF NL 185, 186, 187; news 12 May 2026 · HF ecmwf/aifs-single-2.0, aifs-ens-2.0',
        'AIFS surface ocean arXiv:2604.25559 · AIFS-SUBS arXiv:2607.05100 · AIFS-DOP arXiv:2606.19093, 2607.07879 · GraphDOP arXiv:2412.15687',
        'FourCastNet arXiv:2202.11214 · SFNO 2306.03838 · FCN3 2507.12144 · Pangu 2211.02556 · FuXi 2306.12873 · FuXi-ENS 2405.05925 · FuXi-S2S Nat. Commun. s41467-024-50714-1 · FengWu 2304.02948',
        'Aurora arXiv:2405.13063 / Nature s41586-025-09005-y; Aurora 1.5 Microsoft Research blog 9 Jul 2026 · NeuralGCM 2311.07222 / Nature 2024 · Stormer 2312.03876 · ArchesWeather 2412.12971 · Prithvi WxC 2409.13598 · ORBIT 2404.14712, 2505.04802',
        'Aardvark Nature s41586-025-08897-0 · NOAA AIGFS release 17 Dec 2025 · WeatherMesh-6 windbornesystems.com (Jun 2026) · AI Weather Quest ECMWF science blog 2026 · Peings JGR 2025JD044910 · Hwang JGR 2026JD046695 · ENSO: Nature s41586-019-1559-7; Nat. Commun. s41467-025-59173-8 · STRATA arXiv:2606.31248 · WeatherBench 2 arXiv:2308.15560 · ChaosBench 2402.00712',
      ]],
      ['B · Ocean & coupled', [
        'GLONET arXiv:2412.05454 / JGR-MLC 2025JH000686; Mercator press Dec 2025; OceanBench NeurIPS 2025 · XiHe arXiv:2402.02995 · WenHai Nat. Commun. 16:2268 · FuXi-Ocean npj CAS s41612-026-01444-2 · NeuralOM 2505.21020 · HybridOM 2602.00598 · ORCA-DL Sci. Adv. adu2488 · FuXi-ONS 2603.19591 · OceanForecastBench 2511.18732',
        'IceNet Nat. Commun. 2021 · DestinE sea-ice blog Jan 2026 · IceBench-S2S 2602.02567 · OceanCastNet 2406.03848 · 4DVarNet GMD 16:2119 · ADAF-Ocean 2511.06041 · ORAS6 ECMWF news 8 Jun 2026 · GLO12 Copernicus 001_024; Lellouche OS 2018',
        'ACE2 npj CAS s41612-025-01090-0 · ACE2-SOM arXiv:2412.04418 · Samudra 2412.03795 · Samudra 2 2606.02610 · SamudrACE 2509.12490 / GRL 2025GL119340 · ACE2-NEMO 2603.28704 · DLESyM 2409.16247 / AGU Adv. 2025AV001706 · DLESyM-Ocean 2608.11545 · NOAA PSL emulator 2604.18727 · Ola 2406.08632',
        'LUCIE 2405.16297, 2509.02061 · Spherical DYffusion 2406.14798 · cBottle 2505.06474 · ArchesClimate 2509.15942 · ClimaX 2301.10343 · PMP DL-ESM 2604.06567',
      ]],
    ];
    cols.forEach((c, i) => {
      const x = 0.5 + i * 6.2;
      text(s, c[0], { x, y: 1.3, w: 6.0, h: 0.35, fontFace: HF, fontSize: 13, bold: true, color: C.navy });
      s.addText(c[1].map((t, j) => ({ text: t, options: { bullet: { indent: 10 }, breakLine: j < c[1].length - 1, paraSpaceAfter: 4 } })), { x, y: 1.7, w: 6.0, h: 5.2, fontFace: BF, fontSize: 8.5, color: C.ink, isTextBox: true, margin: 0, valign: 'top' });
    });
  }

  // ---------- Sources 2 ----------
  {
    const s = base('Sources');
    title(s, 'Sources II — warming, carbon, AMOC, biosphere, foundations & data');
    const cols = [
      ['C · Warming', [
        'C3S 14 Jan 2026 & Jul 2026 bulletin · WMO 14 Jan, 23 Mar (SoGC 2025), 28 May (GADCU 2026–2035), 12 Aug 2026 · Berkeley Earth 2025 report & Jul 2026 update · NOAA NCEI Jul 2026',
        'Forster et al. IGCC 2025, ESSD 18:3889 · Pan/Cheng OHC AAS 2026 · Minière ESSD-D 2026-106 · Mauritsen AGU Adv. 2024AV001636 · Foster & Rahmstorf GRL 2025GL118804 · Beaulieu Commun. Earth Environ. 2024 · Bugajski arXiv:2606.18806 · Hansen Environment 2025 · Hausfather Climate Brink 30 Jun 2025 · Samset CEE 2025 · Skeie ACP 24:13361 · Goessling Science adq7280',
        'Sherwood Rev. Geophys. 2020 · AR6 WGI SPM · Hausfather Nature 2022 (hot models) · fair-calibrate GMD 17:8569 · MESMER GMD 19:5669 · ScenarioMIP-CMIP7 GMD 19:2627; WCRP explainer 22 May 2026; Carbon Brief · CMIP7 REF GMD 19:7415 · IISD ENB IPCC-64 · UNEP EGR 2025 · CAT Nov 2025 · Diffenbaugh & Barnes PNAS 2023 · Fernandez & Barnes arXiv:2502.17583',
      ]],
      ['D · Carbon  ·  E · AMOC', [
        'GCB2025 ESSD 18:3211 · Müller Nat. Clim. Change 2025 · RECCAP2 GBC 2023 · Mayot Nat. Commun. 2024 · Olivier & Haumann NCC 2025 · Zhong CEE 2024 · Patara J. Climate 2026 · Hauck Phil. Trans. A 2023 · SOCAT v2026 · Ford Nat. Geosci. 2024 · SJTU-AViT ESSD 17:6071 · GLODAPv2.2023 ESSD 16:2047 · Gruber Science 2019 · Müller AGU Adv. 2023 · Keppler GBC 2023 · Terhaar BG 19:4431 · ZECMIP BG 17:2987 · Ilyina GRL 2021 · Sospedra-Alfonso AIES 2025 · O2EMU ERL 2026 · Subhas BG 2025',
        'RAPID README Jan 2026; v2024.1 BODC · McCarthy GRL 2025GL115055 · Lee Nat. Commun. 2024 · Volkov Nat. Commun. 2024 · Xing Sci. Adv. adz7738 (2026) · Fu/Lozier GRL 2025 · Pita Front. Mar. Sci. 2024 · Terhaar Nat. Commun. 16:222 · Caesar Nature 2018, Nat. Geosci. 2021 · Kilbourne Nat. Geosci. 2022 · Rahmstorf & Caesar EGUsphere 2026-2110 · Baker Nature 2025 · Mehling & Dijkstra GRL 2026 · van Westen Sci. Adv. 2024; CEE 2026; NCC 2026 · Drijfhout ERL 2025 · Oh Nat. Commun. 2025 · Holden EarthArXiv 13698 · Ditlevsen Nat. Commun. 2023 · Ben-Yami Sci. Adv. 2024 · Rietkerk NCC 2025 · Wölker OS 21:3541 · Michel ERL 2025 · Zhang arXiv:2509.06450 · Nathaniel 2608.14716',
      ]],
      ['F · Biosphere  ·  G · Foundations & data', [
        'Kwiatkowski BG 17:3439 · Tittensor NCC 2021 · Park Science 2019 · Krumhardt GBC 2020 · Frölicher BG 2020 · Koul EGUsphere 2026-481 · Jacox Nature 2022 · Mogen Nat. Geosci. 2024 · Ren Nat. Commun. 2026 · Copernicus QUID 001-028; Grégoire EGUsphere 2026-813 · Cael Nature 2023 + correction · Granite-Ocean arXiv:2509.21273 · CANYON-B 2018 · GOBAI-O₂ ESSD 15:4481 · Smith Front. Mar. Sci. 2026 · Skákala 2606.27168 · Higgs BG 23:315 · Mehdipour GMD 19:1619 · Park/Ham EGUsphere 2025-5673 · NPPCast Remote Sens. 17:3806 · Ocean-E2E 2505.22071 · OneArgo Front. Mar. Sci. 2025',
        'ESFM arXiv:2605.00850 · WorldTensor 2607.03298 · AtmoRep 2308.13280 · Copernicus-FM 2503.11849 · LaDCast 2506.09193 · Field-Space AE 2601.15102 · DestinE Phase 3 (1 Feb 2026); Climate DT GMD 19:2821 · NVIDIA Earth-2 family (26 Jan 2026) · IFS 50r1 / AIFS v2 (12 May 2026) · OceanBench github.com/mercator-ocean/oceanbench · ClimSim 2306.08754 · ClimateBench JAMES 2022',
      ]],
    ];
    cols.forEach((c, i) => {
      const x = 0.5 + i * 4.16;
      text(s, c[0], { x, y: 1.3, w: 4.0, h: 0.35, fontFace: HF, fontSize: 12, bold: true, color: C.navy });
      s.addText(c[1].map((t, j) => ({ text: t, options: { bullet: { indent: 10 }, breakLine: j < c[1].length - 1, paraSpaceAfter: 4 } })), { x, y: 1.7, w: 4.0, h: 5.2, fontFace: BF, fontSize: 7.8, color: C.ink, isTextBox: true, margin: 0, valign: 'top' });
    });
  }
};
