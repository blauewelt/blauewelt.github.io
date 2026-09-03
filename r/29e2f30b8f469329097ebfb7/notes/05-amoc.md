# 05 — The AMOC: state estimation, the tipping debate, and what ML has done (as of 1 Sep 2026)

*Survey note for the "climate prediction research landscape" deck. Numbers below were checked against primary sources on 2026-09-01 (see Sources). Items I could not confirm from a primary page are tagged [unverified]. Two corrections to the brief: Terhaar et al. is in* Nature Communications *(not Nature Geoscience), and Ben-Yami et al. 2024 is in* Science Advances *(not Nature Communications).*

---

## 0. One-paragraph summary

Direct AMOC measurement is barely two decades old. At 26.5°N the RAPID array gives a mean of **17.0 ± 2.8 Sv (2004–Jan 2023)** with a marginally significant weakening of **1.0 [0.4–1.6] Sv/decade** (McCarthy et al. 2025), dominated by a 2004–2010 drop and a 2010s "pause" driven by NAO-forced natural variability (Lee et al. 2024). Whether the 20th-century AMOC declined at all is contested: SST/proxy fingerprints say ~15% (Caesar et al. 2018, 2021), heat-flux fingerprints say no decadal decline since the 1960s (Terhaar et al. 2025), and the 2026 Rahmstorf & Caesar "opinion" defending a ~2 ± 1 Sv decline was rejected by reviewers at EGUsphere. Meanwhile in 2026 new observational syntheses (Xing et al. 2026, *Sci. Adv.*: a meridionally consistent decline in deep western-boundary transport 16.5–42.5°N; Li et al. 2026 preprint: water-mass-transformation reconstruction) lean toward "decline is real". On the future, IPCC AR6 says *very likely* weakening, *medium confidence* of no abrupt collapse before 2100; Baker et al. 2025 (*Nature*) argue Southern Ocean winds preclude full collapse this century; the Utrecht group counters with physics-based early-warning indicators (F_ovS), a Gulf Stream precursor (2026) and rate-induced tipping at ~2 °C under fast forcing (van Westen, Börner & Dijkstra, *Nat. Clim. Change*, Aug 2026). Statistical tipping-time extrapolation (Ditlevsen & Ditlevsen 2023: mid-century) is widely regarded as unreliable (Ben-Yami et al. 2024; Rietkerk et al. 2025). ML contributions so far are (i) graph-NN reconstruction of the 26.5°N AMOC from Argo profiles (~80% explained variance at seasonal scale, Wölker et al. 2025), (ii) deep-learning reconstructions since 1900 that "confirm" 21st-century decline (Michel et al. 2025), and (iii) CNN/Koopman early-warning classifiers trained on model ensembles (Zhang et al. 2025; Nathaniel et al. 2026). No ML system yet predicts real-world AMOC beyond what initialized dynamical systems do (~3–5 yr practical skill for AMOC-related sea level).

---

## 1. Observations: what we actually measure

### 1.1 RAPID-MOCHA-WBTS, 26.5°N (since April 2004)
- **Latest release:** v2024.1 covers April 2004 – March 2024 (BODC, published 22 Sep 2025, DOI 10.5285/3f24651e-2d44-dee3-e063-7086abc0395e); a v2024.1a re-release exists (DOI 10.5285/48d0bf43-0598-ceb2-e063-7086abc062f1, listed as published 2026). The README (29 Jan 2026) notes deep eastern-boundary moorings were removed in Feb 2022 and replaced with a 2004–2022 monthly climatology, and that Florida Current cable data now carry a geomagnetic secular-variation correction.
- **Mean and variability:** 17.0 Sv, SD 2.8 Sv (Apr 2004–Jan 2023). Decline from ~19.2 Sv (2005) to 14.6–14.9 Sv (2009–2010) (Lee et al. 2024), recovery through ~2018, renewed weakening in the 2024 release (McCarthy et al. 2025).
- **Trend:** −1.0 [−0.4 to −1.6] Sv/decade over 2004–2023, "just" significant at 95%. Lee et al. 2024 find "virtually no trend during 2011–21 (−0.1 Sv/decade)". The geomagnetic correction to the Florida Current record reduced the 2004–2022 AMOC trend by ~40%, leaving it "only marginally significant"; the 1982–2023 Florida Current trend is −0.1 ± 0.2 Sv/decade, i.e. four decades of steady state (Volkov et al. 2024). McCarthy et al. 2025 estimate that at the current rate the signal-to-noise ratio won't exceed 2 until ~2040 and 3 until ~2060; a 5 Sv/decade collapse-type decline would be detectable in 10–15 yr.
- **Component view:** lower NADW and thermocline transports carry the climate signal; Gulf Stream and Ekman carry almost none (McCarthy et al. 2025).

