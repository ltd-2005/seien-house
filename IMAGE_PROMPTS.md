# SEIEN Image Production Sheet

**Total unique images:** 42 standalone prompts covering every photo slot, courtyard set, drink and wagashi plate, film storyboard frame, material swatch, Word Split Expand layer, artisan portrait, and the `1200x630` social share image across the entire SEIEN site.

**Reuse summary:** Several anchor plates appear across multiple pages (`S02` on Hero inset, Pinned Drink Showcase, Menu Index, Morphing Dialog, and `/drink/samidori-koicha`; `S05` on Kawabata gallery, Roastery Lab, and Craft dossier; `S12` on Tetsudo gallery, Craft acoustics, and Journal; `S13` on Tetsudo gallery and `/drink/smoked-hojicha-sansho`; `S18` on Wagashi drink story, Craft dossier, and Journal). Generate each code once; the build reuses it everywhere automatically.

Every prompt below stands completely on its own and matches the exact placeholder code and label in `src/data.ts`. Color ranges are pulled directly from each slot's dual-tone placeholder tints (`--a` to `--b`) so finished photography drops into the UI without visual shift.

---

## How to Get a Consistent Set

1. **Reference-image anchoring per courtyard:** Text alone will never keep a building identical across angles. Generate the **first anchor image of each courtyard set** (`S03` for Kawabata, `S07` for Kirigaoka, `S11` for Tetsudo) until the architecture, timber joinery, stone tone, and daylight feel right, then pass that finished anchor image as a **style and architectural reference image** (`--sref` / image prompt / reference input) for every other shot in the same yard.
2. **Fresh seed per distinct shot:** Use a new random seed for every separate angle, drink, swatch, or portrait so compositions stay natural and varied.
3. **Generate at 2x and downscale:** Output at double the target web display resolution (noted in each prompt), crop cleanly to exact aspect ratio with zero generator margins or watermarks, then convert to responsive `AVIF` (`q58`) and `WebP` (`q80`) widths (`640 / 1024 / 1600 / 2400` px) plus a `24 px` inline blurred preview.
4. **File naming:** Save every master file strictly by its code (`S01.png`, `S02.png`, `M01.png`, `A01.png`, `OG-01.png`) so the asset manifest maps 1:1 to `src/data.ts`.
5. **Tool notes:**
   - **Midjourney v6.1+:** append `--ar <ratio> --style raw --q 2 --no text, logo, watermark, signage, letters, neon` (for example `--ar 16:10`, `--ar 4:5`, `--ar 4:3`, `--ar 16:9`, `--ar 3:4`).
   - **Flux / Imagen / GPT Image:** paste the full text block verbatim and select the matching aspect ratio in the generator UI.

### Production Sets

- **Set 1 - Seien Kawabata (Canal Quarter, 1924 timber warehouse & granite rain yard):** `S03` (anchor), `S01`, `S04`, `S05`, `S06`, `S23`, `F01`, `WSE-A`, `WSE-B`
- **Set 2 - Seien Kirigaoka (North Ridge, sunken tatami pavilion & moss cloister):** `S07` (anchor), `S08`, `S09`, `S10`, `S24`, `F03`
- **Set 3 - Seien Tetsudo (Foundry Arcade, 1931 brick rail arch & bamboo glass lightwell):** `S11` (anchor), `S12`, `S14`, `S25`, `F04`
- **Set 4 - Drinks, Ceremonial Tea, Wagashi & Pantry:** `S02`, `S13`, `S15`, `S16`, `S17`, `S18`, `S19`, `S20`, `S21`, `S22`, `F02`
- **Set 5 - Journal Editorial Studies:** `S26`, `S27`
- **Set 6 - Architectural Material Swatches (Macro):** `M01`, `M02`, `M03`, `M04`
- **Set 7 - Artisans in Craft (Candid, Faces Turned Away):** `A01`, `A02`, `A03`, `A04`, `A05`, `A06`
- **Set 8 - Social Share Card:** `OG-01`

**Make these first:** `S03`, `S07`, `S11`, `S01`, `S02`, `S15` (these six anchor the hero, all three architectural sets, and the visual palette of the entire site).

---

## Master Image Manifest

| Code | Where Used | Subject | Ratio | Final Web Max Size |
|---|---|---|---|---|
| `S01` | Home Hero main, Catalog | Kawabata rain basin and cedar eaves at first light | `16:10` | `2400 x 1500` |
| `S02` | Home Hero inset, Drink Showcase, Menu Index, `/drink/samidori-koicha` | Hand-whisked Samidori koicha in black Raku bowl | `4:5` | `1600 x 2000` |
| `S03` | Home Yards, Kawabata Hero & Gallery, Catalog | Kawabata courtyard maple and cedar roof overhang | `16:10` | `2400 x 1500` |
| `S04` | Kawabata Gallery, Journal Water Log | Kawabata sixteen-seat basalt flannel-drip counter | `4:3` | `1800 x 1350` |
| `S05` | Kawabata Gallery, Craft Water Lab | Cast-iron Fuji Royal roaster beside north glazing | `4:3` | `1800 x 1350` |
| `S06` | Kawabata Gallery, Journal Acoustics | Narrow basalt roji entry path from Canal Quay | `3:4` | `1500 x 2000` |
| `S07` | Home Yards, Kirigaoka Hero & Gallery, Catalog | Kirigaoka sunken tatami tea room facing moss cloister | `4:5` | `1600 x 2000` |
| `S08` | Kirigaoka Gallery, Craft Koicha | Granite tencha stone mill in quiet preparation alcove | `4:3` | `1800 x 1350` |
| `S09` | Kirigaoka Gallery | Tokonoma alcove with single seasonal branch and clay vase | `3:4` | `1500 x 2000` |
| `S10` | Kirigaoka Gallery | Exterior stone steps and timber lattice fence at Kirigaoka | `16:10` | `2400 x 1500` |
| `S11` | Home Yards, Tetsudo Hero & Gallery, Catalog | Tetsudo vaulted arch interior and bamboo glass lightwell at dusk | `16:10` | `2400 x 1500` |
| `S12` | Tetsudo Gallery, Craft Acoustics, Journal Vinyl | Custom cedar acoustic horn speakers and vinyl wall at Tetsudo | `4:3` | `1800 x 1350` |
| `S13` | Tetsudo Gallery, Drink Showcase, `/drink/smoked-hojicha-sansho` | Evening non-alcoholic smoked hojicha tea-tail over clear ice | `4:5` | `1600 x 2000` |
| `S14` | Tetsudo Gallery | Morning sunlight through black steel mullions onto kissaten booths | `4:3` | `1800 x 1350` |
| `S15` | Drink Showcase, Menu Index, `/drink/kawabata-nel-drip` | Flannel nel-drip pour into glazed Mashiko stoneware cup | `4:5` | `1600 x 2000` |
| `S16` | Drink Showcase, Craft Gyokuro, `/drink/yame-ice-gyokuro` | Yame gyokuro ice melt in flat Tokoname clay shiboridashi | `4:5` | `1600 x 2000` |
| `S17` | Drink Showcase, Menu Index, `/drink/aged-kobe-blend` | Dark kissaten coffee in porcelain cup on dark teak tray | `4:5` | `1600 x 2000` |
| `S18` | Drink Showcase, Craft Wagashi, Journal, `/drink/kuromame-nerikiri` | Hand-sculpted grey-stone wagashi on dark Bizen ceramic plate | `4:5` | `1600 x 2000` |
| `S19` | Drink Showcase, Menu Index, `/drink/shokupan-cultured-butter` | Thick-cut cross-scored shokupan toast with melting butter | `4:5` | `1600 x 2000` |
| `S20` | Menu Index, `/drink/yuzu-cold-sencha` | Pale gold cold-steeped sencha in tall clear glass | `4:5` | `1600 x 2000` |
| `S21` | Menu Index, `/drink/soba-espresso-highball` | Layered soba tea and chilled espresso highball at evening bar | `4:5` | `1600 x 2000` |
| `S22` | Menu Index, Craft Clay, `/drink/roasted-kukicha` | Brushed steel coffee tin and unglazed Tokoname kyusu teapot | `4:3` | `1800 x 1350` |
| `S23` | Ritual Collection 1 (Morning Stillness) | Morning light across Kawabata cedar counter and steam rising | `16:10` | `2000 x 1250` |
| `S24` | Ritual Collection 2 (Afternoon Shade) | Quiet afternoon tea service overlooking damp green moss yard | `16:10` | `2000 x 1250` |
| `S25` | Ritual Collection 3 (Dusk Listening) | Lantern-lit listening booth and bamboo lightwell at Tetsudo | `16:10` | `2000 x 1250` |
| `S26` | Journal Autumn Tencha | Freshly stone-milled emerald tencha powder on cedar tray | `4:3` | `1800 x 1350` |
| `S27` | Journal Chaff Ash Glaze | Hand-thrown ceramic mugs cooling on timber kiln shelf | `4:3` | `1800 x 1350` |
| `F01` | 60s Film Storyboard Frame 1 | Dawn over Canal Quay as cedar shutters slide open | `16:9` | `1920 x 1080` |
| `F02` | 60s Film Storyboard Frame 2, Craft Flannel-Drip | Rainwater stream meeting hand-stitched cotton flannel | `16:9` | `1920 x 1080` |
| `F03` | 60s Film Storyboard Frame 3 | Stone mill turning in Kirigaoka preparation alcove | `16:9` | `1920 x 1080` |
| `F04` | 60s Film Storyboard Frame 4 | Dusk washi lanterns glowing under Arch 4 at Tetsudo | `16:9` | `1920 x 1080` |
| `M01` | Material Accordion Swatch 1 | Charred hinoki cedar grain macro swatch | `3:4` | `1200 x 1600` |
| `M02` | Material Accordion Swatch 2 | Honed Kurotani basalt stone macro swatch | `3:4` | `1200 x 1600` |
| `M03` | Material Accordion Swatch 3 | Shaded Wazuka tencha tea leaf macro swatch | `3:4` | `1200 x 1600` |
| `M04` | Material Accordion Swatch 4 | Mashiko chaff-ash ceramic glaze macro swatch | `3:4` | `1200 x 1600` |
| `WSE-A` | Word Split Expand Layer A (`STILL / WATER`) | Roastery cast-iron drum silhouette in cool slate mist | `16:9` | `2400 x 1350` |
| `WSE-B` | Word Split Expand Layer B (`STILL / WATER`) | Still dark rainwater basin reflecting deep green moss canopy | `16:9` | `2400 x 1350` |
| `A01` | `/about` Artisans & Morph Dialog | Kenji Morimoto inspecting cedar joinery profile | `3:4` | `1200 x 1600` |
| `A02` | `/about` Artisans & Morph Dialog | Sora Takahashi checking roast trier beside Fuji Royal drum | `3:4` | `1200 x 1600` |
| `A03` | `/about` Artisans & Morph Dialog | Naoko Hasegawa whisking koicha in Kirigaoka sunken room | `3:4` | `1200 x 1600` |
| `A04` | `/about` Artisans & Morph Dialog | Haruka Mizuno carving nerikiri with wooden spatula | `3:4` | `1200 x 1600` |
| `A05` | `/about` Artisans & Morph Dialog | Daichi Fujimoto cueing vinyl LP beside cedar horn speaker | `3:4` | `1200 x 1600` |
| `A06` | `/about` Artisans & Morph Dialog | Renji Sato trimming stoneware cup foot on kick wheel | `3:4` | `1200 x 1600` |
| `OG-01` | Open Graph Social Share Card | Architectural still life of courtyard rain basin and Raku chawan | `1200:630` | `1200 x 630` |

