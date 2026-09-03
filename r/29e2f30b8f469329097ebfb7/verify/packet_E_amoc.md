# Verification packet E_amoc: Section E (AMOC observations, tipping debate, prediction)



==================== SLIDE 30 ====================

--- SLIDE TEXT (as rendered) ---
E
The AMOC: decline, hiatus or tipping?
Direct measurement is barely two decades old; the 2026 literature splits on whether a 20th-century decline has happened at all.
Observations: RAPID, OSNAP, the 2026 western-boundary synthesis, fingerprints
Projections: AR6 baseline, "weakened-but-stable" vs "on tipping course", statistical early warning and its critics
Prediction methods, ML contributions, and what a learned interior representation could add
Climate prediction landscape · 1 Sep 2026 · 30


--- SPEAKER NOTES ---
KEY POINT: Section E is the AMOC — the Atlantic's great overturning current — where the honest summary is that direct measurements are only two decades old and the field is split on whether it has weakened at all.
TERMS:
• AMOC — Atlantic Meridional Overturning Circulation: warm salty water flows north near the surface, cools and sinks near Greenland, and returns south at depth. It carries about a petawatt of heat toward Europe.
• Decline vs hiatus — Whether the AMOC has been weakening for decades (decline) or has merely paused after a short drop (hiatus).
• Tipping — An abrupt, hard-to-reverse switch to a collapsed state, which simple models suggest is possible if the North Atlantic freshens enough.
• Fingerprint — An indirect indicator (e.g. a pattern of sea-surface temperature) that tracks the AMOC when direct measurements are unavailable.
• Early-warning signal (EWS) — A statistical sign that a system is losing stability — rising variance or slower recovery from bumps — used to guess how close a tipping point is.
POINTS:
• Three parts: what is actually measured and by which arrays; the projection debate between the ‘weakened but stable’ and ‘on tipping course’ camps; and how people try to predict it, including the first machine-learning reconstructions.


==================== SLIDE 31 ====================

--- SLIDE TEXT (as rendered) ---
What is actually measured: 17 Sv at 26.5°N, a marginal trend, and contested fingerprints

17.0 ± 2.8 Sv
−1.0 Sv/decade
16.5 ± 3.3 Sv
~2040
RAPID-MOCHA-WBTS 26.5°N mean and SD, Apr 2004–Jan 2023 (data v2024.1 to Mar 2024)
[−0.4 to −1.6], 2004–2023, "just" significant at 95 %; 2011–21 essentially flat (−0.1 Sv/decade)
OSNAP subpolar MOC, Aug 2014–Jul 2022, no weakening trend; overturning mostly east of Greenland
when RAPID’s signal-to-noise ratio exceeds 2 at the current rate (McCarthy et al. 2025); a 5 Sv/decade collapse would be detectable in 10–15 yr
| Approach | Result | Limitation |
| --- | --- | --- |
| Mooring arrays | RAPID 26.5°N (2004–); OSNAP (2014–); MOVE 16.5°N (2000–); SAMBA/AXMOC 34.5°S 17.0 ± 1.6 Sv, southward freshwater transport −0.02 Sv (Pita 2024) | Direct; 20 yr too short; deep eastern moorings removed 2022 and replaced by climatology; Florida Current geomagnetic correction cut the 2004–22 trend by ~40 % |
| Western-boundary synthesis (Xing et al., Sci. Adv. Apr 2026) | MOVE −0.67 ± 0.13, RAPID −0.26 ± 0.07, Line W −0.45 ± 0.17, Scotian −0.10 ± 0.17 Sv/yr: "meridionally consistent decline" in deep western overturning, shoaling ~1.7 m/yr | Western boundary ≠ total AMOC; partly offset by eastern compensation |
| Heat-flux fingerprint (Terhaar, Vogt & Foukal, Nat. Commun. Jan 2025) | 24 CMIP6 ESMs relate decadal air–sea heat flux to AMOC; applied to ERA5/JRA-55: no weakening at 26.5°N over 1963–2017 | Uncertainty > ±1 Sv; decadal-to-centennial scales only |
| SST / proxy fingerprints (Caesar 2018, 2021) | Subpolar cold blob + Gulf Stream warming → ~3 ± 1 Sv (15 %) weakening since mid-20th century; "weakest in the last millennium" | Kilbourne 2022: proxy selection incomplete; McMonigal 2025: fingerprints forcing-dependent; Rahmstorf & Caesar 2026 Bayesian "opinion" (~2 ± 1 Sv) rejected by EGUsphere referees |
| Water-mass transformation (Li et al., preprint Mar 2026) | IAPv4.2/EN4/Ishii/Argo + flux reanalyses since 1940: declines 8.3 Sv/century at 26°N, 13.7 at 34.5°S (16–23 %), accelerating post-2004 | Not peer reviewed; mixing assumptions |
| Reanalyses (GloSea, ORAS5, ECCO, GLORYS) | Disagree on multidecadal trends; F\_ovS declining −1.20 mSv/yr over 40 yr (van Westen 2024) | Initialisation shock; no consensus trend |
Sources: RAPID README Jan 2026; GRL 2025GL115055 (McCarthy); Nat. Commun. s41467-024-54903-w (Lee), s41467-024-51879-5 (Volkov), s41467-024-55297-5 (Terhaar); Sci. Adv. adz7738 (Xing); GRL 2025 (Fu/Lozier); Front. Mar. Sci. 2024 (Pita); Nature 2018, Nat. Geosci. 2021/2022; EGUsphere 2026-2110.
Climate prediction landscape · 1 Sep 2026 · 31
E · AMOC