### 1.2 Western-boundary synthesis (new in 2026)
Xing, Elipot, Johns, Smeed, Moat & Loder (*Science Advances* 12(15), Apr 2026) combine deep western-boundary transports from four arrays: MOVE 16.5°N (2000–2022, −0.67 ± 0.13 Sv/yr), RAPID-MOCHA 26.5°N (2004–2023, −0.26 ± 0.07 Sv/yr), Line W 39.5°N (2004–2014, −0.45 ± 0.17 Sv/yr) and RAPID-Scotian 42.5°N (2008–2014, −0.10 ± 0.17 Sv/yr, n.s.). They call this a "meridionally consistent decline" in deep western overturning, partly offset by eastern-boundary compensation, with a shoaling of ~1.7 m/yr; MOVE's rate is ~9× the CMIP6-mean AMOC decline (~0.076 Sv/yr). Caveat: the western boundary is not the whole AMOC, and the MOVE trend has long been debated as partly a boundary/interior redistribution [interpretation, see Frajka-Williams et al. 2019, unverified here].

### 1.3 OSNAP (subpolar, since Aug 2014)
Fu, Lozier et al. (*GRL* 2025): 8-year record Aug 2014–Jul 2022; MOC = 16.5 ± 3.3 Sv (full array), 16.4 ± 2.9 Sv (OSNAP East), 2.7 ± 1.3 Sv (West). "No weakening trend … is evident from the 8-year record" despite strong freshening; surface-forced water-mass transformation explains 38% of East MOC variance with ~6-month lead; East and West overturning anti-correlate interannually. Public data release still covers 2014–2020 (DOI 10.35090/gatech/70342). The key structural result (Lozier et al. 2019, *Science*) stands: overturning happens mostly east of Greenland, not in the Labrador Sea.

### 1.4 MOVE 16°N, SAMBA 34.5°S, and the South Atlantic
- MOVE (since 2000) monitors NADW transport at 16°N; its large negative trend is the strongest of the four western arrays (see 1.2).
- SAMBA at 34.5°S operated 2009–2010 and 2013–2017 (mean 17.3 Sv). Pita et al. (2024, *Frontiers Mar. Sci.*) extend to 2005–2023 using XBT/Argo/altimetry: 17.0 ± 1.6 Sv (SD 4.3), MHT 0.6 ± 0.1 PW, total meridional freshwater transport −0.02 ± 0.01 Sv; overturning component F_ov −0.15 ± 0.08 Sv (southward) and gyre component +0.13 Sv — the negative F_ov is the observed sign that in box-model theory implies a bistable (salt-advection-feedback-unstable) AMOC—opposite to most CMIP models.

### 1.5 Indirect / synthesis estimates
- **Altimetry + Argo** (e.g. 26°N geostrophic reconstructions, Frajka-Williams 2015; 34.5°S AXMOC) give monthly transports with correlation ~0.4–0.8 against arrays [values from training knowledge, unverified].
- **Hydrographic-section reconstructions:** Worthington et al. 2021 (*Ocean Science*) reconstruct 26°N back to 1981 from repeat hydrography and find no decline [unverified here].
- **Reanalyses (GloSea5, ORAS5, ECCO, GLORYS):** the Met Office dashboard shows GloSea5 with stronger AMOC in the late 1990s, decline to ~2010, partial recovery. Reanalyses disagree on multidecadal trends (Jackson et al. 2022 review, *Nat. Rev. Earth Environ.*) [unverified]. van Westen et al. 2024 report a "robust and significant negative F_ovS trend (−1.20 mSv/yr) over the past 40 years" in reanalyses.
- **Heat-flux fingerprint:** Terhaar, Vogt & Foukal (*Nat. Commun.* 16:222, 15 Jan 2025) use 24 CMIP6 ESMs to relate decadal air–sea heat-flux anomalies north of a latitude to the AMOC there, then apply to ERA5 and JRA-55: the decadal-mean AMOC at 26.5°N "has not weakened" 1963–2017, uncertainty >±1 Sv, and the method only works on decadal-to-centennial scales.
- **Water-mass transformation:** Li et al. (Research Square preprint, 9 Mar 2026) reconstruct since 1940 from IAPv4.2/EN4/Ishii/RG-Argo + reanalysis fluxes and find declines of 8.3 Sv/century at 26°N, 13.7 Sv/century at 34.5°S, 7.3 Sv/century in the subpolar cell (16–23%), accelerating post-2004. Preprint, not peer reviewed.

### 1.6 Paleo and SST fingerprints
- Rahmstorf et al. 2015 and Caesar et al. 2018 (*Nature*): subpolar cold blob + Gulf Stream warming SST pattern → ~3 ± 1 Sv (~15%) weakening since mid-20th century. Caesar et al. 2021 (*Nat. Geosci.*): proxy synthesis, "weakest in the last millennium", two-step decline (19th c., mid-20th c.).
- Critiques: Kilbourne et al. 2022 (*Nat. Geosci.* "Atlantic circulation change still uncertain") argue the proxy selection is incomplete and "the expected slowdown may not have started yet"; McMonigal et al. 2025 (*GRL*) show fingerprints are sensitive to forcing type; Rietkerk et al. 2025 (*Nat. Clim. Change*) show EWS-like trends can arise without tipping. Gerber et al. 2025 (*Nat. Commun.*, six Pa/Th cores + Bern3D) find the AMOC stable since 6.5 ka, so a projected decline would be "unprecedented for most of the Holocene".
- IPCC AR6 WG1 Ch.9: "For the 20th century, there is low confidence in reconstructed and modelled AMOC changes because of their low agreement in quantitative trends."
- The Rahmstorf & Caesar 2026 EGUsphere "Opinion: The AMOC is weakening – time to take the evidence seriously" (21 Apr 2026) combines lines of evidence in a Bayesian way to argue ~2 ± 1 Sv weakening since the mid-20th century and rebuts Terhaar et al. and others; two referees and the editor rejected it for selective citation and unsupported independence assumptions. This is the sharpest current expression of the "decline vs. hiatus" split.