---

## Set 1: Seien Kawabata (Canal Quarter Timber Roastery & Rain Courtyard)

### S03. S03 / Kawabata courtyard maple and cedar roof overhang
Used on: Home Yards asymmetric showcase, `/house/kawabata` Hero and Gallery, `/index` Catalog. Generate at `16:10`.
Same place as: `S01`, `S04`, `S05`, `S06`, `S23`, `F01`. (Generate `S03` first as the architectural reference anchor for Set 1.)

```text
Architectural photograph of Seien Kawabata, a converted 1924 timber warehouse coffee house and open-sky rain courtyard in coastal Kurotani Bay, Japan. Wide calm architectural view from inside the shaded wooden veranda looking out across an open inner courtyard containing a carved dark grey granite tsukubai water basin, wet volcanic gravel, and a single slender Japanese weeping maple tree beside low damp moss. In this set (S03, S01, S04, S05, S06, S23, F01) the deep yakisugi charred-cedar eaves, exposed pale hinoki mortise-and-tenon joinery without visible steel brackets, braided copper rain chain, and honed Kurotani basalt floor slabs remain identical; only the camera position, framing, and light change. Materials: charred cedar siding, natural planed cypress beams, dark honed basalt stone, aged zinc roof edge, wet moss, dark maple bark. Eye-level 35mm architectural tilt-shift lens, dead-level verticals, balanced asymmetrical composition with courtyard eaves framing the upper third and generous dark stone foreground along the bottom edge for text-safe caption legibility. Diffused overcast coastal morning daylight filtering through mist, soft reflections across the damp basalt stones. Palette moves gently from muted cool slate-olive #46554E at the top to deep shadowed pine-basalt #1E2723 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S01. S01 / Kawabata rain basin and cedar eaves at first light
Used on: Home Hero main plate, `/index` Catalog. Generate at `16:10`.
Same place as: `S03`, `S04`, `S05`, `S06`, `S23`, `F01`.

```text
Architectural photograph of the open rain courtyard at Seien Kawabata in Kurotani Bay, Japan, captured at quiet first light. Tighter three-quarter framing centered on the carved dark granite tsukubai water basin holding still rainwater and a single concentric ripple beneath a braided copper rain chain descending from deep charred-cedar eaves. In this set (S03, S01, S04, S05, S06, S23, F01) the yakisugi charred-cedar roof overhang, mortise-and-tenon hinoki timber beams, honed basalt courtyard paving, and slender maple foliage remain identical; only the camera position, framing, and light change. Materials: honed dark volcanic basalt, oxidized copper chain, rain-wet moss, charred cedar wood, cool clear water. Low 1.1-meter tripod height, 50mm lens, shallow architectural depth of field keeping the basin rim sharp while background timber eaves soften gently. Must survive 16:10 hero cropping with calm dark water and stone tones in the lower-left and top-right corners so an overlapping inset plate and bottom caption remain clear. Soft raking early-morning light grazing the water surface through mist. Palette moves from cool misted slate-sage #3D4B45 at the top to wet shadowed basalt #1B2420 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S04. S04 / Kawabata sixteen-seat basalt flannel-drip counter
Used on: `/house/kawabata` Gallery, `/journal/rainwater-mineral-log`, `/index` Catalog. Generate at `4:3`.
Same place as: `S03`, `S01`, `S05`, `S06`, `S23`, `F01`.

```text
Interior architectural photograph of the sixteen-seat pour-over coffee bar inside Seien Kawabata in Kurotani Bay, Japan. Oblique architectural view along a monolithic honed Kurotani basalt counter lined with low solid-cedar stools, recessed matte copper gooseneck kettles resting on flush induction plates, and unbleached cotton flannel drip stands arranged in quiet order. In this set (S03, S01, S04, S05, S06, S23, F01) the exposed 1924 Douglas fir roof trusses, new pale hinoki timber joinery canopy, honed basalt floor, and daylight opening onto the rain courtyard remain identical; only the camera position, framing, and light change. Materials: honed dark volcanic stone, planed Japanese cypress, aged copper kettles, matte grey-green stoneware cups with no printed logos, pale lime-plaster rear wall. Camera at 1.35 meters height, 35mm tilt-shift lens, straight verticals, counter line leading cleanly from lower right toward courtyard light at left. Soft cool north-facing daylight washing across the stone counter. Palette runs from weathered cool mineral grey #4E534F at the top to deep slate shadow #1B201E at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S05. S05 / Cast-iron Fuji Royal roaster beside north glazing
Used on: `/house/kawabata` Gallery, Home Craft hover preview, `/craft/water-and-roast`. Generate at `4:3`.
Same place as: `S03`, `S01`, `S04`, `S06`, `S23`, `F01`.

```text
Architectural interior photograph of the glass-walled coffee roastery bay inside Seien Kawabata in Kurotani Bay, Japan. Framed straight-on through black acoustic steel-framed glazing showing a matte black 15 kg cast-iron Japanese direct-flame drum roaster (all brand badges blank or turned away) resting on a poured mineral-concrete plinth beside woven burlap green-coffee sacks and a stainless cooling tray holding freshly roasted beans. In this set (S03, S01, S04, S05, S06, S23, F01) the high north-facing warehouse windows, pale hinoki timber structure, and cool stone floor remain identical; only the camera position, framing, and light change. Materials: matte cast iron, blackened steel mullions, raw jute burlap, smooth honed concrete, timber beams. Camera at 1.4 meters height, 45mm lens, crisp geometric composition with breathing space along the bottom edge for caption text. Cool directional north window light catching metallic curves on the cooling tray. Palette moves from steel-ash grey #3F4340 at the top to deep iron shadow #181B19 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S06. S06 / Narrow basalt roji entry path from Canal Quay
Used on: `/house/kawabata` Gallery, `/journal/eighteen-decibels-of-quiet`, `/index` Catalog. Generate at `3:4`.
Same place as: `S03`, `S01`, `S04`, `S05`, `S23`, `F01`.