--- SPEAKER NOTES ---
KEY POINT: The one direct 20-year record shows the AMOC at 17 million cubic metres per second with a barely significant weakening of 1 Sv per decade; whether it declined before 2004 depends entirely on which indirect fingerprint you trust.
TERMS:
• RAPID-MOCHA-WBTS — The mooring array across the Atlantic at 26.5°N (Florida to Africa) that has measured the AMOC continuously since April 2004.
• Sv (sverdrup) — One million cubic metres per second. The AMOC is ~17 Sv; the Amazon is ~0.2 Sv.
• Standard deviation (SD) 2.8 Sv — The typical year-to-year wobble — large compared with the trend, which is why detection takes decades.
• ‘Just’ significant at 95 % — The trend barely passes the usual statistical test.
• Signal-to-noise ratio — Trend divided by natural variability; above 2 counts as a clear detection — not expected before ~2040.
• OSNAP — A second array across the subpolar North Atlantic (since 2014) — no trend in its 8 years.
• MOVE, SAMBA, Line W — Other arrays: at 16.5°N, at 34.5°S, and off New England.
• Deep western boundary current — The concentrated southward flow of cold deep water along the American continental slope — the return leg of the AMOC.
• Eastern-boundary compensation — A decline on the west side partly offset by changes on the east side, so the total may change less.
• Florida Current cable — Electrical measurements across an undersea telephone cable have tracked the Florida Current since 1982; a geomagnetic correction in 2024 shrank the apparent AMOC trend by ~40 %.
• Freshwater transport (F_ovS) — How much fresh water the overturning carries across 34°S; its sign is thought to indicate whether the AMOC has one stable state or two.
• Heat-flux fingerprint — Inferring the AMOC from the air–sea heat exchange north of a latitude, calibrated on climate models.
• Cold blob / SST fingerprint — The stubbornly cool patch south of Greenland plus a warming Gulf Stream, interpreted as a sign of weakening.
• Proxy synthesis — Reconstructions from sediment cores, corals and shells going back centuries.
• Water-mass transformation — Reconstructing overturning from how much surface water is made dense enough to sink, computed from heat and freshwater fluxes.
• Reanalyses (GloSea, ORAS5, ECCO) — Ocean state estimates that disagree with each other on multidecadal AMOC trends.
POINTS:
• The four tiles: 17.0 ± 2.8 Sv; −1.0 Sv/decade (marginal); OSNAP 16.5 Sv with no trend; signal-to-noise > 2 only around 2040.
• New in 2026: the western-boundary synthesis (Xing et al.) finds a consistent deep decline from 16.5° to 42.5°N — but the west side is not the whole AMOC.
• Against it: Terhaar et al. (2025) find no decadal decline since the 1960s from heat fluxes; the SST/proxy fingerprints have been challenged as forcing-dependent.
• Nobody has detected a forced decline in the direct record with high confidence; the 2004–23 trend is about what CMIP6 models predict.


==================== SLIDE 32 ====================