**Bottom line on detection:** No study has detected a forced decline in the direct record with high confidence; the 2004–2023 trend is marginal and roughly what CMIP6 predicts. Whether a *pre*-2004 decline occurred depends on which fingerprint you trust.

---

## 2. Projections and the tipping debate

### 2.1 Consensus baseline
- **IPCC AR6 (2021):** AMOC "will very likely decline over the 21st century for all SSP scenarios"; "medium confidence that the decline will not involve an abrupt collapse before 2100"; low confidence in the *quantitative* projection. Under high emissions, collapse "as likely as not before 2300" (MCCIP 2025 summary of AR6).
- **CMIP6 spread by 2100:** ~24% (4–46%) weakening under low emissions; ~39% (17–55%) under high emissions (Carbon Brief explainer of Weijer et al. 2020; MCCIP quotes 24% / 32% for SSP1-2.6 / SSP3-7.0 and an emergent-constraint ~40%, 7 ± 1 Sv). Bonan et al. 2025 constrain the decline to 5 ± 2 Sv by 2100 [cited via MCCIP, unverified].
- Weakening in models is driven by surface warming/stratification and reduced deep convection more than by Greenland melt.

### 2.2 "Weakened but stable" camp
- **Baker et al. 2025 (*Nature*, 26 Feb):** 34 CMIP6 models under abrupt-4×CO₂ and 7 under 0.3 Sv North Atlantic hosing. AMOC weakens 20–81% (mean 54%) but wind-driven Southern Ocean upwelling (2–13 Sv across models) sustains it; a Pacific MOC emerges in ~91% of 4×CO₂ runs (mean 4.9 Sv). Expert reaction: Rahmstorf notes the surviving wind-driven cell is not the climatically important density-driven part; van Westen says the press release "slightly oversells" it, runs are too short and non-eddying.
- **Greenland melt:** Mehling & Dijkstra 2026 (*GRL*, 0.1° POP): realistic CESM2-CISM2 runoff reaching ~0.09 Sv in 2100 (cumulative 2.5 Sv·yr) adds only 0.6 ± 0.2 Sv extra weakening by 2080–2100 (0.5 ± 0.1 Sv at 1°) versus 2.8 Sv under a present-day background—background stratification matters more than resolution. An EC-Earth3P-VHR eddy-rich hosing study (*Ocean Science* 22, 2026) and a *Science Advances* paper on "limited impact of Greenland meltwater on abruptness and reversibility" point the same way [latter abstract not accessible; unverified].
- **Terhaar/Volkov/Worthington** observational results (Section 1) support no strong forced decline yet.