```text
Vertical architectural photograph of the narrow twelve-meter roji threshold passage entering Seien Kawabata off Canal Quay in Kurotani Bay, Japan. Looking straight down a quiet corridor of damp dark basalt stepping stones set in raked charcoal gravel, bordered on both sides by vertical charred-cedar louver slats and shade-loving green Japanese ferns leading toward a recessed sliding cypress door at the end. In this set (S03, S01, S04, S05, S06, S23, F01) the charred yakisugi cedar slats, dark honed basalt stone, and wet coastal greenery remain identical; only the camera position, framing, and light change. Materials: wet volcanic stepping stones, dark river gravel, charred cedar timber, lush deep-green ferns, pale cypress door frame. Camera at 1.25 meters height, 40mm tilt-shift lens, centered one-point perspective with strict vertical alignment and darker wet gravel at the base for text-safe captioning. Overcast coastal light filtering from the open sky strip above. Palette shifts from misty slate-green #58635E at the top to deep shadowed basalt #242B28 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S23. S23 / Morning light across Kawabata cedar counter and steam rising
Used on: Home Ritual Collection 1 (`Morning Stillness`). Generate at `16:10`.
Same place as: `S03`, `S01`, `S04`, `S05`, `S06`, `F01`.

```text
Atmospheric interior still-life and architectural photograph inside Seien Kawabata in Kurotani Bay at 07:45 on a clear cool morning. Low angle across the honed dark basalt pour-over counter where a single speckled grey-green Mashiko stoneware coffee mug emits a faint wisp of steam beside a stoneware plate holding thick-cut toasted shokupan with melting cultured butter, while raking morning sunlight casts long crisp shadow stripes from the cedar eaves across the counter and open rain yard behind. In this set (S03, S01, S04, S05, S06, S23, F01) the basalt counter, pale hinoki beams, and courtyard trees remain identical; only the camera position, framing, and light change. Materials: honed dark stone, speckled ash-glazed stoneware, warm golden-crust milk bread, pale cedar wood. Camera just above counter height, 55mm lens, shallow depth of field. Palette runs from misty morning silver-sage #5A6660 at the top to dark counter basalt #232B27 at the bottom. Medium-format architectural editorial photography, natural morning coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 2: Seien Kirigaoka (North Ridge Tea Pavilion & Moss Cloister)

### S07. S07 / Kirigaoka sunken tatami tea room facing moss cloister
Used on: Home Yards asymmetric showcase, `/house/kirigaoka` Hero and Gallery, `/index` Catalog. Generate at `4:5`.
Same place as: `S08`, `S09`, `S10`, `S24`, `F03`. (Generate `S07` first as the architectural reference anchor for Set 2.)

```text
Vertical architectural photograph of Seien Kirigaoka, a hushed hillside tea pavilion built inside a reclaimed stone cistern on North Ridge in Kurotani Bay, Japan. Calm view from the sunken woven-rush tatami floor looking straight out through a low horizontal timber aperture onto an enclosed garden of thick rain-wet Kyoto moss, grey granite boulders, and old hillside stone retaining walls bathed in mist. In this set (S07, S08, S09, S10, S24, F03) the hand-troweled silver-slate lime plaster walls, natural woven igusa tatami with dark charcoal cotton borders, unstained cypress window framing, and lush wet moss garden remain identical; only the camera position, framing, and light change. Materials: woven rush tatami, cool mineral lime plaster, pale hinoki window frames, deep green carpet moss, weathered hillside stone. Low seated eye-level camera (0.75 meters height), 35mm tilt-shift lens, pure horizontal-vertical geometry with deep shadowed tatami foreground at the bottom for caption safety. Cool overcast hillside daylight illuminating the moss brightly from outside while the tea interior rests in serene half-shadow. Palette shifts from muted deep moss-slate #395344 at the top to quiet indoor shadow #17231D at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S08. S08 / Granite tencha stone mill in quiet preparation alcove
Used on: `/house/kirigaoka` Gallery, Home Craft hover preview, `/craft/stone-milled-koicha`. Generate at `4:3`.
Same place as: `S07`, `S09`, `S10`, `S24`, `F03`.

```text
Editorial architectural detail photograph inside the quiet preparation alcove of Seien Kirigaoka in Kurotani Bay, Japan. A traditional carved grey granite chausu tea mill resting on a solid hinoki timber bench, with a fine ribbon of vivid matte emerald stone-milled Wazuka tencha powder emerging softly around the seam onto a pale wooden tray beside a natural horsehair sifter and bamboo scoop. In this set (S07, S08, S09, S10, S24, F03) the silver-slate lime plaster walls, unstained cypress woodwork, and quiet north hillside light remain identical; only the camera position, framing, and light change. Materials: rough-hewn pale grey granite, fresh finely ground deep-green matcha powder, planed hinoki wood, woven bamboo, cool mineral plaster. Camera at 1.1 meters height, 65mm lens, gentle side-angle framing with soft focus falloff into the plastered alcove behind. Soft side window daylight highlighting granite grain and velvety green powder texture. Palette moves from deep botanical pine-stone #365846 at the top to dark timber shadow #192620 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S09. S09 / Tokonoma alcove with single seasonal branch and clay vase
Used on: `/house/kirigaoka` Gallery, `/index` Catalog. Generate at `3:4`.
Same place as: `S07`, `S08`, `S10`, `S24`, `F03`.

```text
Vertical minimalist architectural photograph of the recessed tokonoma alcove inside Seien Kirigaoka in Kurotani Bay, Japan. A single unglazed dark Bizen stoneware vessel resting on a raised charcoal-stained cedar plinth holds one slender winter camellia branch with two closed buds, framed against a quiet hand-troweled silver-slate lime plaster wall with a faint natural vertical shadow edge. In this set (S07, S08, S09, S10, S24, F03) the crushed-slate lime plaster, pale hinoki pillar, and serene hillside daylight remain identical; only the camera position, framing, and light change. Materials: textured mineral plaster, raw dark wood-fired clay, smooth cypress post, dark glossy camellia leaves. Camera at 1.2 meters height, 50mm tilt-shift lens, disciplined centered composition with quiet negative space above and dark plinth shadow along the bottom edge. Soft raking side light grazing the plaster trowel marks. Palette ranges from pale mineral grey-green #5A615B at the top to shadowed cedar-slate #242926 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S10. S10 / Exterior stone steps and timber lattice fence at Kirigaoka
Used on: `/house/kirigaoka` Gallery, `/index` Catalog. Generate at `16:10`.
Same place as: `S07`, `S08`, `S09`, `S24`, `F03`.

```text
Exterior architectural photograph of the quiet hillside approach to Seien Kirigaoka along Kirigaoka Steps in Kurotani Bay, Japan. Broad hand-cut grey slate steps ascend gently past a weathered vertical cedar lattice enclosure and moss-chinked dry-stone retaining wall toward a low recessed timber gate tucked beneath mature Japanese cedar trees in light hillside mist. In this set (S07, S08, S09, S10, S24, F03) the weathered slate masonry, natural vertical timber lattice, and lush wet hill greenery remain identical; only the camera position, framing, and light change. Materials: wet layered grey slate, weathered silvery cedar slats, green crevice moss, damp stone masonry. Camera at 1.4 meters height, 35mm tilt-shift lens, gentle diagonal climb from lower left toward the sheltered gate at upper right. Cool diffused misty daylight with damp highlights along stone stair edges. Palette runs from misty cedar-slate #4D5752 at the top to deep stone shadow #1F2522 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S24. S24 / Quiet afternoon tea service overlooking damp green moss yard
Used on: Home Ritual Collection 2 (`Afternoon Shade and Tea`). Generate at `16:10`.
Same place as: `S07`, `S08`, `S09`, `S10`, `F03`.

