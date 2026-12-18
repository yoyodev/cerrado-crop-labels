Interpreter decision guide

Operational criteria for crop-system, crop-type and crop-rotation interpretation in the Brazilian Cerrado

Supplementary Document S1 | Cerrado crop labels, dataset v1.0

1. Purpose and scope

This guide documents interpretation guidance for the 170 sampled locations evaluated in Collect Earth Online (CEO). Each point-year refers to an August-July season identified by its **ending year**, Y: August of Y-1 through July of Y. Thus, 2001 means August 2000-July 2001. The 24 seasons span August 2000-July 2024.

The wording follows manuscript Appendix A3. Interpreters considered field context, MODIS EVI trajectories, Landsat composites and available high-resolution imagery together. No single cue was conclusive. These are remotely interpreted labels, not independently validated field observations.

2. Evidence sources

| Source | Interpretation evidence | Repository resource |
| --- | --- | --- |
| MODIS MOD13Q1 EVI, 16-day composites, nominal 250 m | Green-up, peak magnitude and duration, separated growth cycles and dry-season persistence | gee/modis.js |
| Landsat seasonal composites | Field geometry, texture, conversion history and seasonal spatial-spectral context | gee/landsat.js |
| High-resolution imagery in CEO | Field boundaries, mixed pixels and irrigation infrastructure where imagery is available | Viewed within CEO |

**EVI scaling.** Values below are raw MOD13Q1 integers. Multiply by 0.0001 to obtain scaled EVI: 3,000 = 0.30, 5,000 = 0.50 and 6,000 = 0.60.

3. Interpretation sequence

- Inspect the point, surrounding field and possible mixed or edge pixels.

- Assign the first-level crop-system response: Not cropped, Single crop, Double crop or Irrigated. Other is a crop-type option under Single crop, not a fifth crop-system class.

- Use the full EVI trajectory and Landsat context to assess crop type or rotation when the evidence supports it.

- Record cover-crop status as an auxiliary attribute and document uncertainty or review needs.

- Do not force a crop label when the spatial or temporal evidence remains insufficient.

4. Spatial context and cropland screening

- Regular field boundaries, managed texture and relatively uniform cultivated areas support crop interpretation. Landsat changes from pasture or native vegetation to managed fields provide conversion context.

- Roads, field edges, mixed pixels and heterogeneous locations are documented for review. Relocation or exclusion follows an explicit, recorded quality-control decision.

5. Approximate EVI and phenology cues

These values organize interpretation; they are **not fixed classification thresholds**. Cloud effects, crop stress, field heterogeneity, mixed pixels and perennial vegetation can alter EVI magnitude.

| Cue | Raw EVI reference | Interpretation |
| --- | --- | --- |
| Low activity | Approximately 3,000-5,000 (0.30-0.50) | Persistent values below this reference range, with non-agricultural or fallow context, support a non-cropped candidate. |
| Substantial seasonal activity | Exceeding approximately 5,000 (about 0.50) | Prompts further assessment of crop-system pattern, rather than determining a crop class alone. |
| One or two growth cycles | A potential crop cycle generally reaches near or above 5,000 and persists across multiple observations | Two separated periods of elevated EVI support a double-crop candidate. A small or poorly separated peak may be cover crop, residual vegetation or noise. |
| Dry-season persistence | Near or above 6,000 (about 0.60), particularly June, July or August | Prompts consideration of irrigation. Visible irrigation infrastructure strengthens the interpretation. Greenness alone is insufficient. |

6. Crop identity and rotation cues

- **Soybean.** Green-up beginning approximately October-December is consistent with soybean; assess the full seasonal curve, imagery and field context.

- **Single-crop cotton.** Later green-up, particularly January-February, with activity extending towards June-July is consistent with cotton; timing alone is not diagnostic.

- **Double-crop candidates.** Evaluate two distinct cycles. The first is often consistent with soybean. Late-season darker red-orange tones with more within-field variation support corn as the second crop; lighter orange tones and a smoother, more uniform field support cotton. These are contextual cues.

- **Sugarcane.** September-October green-up and a long-duration, variable or plateau-like pattern, often near raw EVI 5,000-7,500, support consideration of sugarcane alongside field texture and imagery. Persistent greenness alone does not distinguish sugarcane from irrigation or other vegetation.

6. Crop identity and rotation cues (continued)

- **Irrigated responses.** Record the Irrigated crop-system response and retain any crop description as free text. These descriptions are not standardized into the controlled crop classes used for the retained analytical subset.

- **Cover crops and alternative rotations.** A small early or short-duration EVI increase before a later main crop may indicate a cover crop. Record cover-crop evidence as an attribute and assign the main crop or rotation only when supported by the full evidence.

**Calendar boundary.** Retain the actual observation dates when examining June-August persistence. August begins the next agricultural season and belongs to the following ending-year identifier; it is not part of the season ending in the preceding July.

Standardized classes

The full response-to-class mapping is in data/crop_class_mapping.csv (Supplementary Table S1).

| Class family | Standardized classes |
| --- | --- |
| Single crop | Soy, Corn, Cotton, Sugarcane, Rice, Other |
| Double-crop rotation | Soy-corn, Soy-cotton, Soy-other |
| Auxiliary conditions in the audit dataset | Non-cropped; Irrigated (crop descriptions retained as free text) |

7. Uncertainty, review and quality control

- Record ambiguous curves, incomplete imagery, possible mixed pixels, relocation needs and uncertain second cycles in the notes. Do not assign a forced crop class when the evidence remains insufficient.

- Interpreter disagreements and flagged cases may be reviewed by the interpretation team. Where an adjudication decision was made, the available CEO exports may reflect updated entries rather than preserved pre-review responses.

- A note or review flag does not itself exclude a record. Exclusion requires an explicit location-level or year-specific decision documented in the released data.

8. Interpretation limits

- The cues reflect Cerrado cropping calendars and MODIS MOD13Q1. Adapt them with local expertise before applying them in other settings or to other sensors.

- MODIS pixels may mix land covers, especially near field edges and in small fields. Landsat and high-resolution imagery provide spatial screening where available.

- Cover crops, second crops, irrigation and perennial vegetation can show overlapping EVI patterns. Use spatial context and the full trajectory; response agreement is not an independent accuracy estimate.