### 2.3 "On tipping course" camp
- **van Westen, Kliphuis & Dijkstra 2024 (*Sci. Adv.*):** CESM1.0.5, quasi-equilibrium hosing ramp at 3×10⁻⁴ Sv/yr; AMOC collapses at model year 1758 (10–90%: 1741–1775) from ~10 to 2 Sv. The minimum of the freshwater transport by the overturning at 34°S (**F_ovS**) leads tipping by 25 yr (9–41). Reanalyses show F_ovS declining at −1.20 mSv/yr over 40 yr → "present-day AMOC is on route to tipping". Follow-ups: physics-based indicators under transient CMIP6 forcing (van Westen et al. 2025, *JGR-Oceans*), saddle-node bifurcation in CESM (*ESD* 2025), and collapse reproduced in a strongly eddying 0.1° ocean-only model (van Westen et al. 2025, *GRL*).
- **Gulf Stream precursor (van Westen & Dijkstra, *Commun. Earth Environ.*, 26 Feb 2026):** in the 0.1° POP collapse run (19.9 → 5.1 Sv) the Gulf Stream at 71.5°W shifts 133 km north over 392 yr, then 219 km in 2 yr (~25 yr before collapse onset) with 6.5 °C local warming; altimetry 1993–2024 shows +0.16°N/decade at that longitude.
- **Rate-induced tipping (van Westen, Börner & Dijkstra, *Nat. Clim. Change*, 13 Aug 2026):** in CESM (with background hosing to make it multistable) the AMOC survives to +5.5 °C under +0.5 ppm/yr CO₂ but collapses at ~+2.0 °C under +2.5 or +5 ppm/yr; the real world is at ~2.6 ppm/yr. Traditional threshold estimated at +4.0 °C (1.4–8 °C). Depends on model freshwater bias and artificial hosing.
- **Noise-induced tipping (Oh et al., *Nat. Commun.*, Dec 2025):** CESM1 ensembles show internal atmospheric variability can push the AMOC over the edge even after CO₂ stabilizes; a 5-yr delay in mitigation turns 17/28 collapsing members into 28/28. Bifurcation at ~1,097–1,152 ppm in this model, which is biased stable.
- **Drijfhout et al. 2025 (*ERL* 20:094062):** in extended CMIP6 runs, deep mixing collapses in the Labrador/Irminger/Nordic Seas by mid-century and northern overturning shuts down (<6 Sv) after 2100 in all SSP5-8.5 models and some SSP2-4.5/1-2.6 models; heat transport at 26°N falls to 20–40% of today. Widely quoted shares: 70% (SSP5-8.5), 37% (SSP2-4.5), 25% (SSP1-2.6) of models [percentages from RealClimate's summary of the preprint; corrigendum exists—unverified against final text].
- **Shin et al. 2025 (arXiv 2503.22111):** critical-slowing-down indicators in eastern-subpolar freshwater convergence agree between observations and ESMs only in runs exceeding Paris targets, implying the observed AMOC "could reach a tipping point much earlier" than models suggest.
- **Committed-collapse probabilities (Holden, Abrams, Bieger, Lenton et al., EarthArXiv, 27 Jun 2026):** large ESM ensembles → ~10% chance collapse is already committed (23% with larger Greenland melt), up to 80% by 2100 under worst-case emissions. Preprint.
- **Dijkstra & van Westen 2026 (*Annu. Rev. Mar. Sci.* 18):** review of collapse-onset probability estimates and whether ESMs are fit for purpose.

### 2.4 Statistical early warning and its critics
- **Ditlevsen & Ditlevsen 2023 (*Nat. Commun.*):** variance/autocorrelation of an SST fingerprint (subpolar gyre minus 2× global mean, HadISST 1870–2020) extrapolated to a saddle-node → collapse ~mid-century, best estimate 2057, 95% range 2025–2095 (arXiv version quotes 2057; Rahmstorf 2024 summarises "between 2025 and 2095").
- **Ben-Yami et al. 2024 (*Sci. Adv.*):** same method with different SST datasets/fingerprints gives 2037–2085 (HadISST) but 2131–2915 (HadCRUT5) and 3047–4781 (ERSSTv5), shifts of ≥70 yr from fingerprint choice alone → "uncertainties too large to reliably estimate tipping times".
- **Rietkerk et al. 2025 (*Nat. Clim. Change*):** EWS trends arise from noise and non-tipping mechanisms; propose Bayesian testing of tipping-point existence.
- **Boers 2021 (*Nat. Clim. Change*)**: EWS in eight AMOC fingerprints (SST and salinity) consistent with loss of stability [training knowledge, unverified].
- **Rahmstorf 2024 (*Oceanography*, 10 Apr 2024):** review arguing ~15% weakening since mid-century, ~13% over 70 yr from density analysis, and framing the issue as risk management: "we'd like to be 100% sure that it won't" tip.

### 2.5 Hansen et al. 2025 and community response
Hansen et al. (*Environment*, Feb 2025, "Global warming has accelerated…") assert AMOC shutdown is "likely within the next 20–30 years" absent strong action, calling it "the point of no return" due to multi-metre sea-level rise. The claim rests on accelerated ice melt scenarios rather than new AMOC observations; mainstream reactions (e.g. EPOC's public note, SMC reactions to Baker et al.) treat imminent shutdown as outside the plausible near-term range while agreeing on weakening risk. No peer-reviewed AMOC-specific rebuttal found [unverified].

### 2.6 Subpolar gyre collapse as a separate tipping element
Swingedouw et al. 2021 (*Ann. NY Acad. Sci.*) found abrupt subpolar-gyre convection shutdown in a subset of CMIP6 models, with faster, smaller-amplitude cooling than full AMOC collapse; 2025 *ESD* papers explore bistability mechanisms and noise-driven convection collapse in conceptual models. Drijfhout et al. 2025's mid-century mixed-layer collapse is the CMIP6 expression of this element.

---

## 3. Prediction methods and claimed skill

| Method class | Representative systems / papers | Claimed skill / lead |
|---|---|---|
| Initialized decadal prediction | DePreSys, CESM-DPLE (Yeager et al. 2018 BAMS), CMIP6 DCPP multi-model (Carmo-Costa et al. 2025 ESD: 8 systems) | Positive skill for subpolar OHC at lead years 2–10, highest in Labrador Sea and eastern subpolar NA; initialization shock in ocean circulation degrades subpolar-gyre skill (Frontiers Clim. 2023). AMOC itself rarely verified directly (record too short). |
| Sea-level fingerprint (US East Coast) | GFDL SPEAR (Commun. Earth Environ. 2023) | Coastal sea level skillfully predicted 3–10 yr ahead; the AMOC-related component gives 3–5 yr practical skill (5–7 yr perfect-model). |
| SST-fingerprint proxies | Caesar 2018 index (SG − 2×GM per Ditlevsen), cold blob | State/trend proxy, not a forecast; fingerprint-model relation is model-dependent (McMonigal 2025). |
| Salinity / freshwater indicators | F_ovS (van Westen 2024), eastern subpolar freshwater convergence (Shin 2025), 34.5°S salinification (Pita 2024) | F_ovS minimum ≈25 yr before collapse in CESM; observed trend negative. |
| Air–sea heat-flux fingerprint | Terhaar et al. 2025 | Decadal state reconstruction, ±>1 Sv. |
| Western-boundary pressure monitoring | Xing et al. 2026; Smolders et al. 2025 GRL (optimal observation locations for EWS) | Efficient trend detection ("canary"), not a forecast. |
| Statistical EWS / extrapolation | Ditlevsen 2023, Boers 2021 | Tipping time; contested (Ben-Yami 2024). |
| ML state reconstruction | Wölker, Rath, Renz & Biastoch 2025 (*Ocean Science*): SUSTeR graph NN on unstructured Argo profiles + wind stress + Florida/Antilles currents, trained on VIKING20X, applied at 26.5°N | ~80% explained variance at seasonal scale, errors <1 Sv; 74% monthly; poor at 10-day and limited at yearly/decadal scales by training samples. Michel et al. 2025 (*ERL* 20:064036): DL reconstruction 20–60°N since 1900 from surface fields, trained on climate models; better agreement with RAPID than proxy indices; "confirms" projected 21st-century decline. Linear ML precursor: Jonsson & Agarwal 2021 [unverified]. |
| ML tipping precursors | Huang et al. 2024 (*Nat. Mach. Intell.*: CNN for rate-induced tipping, 60–95% accuracy 10–100 steps ahead, not yet on AMOC); Zhang et al. 2025 (arXiv 2509.06450 / *Chaos Solitons Fractals* 2026: CNN gives real-time transition probabilities in a calibrated AMOC model with B-, R- and N-tipping); Nathaniel et al. 2026 (arXiv 2608.14716: Koopman EWS with learned embeddings, applied to AMOC simulations) | Classifier skill demonstrated in models only; no observational validation. |
| Emulators / digital twins | Deep-learning emulators of CMIP AMOC and Destination-Earth-style ocean twins are discussed but I found no peer-reviewed AMOC-specific emulator with verified skill as of Sep 2026 [unverified]. |

---

## 4. Data inventory

| Dataset | Coverage | Access / ID |
|---|---|---|
| RAPID-MOCHA-WBTS 26.5°N v2024.1 | Apr 2004 – Mar 2024, 12-hourly/10-day | BODC DOI 10.5285/3f24651e-2d44-dee3-e063-7086abc0395e; v2024.1a DOI 10.5285/48d0bf43-0598-ceb2-e063-7086abc062f1; rapid.ac.uk/data/data-download |
| Florida Current cable | 1982–present, daily | NOAA AOML (geomagnetically corrected since 2024) |
| OSNAP | Aug 2014 – Jun 2020 public (30-day) | DOI 10.35090/gatech/70342; o-snap.org/data-access |
| MOVE 16°N | 2000–present | NOAA/PMEL–GEOMAR [access path unverified] |
| SAMBA 34.5°S + AXMOC | 2009–10, 2013–17 (moorings); 2005–2023 (XBT/Argo/altimetry) | aoml.noaa.gov/phod/SAMOC_international/samoc_data.php |
| Reanalyses | GloSea5/6, ORAS5, ECCO v4r5, GLORYS12 | Met Office climate dashboard (climate.metoffice.cloud/amoc.html), CMEMS, ECCO |
| CMIP6 | `msftmz` (z-coord streamfunction), `msftyz` (rotated grids), DCPP hindcasts | ESGF; used by Baker 2025, Drijfhout 2025, Terhaar 2025 |
| SST fingerprint indices | HadISST/ERSSTv5/HadCRUT5 subpolar-gyre minus global mean | Caesar 2018 supplement; Ditlevsen 2023 code |
| Paleo | Caesar 2021 proxy compilation; Gerber 2025 Pa/Th | Supplements / PANGAEA |

---

## 5. Approach matrix

| Approach | Signal used | Estimates | Horizon | Key result | Limitation | Reference |
|---|---|---|---|---|---|---|
| Mooring array (RAPID) | Boundary density, cable, Ekman | State + trend | 2004–now | 17.0 Sv; −1.0 Sv/dec (marginal) | 20 yr too short; eastern moorings removed 2022 | McCarthy et al. 2025 GRL |
| Western-boundary synthesis | Deep WB transport 4 arrays | Trend | 2000–2023 | Consistent decline 16.5–42.5°N | WB ≠ total AMOC | Xing et al. 2026 Sci. Adv. |
| Subpolar array (OSNAP) | Full-section T/S/velocity | State | 2014–2022 | 16.5 ± 3.3 Sv, no trend | 8 yr | Fu et al. 2025 GRL |
| Heat-flux fingerprint | Air–sea heat flux (ERA5/JRA-55) via CMIP6 regression | Decadal state | 1963–2017 | No decline at 26.5°N | ±>1 Sv; decadal only | Terhaar et al. 2025 Nat. Commun. |
| SST fingerprint | Cold blob − GS warming | Trend | 1870–now | ~3 ± 1 Sv (15%) weakening | Model-dependent fingerprint; other drivers | Caesar et al. 2018 Nature |
| Proxy synthesis | Sediment, coral, δ¹⁸O etc. | Trend | 1600–now | Weakest in millennium | Proxy selection (Kilbourne 2022) | Caesar et al. 2021 Nat. Geosci. |
| WMT reconstruction | T/S obs + flux reanalysis | Trend | 1940–now | 16–23% decline | Preprint; mixing assumptions | Li et al. 2026 preprint |
| CMIP6 projection | Coupled ESMs | Future state | 2100 | −24% (low) to −39% (high) | Freshwater bias; no eddies | AR6; Weijer 2020 |
| Wind-driven floor | 34 CMIP6 4×CO₂ / hosing | Collapse yes/no | 2100+ | No full collapse; SO upwelling sustains 2–13 Sv | Short runs; non-eddying | Baker et al. 2025 Nature |
| Physics EWS (F_ovS) | 34°S overturning freshwater transport | Tipping proximity | ~25 yr lead | Reanalysis F_ovS falling −1.2 mSv/yr | Single model; hosing | van Westen et al. 2024 Sci. Adv. |
| Gulf Stream precursor | Latitude at 71.5°W | Tipping onset | ~25 yr | Abrupt 219 km jump before collapse | One 0.1° run | van Westen & Dijkstra 2026 |
| Rate-induced tipping | CO₂ ramp rate | Threshold | 21st c. | ~2 °C at ≥2.5 ppm/yr | Artificial hosing | van Westen, Börner & Dijkstra 2026 NCC |
| Statistical EWS | Variance/AC of SST index | Tipping time | 2025–2095 | Mid-century | Dataset/fingerprint sensitivity | Ditlevsen 2023; Ben-Yami 2024 |
| Ensemble probability | ESM large ensembles | P(committed collapse) | now–2100 | 10–23% now | Preprint | Holden et al. 2026 |
| Decadal prediction | Initialized coupled models | Multi-yr state | 2–10 yr | Skill in subpolar OHC, coastal SL 3–5 yr | Init. shock; AMOC unverifiable | Carmo-Costa 2025; GFDL 2023 |
| ML reconstruction | Argo profiles (graph NN) | Monthly–seasonal state | now-cast | R² ≈ 0.8 seasonal, <1 Sv | Weak at decadal; sim-to-real gap | Wölker et al. 2025 Ocean Sci. |
| ML reconstruction | Surface fields (DL, model-trained) | Trend since 1900 | hindcast | Matches RAPID better than proxies | Model-trained priors | Michel et al. 2025 ERL |
| ML EWS | CNN / Koopman embeddings | P(transition) | tens of yr (model time) | Beats CSD indicators in models | No obs validation | Zhang 2025; Nathaniel 2026 |

---

## 6. Open problems — and where a learned interior-ocean representation could help

1. **Sparse-to-transport inversion.** The RAPID mean and its trend rest on a handful of boundary moorings plus a cable; eastern deep moorings were withdrawn in 2022 and replaced by climatology. Wölker et al. show a graph NN on Argo profiles recovers ~80% of seasonal variance at 26.5°N, but degrades at decadal scale for lack of training samples. A foundation-style representation of 3-D T/S (Argo, Deep Argo, hydrography, gliders) coupled to altimetry and OBP could (a) provide array-independent AMOC estimates at *any* latitude, (b) quantify how much of the 26.5°N trend is boundary redistribution vs. basin-wide change (the Xing et al. eastern-compensation question), and (c) extend to 34.5°S where SAMBA is intermittent and F_ovS matters most.
2. **Forced signal vs. internal variability.** McCarthy et al. put S/N > 2 at ~2040; Lee et al. attribute the 2010s pause to NAO-driven natural strengthening. A representation trained across CMIP6/OMIP large ensembles and reanalyses could learn optimal fingerprints for detection (generalizing Terhaar's heat-flux regression and the SST fingerprints, which are model-dependent per McMonigal 2025) and give calibrated attribution of the observed record.
3. **Cross-model generalization and the sim-to-real gap.** Every ML AMOC product so far is trained on one or a few models (VIKING20X, CESM, CMIP6 subsets). Model freshwater biases (F_ovS sign, Pita 2024 vs. CMIP) are precisely where models disagree with reality; an embedding that is explicitly invariant to model identity, or fine-tuned on observations, would address the main objection to both the "stable" (Baker) and "on course" (van Westen) camps.
4. **Early warning that is physical rather than statistical.** Ben-Yami/Rietkerk show extrapolated tipping times are not robust. Learned representations could instead track physically grounded indicators (F_ovS, subpolar freshwater convergence, mixed-layer depth in the Irminger/Nordic Seas, Gulf Stream latitude) jointly and estimate P(transition) in the spirit of Zhang et al. 2025, but against observations, with Smolders et al.'s optimal observation locations guiding what to assimilate.
5. **Rate dependence.** The Aug 2026 NCC result makes the *trajectory* of forcing a state variable; prediction systems that only condition on current state will miss rate-induced pathways. Emulators must ingest forcing history.
6. **Eddies and boundary currents.** Collapse dynamics survive at 0.1° (van Westen 2025), but Greenland melt impacts appear background-state-dominated (Mehling 2026). Learned super-resolution of boundary currents/overflows in coarse ESMs is an open avenue.
7. **Verification.** No AMOC forecast can be verified against the direct record beyond ~20 yr; any ML claim of decadal AMOC skill should be benchmarked against DCPP hindcasts of subpolar OHC and US-East-Coast sea level (the two quantities with demonstrated 3–10 yr skill), and against reanalysis AMOC with stated uncertainty.

---

## Sources

- RAPID README (29 Jan 2026): https://rapid.ac.uk/sites/default/files/rapid_data/README.pdf
- RAPID v2024.1 dataset record (NORA/BODC): https://nora.nerc.ac.uk/id/eprint/541325/
- RAPID data download page (v2024.1a DOI): https://rapid.ac.uk/data/data-download
- McCarthy et al. 2025, GRL, "Signal and Noise in the AMOC at 26°N": https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025GL115055 (PDF: https://nora.nerc.ac.uk/id/eprint/539195/)
- Lee et al. 2024, Nat. Commun., "A pause in the weakening of the AMOC since the early 2010s": https://www.nature.com/articles/s41467-024-54903-w
- Volkov et al. 2024, Nat. Commun., "Florida Current transport observations reveal four decades of steady state": https://www.nature.com/articles/s41467-024-51879-5
- Xing et al. 2026, Sci. Adv., "Meridionally consistent decline in the observed western boundary contribution to the AMOC": https://www.science.org/doi/10.1126/sciadv.adz7738 (PDF: https://nora.nerc.ac.uk/id/eprint/541450/1/sciadv.adz7738.pdf; summary: https://ocean2climate.org/2026/04/09/the-north-atlantic-deep-western-boundary-current-is-faltering/)
- Fu, Lozier et al. 2025, GRL, "Characterizing the Interannual Variability of North Atlantic Subpolar Overturning": https://nora.nerc.ac.uk/id/eprint/540601/
- OSNAP data access: https://www.o-snap.org/data-access/
- Pita et al. 2024, Front. Mar. Sci., South Atlantic MOC near 34.5°S: https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2024.1474133/full
- SAMOC data: https://www.aoml.noaa.gov/phod/SAMOC_international/samoc_data.php
- Met Office climate dashboard, AMOC: https://climate.metoffice.cloud/amoc.html
- Terhaar, Vogt & Foukal 2025, Nat. Commun., "Atlantic overturning inferred from air-sea heat fluxes indicates no decline since the 1960s": https://www.nature.com/articles/s41467-024-55297-5
- Li et al. 2026 preprint (WMT reconstruction), summary: https://ocean2climate.org/2026/03/13/a-new-observation-based-reconstruction-of-the-amoc-identifies-a-sustained-weakening-across-the-entire-atlantic-basin-since-1960/
- Caesar et al. 2018, Nature: https://www.nature.com/articles/s41586-018-0006-5
- Caesar et al. 2021, Nat. Geosci.: https://www.nature.com/articles/s41561-021-00699-z
- Kilbourne et al. 2022, Nat. Geosci., "Atlantic circulation change still uncertain": https://www.nature.com/articles/s41561-022-00896-4
- McMonigal et al. 2025, GRL, fingerprints sensitive to forcing: https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2025GL116307
- Gerber et al. 2025, Nat. Commun., Holocene AMOC stability: https://www.nature.com/articles/s41467-025-61793-z
- Rahmstorf & Caesar 2026, EGUsphere opinion (rejected): https://egusphere.copernicus.org/preprints/2026/egusphere-2026-2110/
- Rahmstorf 2024, Oceanography review: https://tos.org/oceanography/article/is-the-atlantic-overturning-circulation-approaching-a-tipping-point
- Hines et al. 2025, Oceanography, freshwater-driven AMOC changes synthesis: https://tos.org/oceanography/article/is-there-robust-evidence-for-freshwater-driven-amoc-changes-a-synthesis-of-data-models-and-mechanisms
- IPCC AR6 WG1 Chapter 9: https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/
- Carbon Brief AMOC explainer (CMIP6 percentages, RAPID numbers): https://interactive.carbonbrief.org/amoc-explainer/index.html
- MCCIP Ocean Circulation update, Sep 2025: https://www.mccip.org.uk/sites/default/files/2025-09/Ocean%20Circulation_update%20Sep%202025.pdf
- Baker et al. 2025, Nature, "Continued Atlantic overturning circulation even under climate extremes": https://www.nature.com/articles/s41586-024-08544-0
- SMC expert reaction to Baker et al.: https://www.sciencemediacentre.org/expert-reaction-to-a-modelling-study-suggesting-that-amoc-may-be-resilient-to-future-warming/
- van Westen, Kliphuis & Dijkstra 2024, Sci. Adv.: https://www.science.org/doi/10.1126/sciadv.adk1189 (PDF mirror: https://static1.squarespace.com/static/64e40ce1f701ba0205d1b2a5/t/65ceb5c51d89067ee25bb19b/1708045769259/AMOC+on+Tipping+Course+-+Science+Advances.pdf)
- van Westen et al. 2025, JGR-Oceans, physics-based indicators: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JC022651
- van Westen et al. 2025, GRL, collapse in strongly eddying model: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024GL114532 (RealClimate summary: https://www.realclimate.org/index.php/archives/2025/10/high-resolution-fingerprint-images-reveal-a-weakening-atlantic-ocean-circulation-amoc/)
- van Westen & Dijkstra 2026, Commun. Earth Environ., Gulf Stream precursor: https://www.nature.com/articles/s43247-026-03309-1
- van Westen, Börner & Dijkstra 2026, Nat. Clim. Change, rate-induced tipping: https://www.nature.com/articles/s41558-026-02730-w (news: https://phys.org/news/2026-08-rapid-atlantic-circulation-2c-slower.html)
- Oh et al. 2025, Nat. Commun., noise-induced tipping under mitigation: https://www.nature.com/articles/s41467-025-66494-1
- Drijfhout et al. 2025, ERL, shutdown after 2100: https://iopscience.iop.org/article/10.1088/1748-9326/adfa3b (NORA record: https://nora.nerc.ac.uk/id/eprint/540542/)
- Shin et al. 2025, arXiv, reconciled warning signals: https://arxiv.org/abs/2503.22111
- Holden et al. 2026, EarthArXiv, probability of committed AMOC collapse: https://eartharxiv.org/repository/view/13698/ (Yale E360: https://e360.yale.edu/digest/amoc-collapse-10-percent)
- Dijkstra & van Westen 2026, Annu. Rev. Mar. Sci.: https://www.annualreviews.org/content/journals/10.1146/annurev-marine-040324-024822
- Ditlevsen & Ditlevsen 2023, Nat. Commun.: https://www.nature.com/articles/s41467-023-39810-w (arXiv: https://arxiv.org/abs/2304.09160)
- Ben-Yami et al. 2024, Sci. Adv., "Uncertainties too large to predict tipping times": https://www.science.org/doi/10.1126/sciadv.adl4841 (arXiv: https://arxiv.org/pdf/2309.08521)
- Rietkerk et al. 2025, Nat. Clim. Change, ambiguity of EWS: https://www.nature.com/articles/s41558-025-02328-8
- Hansen et al. 2025, Environment (GISS abstract): https://www.giss.nasa.gov/pubs/abs/ha05220r.html
- EPOC public note on AMOC collapse claims: https://epoc-eu.org/amoc-collapse-public-spotlight/
- Swingedouw et al. 2021, Ann. NY Acad. Sci., subpolar gyre abrupt changes: https://nyaspubs.onlinelibrary.wiley.com/doi/abs/10.1111/nyas.14659
- Mehling & Dijkstra 2026, GRL, Greenland meltwater in eddying model: https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2026GL122545 (arXiv: https://arxiv.org/html/2602.17235)
- EC-Earth3P-VHR Greenland hosing, Ocean Sci. 2026: https://os.copernicus.org/articles/22/2307/2026/
- Carmo-Costa et al. 2025, ESD, decadal prediction skill of North Atlantic OHC: https://esd.copernicus.org/articles/16/1001/2025/
- Initialization shock in subpolar gyre decadal predictions (Frontiers Clim. 2023): https://www.frontiersin.org/journals/climate/articles/10.3389/fclim.2023.1273770/full
- GFDL decadal sea-level prediction (Commun. Earth Environ. 2023), NOAA summary: https://www.climate.gov/news-features/feed/skillful-multiyear-decadal-predictions-sea-level-north-atlantic-ocean-and-us
- Yeager et al. 2018, BAMS, CESM-DPLE: https://journals.ametsoc.org/view/journals/bams/99/9/bams-d-17-0098.1.xml
- Wölker, Rath, Renz & Biastoch 2025, Ocean Science, AMOC from Argo with ML: https://os.copernicus.org/articles/21/3541/2025/
- Michel et al. 2025, ERL, deep-learning AMOC reconstructions: https://iopscience.iop.org/article/10.1088/1748-9326/add7f0 (ORA record: https://ora.ox.ac.uk/objects/uuid:264498a7-dbef-45c4-b5da-a4871fd3e0bd)
- Huang et al. 2024, Nat. Mach. Intell., deep learning for rate-induced tipping: https://www.nature.com/articles/s42256-024-00937-0
- Zhang et al. 2025, arXiv, "Anticipating AMOC transitions via deep learning": https://www.arxiv.org/abs/2509.06450 (journal version: https://www.sciencedirect.com/science/article/pii/S0960077926005151)
- Nathaniel et al. 2026, arXiv, Koopman early warning signals: https://arxiv.org/html/2608.14716
- Smolders et al. 2025, GRL, optimal observation locations for AMOC EWS: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025GL116242
- Nordic Council report "A Nordic Perspective on AMOC Tipping" (2026), reference list: https://pub.norden.org/temanord2026-504/references.html