```text
Horizontal editorial interior photograph inside Seien Kirigaoka during a quiet overcast afternoon. Low-angle view across a low dark cedar tea table set on woven tatami, showing a matte black Raku chawan filled with rich emerald koicha, an eighty-prong pale bamboo chasen whisk standing beside a flat stoneware plate holding a single charcoal-tinted stone-shaped wagashi, with the sliding paper shoji screen pushed open behind to reveal the damp green moss cloister. In this set (S07, S08, S09, S10, S24, F03) the tatami floor, cypress window tracks, lime plaster, and lush moss garden remain identical; only the camera position, framing, and light change. Materials: matte black ceramic, natural bamboo, dark oiled cedar, translucent handmade washi paper, wet exterior moss. Camera at 0.65 meters height, 50mm lens, foreground tea vessels crisp while the moss courtyard softens gracefully behind. Soft cool exterior daylight balanced by subtle interior shadow. Palette shifts from botanical moss-slate #355846 at the top to deep interior shadow #16251D at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 3: Seien Tetsudo (Foundry Arcade Brick Arch & Dusk Listening Yard)

### S11. S11 / Tetsudo vaulted arch interior and bamboo glass lightwell at dusk
Used on: Home Yards asymmetric showcase, `/house/tetsudo` Hero and Gallery, `/index` Catalog. Generate at `16:10`.
Same place as: `S12`, `S14`, `S25`, `F04`. (Generate `S11` first as the architectural reference anchor for Set 3.)

```text
Architectural interior photograph of Seien Tetsudo, a Japanese modernist kissaten and evening vinyl listening yard built inside a 1931 vaulted brick railway viaduct arch in Kurotani Bay, Japan, captured at blue-hour dusk. Wide symmetrical-yet-layered view beneath the curved dark masonry vault fitted with suspended acoustic cedar ceiling slats, centered on a tall frameless glass lightwell enclosing live slender green bamboo stalks wet with evening mist, while low salvaged teak booths and handmade Mino washi pendant lanterns cast soft warm 2400 K light along the sides. In this set (S11, S12, S14, S25, F04) the curved dark brick vault, suspended cedar acoustic baffles, frameless glass bamboo courtyard, and dark shipyard teak tables remain identical; only the camera position, framing, and light change. Materials: aged dark viaduct brick, slatted Japanese cedar, ultra-clear structural glass, slender green bamboo, warm translucent washi paper, dark teak wood. Camera at 1.4 meters height, 28mm tilt-shift lens, dead-level verticals, deep dark floor foreground along the lower edge for caption clarity. Balanced twilight daylight dropping into the bamboo lightwell paired with quiet warm lantern glow inside. Palette shifts from smoky masonry-olive #464A45 at the top to deep evening basalt #151817 at the bottom. Medium-format architectural editorial photography, restrained low-light twilight ambience, mineral-stone and muted warm-washi color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S12. S12 / Custom cedar acoustic horn speakers and vinyl wall at Tetsudo
Used on: `/house/tetsudo` Gallery, Home Craft hover preview, `/craft/courtyard-acoustics`, `/journal/vinyl-under-arch-four`. Generate at `4:3`.
Same place as: `S11`, `S14`, `S25`, `F04`.

```text
Architectural interior photograph of the custom analog listening wall inside Seien Tetsudo beneath Arch 4 in Kurotani Bay, Japan. A pair of sculptural hand-turned Japanese cedar acoustic horn speakers flank floor-to-ceiling dark walnut record shelving holding hundreds of neatly filed 12-inch vinyl LPs (all spines muted and illegible, no readable album titles), with a heavy direct-drive turntable spinning quietly on a monolithic stone console below a warm paper lantern. In this set (S11, S12, S14, S25, F04) the curved masonry arch, slatted cedar baffles, dark walnut joinery, and restrained warm evening glow remain identical; only the camera position, framing, and light change. Materials: hand-turned satin cedar wood, dark oiled walnut, brushed anodized aluminum turntable platter, honed basalt plinth, aged viaduct brick. Camera at 1.3 meters height, 45mm lens, composed slightly off-center to show depth into the listening room. Soft warm 2400 K lantern light against deep shadowed brick. Palette runs from warm-smoke slate #3F4641 at the top to deep listening-room shadow #141716 at the bottom. Medium-format architectural editorial photography, restrained low-light ambience, mineral-stone and muted warm-washi color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S14. S14 / Morning sunlight through black steel mullions onto kissaten booths
Used on: `/house/tetsudo` Gallery, `/index` Catalog. Generate at `4:3`.
Same place as: `S11`, `S12`, `S25`, `F04`.

```text
Interior architectural photograph of Seien Tetsudo in Kurotani Bay during crisp morning daylight. Oblique view along the north row of deep walnut kissaten booths and salvaged shipyard teak tables, where low morning sunlight filters through tall black steel window mullions and the glass bamboo lightwell, throwing sharp geometric light rectangles across dark stone floors and matte ceramic coffee cups. In this set (S11, S12, S14, S25, F04) the vaulted brick arch, black steel framing, cedar acoustic baffles, and walnut-and-teak booth joinery remain identical; only the camera position, framing, and light change. Materials: oiled dark walnut, salvaged teak wood, blackened steel frames, matte stone floor tiles, woven dark wool upholstery. Camera at 1.35 meters height, 35mm tilt-shift lens, crisp architectural verticals. Crisp natural morning light cutting through serene interior shadow. Palette shifts from sunlit cool slate #525A55 at the top to deep booth shadow #1D2220 at the bottom. Medium-format architectural editorial photography, natural coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S25. S25 / Lantern-lit listening booth and bamboo lightwell at Tetsudo
Used on: Home Ritual Collection 3 (`Dusk Vinyl and Tea-Tails`). Generate at `16:10`.
Same place as: `S11`, `S12`, `S14`, `F04`.

```text
Intimate evening architectural photograph inside Seien Tetsudo in Kurotani Bay at 20:30. Framed across a corner teak listening booth lit by a single low brass-and-steel reading lamp calibrated to warm 2400 K glow, with two thin-walled crystal glasses holding amber botanical tea-tails over hand-carved clear ice blocks, while across the room the frameless glass bamboo lightwell reflects soft Mino washi lanterns against the night mist. In this set (S11, S12, S14, S25, F04) the vaulted brick ceiling, cedar baffles, teak furniture, and bamboo glass courtyard remain identical; only the camera position, framing, and light change. Materials: oiled teak wood, thin hand-blown glassware, clear carved ice, dark matte steel lamp, reflective glass, slender bamboo stalks. Camera at 1.05 meters height, 50mm lens, foreground booth sharp with glowing depth behind. Warm localized table light balanced by cool night blue-grey in the bamboo yard. Palette ranges from muted warm-umber grey #48483E at the top to deep night slate #141716 at the bottom. Medium-format architectural editorial photography, restrained evening ambience, mineral-stone and muted warm-washi color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Two candid guests seated far in the background facing away toward the bamboo courtyard, silhouettes softly out of focus. Output: 16:10, 5760 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 4: Signature Drinks, Ceremonial Tea, Wagashi & Pantry

### S02. S02 / Hand-whisked Samidori koicha in black Raku bowl
Used on: Home Hero inset, Pinned Drink Showcase, Menu Index, Morphing Dialog, `/drink/samidori-koicha`. Generate at `4:5`.

```text
Editorial still-life photograph of a freshly kneaded bowl of Wazuka Samidori koicha ceremonial thick matcha served at Seien Kirigaoka in Kurotani Bay. Close three-quarter overhead view of a hand-shaped matte black Raku chawan resting on a damp pale hinoki cedar tray beside a tiny glass of clear spring water; inside the bowl, glossy paint-thick emerald-jade tea glistens smoothly with zero frothy bubbles. Materials: rough matte black Raku stoneware, luminous thick dark-green ceremonial tea, fine-grained pale hinoki wood, subtle honed slate background. Camera angled 40 degrees downward, 85mm macro-editorial lens, crisp focus on the glossy jade liquid surface and raw clay rim, calm dark negative space in the upper corners so it crops cleanly both as a 4:5 vertical plate and a compact square card. Cool diffused side daylight from a north window catching a delicate specular highlight along the tea surface. Palette shifts from deep ceremonial moss green #2F523E at the top to shadowy black-pine #18241D at the bottom. Medium-format editorial food and craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S13. S13 / Evening non-alcoholic smoked hojicha tea-tail over clear ice
Used on: `/house/tetsudo` Gallery, Pinned Drink Showcase, Menu Index, Morphing Dialog, `/drink/smoked-hojicha-sansho`. Generate at `4:5`.