--- SLIDE TEXT (as rendered) ---
Projections and the tipping debate: AR6 baseline, two camps, and the statistics that do not hold up
IPCC AR6: very likely to weaken over the 21st century; medium confidence of no abrupt collapse before 2100; CMIP6 weakening ~24 % (low) to ~39 % (high emissions)

"Weakened but stable"
"On tipping course"
Baker et al. (Nature, Feb 2025): 34 CMIP6 models at 4×CO₂ + 7 under 0.3 Sv hosing weaken 20–81 % (mean 54 %) but wind-driven Southern Ocean upwelling sustains 2–13 Sv; a Pacific MOC emerges in ~91 % of runs. Critics: the surviving cell is not the density-driven part; runs short, non-eddying.
Greenland melt (Mehling & Dijkstra, GRL 2026, 0.1° POP): realistic runoff adds only 0.6 ± 0.2 Sv extra weakening by 2100 — background stratification matters more than resolution.
Observational: Terhaar 2025, Volkov 2024, OSNAP — no strong forced decline detected yet.
van Westen, Kliphuis & Dijkstra (Sci. Adv. 2024): CESM quasi-equilibrium hosing → collapse; freshwater transport at 34°S (F_ovS) minimum leads tipping by ~25 yr; reanalysis F_ovS falling. Collapse reproduced at 0.1° (GRL 2025); Gulf Stream jumps 219 km in 2 yr ~25 yr before collapse (2026).
Rate-induced tipping (van Westen, Börner & Dijkstra, Nat. Clim. Change, Aug 2026): AMOC survives to +5.5 °C at +0.5 ppm/yr but collapses near +2 °C at ≥2.5 ppm/yr (real world ~2.6). Depends on artificial hosing / model freshwater bias.
Drijfhout et al. (ERL 2025): deep mixing collapses mid-century; northern overturning <6 Sv after 2100 in all SSP5-8.5 models. Oh et al. (Nat. Commun. 2025): noise-induced tipping even after CO₂ stabilises. Holden/Lenton et al. (preprint Jun 2026): ~10 % (23 % with more Greenland melt) already committed.

Statistical early warning — and why it is distrusted
Where the two camps actually disagree
Ditlevsen & Ditlevsen (Nat. Commun. 2023): variance/autocorrelation of an SST fingerprint extrapolated to a saddle-node → collapse best estimate 2057, 95 % range 2025–2095.
Ben-Yami et al. (Sci. Adv. 2024): same method, different SST datasets/fingerprints → 2037–2085 (HadISST) but 2131–2915 (HadCRUT5) and 3047–4781 (ERSSTv5): "uncertainties too large to reliably estimate tipping times". Rietkerk et al. (2025): EWS trends arise without tipping.
Hansen et al. 2025 ("shutdown likely within 20–30 years") rests on ice-melt scenarios, not new AMOC observations; mainstream reactions place imminent shutdown outside the plausible range.
Model freshwater bias: SAMBA observes southward F_ovS (bistable regime) — opposite to most CMIP models, which are biased stable.
Eddies and boundary currents (collapse survives at 0.1°; Greenland impact background-dominated) and run length (Baker’s 4×CO₂ runs are short).
Forcing trajectory is now a state variable (rate-induced tipping) — systems conditioning on current state only will miss it.
Sub-polar gyre convection collapse is a separate, faster tipping element (Swingedouw 2021; Drijfhout 2025).
Sources: IPCC AR6 WGI Ch. 9; Nature s41586-024-08544-0; GRL 2026GL122545; Sci. Adv. adk1189; Commun. Earth Environ. s43247-026-03309-1; Nat. Clim. Change s41558-026-02730-w; ERL 20:094062; Nat. Commun. s41467-025-66494-1; EarthArXiv 13698; Nat. Commun. s41467-023-39810-w; Sci. Adv. adl4841; Nat. Clim. Change s41558-025-02328-8.
Climate prediction landscape · 1 Sep 2026 · 32
E · AMOC


