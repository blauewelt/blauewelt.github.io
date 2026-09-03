# Verification summary — packet B_ocean (slides 13–18)

Checked ~128 factual claims against primary sources; 94 confirmed, 34 findings logged in `findings_B_ocean.json`.

## Must fix (high)
- **GLONET depth (slides 14 and 15).** The paper's Table 1 / Sec. 3.2 gives 21 levels from 0.49 m to **5274 m** ("levels deeper than 1245 m, extending to 5274 m, are included to represent the abyssal ocean"). The slide-14 row ("21 levels to ~640 m"), the slide-14 key point ("none reaches below ~1 500 m"), the slide-15 bar (640) and the slide-15 Earth-2 angle ("below ~1 000 m covered only by Samudra-class emulators") are all wrong. GLONET belongs in the full-depth group, coarsely sampled and unvalidated at depth.

## Should fix (medium)
- NeuralOM has **23** levels (0.49–643.57 m; 97 channels), not 13; trained on GLORYS12 1993–2017.
- LUCIE-3D shows **40-yr** runs; 100-yr runs are 2-D LUCIE.
- AIFS-DOP: SST is a **predicted** output, not "input only".
- Slide 18: PDO/IPO/AMO 1–2-yr skill is ORCA-DL only; ArchesClimate reports none.
- FuXi-Ocean training data/code unverified (acknowledgements cite HYCOM and Mercator).

## Load-bearing items confirmed
WenHai percentages, SamudrACE (1500 SYPD vs 16, 155/5/40, 2.265→0.355 K, "not expected to generalize"), ACE2-SOM ramp/energy failure, OceanForecastBench "ACC < 0.6", Mercator "ready for operational deployment" (10 Dec 2025) and "physics remains essential", OceanBench tracks and "no single best model", all other depth bars, Argo ~4000 floats, AIFS v2 ~10 % SWH gain, ORAS6 8 Jun 2026, ACE2 specs, DLESyM 1000 yr.

## Nuance (low)
Mis-attributed quotation marks ("unrealistically muted", "hardest regime", "needs further investigation"); Samudra licences (Apache code, MIT/CC-BY weights); piControl fixes all forcings, not just CO₂; CLASS4 is a GODAE/OceanPredict standard; "first time vs observations" overstated; IceNet beats SEAS5 from 2 months onward; Aurora "matches or beats" HRES-WAM; DestinE sea-ice model is parallel to, not folded into, AIFS-ocean.