```text
Editorial low-light drink photograph of SEIEN's smoked hojicha and green sansho zero-proof tea-tail on the dark basalt evening counter at Seien Tetsudo in Kurotani Bay. Straight-on low angle showing a single ultra-thin-rimmed Japanese Kimura rocks glass holding a crystal-clear hand-carved rectangular ice block submerged in luminous deep-amber clarified roasted tea, garnished with one tiny fresh green sansho peppercorn sprig resting cleanly on the ice corner. Materials: razor-thin clear glass, flawless hand-sawed crystal ice, amber translucent infusion, honed dark basalt bar top, subtle out-of-focus warm washi lantern bokeh far behind. Camera at glass level, 85mm lens, generous calm dark upper space and dark base for caption legibility. Subtle directional 2400 K side glow refracting through the clear ice block. Palette moves from warm smoked-olive #4B4A3E at the top to dark basalt night #191B1A at the bottom. Medium-format editorial drink photography, restrained evening lantern light, mineral-stone and muted warm-amber color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S15. S15 / Flannel nel-drip pour into glazed Mashiko stoneware cup
Used on: Pinned Drink Showcase, Menu Index, Morphing Dialog, `/drink/kawabata-nel-drip`. Generate at `4:5`.

```text
Editorial craft photograph of SEIEN's signature flannel nel-drip coffee extraction at Seien Kawabata in Kurotani Bay. Close side-three-quarter framing showing a slender unbroken stream of 84 C hot water pouring from a matte dark copper gooseneck kettle onto a blooming dome of coarsely ground coffee held inside an unbleached hand-stitched cotton flannel filter over a speckled grey-green Mashiko stoneware server on a dark basalt bar. Materials: darkened brushed copper kettle, damp unbleached cotton cloth, rich dark blooming coffee bed, ash-glazed speckled stoneware, honed black basalt counter. Camera at counter height, 85mm lens, fast shutter freezing the silky laminar water thread while capturing a faint veil of warm steam against cool north warehouse shadow. Diffused overcast daylight from the left courtyard window. Palette moves from cool stone-umber #4A4B44 at the top to wet basalt shadow #191C1A at the bottom. Medium-format editorial craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid barista hands only holding the copper kettle handle from the frame edge, face completely outside the frame. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S16. S16 / Yame gyokuro ice melt in flat Tokoname clay shiboridashi
Used on: Pinned Drink Showcase, Menu Index, Morphing Dialog, `/drink/yame-ice-gyokuro`, `/craft/single-cultivar-gyokuro`. Generate at `4:5`.

```text
Editorial still-life photograph of Yame ice-melt gyokuro tea preparation at Seien Kirigaoka in Kurotani Bay. High three-quarter angle on a flat unglazed dark grey-brown Tokoname clay shiboridashi vessel with its lid resting alongside, cradling glossy unfurling dark-emerald whole gyokuro tea needles beneath three glistening melting cubes of crystal-clear spring ice, beside a tiny white porcelain ochoko tasting cup on a pale slate coaster. Materials: unglazed iron-rich Tokoname clay, wet glossy dark-green tea needles, clear melting ice, translucent white porcelain, cool grey slate surface. Camera at 45 degrees downward, 85mm macro-editorial lens, crystalline sharpness on water droplets along the tea leaves. Soft diffused overcast north daylight. Palette runs from muted jade-slate #3D5B4E at the top to deep clay shadow #1A2722 at the bottom. Medium-format editorial craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S17. S17 / Dark kissaten coffee in porcelain cup on dark teak tray
Used on: Pinned Drink Showcase, Menu Index, Morphing Dialog, `/drink/aged-kobe-blend`. Generate at `4:5`.

```text
Editorial still-life photograph of SEIEN's 1924 Aged Kissaten Blend served on a hand-planed dark teak tray over honed dark stone. Minimalist composition featuring a thin-rimmed matte off-white Japanese porcelain cup and saucer filled with glossy deep mahogany-black flannel-drip coffee, accompanied by a tiny silver-pewter pitcher of unheated cream and a small cut glass of chilled spring water; a delicate curl of steam rises softly into cool shadowed background space. Materials: thin off-white porcelain (completely blank, no brand stamps), glossy dark coffee, brushed pewter, oiled dark teak wood, clear glass. Camera at 30 degrees above tray level, 85mm lens, composed cleanly for both 4:5 vertical and square index crops. Directional soft window daylight skimming the coffee meniscus. Palette moves from quiet charcoal-umber #3B3A36 at the top to deep shadow #141514 at the bottom. Medium-format editorial craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S18. S18 / Hand-sculpted grey-stone wagashi on dark Bizen ceramic plate
Used on: Pinned Drink Showcase, Menu Index, `/drink/kuromame-nerikiri`, `/craft/seasonal-wagashi`, `/journal/seventy-two-micro-seasons`. Generate at `4:5`.

```text
Minimalist Japanese culinary still-life photograph of Mist Stone Kuromame Wagashi crafted at Seien Kirigaoka. Centered sculptural composition on a flat unglazed charcoal-grey Bizen stoneware plate holding a single hand-shaped nerikiri sweet tinted delicately with bamboo charcoal to resemble a rain-wet granite river pebble with subtle boxwood-carved ridges, paired beside a slender hand-carved kuromoji spicewood pick on a cool slate stone table. Materials: velvety matte grey-charcoal white-bean paste, rough unglazed dark Bizen clay, pale bark-edged kuromoji wood, cool honed slate. Camera at 35 degrees above plate, 90mm macro lens, sculptural side light catching the delicate hand-carved creases of the sweet. Palette moves from pale weathered slate #5B605C at the top to deep charcoal ceramic #222624 at the bottom. Medium-format editorial craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S19. S19 / Thick-cut cross-scored shokupan toast with melting butter
Used on: Pinned Drink Showcase, Menu Index, Morphing Dialog, `/drink/shokupan-cultured-butter`. Generate at `4:5`.

```text
Editorial Japanese kissaten culinary photograph of thick-cut 4.5 cm milk shokupan toast seared over white-oak binchotan charcoal at Seien Kawabata. Three-quarter close view of a single tall cross-scored golden-crusted square milk-bread slab resting on a matte grey-stone ceramic plate, topped with a cleanly cut square of pale cultured Hokkaido butter beginning to melt into the feathered warm crumb alongside a few translucent sea-salt flakes and a tiny dark stoneware dish of chestnut honey. Materials: crisp golden-charred wheat crust, feathery cream crumb, glistening melting butter, matte grey stoneware, dark honed basalt table. Camera at 32 degrees above table, 85mm lens, crisp focus on the cross-scored melting butter center with quiet dark negative space behind. Soft morning side window light. Palette moves from warm toasted-stone #686153 at the top to dark hearth shadow #272520 at the bottom. Medium-format editorial food photography, natural morning coastal daylight, restrained mineral-stone and warm-crust color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S20. S20 / Pale gold cold-steeped sencha in tall clear glass
Used on: Menu Index, Morphing Dialog, `/drink/yuzu-cold-sencha`. Generate at `4:5`.