--- SPEAKER NOTES ---
KEY POINT: The IPCC expects a weakening but not a collapse this century; one camp of modellers argues the winds will keep it alive, another that it is on course to tip — possibly near 2 °C if CO₂ rises fast — and the popular statistical collapse dates do not survive scrutiny.
TERMS:
• Very likely / medium confidence — IPCC calibrated language: ≥90 % probability; moderate evidence and agreement.
• Abrupt collapse — A switch to a state with almost no overturning, within decades.
• 4×CO₂ / abrupt-4×CO₂ — An idealised experiment that quadruples CO₂ instantly to test model responses.
• Southern Ocean upwelling — Winds around Antarctica pull deep water to the surface, which must be replaced — a mechanism that can sustain some overturning even when North Atlantic sinking stops.
• Pacific MOC — An overturning cell that emerges in the Pacific in many models when the Atlantic one weakens.
• Density-driven vs wind-driven — The part of the AMOC powered by sinking cold water versus the part pulled by winds; critics say only the density-driven part matters for climate.
• Non-eddying / 0.1° POP — Whether the ocean model resolves eddies; POP is a US ocean model run at 0.1° in the tipping studies.
• Greenland runoff — Meltwater freshening the North Atlantic; newer eddy-resolving studies find its effect on the AMOC modest.
• Quasi-equilibrium hosing — Adding fresh water extremely slowly so the model stays near balance, to find the exact tipping threshold.
• Rate-induced tipping — Collapse caused by how fast the forcing changes, not just how large it gets: a fast CO₂ rise can tip a system that a slow rise would not.
• ppm per year — Parts per million of CO₂ added per year; the real world is at ~2.6 ppm/yr.
• Noise-induced tipping — Random weather variability pushing the system over the edge even after CO₂ stabilises.
• Deep mixing / convection — Winter cooling makes surface water dense enough to sink in the Labrador, Irminger and Nordic seas — the engine of the AMOC.
• Committed collapse — A collapse that will happen from warming already in the system, even with no further emissions.
• Saddle-node bifurcation — The mathematical shape of a tipping point where a stable state disappears.
• Variance / autocorrelation (statistical EWS) — Rising wobble and slower recovery in a time series, interpreted as approaching a tipping point.
• HadISST, HadCRUT5, ERSSTv5 — Three different sea-surface-temperature datasets; the tipping-date method gives wildly different answers depending on which is used.
• Bistable regime — A state in which both a strong and a collapsed AMOC are stable, so a push can flip it.
• Sub-polar gyre convection collapse — A smaller, faster tipping element: shutdown of sinking in the gyre south of Greenland, without a full AMOC collapse.
POINTS:
• Baseline: very likely weakening (24–39 % by 2100 across CMIP6), medium confidence of no collapse before 2100.
• ‘Weakened but stable’: Baker et al. (Nature 2025) — Southern Ocean winds sustain 2–13 Sv even under extreme forcing.
• ‘On tipping course’: van Westen et al. — freshwater indicator falling; collapse survives at 0.1°; August 2026: a fast CO₂ rise can tip the AMOC near +2 °C.
• Statistical tipping dates (2025–2095) shift by centuries with dataset choice — treat them as unreliable.
• Where the camps really disagree: model freshwater bias, eddies and run length, whether forcing rate matters, and whether the sub-polar gyre tips first.


==================== SLIDE 33 ====================

--- SLIDE TEXT (as rendered) ---
Predicting the AMOC: initialized systems, physical indicators, and the first ML reconstructions
| Method | Signal / model | Estimates | Horizon | Result | Reference |
| --- | --- | --- | --- | --- | --- |
| Initialized decadal prediction (DePreSys, CESM-DPLE, CMIP6 DCPP) | Coupled ESM from observed state | Multi-year state | 2–10 yr | Skill for subpolar OHC at lead years 2–10; AMOC itself rarely verified — record too short | Carmo-Costa 2025; Yeager 2018 |
| Sea-level fingerprint (GFDL SPEAR) | US East-Coast coastal sea level | AMOC-linked component | 3–5 yr practical (5–7 perfect-model) | Skilful multi-year coastal sea-level prediction | Commun. Earth Environ. 2023 |
| Physics-based indicators | F\_ovS (34°S overturning freshwater transport); eastern-subpolar freshwater convergence; Gulf Stream latitude; Irminger/Nordic mixed-layer depth | Tipping proximity | ~25 yr lead (CESM) | Observed F\_ovS trend negative; optimal observation locations for EWS mapped (Smolders 2025) | van Westen 2024/2026; Shin 2025 |
| ML state reconstruction (Wölker, Rath, Renz & Biastoch, Ocean Sci. 2025) | SUSTeR graph NN on unstructured Argo profiles + wind stress + boundary currents, trained on VIKING20X, applied at 26.5°N | Monthly–seasonal transport | now-cast | ~80 % explained variance at seasonal scale, errors <1 Sv; 74 % monthly; weak at 10-day and decadal scales (training samples) | OS 21:3541 |
| DL reconstruction since 1900 (Michel et al., ERL 2025) | Surface fields → AMOC 20–60°N, trained on climate models | Trend | hindcast | Better agreement with RAPID than proxy indices; "confirms" projected 21st-century decline | ERL 20:064036 |
| ML tipping precursors (Huang 2024; Zhang 2025; Nathaniel 2026) | CNN classifiers for rate-induced tipping; CNN transition probabilities in a calibrated AMOC model; Koopman EWS with learned embeddings | P(transition) | tens of model years | Beat classical critical-slowing-down indicators in models; no observational validation | Nat. Mach. Intell. 2024; arXiv 2509.06450, 2608.14716 |
| Emulators / digital twins | — | — | — | No peer-reviewed AMOC-specific ML emulator with verified skill found as of Sep 2026; Samudra carries full-depth velocity so AMOC is diagnosable but unvalidated | — |

