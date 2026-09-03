# Verification summary — packet G (slides 38–47), 1 Sep 2026

~115 claims checked against primary sources (arXiv full texts, GitHub/HF cards, ECMWF/C3S/Copernicus, GMD, Argo/SOCAT/GLODAP, NASA/ESA). **94 confirmed**; 20 findings: 7 corrected, 1 unverified, 12 nuance. No high-severity error.

## Corrections
- **S39 ESFM licence**: CC BY-NC-SA 4.0 is the arXiv paper's licence; code and HF weights are **MIT**.
- **S39 WorldTensor "~100 sources"**: not stated; ~36 named source products across 14 domains.
- **S39 speaker term**: 113 B ORBIT ran on **49,152** GPUs; **65,536** GPUs is ORBIT-2 (10 B).
- **S40 Climate DT "135 authors"**: GMD BibTeX lists **118**.
- **S41 SOCAT v2026 ">50 M obs"**: **44 million** (1957–2025, released 16 Jun 2026).
- **S42 AI Weather Quest "weeks 3–6 terciles"**: **weeks 3–4 (days 19–32), quintiles**, RPSS.
- **S42 IceBench-S2S**: truth is **NSIDC CDR G02202 v4**, not OSI-SAF; metrics MSE/RMSE/MAE/NSE/ACC/R²/PSNR/SSIM — **no IIEE**.

## Nuance / unverified
- ESFM: MODIS and stations are fine-tuning/evaluation data, not pretraining; CSCS is compute provider, not affiliation.
- ORBIT corpus: 10 CMIP6 models (65–100 yr) + ERA5 fine-tune; large weights unreleased.
- ORAS6 "released explicitly for training ML models" is a misquote (news: "has been used to help train ECMWF data-driven models"); 1950 extension only "expected by Aug 2026".
- ERA6 ~14 km, not 0.25°; CMIP6 ~16 PB distinct / ~28 PB with replicas; Sentinel-6 10-day repeat; MOVE run by Scripps; SAMBA full array 2014.
- OceanForecastBench "all models" = PSY4 + 4 generic DL baselines.

## Confirmed highlights
Aurora (1.3 B, 3 latent levels, corpus, MIT/HF), Aurora 1.5 (9 Jul 2026, 26 vars, hourly, latent perturbations, 88.9 % vs ENS), Prithvi WxC (2.3 B, 50 %, 160 vars, CDLA-Permissive-2.0), ORBIT/ORBIT-2 numbers, ESFM (~110 M, six bins, NaN tokens, 8 CMIP6 models), WorldTensor (0.25°, 1900–2025, 46 GB, CC-BY-4.0), AlphaEarth (64-D, 10 m), TerraMind 16-px tokens, LaDCast, Field-Space AE, cBottle 3000×, DestinE Phase 3 dates, Climate DT resolutions/periods/100 GB per day, Earth-2 Jan 2026 family, IFS 50r1, ORAS6 specs, Argo 4,152/556/219/1,200, GLODAP, OC-CCI to Dec 2024, WB2/ChaosBench/OceanBench/ClimSim/PMP framework, and all term definitions.