```text
Editorial still-life photograph of Shizuoka Asamushi cold-steeped sencha served at SEIEN in Kurotani Bay. Minimalist straight-on study of a tall, razor-thin hand-blown Japanese glass filled with crystal-clear luminous pale green-gold cold sencha (no ice cubes, faint cool condensation misting the lower third of the glass) resting on a honed dark slate ledge in front of an out-of-focus pale lime-plaster courtyard wall. Materials: ultra-thin clear glass, luminous translucent pale jade-gold tea, fine cool condensation droplets, honed grey slate. Camera at mid-glass height, 85mm lens, back-side overcast daylight illuminating the glowing clarity of the tea liquor cleanly. Palette shifts from muted sage-celadon #4B6454 at the top to cool slate shadow #1E2922 at the bottom. Medium-format editorial drink photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S21. S21 / Layered soba tea and chilled espresso highball at evening bar
Used on: Menu Index, Morphing Dialog, `/drink/soba-espresso-highball`. Generate at `4:5`.

```text
Editorial low-light drink photograph of SEIEN's Roasted Soba and Espresso Highball on the dark basalt evening counter at Seien Tetsudo. Straight-on close shot of a tall slender crystal highball glass packed with clear vertical spear ice, where a velvety dark ristretto coffee veil slowly cascades and swirls downward into sparkling pale-amber roasted buckwheat tea, finished with one tiny curl of fresh green kabosu citrus peel on the rim. Materials: slender clear crystal glass, vertical clear ice spear, effervescent amber buckwheat tea, dark cascading espresso layer, fresh green citrus oil, honed dark stone counter. Camera at glass level, 85mm lens, soft evening 2400 K side rim light highlighting delicate carbonation bubbles and liquid marbling. Palette moves from smoky toasted-grain #49473E at the top to deep night basalt #181918 at the bottom. Medium-format editorial drink photography, restrained evening lantern light, mineral-stone and muted amber color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:5, 3840 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S22. S22 / Brushed steel coffee tin and unglazed Tokoname kyusu teapot
Used on: Menu Index, Morphing Dialog, `/drink/roasted-kukicha`, `/craft/kiln-ceramics`. Generate at `4:3`.

```text
Architectural object still-life photograph of SEIEN's retail pantry shelf pieces resting on a honed dark grey basalt ledge against cool silver-slate lime plaster. Left of center stands an unbranded brushed matte stainless-steel cylindrical coffee storage tin (completely blank metal surface, zero labels or text) paired beside a smaller dark steel matcha canister and an unglazed charcoal-brown wheel-thrown Tokoname clay side-handle kyusu teapot. Materials: satin brushed stainless steel, raw iron-rich Tokoname clay, honed dark stone, mineral lime plaster. Camera at 1.1 meters height, slightly elevated 15-degree angle, 70mm lens, disciplined gallery-catalog spacing with quiet bottom margin for captioning. Soft overcast north daylight creating smooth metallic gradients and matte clay texture. Palette shifts from cool brushed pewter-sage #515854 at the top to dark stone shadow #1E2321 at the bottom. Medium-format editorial object photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 5: Journal Editorial Studies

### S26. S26 / Freshly stone-milled emerald tencha powder on cedar tray
Used on: Home Journal Carousel, `/journal/autumn-tencha-arrival`, `/index` Catalog. Generate at `4:3`.

```text
Editorial craft still-life photograph of freshly stone-milled Wazuka Samidori matcha resting inside Seien Kirigaoka. Close three-quarter view of a soft conical mound of intensely fine matte emerald-green tea powder gathered onto a folded sheet of crisp white handmade washi paper over a pale hinoki cedar tray, beside the carved grey granite rim of a tea mill and a slim carved bamboo chashaku scoop. Materials: velvety matte deep-green matcha powder, fibrous white washi paper, pale straight-grain cypress, rough grey granite, seasoned bamboo. Camera angled 35 degrees down, 85mm macro-editorial lens, soft diffused overcast north daylight revealing micro-clumps of fresh static-charged leaf powder. Palette shifts from deep stone-milled emerald #2E5C44 at the top to cool shadowed slate #16261E at the bottom. Medium-format editorial craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### S27. S27 / Hand-thrown ceramic mugs cooling on timber kiln shelf
Used on: Home Journal Carousel, `/journal/chaff-ash-glaze-mashiko`, `/index` Catalog. Generate at `4:3`.

```text
Editorial craft photograph inside partner potter Renji Sato's Mashiko studio showing a newly fired batch of SEIEN coffee-chaff ash-glazed stoneware cups. Oblique view along a weathered unpainted cedar drying rack lined with seven hand-thrown handleless stoneware pour-over cups glazed in muted sage-grey satin with fine iron-brown ash speckles, sitting beside two small raw stoneware glaze test tiles. Materials: satin sage-grey wood-ash stoneware glaze, exposed raw iron-speckled clay feet, dusty weathered pine kiln boards, soft plastered workshop wall behind. Camera at shelf height, 65mm lens, shallow depth of field running along the row of vessels. Cool diffused workshop daylight from a tall side window. Palette moves from pale kiln-ash grey-green #5E6862 at the top to shadowed studio timber #262B28 at the bottom. Medium-format editorial craft photography, natural overcast daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 4:3, 4800 x 3600 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 6: Sixty-Second Courtyard Film Storyboard Frames

### F01. 00:00-00:15 / Dawn over Canal Quay
Used on: Hero 60-Second Courtyard Film Study Modal. Generate at `16:9`.
Same place as: `S03`, `S01`, `S04`, `S05`, `S06`, `S23`.

```text
Cinematic medium-format still frame from a quiet architectural short film set at Seien Kawabata on Canal Quay in Kurotani Bay at 07:15 dawn. Wide 16:9 frame looking across the still misty water of the stone-lined canal toward the charred-cedar timber warehouse facade as pale warm interior light glows softly behind sliding cypress shutters opening for the morning. In this set (S03, S01, S04, S05, S06, S23, F01) the charred yakisugi warehouse timber, standing-seam zinc roof, and dark stone quay edge remain identical; only the camera position, framing, and light change. Materials: charred cedar cladding, grey stone canal wall, calm misted canal water, pale warm shoji light. Camera at 1.5 meters height across the quay, 50mm lens, level horizon, hushed blue-grey dawn mist. Palette shifts from misty harbor slate #51615B at the top to deep dawn canal water #202926 at the bottom. Medium-format architectural cinema photography, natural overcast coastal dawn light, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. One small figure seen only from behind sliding open the timber shutter in the distance. Output: 16:9, 5760 x 3240 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### F02. 00:15-00:32 / Rainwater and cast iron
Used on: Hero 60-Second Courtyard Film Study Modal, Home Craft hover preview, `/craft/flannel-drip`. Generate at `16:9`.

```text
Cinematic medium-format still frame of flannel-drip coffee brewing inside Seien Kawabata. Wide horizontal 16:9 composition tightly framing the copper gooseneck spout suspended above a wet hand-stitched cotton flannel filter as a razor-thin glossy stream of 84 C remineralized rainwater hits the dark coffee bloom, releasing a quiet curling plume of white steam against dark basalt and shadowed timber. Materials: matte dark copper, damp cotton flannel, glossy wet coffee grounds, honed dark basalt. Camera at filter eye level, 85mm prime lens, shallow focus isolating the water stream and cotton texture. Soft cool side window daylight illuminating the rising steam cleanly. Palette moves from cool stone shadow #3A403C at the top to deep slate-black #171B19 at the bottom. Medium-format editorial craft photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Barista hand visible only at the far right gripping the kettle handle, face out of frame. Output: 16:9, 5760 x 3240 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### F03. 00:32-00:48 / Stone mill in Kirigaoka
Used on: Hero 60-Second Courtyard Film Study Modal. Generate at `16:9`.
Same place as: `S07`, `S08`, `S09`, `S10`, `S24`.

```text
Cinematic medium-format still frame inside Seien Kirigaoka in Kurotani Bay. Wide 16:9 close architectural view of the carved grey granite chausu mill slowly turning at 30 rpm in the quiet tea alcove as fine matte emerald tencha powder gathers along the stone seam, with blurred wet green garden moss visible through a narrow timber window slot beyond. In this set (S07, S08, S09, S10, S24, F03) the silver-slate lime plaster, pale hinoki bench, and granite mill remain identical; only the camera position, framing, and light change. Materials: carved pale grey granite, vibrant matte green matcha powder, unstained cypress wood, cool lime plaster. Camera at mill height, 65mm prime lens, serene horizontal rhythm. Diffused north hillside daylight. Palette shifts from deep botanical green-slate #2F5A44 at the top to dark timber shadow #16241D at the bottom. Medium-format architectural cinema photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:9, 5760 x 3240 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### F04. 00:48-01:00 / Dusk lanterns under Arch 4
Used on: Hero 60-Second Courtyard Film Study Modal. Generate at `16:9`.
Same place as: `S11`, `S12`, `S14`, `S25`.