Earth 2 angle
Sparse-to-transport inversion is the natural read-out for an interior-ocean representation: array-independent AMOC estimates at any latitude (incl. 34.5°S, where F_ovS matters and SAMBA is intermittent); separating boundary redistribution from basin-wide change; forced-vs-internal attribution learned across CMIP6/OMIP ensembles; and physically grounded, jointly tracked indicators instead of extrapolated variance. Verification must run through DCPP subpolar-OHC and US-East-Coast sea-level hindcasts — the only quantities with demonstrated 3–10-year skill.
Sources: ESD 16:1001; BAMS 2018; NOAA climate.gov (SPEAR); Sci. Adv. adk1189; arXiv 2503.22111; GRL 2025GL116242; OS 21:3541; ERL add7f0; Nat. Mach. Intell. s42256-024-00937-0; arXiv 2509.06450, 2608.14716.
Climate prediction landscape · 1 Sep 2026 · 33
E · AMOC


--- SPEAKER NOTES ---
KEY POINT: Predicting the AMOC means predicting things that correlate with it — subpolar heat content, coastal sea level, freshwater indicators — and machine learning has so far contributed reconstructions of its current state, not forecasts.
TERMS:
• DePreSys, CESM-DPLE — The UK Met Office and US NCAR decadal prediction systems.
• US East-Coast sea level — Coastal sea level rises when the AMOC weakens; it is predictable 3–5 years ahead and serves as an AMOC proxy.
• Physics-based indicators — Quantities theory says should change before a collapse: the 34°S freshwater transport, freshwater convergence in the eastern subpolar gyre, the Gulf Stream's latitude, mixed-layer depth in the sinking regions.
• Optimal observation locations — Where sensors should be placed to detect early-warning signals most efficiently.
• Graph neural network on Argo profiles — A network that takes the irregular scatter of float profiles as nodes of a graph and outputs the transport at 26.5°N.
• VIKING20X — A high-resolution ocean model used to generate training data for the reconstruction.
• Explained variance (R²) — The fraction of the variability the reconstruction captures; 0.8 at seasonal scale is good, but skill drops at decadal scale for lack of training samples.
• Sim-to-real gap — A model trained on simulation may not transfer to real observations.
• Koopman embedding — A learned transformation in which the system's dynamics become approximately linear, useful for detecting changes in stability.
• Transition probability — Instead of a single collapse date, the chance of collapse within a window, updated as data arrive.
POINTS:
• Initialised physics systems have skill for subpolar heat content 2–10 years out; the AMOC itself is rarely verified because the record is too short.
• Wölker et al. (2025): a graph NN on Argo profiles recovers ~80 % of the seasonal variance at 26.5°N — an array-independent estimate.
• ML tipping classifiers beat classical early-warning statistics inside models but have no observational validation; no ML emulator with a validated AMOC exists.
• Earth 2 angle: an interior-ocean representation could give transport at any latitude (including 34.5°S where the key indicator lives), separate boundary shifts from basin-wide change, and track physical indicators jointly — verified against the two quantities with proven multi-year skill.