```text
Cinematic medium-format still frame inside Seien Tetsudo under Arch 4 in Kurotani Bay at 19:30 evening. Wide 16:9 architectural view along the vaulted dark brick ceiling and suspended cedar baffles as twelve warm handmade Mino washi pendant lanterns glow softly above quiet teak booths and the illuminated glass bamboo courtyard glows subtly in the center. In this set (S11, S12, S14, S25, F04) the brick viaduct arch, cedar acoustic baffles, bamboo glass lightwell, and teak tables remain identical; only the camera position, framing, and light change. Materials: dark aged brick, slatted cedar, warm translucent washi paper, clear glass, slender green bamboo, dark teak. Camera at 1.35 meters height, 35mm cinema prime, dead-level verticals. Warm restrained 2400 K interior glow against cool twilight darkness. Palette moves from warm shadowed masonry #4A463B at the top to deep evening basalt #171918 at the bottom. Medium-format architectural cinema photography, restrained low-light twilight ambience, mineral-stone and muted warm-washi color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Distant candid silhouettes of two guests seated in a booth facing away toward the bamboo yard. Output: 16:9, 5760 x 3240 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 7: Architectural Material Swatches (Macro Flex Accordion)

*All four swatches share one identical camera and light setup so they read as a unified physical material library.*

### M01. M01 / Charred Hinoki
Used on: Home Founders & Material Flex Accordion. Generate at `3:4`.

```text
Macro material swatch photograph of lightly charred and wire-brushed Yoshino hinoki cedar timber (yakisugi) used on SEIEN courtyard eaves and acoustic baffles. Surface fills the entire frame edge to edge with crisp raised charcoal-brown wood grain, fine matte soot texture, and subtle warm grey-black mineral sheen. Camera mounted strictly parallel to the flat surface, 100mm macro lens, even raking natural north window light grazing from the left to reveal micro-relief and surface grain without harsh glare. Palette runs from smoky charred slate-grey #313734 at the top to deep charcoal cedar #161A18 at the bottom. Medium-format architectural material documentation photography, natural overcast daylight, restrained mineral color grading, fine organic grain, believable as a real photograph, never CGI texture rendering. No people, no edges, no borders, no labels. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, flare, AI artefacts.
```

### M02. M02 / Kurotani Basalt
Used on: Home Founders & Material Flex Accordion. Generate at `3:4`.

```text
Macro material swatch photograph of honed dark Kurotani coastal volcanic basalt stone used on SEIEN pour-over bars and courtyard stepping stones. Surface fills the entire frame edge to edge showing dense fine-grained matte dark volcanic stone with tiny natural mineral pores and a faint damp sheen across the lower half. Camera mounted strictly parallel to the flat surface, 100mm macro lens, even raking natural north window light grazing from the left to reveal micro-relief and surface grain without harsh glare. Palette runs from cool honed basalt grey #464D49 at the top to wet volcanic ink #1D2220 at the bottom. Medium-format architectural material documentation photography, natural overcast daylight, restrained mineral color grading, fine organic grain, believable as a real photograph, never CGI texture rendering. No people, no edges, no borders, no labels. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, flare, AI artefacts.
```

### M03. M03 / Wazuka Tencha Leaf
Used on: Home Founders & Material Flex Accordion. Generate at `3:4`.

```text
Macro material swatch photograph of flat dried shaded Wazuka first-harvest tencha green tea leaves arranged densely edge to edge across the entire frame before stone milling. Overlapping delicate matte deep-emerald leaf flakes with fine natural veins and zero stems fill every corner seamlessly. Camera mounted strictly parallel to the flat surface, 100mm macro lens, even raking natural north window light grazing from the left to reveal micro-relief and surface grain without harsh glare. Palette runs from rich shaded leaf green #2E5C45 at the top to deep chlorophyll shadow #152A1F at the bottom. Medium-format botanical and architectural material documentation photography, natural overcast daylight, restrained mineral-botanical color grading, fine organic grain, believable as a real photograph, never CGI texture rendering. No people, no edges, no borders, no labels. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, flare, AI artefacts.
```

### M04. M04 / Chaff-Ash Glaze
Used on: Home Founders & Material Flex Accordion. Generate at `3:4`.

```text
Macro material swatch photograph of a flat Mashiko ceramic glaze tile fired with SEIEN roasted coffee-chaff wood ash at 1,260 C. Surface fills the entire frame edge to edge showing quiet satin sage-stone glaze speckled naturally with fine dark iron mineral flecks and subtle pooling variations. Camera mounted strictly parallel to the flat surface, 100mm macro lens, even raking natural north window light grazing from the left to reveal micro-relief and surface grain without harsh glare. Palette runs from pale sage-ash ceramic #68726C at the top to shadowed stoneware grey #2B312E at the bottom. Medium-format architectural material documentation photography, natural overcast daylight, restrained mineral color grading, fine organic grain, believable as a real photograph, never CGI texture rendering. No people, no edges, no borders, no labels. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, flare, AI artefacts.
```

---

## Set 8: Word Split Expand Paired Layers (`STILL / WATER` Scroll Band)

*`WSE-A` and `WSE-B` crossfade inside the same full-bleed expanding frame; both use calm centered horizon lines and dark lower thirds so the white typography and figures remain legible at 4.5:1+ contrast.*

### WSE-A. WSE-A / Roastery cast-iron silhouette in cool slate mist
Used on: Home `#roastery-lab` Word Split Expand initial layer. Generate at `16:9`.
Same place as: `S05` (Kawabata roastery bay).

```text
Wide atmospheric architectural photograph inside the hushed roasting room at Seien Kawabata, framed cleanly for an expanding center-split viewport reveal. Minimalist wide shot of the matte black cast-iron drum roaster resting in cool overcast morning light beside tall north glazing with a faint mist of cooling steam drifting gently across the dark concrete wall; calm dark uncluttered lower third for white overlay text legibility. Materials: matte dark cast iron, smooth concrete, cool glass, pale cedar beam above. Camera at 1.35 meters height, 40mm lens, centered balanced symmetry. Palette shifts from smoky slate-olive #3C4641 at the top to deep wet basalt #111614 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:9, 5760 x 3240 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### WSE-B. WSE-B / Still dark rainwater basin reflecting deep green moss canopy
Used on: Home `#roastery-lab` Word Split Expand full-bleed final layer. Generate at `16:9`.
Same place as: `S01` (Kawabata rain courtyard).

```text
Wide serene architectural photograph looking straight across the dark surface of a stone rainwater reflection basin inside SEIEN's courtyard in Kurotani Bay, framed for a full-bleed 16:9 viewport backdrop. Still mirror-dark water fills the lower two-thirds, carrying soft reflections of deep green Japanese maple leaves, wet moss stones, and faint vertical cedar louver lines above; dark, quiet, uncluttered lower third guarantees effortless contrast for white architectural headlines and figures. Materials: dark reflective rainwater, carved Kurotani basalt rim, damp moss, distant maple foliage. Camera at 1.0 meter height, 50mm lens, gentle telephoto compression. Overcast coastal rain light with zero harsh glare. Palette runs from deep botanical moss-slate #2F5B45 at the top to shadowed dark water #101B16 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 16:9, 5760 x 3240 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 9: Artisans in Craft (Candid, Faces Turned Away)

### A01. A01 / Kenji Morimoto inspecting cedar joinery profile in workshop
Used on: `/about#artisans` grid and Morphing Dialog. Generate at `3:4`.

```text
Candid editorial craft portrait of Japanese spatial architect Kenji Morimoto (late 30s, wearing a dark charcoal indigo linen work jacket) photographed from a three-quarter rear-side angle with his face turned down and away as his hands measure a hand-planed pale hinoki cypress mortise-and-tenon beam on a wooden workbench beside rolled architectural drawings (blank paper, no readable labels). Materials: pale planed hinoki timber, heavy dark washed linen, brass carpenter square, matte tracing paper. Camera at 1.4 meters height, 75mm lens, shallow depth of field in a calm daylight timber studio. Cool diffused overcast north window light. Palette moves from cool workshop slate #4B534E at the top to deep shadow #1E2320 at the bottom. Medium-format documentary editorial photography, natural overcast daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid subject with face turned away, never looking toward the camera. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### A02. A02 / Sora Takahashi checking roast trier beside Fuji Royal drum
Used on: `/about#artisans` grid and Morphing Dialog. Generate at `3:4`.

```text
Candid editorial craft portrait of Japanese tea agronomist and head roaster Sora Takahashi (mid 30s, wearing a dark olive-slate canvas apron over a black cotton shirt) photographed in three-quarter side profile looking down away from the lens while inspecting freshly roasting coffee beans on a wooden-handled steel roast trier beside a matte black cast-iron drum roaster in Seien Kawabata. Materials: matte black cast iron, dark waxed canvas, roasted coffee beans, brushed steel trier, cool north window glazing behind. Camera at 1.45 meters height, 75mm lens, crisp focus on hands and trier with gentle depth blur across the roastery hall. Cool overcast coastal daylight from the side window. Palette moves from muted roastery slate #424943 at the top to dark iron shadow #191D1B at the bottom. Medium-format documentary editorial photography, natural overcast daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid subject with face angled downward and away, never looking at the camera. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### A03. A03 / Naoko Hasegawa whisking koicha in Kirigaoka sunken room
Used on: `/about#artisans` grid and Morphing Dialog. Generate at `3:4`.

```text
Candid editorial craft portrait of Japanese tea pavilion director Naoko Hasegawa (early 40s, wearing a muted charcoal-grey cotton kimono-collar work coat) photographed from a respectful side-rear angle with her gaze lowered completely toward her work as she calmly folds thick emerald Samidori koicha inside a matte black Raku chawan with a pale bamboo whisk at the Kirigaoka tea counter. Materials: dark woven cotton fabric, matte black Raku ceramic, natural bamboo chasen, pale woven tatami and hinoki counter, soft silver-slate plaster behind. Camera at 1.15 meters height, 85mm lens, quiet contemplative framing. Cool diffused overcast daylight entering from the moss cloister off to the left. Palette runs from serene moss-slate #365445 at the top to quiet indoor shadow #17231D at the bottom. Medium-format documentary editorial photography, natural overcast daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid subject with face turned down and away, never looking at the camera. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### A04. A04 / Haruka Mizuno carving nerikiri with wooden spatula
Used on: `/about#artisans` grid and Morphing Dialog. Generate at `3:4`.

```text
Candid editorial craft portrait of Japanese pastry and wagashi chef Haruka Mizuno (mid 30s, wearing a clean natural unbleached linen work coat) photographed from an over-the-shoulder side angle looking down away from the camera as her steady hands score a delicate charcoal-grey nerikiri wagashi sweet with a slender boxwood sankaku-bera carving spatula over a pale hinoki workboard. Materials: pale hinoki wood board, unbleached natural linen cloth, smooth matte stone-grey bean paste, smooth pale boxwood tool. Camera at 1.3 meters height, 85mm lens, sharp detail on hands and sculpted sweet while her shoulder and pale plaster background fall softly out of focus. Clean diffused morning daylight. Palette shifts from pale mineral slate #5D615B at the top to warm shadowed timber #252825 at the bottom. Medium-format documentary editorial photography, natural overcast daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid subject with face turned away and down, never looking at the camera. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### A05. A05 / Daichi Fujimoto cueing vinyl LP beside cedar horn speaker
Used on: `/about#artisans` grid and Morphing Dialog. Generate at `3:4`.

```text
Candid low-light editorial portrait of Japanese acoustic curator Daichi Fujimoto (early 30s, wearing a dark textured wool overshirt) photographed from a three-quarter rear-side angle inside Seien Tetsudo at dusk as his hand lowers a tonearm gently onto a spinning black 12-inch vinyl record beside a hand-turned cedar horn speaker and dark walnut record shelves (all album sleeves muted and illegible). Materials: black vinyl disc, brushed steel tonearm, satin Japanese cedar wood, dark walnut shelving, warm paper lantern glow. Camera at 1.4 meters height, 75mm lens, quiet atmospheric low-light depth. Warm localized 2400 K lamp light balancing dark viaduct brick shadows. Palette moves from smoky evening umber-grey #47473F at the top to deep slate night #161817 at the bottom. Medium-format documentary editorial photography, restrained low-light ambience, mineral-stone and muted warm-washi color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid subject seen in three-quarter rear profile looking down at the turntable, never looking at the camera. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

### A06. A06 / Renji Sato trimming stoneware cup foot on kick wheel
Used on: `/about#artisans` grid and Morphing Dialog. Generate at `3:4`.

```text
Candid editorial craft portrait of Mashiko ceramicist Renji Sato (early 50s, wearing a clay-dusted dark slate work samue jacket) photographed from a side-rear angle looking down at a leather-hard raw stoneware coffee cup inverted on a traditional wooden pottery wheel as his clay-dusted fingers trim its foot ring with a forged steel loop tool. Materials: wet raw grey-brown stoneware clay, fine clay shavings, weathered timber wheel head, dusty dark cotton fabric, sunlit pale timber kiln workshop. Camera at 1.2 meters height, 85mm lens, sharp texture on clay ribbons and hands. Soft directional daylight pouring through a dusty studio window. Palette runs from cool clay-slate #555C57 at the top to deep studio shadow #212523 at the bottom. Medium-format documentary editorial photography, natural overcast daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, believable as a real photograph, never artificial HDR or teal-orange cinema grading. Candid subject with face turned away and down toward the wheel, never looking at the camera. Output: 3:4, 3600 x 4800 pixels, highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```

---

## Set 10: Open Graph Social Share Image

### OG-01. OG-01 / SEIEN Kurotani Bay Open Graph Share Card
Used on: `<meta property="og:image">` social link previews (`1200 x 630`). Generate at `1.91:1` (`16:9` cropped cleanly to `1200 x 630`).

```text
Serene horizontal architectural still-life photograph representing SEIEN in Kurotani Bay, Japan, composed cleanly for a 1200x630 social preview card. On the right half of a honed dark Kurotani basalt stone ledge rests a matte black Raku chawan filled with glossy deep-emerald koicha beside a speckled grey-green Mashiko stoneware pour-over cup, looking softly out toward a misty rain-fed granite courtyard basin and weeping maple under charred-cedar eaves; the left half remains calm, uncluttered dark-slate negative space for balanced visual weight. Materials: honed dark basalt, matte black Raku stoneware, ash-glazed speckled ceramic, charred cedar, misty rain courtyard greenery. Camera at ledge height, 55mm lens, level horizon, zero printed typography or logos inside the photograph. Diffused cool coastal morning daylight. Palette shifts from misty slate-green #3D4B45 at the top to deep shadowed basalt #141A17 at the bottom. Medium-format architectural editorial photography, natural overcast coastal daylight, restrained mineral-stone and deep botanical-moss color grading, gentle tonal contrast, fine organic film grain, crisp material texture, believable as a real photograph, never artificial HDR or teal-orange cinema grading. No people anywhere. Output: 1200 x 630 pixels (generate at 2400 x 1260 and downscale), highest quality. Avoid: text, letters, signage, logos, watermarks, borders, CGI look, oversaturation, HDR, vignetting, lens flare, tilted verticals, AI artefacts.
```
