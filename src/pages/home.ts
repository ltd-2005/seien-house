import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BRAND,
  CRAFTS,
  DRINKS,
  GATHERINGS,
  HOUSES,
  JOURNAL,
  MATERIAL_SWATCHES,
  RITUAL_COLLECTIONS,
  escapeHtml,
  photoImgAttrs,
  photoSizes,
  photoUrl,
  renderPlaceholder,
} from '../data';
import '../styles/courtyard-hero.css';
import { openMorphDialog } from '../morphDialog';
import { prefersReduced } from '../motion';
import type { PageModule } from '../router';

export function homePage(openReserve: (yard?: string, experience?: string) => void, _openFilm: () => void): PageModule {
  return {
    title: 'SEIEN | Courtyard Teahouse',
    description:
      'SEIEN builds three quiet Japanese courtyard houses for flannel-drip coffee, stone-milled Uji tea, seasonal wagashi, and unhurried conversation across Kurotani Bay.',
    label: 'Seien Home',
    kicker: 'Kurotani Bay',
    render: () => {
      const featuredDrinks = DRINKS.filter((d) => d.featuredInTrack);
      const firstHouse = HOUSES[0];
      const firstCraft = CRAFTS[0];

      return `
        <section class="court-hero" id="hero-stage" aria-labelledby="court-title">
          <div class="court-stage">
            <h1 id="court-title">Three quiet<br>courtyards.<br><em>One bay.</em></h1>
            <div class="court-caption">Seien 静園<br>Kurotani Bay · Courtyard Teahouse</div>
            <div class="court-photo"><img ${photoImgAttrs('photos/shoji-courtyard', photoSizes(window.innerWidth))} alt="Wet stepping stones lead to a granite basin beneath a maple." fetchpriority="high" decoding="async"><div class="court-light" aria-hidden="true"><div class="court-light__spot"><div class="court-light__pin"><div class="court-light__tex"></div><div class="court-light__tex court-light__tex--b"></div></div></div><div class="court-light__spot court-light__spot--lift"><div class="court-light__pin"><div class="court-light__tex"></div></div></div></div></div>
          </div>
        </section>

        <!-- 02. INTERACTIVE KUROTANI BAY CITY MAP EXPLORER -->
        <section class="band band--bordered" id="city-map">
          <div class="wrap">
            <div class="sec-stack">
              <h2 class="t-h1" data-reveal="mask">
                <span class="mask-line"><span>Three sanctuaries,</span></span>
                <span class="mask-line"><span>fifteen minutes apart on foot</span></span>
              </h2>
              <p class="t-lead" data-reveal="up">
                Each SEIEN house occupies a different pocket of Kurotani Bay: a canal timber warehouse, a hillside stone cistern, and a vaulted rail arch.
              </p>
            </div>

            <div class="map-explorer">
              <div class="map-board" data-reveal="up">
                <div class="map-board__top">
                  <div class="map-switch-row" role="tablist" aria-label="Select a Kurotani Bay courtyard">
                    ${HOUSES.map(
                      (h, idx) => `
                        <button
                          type="button"
                          class="tool-pill${idx === 0 ? ' is-active' : ''}"
                          data-map-select="${h.slug}"
                          role="tab"
                          aria-selected="${idx === 0 ? 'true' : 'false'}"
                        >
                          ${escapeHtml(h.name.replace('Seien ', ''))}
                        </button>
                      `
                    ).join('')}
                  </div>
                  <span class="mono-label">Kurotani Bay · Walking circuit 41 min</span>
                </div>

                <div class="map-svg-box">
                  ${
                    photoUrl('MAP-LIGHT')
                      ? `<img class="map-base-img map-base-img--light" ${photoImgAttrs('MAP-LIGHT', '(max-width: 767px) 160vw, 90vw')} data-theme-img="light" loading="lazy" alt="" aria-hidden="true" decoding="async" />`
                      : ''
                  }
                  ${
                    photoUrl('MAP-DARK')
                      ? `<img class="map-base-img map-base-img--dark" ${photoImgAttrs('MAP-DARK', '(max-width: 767px) 160vw, 90vw')} data-theme-img="dark" loading="lazy" alt="" aria-hidden="true" decoding="async" />`
                      : ''
                  }
                  <svg class="city-svg" viewBox="0 0 820 420" role="img" aria-label="Google Maps-style architectural map of Kurotani Bay showing Kawabata, Kirigaoka, and Tetsudo courtyards">
                    <defs>
                      <filter id="pin-shadow" x="-40%" y="-40%" width="180%" height="180%">
                        <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#0b110e" flood-opacity="0.28" />
                      </filter>
                    </defs>

                    <!-- Walking triangle connecting the three yards (halo + accent dash) -->
                    <path
                      class="draw-path map-route-halo"
                      data-draw-svg
                      d="M 210 295 L 470 128 L 645 268 Z"
                      stroke-width="4.4"
                    />
                    <path
                      class="draw-path map-route-line"
                      data-draw-svg
                      d="M 210 295 L 470 128 L 645 268 Z"
                      stroke="var(--accent)"
                      stroke-width="2"
                    />

                    <!-- Walk time pill chips -->
                    <g class="map-walk-chip" transform="translate(334, 206)">
                      <rect x="-38" y="-9.5" width="76" height="19" rx="9.5" />
                      <text y="0.5">14 min walk</text>
                    </g>
                    <g class="map-walk-chip" transform="translate(566, 194)">
                      <rect x="-38" y="-9.5" width="76" height="19" rx="9.5" />
                      <text y="0.5">16 min walk</text>
                    </g>
                    <g class="map-walk-chip" transform="translate(428, 286)">
                      <rect x="-38" y="-9.5" width="76" height="19" rx="9.5" />
                      <text y="0.5">11 min walk</text>
                    </g>

                    <!-- Interactive Courtyard Pins -->
                    ${HOUSES.map(
                      (h, idx) => `
                        <g
                          class="map-node${idx === 0 ? ' is-active' : ''}"
                          data-map-pin="${h.slug}"
                          tabindex="0"
                          role="button"
                          aria-label="Inspect ${escapeHtml(h.name)}"
                          transform="translate(${h.mapPos.x}, ${h.mapPos.y})"
                        >
                          <circle class="node-pulse" r="24" />
                          <circle class="node-ring" r="15" filter="url(#pin-shadow)" />
                          <text class="node-code">Y${idx + 1}</text>
                          <g class="node-tag" transform="translate(0, -25)">
                            <rect x="-42" y="-9" width="84" height="18" rx="9" />
                            <text y="0.5">${escapeHtml(h.name.replace('Seien ', ''))}</text>
                          </g>
                        </g>
                      `
                    ).join('')}
                  </svg>
                </div>
              </div>

              <aside class="map-dossier" id="map-dossier" aria-live="polite" data-reveal="up">
                <div class="mono-label" id="dossier-district">${escapeHtml(firstHouse.district)} · Est. ${firstHouse.year}</div>
                <h3 class="t-h2" id="dossier-name">${escapeHtml(firstHouse.name)}</h3>
                <p class="t-body" id="dossier-summary">${escapeHtml(firstHouse.summary)}</p>

                <div class="dossier-meta-grid">
                  <div class="dossier-meta-cell">
                    <span class="mono-label">Hours</span>
                    <strong id="dossier-hours">${escapeHtml(firstHouse.hours)}</strong>
                  </div>
                  <div class="dossier-meta-cell">
                    <span class="mono-label">Quiet drop</span>
                    <strong id="dossier-db">${firstHouse.acousticDropDb} dB quieter</strong>
                  </div>
                  <div class="dossier-meta-cell">
                    <span class="mono-label">Seating</span>
                    <strong id="dossier-seats">${firstHouse.seats} seats</strong>
                  </div>
                  <div class="dossier-meta-cell">
                    <span class="mono-label">Transit</span>
                    <strong id="dossier-transit">${escapeHtml(firstHouse.transit)}</strong>
                  </div>
                </div>

                <div class="dossier-actions">
                  <a href="/house/${firstHouse.slug}" data-link class="cta-pill" id="dossier-link" data-magnetic>
                    <span class="cta-pill__bg"></span>
                    <span class="cta-pill__text">↳ Visit this yard</span>
                  </a>
                  <button type="button" class="text-arrow-btn" id="dossier-reserve">↳ Reserve a seat</button>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <!-- 03. THE THREE YARDS — STAGGERED ASYMMETRIC ARCHITECTURAL SHOWCASE -->
        <section class="band band--bordered" id="yards">
          <div class="wrap">
            <div class="sec-bar">
              <div class="sec-stack" style="margin-bottom:0">
                <h2 class="t-h1" data-reveal="mask">
                  <span class="mask-line"><span>Spaces shaped around</span></span>
                  <span class="mask-line"><span>rain, timber, and <em>silence</em></span></span>
                </h2>
              </div>
              <a href="/index" data-link class="text-arrow-btn">↳ Open full photo index</a>
            </div>

            <div class="yards-asymmetric">
              ${HOUSES.map(
                (house, idx) => `
                  <article class="yard-article yard-feature--${idx}">
                    <a
                      href="/house/${house.slug}"
                      data-link
                      class="yard-link-wrap card-tilt"
                      data-reveal="clip-up"
                      data-cursor="Explore yard"
                    >
                      ${renderPlaceholder(house.heroPhoto, { showCaption: true })}
                    </a>
                    <div class="yard-article__head">
                      <h3 class="yard-article__title">
                        <a href="/house/${house.slug}" data-link>
                          ${escapeHtml(house.name)}<span class="yard-article__jp" lang="ja">${escapeHtml(house.jpName)}</span>
                        </a>
                      </h3>
                      <span class="mono-label">${escapeHtml(house.district)} · ${house.year}</span>
                    </div>
                    <p class="t-body">${escapeHtml(house.tagline)}</p>
                    <div class="yard-article__meta">
                      <span class="mono-label">${house.areaSqm} sqm · ${house.seats} seats · ${escapeHtml(house.hours)}</span>
                      <a href="/house/${house.slug}" data-link class="text-arrow-btn">↳ Enter ${escapeHtml(house.name.replace('Seien ', ''))}</a>
                    </div>
                  </article>
                `
              ).join('')}
            </div>
          </div>
        </section>

        <!-- 04. PINNED HORIZONTAL PHOTO LISTING & DRINK SHOWCASE -->
        <section class="h-gallery-wrap" id="h-gallery-wrap">
          <div class="h-gallery-pin">
            <div class="wrap h-gallery-head">
              <div>
                <span class="eyebrow">Pour and leaf</span>
                <h2 class="t-h1" data-reveal="mask">
                  <span class="mask-line"><span>Every cup carries its</span></span>
                  <span class="mask-line"><span>own <em>harvest</em> story</span></span>
                </h2>
              </div>
              <div class="h-gallery-meter">
                <span class="mono-label" id="h-gallery-counter">01 / ${String(featuredDrinks.length).padStart(2, '0')}</span>
                <div class="h-gallery-bar" aria-hidden="true">
                  <div class="h-gallery-bar__fill" id="h-gallery-fill"></div>
                </div>
                <a href="/#menu-index" data-link class="text-arrow-btn">↳ Full menu</a>
              </div>
            </div>

            <div class="h-gallery-track" id="h-gallery-track">
              ${featuredDrinks
                .map(
                  (drink) => `
                    <article class="drink-slide">
                      <a
                        href="/drink/${drink.slug}"
                        data-link
                        class="drink-slide__card card-tilt"
                        data-cursor="Read pour"
                      >
                        ${renderPlaceholder(drink.photo, { showCaption: true })}
                      </a>
                      <div class="drink-slide__top">
                        <h3 class="drink-slide__name">
                          <a href="/drink/${drink.slug}" data-link>${escapeHtml(drink.name)}</a>
                        </h3>
                        <span class="mono-label">${escapeHtml(drink.price)}</span>
                      </div>
                      <p class="drink-slide__line">${escapeHtml(drink.shortLine)}</p>
                      <div class="drink-slide__top">
                        <span class="mono-label">${escapeHtml(drink.category)} · ${escapeHtml(drink.temp)}</span>
                        <a href="/drink/${drink.slug}" data-link class="text-arrow-btn">↳ Read story</a>
                      </div>
                    </article>
                  `
                )
                .join('')}
            </div>
          </div>
        </section>

        <!-- 05. CRAFT & DISCIPLINES — POPULOUS OVERSIZED HOVER INDEX -->
        <section class="band band--bordered" id="craft">
          <div class="wrap">
            <div class="sec-stack">
              <h2 class="t-h1" data-reveal="mask">
                <span class="mask-line"><span>Seven disciplines behind</span></span>
                <span class="mask-line"><span>a quiet hour</span></span>
              </h2>
              <p class="t-lead" data-reveal="up">
                Move across any discipline to inspect its temperature, vessels, and lead artisan, or open the full dossier.
              </p>
            </div>

            <div class="craft-grid">
              <div class="craft-preview-col" id="craft-preview-col">
                <a href="/craft/${firstCraft.slug}" data-link id="craft-preview-link" data-cursor="Open craft">
                  <div id="craft-preview-plate" class="craft-preview-stack">
                    ${CRAFTS.map(
                      (c, i) => `
                        <div class="craft-preview-slide${i === 0 ? ' is-active' : ''}" data-craft-slide="${c.slug}">
                          ${renderPlaceholder(c.photo, { showCaption: true })}
                        </div>
                      `
                    ).join('')}
                  </div>
                </a>
                <div class="craft-preview-meta" id="craft-preview-meta">
                  <span class="mono-label" id="craft-preview-spec">${escapeHtml(firstCraft.shortSpec)}</span>
                  <p class="t-body" id="craft-preview-summary">${escapeHtml(firstCraft.summary)}</p>
                  <span class="mono-label" id="craft-preview-lead">Lead: ${escapeHtml(firstCraft.lead)}</span>
                </div>
              </div>

              <div class="craft-list" id="craft-list" data-m-collapse="4" data-m-noun="disciplines">
                ${CRAFTS.map((c, i) => {
                  const words = c.name.split(' ');
                  const splitAt = Math.max(1, Math.ceil(words.length / 2));
                  const leftPart = words.slice(0, splitAt).join(' ');
                  const rightPart = words.slice(splitAt).join(' ');
                  const pillPhoto = photoUrl(c.photo.code);
                  return `
                    <a
                      href="/craft/${c.slug}"
                      data-link
                      class="craft-row${i === 0 ? ' is-active' : ''}"
                      data-craft-slug="${c.slug}"
                      data-cursor="Open craft"
                    >
                      <div>
                        <span class="craft-row__name">
                          <span>${escapeHtml(leftPart)}</span>
                          <span
                            class="craft-split-pill"
                            style="--a:${c.photo.tints[0]};--b:${c.photo.tints[1]};"
                            aria-hidden="true"
                          >
                            <span class="craft-split-pill__in">
                              ${
                                pillPhoto
                                  ? `<img ${photoImgAttrs(c.photo.code, '240px')} alt="" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover" />`
                                  : ''
                              }
                            </span>
                          </span>
                          <span>${escapeHtml(rightPart)}</span>
                        </span>
                        <span class="craft-row__sub">${escapeHtml(c.shortSpec)}</span>
                      </div>
                      <span class="mono-label">↳ Open</span>
                    </a>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- 06. PINNED SCROLL WORD-SPLIT EXPAND (ROASTERY & WATER LAB SPOTLIGHT) -->
        <section class="spotlight-band" id="roastery-lab">
          <div class="wse-pin" id="wse-pin">
            <div class="wse-stage" id="wse-stage">
              <span class="wse-word" id="wse-word-left">STILL</span>
              <div class="wse-window" id="wse-window" role="img" aria-label="Expanding view from Kawabata cast-iron roaster to remineralized rainwater basin">
                <div class="wse-layer wse-layer--a" id="wse-layer-a">
                  ${
                    photoUrl('WSE-A')
                      ? `<img ${photoImgAttrs('WSE-A', '(max-width: 767px) 90vw, 50vw')} alt="Cast-iron roaster at Seien Kawabata" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover" />`
                      : ''
                  }
                </div>
                <div class="wse-layer wse-layer--b" id="wse-layer-b">
                  ${
                    photoUrl('WSE-B')
                      ? `<img ${photoImgAttrs('WSE-B', '(max-width: 767px) 90vw, 50vw')} alt="Mirror-still rainwater courtyard reflection at Seien Kawabata" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover" />`
                      : ''
                  }
                </div>
                <div class="wse-scrim" id="wse-scrim"></div>
              </div>
              <span class="wse-word wse-word--accent" id="wse-word-right">WATER</span>
            </div>

            <div class="wse-caption-overlay" id="wse-caption">
              <div class="wse-caption-grid">
                <div>
                  <span class="mono-label" style="color:var(--inv-accent)">Subterranean plant · Kawabata</span>
                  <h2 class="t-h2" style="margin-top:8px;color:var(--inv-ink)">
                    Ninety-eight percent of every cup is water
                  </h2>
                  <p class="t-lead" style="margin-top:12px">
                    Beneath our Canal Quarter timber yard sits a dual-line rainwater remineralizer and a 15 kg direct-flame cast-iron Fuji Royal roaster supplying all three houses.
                  </p>
                </div>

                <div>
                  <div class="spotlight-figures">
                    <div>
                      <div class="spotlight-fig__num">42 ppm</div>
                      <span class="spotlight-fig__lbl">Ultra-soft tea water line</span>
                    </div>
                    <div>
                      <div class="spotlight-fig__num">58 ppm</div>
                      <span class="spotlight-fig__lbl">Balanced coffee line</span>
                    </div>
                    <div>
                      <div class="spotlight-fig__num">400 kg</div>
                      <span class="spotlight-fig__lbl">Annual chaff to Mashiko kiln</span>
                    </div>
                  </div>
                  <div style="margin-top:20px">
                    <a href="/craft/water-and-roast" data-link class="cta-pill" data-magnetic>
                      <span class="cta-pill__bg"></span>
                      <span class="cta-pill__text">↳ Enter the roastery and water lab</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 07. FILTERABLE MENU & PANTRY INDEX (POPULOUS "INDEX" MODE) -->
        <section class="band band--bordered" id="menu-index">
          <div class="wrap">
            <div class="sec-bar">
              <div class="sec-stack" style="margin-bottom:0">
                <h2 class="t-h1" data-reveal="mask">
                  <span class="mask-line"><span>Menu and pantry index</span></span>
                </h2>
                <p class="t-lead" data-reveal="up">
                  Filter by category or courtyard house. Select any offering to read its harvest story, brewing curve, and pairing notes.
                </p>
              </div>
              <span class="mono-label label-body-bold" id="menu-count-label">${DRINKS.length} offerings</span>
            </div>

            <div class="index-toolbar">
              <div class="chip-strip" role="group" aria-label="Filter menu by category">
                ${['All', 'Coffee', 'Ceremonial Tea', 'Wagashi', 'Dusk Salon', 'Pantry']
                  .map(
                    (cat, i) => `
                      <button type="button" class="tool-pill${i === 0 ? ' is-active' : ''}" data-menu-cat="${cat}">
                        ${cat}
                      </button>
                    `
                  )
                  .join('')}
              </div>
              <div class="chip-strip" role="group" aria-label="Filter menu by courtyard house">
                ${[
                  { id: 'all', label: 'All yards' },
                  { id: 'kawabata', label: 'Kawabata' },
                  { id: 'kirigaoka', label: 'Kirigaoka' },
                  { id: 'tetsudo', label: 'Tetsudo' },
                ]
                  .map(
                    (y, i) => `
                      <button type="button" class="tool-pill${i === 0 ? ' is-active' : ''}" data-menu-yard="${y.id}">
                        ${y.label}
                      </button>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <div class="menu-cards-grid" id="menu-cards-grid" data-stagger-group data-m-collapse="4" data-m-noun="offerings"></div>
          </div>
        </section>

        <!-- 08. FOUNDERS BACKSTORY & MATERIAL FLEX ACCORDION -->
        <section class="band band--bordered band--surface" id="story">
          <div class="wrap">
            <div class="founders-split">
              <div>
                <span class="eyebrow label-body-bold">Origin and material</span>
                <h2 class="t-h1" data-reveal="mask">
                  <span class="mask-line"><span>Built by an architect</span></span>
                  <span class="mask-line"><span>and a <em>tea agronomist</em></span></span>
                </h2>
              </div>
              <div class="founders-copy" data-reveal="up">
                <p class="t-body">
                  Kenji Morimoto and Sora Takahashi met in 2013 while restoring a Meiji-era tea storehouse in Kanazawa. Kenji cared about how cedar eaves hold rain sound; Sora cared about how mineral-soft water unlocks shaded Wazuka leaf.
                </p>
                <p class="t-body">
                  Six years later they opened Kawabata in a quiet bend of Kurotani Bay with one shared rule: every new café must feel less like a storefront and more like a garden courtyard borrowed from the city.
                </p>
                <div>
                  <a href="/about" data-link class="text-arrow-btn">↳ Meet all six artisans and read our history</a>
                </div>
              </div>
            </div>

            <div class="material-accordion" id="material-accordion" aria-label="Four signature courtyard materials">
              ${MATERIAL_SWATCHES.map((m, idx) => {
                const matSrc = photoUrl(m.code);
                return `
                  <button
                    type="button"
                    class="mat-panel${idx === 0 ? ' is-open' : ''}"
                    style="--a:${m.tints[0]};--b:${m.tints[1]};"
                    data-mat-panel
                    aria-expanded="${idx === 0 ? 'true' : 'false'}"
                  >
                    ${
                      matSrc
                        ? `<img class="mat-panel__bg" ${photoImgAttrs(m.code, '(max-width: 767px) 90vw, 50vw')} alt="${escapeHtml(m.name)} material texture" loading="lazy" decoding="async" />`
                        : ''
                    }
                    <span class="mat-panel__scrim" aria-hidden="true"></span>
                    <div class="mat-panel__content">
                      <span class="mono-label" style="color:rgba(235,240,237,0.78)">${escapeHtml(m.code)} · ${escapeHtml(m.origin)}</span>
                      <h3 class="mat-panel__title" style="margin-top:8px">${escapeHtml(m.name)}</h3>
                    </div>
                    <div class="mat-panel__detail mat-panel__content">
                      <p style="margin:0 0 8px">${escapeHtml(m.detail)}</p>
                      <span class="mono-label" style="color:rgba(235,240,237,0.74)">Used for: ${escapeHtml(m.use)}</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </section>

        <!-- 09. DAILY RITUAL COLLECTIONS (CANONICAL STICKY SCROLL-STACK) -->
        <section class="band band--bordered" id="collections">
          <div class="wrap">
            <div class="sec-stack">
              <h2 class="t-h1" data-reveal="mask">
                <span class="mask-line"><span>Three hours of the day,</span></span>
                <span class="mask-line"><span>three ways to sit</span></span>
              </h2>
              <p class="t-lead" data-reveal="up">
                Light shifts across Kurotani Bay from harbor mist to dusk viaduct lanterns. Follow the rhythm across our three yards.
              </p>
            </div>

            <div class="rituals-stack" id="rituals-stack">
              ${RITUAL_COLLECTIONS.map(
                (col) => `
                  <div class="ritual-card-stage">
                    <article class="ritual-card">
                      <div class="ritual-card__veil" aria-hidden="true"></div>
                      <div class="ritual-card__content">
                        <span class="mono-label">${escapeHtml(col.window)} · ${escapeHtml(col.recommendedYard)}</span>
                        <h3 class="t-h2">${escapeHtml(col.title)}</h3>
                        <p class="t-body">${escapeHtml(col.summary)}</p>
                        <ul class="ritual-list">
                          ${col.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                        </ul>
                        <a href="/house/${col.yardSlug}" data-link class="cta-pill" data-magnetic>
                          <span class="cta-pill__bg"></span>
                          <span class="cta-pill__text">↳ Visit ${escapeHtml(col.recommendedYard.replace('Seien ', ''))}</span>
                        </a>
                      </div>
                      <a href="/house/${col.yardSlug}" data-link class="card-tilt" data-cursor="Explore yard">
                        ${renderPlaceholder(col.photo, { showCaption: true })}
                      </a>
                    </article>
                  </div>
                `
              ).join('')}
            </div>
          </div>
        </section>

        <!-- 10. JOURNAL HORIZONTAL CAROUSEL + UPCOMING GATHERINGS -->
        <section class="band band--bordered band--surface" id="journal">
          <div class="wrap">
            <div class="sec-bar">
              <div class="sec-stack" style="margin-bottom:0">
                <h2 class="t-h1" data-reveal="mask">
                  <span class="mask-line"><span>Notes and dispatches</span></span>
                </h2>
              </div>
              <div class="carousel-controls">
                <button type="button" class="tool-pill" id="journal-prev" aria-label="Previous stories">← Prev</button>
                <button type="button" class="tool-pill" id="journal-next" aria-label="Next stories">Next →</button>
              </div>
            </div>

            <div class="journal-track" id="journal-track" role="region" aria-roledescription="carousel" aria-label="SEIEN Journal">
              ${JOURNAL.map(
                (post) => `
                  <article class="journal-card">
                    <a href="/journal/${post.slug}" data-link class="card-tilt" data-cursor="Read story">
                      ${renderPlaceholder(post.photo, { showCaption: false })}
                    </a>
                    <div class="journal-card__meta">
                      <span class="mono-label">${escapeHtml(post.tag)}</span>
                      <span class="mono-label">${escapeHtml(post.date)}</span>
                    </div>
                    <h3 class="journal-card__title">
                      <a href="/journal/${post.slug}" data-link>${escapeHtml(post.title)}</a>
                    </h3>
                    <p class="t-body" style="font-size:0.9rem">${escapeHtml(post.excerpt)}</p>
                    <a href="/journal/${post.slug}" data-link class="text-arrow-btn">↳ Read story</a>
                  </article>
                `
              ).join('')}
            </div>

            <div class="gatherings-block" id="gatherings">
              <div class="sec-bar">
                <h3 class="t-h2">Upcoming yard gatherings</h3>
                <span class="mono-label">Small groups · 4-12 seats</span>
              </div>
              <div class="gatherings-grid" data-stagger-group data-m-collapse="2" data-m-noun="gatherings">
                ${GATHERINGS.map(
                  (g) => `
                    <article class="gathering-card" data-stagger-item>
                      <div class="gathering-card__top">
                        <span class="mono-label">${escapeHtml(g.date)} · ${escapeHtml(g.time)}</span>
                        <span class="mono-label">${escapeHtml(g.yard)}</span>
                      </div>
                      <h4 class="t-h3">${escapeHtml(g.title)}</h4>
                      <p class="t-body" style="font-size:0.9rem">${escapeHtml(g.summary)}</p>
                      <div class="gathering-card__foot">
                        <span class="mono-label">${g.seatsLeft} seats open · ${escapeHtml(g.fee)}</span>
                        <button
                          type="button"
                          class="text-arrow-btn"
                          data-reserve-gathering="${escapeHtml(g.yard)}"
                          data-reserve-title="${escapeHtml(g.title)}"
                        >
                          ↳ Reserve a seat
                        </button>
                      </div>
                    </article>
                  `
                ).join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- 11. ENQUIRY, PRIVATE YARDS & CAREERS -->
        <section class="band band--bordered" id="enquiry">
          <div class="wrap enquiry-grid">
            <div class="sec-stack" style="margin-bottom:0">
              <h2 class="t-h1" data-reveal="mask">
                <span class="mask-line"><span>Private yards, wholesale,</span></span>
                <span class="mask-line"><span>or a <em>quiet</em> question</span></span>
              </h2>
              <p class="t-lead" data-reveal="up">
                Host an evening ceramic viewing at Kirigaoka, commission a custom office flannel-drip program, or ask about joining our team across Kurotani Bay.
              </p>
              <div class="hairline-rule" style="margin-block:12px"></div>
              <p class="t-body">
                Prefer direct email? Write to <a href="mailto:${BRAND.email}" style="text-decoration:underline">${BRAND.email}</a> or call Kawabata on ${BRAND.phone} between 09:00 and 17:00.
              </p>
              <div style="margin-top:8px">
                <a href="/about#careers" data-link class="text-arrow-btn">↳ View four open roles across our yards</a>
              </div>
            </div>

            <div class="enquiry-panel" data-reveal="up">
              <form id="enquiry-form" class="stacked-form" novalidate>
                <div class="form-row-2">
                  <div class="form-row">
                    <label for="enq-first" class="field-label">First name</label>
                    <input id="enq-first" name="firstName" type="text" class="field-input" autocomplete="given-name" required />
                    <span class="field-error" id="err-enq-first"></span>
                  </div>
                  <div class="form-row">
                    <label for="enq-last" class="field-label">Last name</label>
                    <input id="enq-last" name="lastName" type="text" class="field-input" autocomplete="family-name" required />
                    <span class="field-error" id="err-enq-last"></span>
                  </div>
                </div>
                <div class="form-row-2">
                  <div class="form-row">
                    <label for="enq-email" class="field-label">Email address</label>
                    <input id="enq-email" name="email" type="email" class="field-input" autocomplete="email" required />
                    <span class="field-error" id="err-enq-email"></span>
                  </div>
                  <div class="form-row">
                    <label for="enq-topic" class="field-label">Enquiry topic</label>
                    <select id="enq-topic" name="topic" class="field-input">
                      <option value="Private evening yard">Private evening yard</option>
                      <option value="Roastery wholesale program">Roastery wholesale program</option>
                      <option value="Press and architecture">Press and architecture</option>
                      <option value="Careers at SEIEN">Careers at SEIEN</option>
                      <option value="General question">General question</option>
                    </select>
                  </div>
                </div>
                <div class="form-row">
                  <label for="enq-message" class="field-label">Your note</label>
                  <textarea id="enq-message" name="message" rows="4" class="field-input" required></textarea>
                  <span class="field-error" id="err-enq-message"></span>
                </div>
                <div class="form-feedback" id="enquiry-feedback" role="status" aria-live="polite"></div>
                <button type="submit" class="cta-pill" data-magnetic>
                  <span class="cta-pill__bg"></span>
                  <span class="cta-pill__text">↳ Start an enquiry</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      `;
    },
    mount: (root: HTMLElement) => {
      const cleanups: (() => void)[] = [];

      const hero = root.querySelector<HTMLElement>('.court-hero');
      if (hero) {
        const media = gsap.matchMedia();
        media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
          const reveal = gsap.timeline({
            scrollTrigger: {
              trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 0.8,
            },
            defaults: { ease: 'none' },
          });
          // The full-bleed photograph pulls in to a rounded card as it scrolls and the type lifts
          // away; the stage then unpins and the page scrolls on to the next section.
          reveal.to('.court-photo', { clipPath: 'inset(11% 15% 9% 15% round 28px)', duration: 1, ease: 'power3.inOut' }, 0)
            // Parallax: the photo starts slightly oversized and low, then drifts up against the clip as it
            // scales in. Transform-only; the numbers keep the image edge outside the clip at every point.
            .fromTo('.court-photo img', { scale: 1.1, yPercent: 4 }, { scale: 0.86, yPercent: 0, duration: 1, ease: 'power3.inOut' }, 0)
            .to('.court-stage h1', { yPercent: -18, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0)
            .to('.court-caption', { yPercent: -30, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0)
            ;
          // Exit phase: as the stage scrolls away the photo trails behind it, slower than the page.
          gsap.to('.court-photo img', {
            yPercent: 3.5, ease: 'none',
            scrollTrigger: { trigger: hero, start: 'bottom bottom', end: 'bottom top', scrub: true },
          });
        }, hero);
        cleanups.push(() => media.revert());
      }

      // Dappled light follows the pointer over the hero photograph (fine pointers only).
      const photo = hero?.querySelector<HTMLElement>('.court-photo');
      const light = photo?.querySelector<HTMLElement>('.court-light');
      const spots = light ? Array.from(light.querySelectorAll<HTMLElement>('.court-light__spot')) : [];
      const pins = light ? Array.from(light.querySelectorAll<HTMLElement>('.court-light__pin')) : [];
      if (photo && light && spots.length && pins.length && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) {
        let tx = 0, ty = 0, x = 0, y = 0, raf = 0, first = true;
        const tick = () => {
          x += (tx - x) * 0.07; y += (ty - y) * 0.07;
          spots.forEach((el) => { el.style.transform = `translate3d(${x}px,${y}px,0)`; });
          pins.forEach((el) => { el.style.transform = `translate3d(${-x}px,${-y}px,0)`; });
          raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
        };
        const onMove = (e: PointerEvent) => {
          const r = photo.getBoundingClientRect();
          tx = e.clientX - r.left; ty = e.clientY - r.top;
          if (first) { x = tx; y = ty; first = false; }
          light.classList.add('is-on');
          if (!raf) raf = requestAnimationFrame(tick);
        };
        const onLeave = () => light.classList.remove('is-on');
        photo.addEventListener('pointermove', onMove);
        photo.addEventListener('pointerleave', onLeave);
        cleanups.push(() => { photo.removeEventListener('pointermove', onMove); photo.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf); });
      }

      // 2. Interactive City Map switching
      let activeHouseSlug = HOUSES[0].slug;
      const selectHouse = (slug: string) => {
        if (slug === activeHouseSlug) return;
        const h = HOUSES.find((item) => item.slug === slug);
        if (!h) return;
        activeHouseSlug = h.slug;
        root.querySelectorAll<HTMLElement>('[data-map-select]').forEach((btn) => {
          const on = btn.dataset.mapSelect === slug;
          btn.classList.toggle('is-active', on);
          btn.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        root.querySelectorAll<HTMLElement>('[data-map-pin]').forEach((pin) => {
          pin.classList.toggle('is-active', pin.dataset.mapPin === slug);
        });

        const setText = (id: string, val: string) => {
          const el = root.querySelector<HTMLElement>(id);
          if (el) el.textContent = val;
        };
        setText('#dossier-district', `${h.district} · Est. ${h.year}`);
        setText('#dossier-name', h.name);
        setText('#dossier-summary', h.summary);
        setText('#dossier-hours', h.hours);
        setText('#dossier-db', `${h.acousticDropDb} dB quieter`);
        setText('#dossier-seats', `${h.seats} seats`);
        setText('#dossier-transit', h.transit);
        const link = root.querySelector<HTMLAnchorElement>('#dossier-link');
        if (link) link.setAttribute('href', `/house/${h.slug}`);

        const dossier = root.querySelector<HTMLElement>('#map-dossier');
        if (dossier && !prefersReduced()) {
          gsap.fromTo(
            dossier.querySelectorAll('#dossier-district, #dossier-name, #dossier-summary, .dossier-meta-grid'),
            { opacity: 0.35, y: 6 },
            { opacity: 1, y: 0, duration: 0.36, stagger: 0.03, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' }
          );
        }
      };

      root.querySelectorAll<HTMLElement>('[data-map-select]').forEach((btn) => {
        btn.addEventListener('click', () => selectHouse(btn.dataset.mapSelect || HOUSES[0].slug));
      });
      root.querySelectorAll<HTMLElement>('[data-map-pin]').forEach((pin) => {
        pin.addEventListener('click', () => selectHouse(pin.dataset.mapPin || HOUSES[0].slug));
        pin.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectHouse(pin.dataset.mapPin || HOUSES[0].slug);
          }
        });
      });
      root.querySelector<HTMLButtonElement>('#dossier-reserve')?.addEventListener('click', () => {
        const h = HOUSES.find((item) => item.slug === activeHouseSlug);
        openReserve(h ? `${h.name.replace('Seien ', '')} (${h.district})` : undefined);
      });

      // 3. Oversized Craft Index smooth crossfade hover/focus preview
      const craftRows = root.querySelectorAll<HTMLAnchorElement>('[data-craft-slug]');
      const craftSlides = root.querySelectorAll<HTMLElement>('[data-craft-slide]');
      let activeCraftSlug = CRAFTS[0].slug;
      const setCraftPreview = (slug: string) => {
        if (slug === activeCraftSlug) return;
        const c = CRAFTS.find((item) => item.slug === slug);
        if (!c) return;
        activeCraftSlug = slug;
        craftRows.forEach((row) => row.classList.toggle('is-active', row.dataset.craftSlug === slug));
        craftSlides.forEach((slide) => slide.classList.toggle('is-active', slide.dataset.craftSlide === slug));
        const link = root.querySelector<HTMLAnchorElement>('#craft-preview-link');
        const meta = root.querySelector<HTMLElement>('#craft-preview-meta');
        const spec = root.querySelector<HTMLElement>('#craft-preview-spec');
        const sum = root.querySelector<HTMLElement>('#craft-preview-summary');
        const lead = root.querySelector<HTMLElement>('#craft-preview-lead');
        if (link) link.setAttribute('href', `/craft/${c.slug}`);
        if (spec) spec.textContent = c.shortSpec;
        if (sum) sum.textContent = c.summary;
        if (lead) lead.textContent = `Lead: ${c.lead}`;
        if (meta && !prefersReduced()) {
          gsap.fromTo(
            meta,
            { opacity: 0.35, y: 6 },
            { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' }
          );
        }
      };
      craftRows.forEach((row) => {
        const slug = row.dataset.craftSlug || CRAFTS[0].slug;
        row.addEventListener('pointerenter', () => setCraftPreview(slug));
        row.addEventListener('focus', () => setCraftPreview(slug));
      });

      // 4. Filterable Menu & Pantry Index
      let activeCat = 'All';
      let activeYard = 'all';
      const menuGrid = root.querySelector<HTMLElement>('#menu-cards-grid');
      const countLbl = root.querySelector<HTMLElement>('#menu-count-label');

      const renderMenuIndex = (animate = false) => {
        if (!menuGrid) return;
        const filtered = DRINKS.filter((d) => {
          const catOk = activeCat === 'All' || d.category === activeCat;
          const yardOk = activeYard === 'all' || d.houses.includes(activeYard);
          return catOk && yardOk;
        });
        if (countLbl) {
          countLbl.textContent = `${filtered.length} ${filtered.length === 1 ? 'offering' : 'offerings'}`;
        }
        if (!filtered.length) {
          menuGrid.innerHTML = `
            <div class="gathering-card" style="grid-column:1/-1">
              <p class="t-body">No offerings match that yard and category combination. Switch back to All yards to view the complete menu.</p>
            </div>
          `;
          if (animate) ScrollTrigger.refresh();
          return;
        }
        menuGrid.innerHTML = filtered
          .map(
            (d) => `
              <button
                type="button"
                class="menu-index-card"
                data-morph-drink="${d.slug}"
                data-cursor="Expand card"
                style="text-align:left;cursor:pointer;width:100%"
              >
                ${renderPlaceholder(d.photo, { showCaption: false })}
                <div class="menu-index-card__body">
                  <div class="menu-index-card__head">
                    <h3 class="menu-index-card__title">${escapeHtml(d.name)}</h3>
                    <span class="menu-index-card__price">${escapeHtml(d.price)}</span>
                  </div>
                  <p class="menu-index-card__desc">${escapeHtml(d.shortLine)}</p>
                  <div class="menu-index-card__foot">
                    <span>${escapeHtml(d.origin)}</span>
                    <span>↳ Quick view</span>
                  </div>
                </div>
              </button>
            `
          )
          .join('');

        const cards = menuGrid.querySelectorAll<HTMLElement>('[data-morph-drink]');
        if (animate && !prefersReduced() && cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.38, stagger: 0.03, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
        if (animate) ScrollTrigger.refresh();

        cards.forEach((card) => {
          card.addEventListener('click', () => {
            const slug = card.dataset.morphDrink;
            const d = DRINKS.find((item) => item.slug === slug);
            if (!d) return;
            const yardNames = HOUSES.filter((h) => d.houses.includes(h.slug))
              .map((h) => h.name.replace('Seien ', ''))
              .join(', ');
            const firstHouse = HOUSES.find((h) => d.houses.includes(h.slug));
            openMorphDialog(card, {
              kicker: `${d.code} · ${d.category}`,
              title: d.name,
              subtitle: `${d.jpName} · ${d.origin}`,
              price: d.price,
              photo: d.photo,
              chips: d.tastingNotes,
              specs: [
                { label: 'Method', value: d.method },
                { label: 'Temperature', value: d.temp },
                { label: 'Serving', value: d.serving },
                { label: 'Served at', value: yardNames },
              ],
              paragraphs: d.story.slice(0, 1),
              primaryCta: {
                label: '↳ Open full story page',
                href: `/drink/${d.slug}`,
              },
              secondaryCta: {
                label: '↳ Reserve a seat',
                onClick: () =>
                  openReserve(
                    firstHouse ? `${firstHouse.name.replace('Seien ', '')} (${firstHouse.district})` : undefined,
                    d.name
                  ),
              },
            });
          });
        });
      };

      root.querySelectorAll<HTMLButtonElement>('[data-menu-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.menuCat || 'All';
          root.querySelectorAll<HTMLButtonElement>('[data-menu-cat]').forEach((b) =>
            b.classList.toggle('is-active', b === btn)
          );
          renderMenuIndex(true);
        });
      });

      root.querySelectorAll<HTMLButtonElement>('[data-menu-yard]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeYard = btn.dataset.menuYard || 'all';
          root.querySelectorAll<HTMLButtonElement>('[data-menu-yard]').forEach((b) =>
            b.classList.toggle('is-active', b === btn)
          );
          renderMenuIndex(true);
        });
      });
      renderMenuIndex(false);

      // 5. Material Flex Accordion smooth hover/focus/click toggle
      const matPanels = root.querySelectorAll<HTMLButtonElement>('[data-mat-panel]');
      const openMatPanel = (target: HTMLButtonElement) => {
        matPanels.forEach((p) => {
          const on = p === target;
          p.classList.toggle('is-open', on);
          p.setAttribute('aria-expanded', on ? 'true' : 'false');
        });
      };
      matPanels.forEach((panel) => {
        panel.addEventListener('pointerenter', (e) => {
          if (e.pointerType !== 'touch') openMatPanel(panel);
        });
        panel.addEventListener('focus', () => openMatPanel(panel));
        panel.addEventListener('click', () => openMatPanel(panel));
      });

      // 6. Journal Horizontal Carousel arrows
      const track = root.querySelector<HTMLElement>('#journal-track');
      root.querySelector<HTMLButtonElement>('#journal-prev')?.addEventListener('click', () => {
        track?.scrollBy({ left: -380, behavior: 'smooth' });
      });
      root.querySelector<HTMLButtonElement>('#journal-next')?.addEventListener('click', () => {
        track?.scrollBy({ left: 380, behavior: 'smooth' });
      });

      // 7. Gathering cards morph into gathering dossier + reserve buttons
      root.querySelectorAll<HTMLElement>('.gathering-card').forEach((card, idx) => {
        const g = GATHERINGS[idx];
        if (!g) return;
        const house = HOUSES.find((h) => h.slug === g.yardSlug);
        card.style.cursor = 'pointer';
        card.setAttribute('data-cursor', 'Expand event');
        card.addEventListener('click', (e) => {
          if ((e.target as HTMLElement | null)?.closest('[data-reserve-gathering]')) return;
          openMorphDialog(card, {
            kicker: `${g.date} · ${g.time}`,
            title: g.title,
            subtitle: `${g.yard} · ${house?.address || 'Kurotani Bay'}`,
            price: g.fee,
            photo: house?.heroPhoto,
            specs: [
              { label: 'Courtyard', value: g.yard },
              { label: 'Seats remaining', value: `${g.seatsLeft} seats open` },
              { label: 'Transit', value: house?.transit || 'Kurotani Bay' },
              { label: 'Admission', value: g.fee },
            ],
            paragraphs: [
              g.summary,
              'Doors open fifteen minutes before the session begins. Quiet courtyard attire is welcome; all tasting vessels and seasonal notes are provided.',
            ],
            primaryCta: {
              label: '↳ Reserve a seat',
              onClick: () => openReserve(g.yard, g.title),
            },
            secondaryCta: {
              label: `↳ Visit ${g.yard.replace('Seien ', '')}`,
              onClick: () => {
                const a = document.createElement('a');
                a.href = `/house/${g.yardSlug}`;
                a.setAttribute('data-link', '');
                document.body.appendChild(a);
                a.click();
                a.remove();
              },
            },
          });
        });
      });

      root.querySelectorAll<HTMLButtonElement>('[data-reserve-gathering]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openReserve(btn.dataset.reserveGathering, btn.dataset.reserveTitle);
        });
      });

      // 8. Enquiry form validation
      const enqForm = root.querySelector<HTMLFormElement>('#enquiry-form');
      if (enqForm) {
        enqForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const first = root.querySelector<HTMLInputElement>('#enq-first');
          const last = root.querySelector<HTMLInputElement>('#enq-last');
          const email = root.querySelector<HTMLInputElement>('#enq-email');
          const msg = root.querySelector<HTMLTextAreaElement>('#enq-message');
          const feedback = root.querySelector<HTMLElement>('#enquiry-feedback');

          let valid = true;
          const check = (input: HTMLInputElement | HTMLTextAreaElement | null, errId: string, errText: string, cond: boolean) => {
            const errEl = root.querySelector<HTMLElement>(errId);
            if (!input || !errEl) return;
            if (!cond) {
              valid = false;
              input.setAttribute('aria-invalid', 'true');
              errEl.textContent = errText;
              input.classList.remove('shake-error');
              void input.offsetWidth;
              input.classList.add('shake-error');
            } else {
              input.removeAttribute('aria-invalid');
              errEl.textContent = '';
            }
          };

          check(first, '#err-enq-first', 'Enter your first name so we know how to address you.', Boolean(first?.value.trim()));
          check(last, '#err-enq-last', 'Enter your last name.', Boolean(last?.value.trim()));
          check(
            email,
            '#err-enq-email',
            'Enter a valid email address so our yard host can reply.',
            Boolean(email?.value.includes('@') && email.value.includes('.'))
          );
          check(msg, '#err-enq-message', 'Add a short note about dates, yard, or question.', Boolean(msg?.value.trim()));

          if (!valid || !feedback) return;
          feedback.textContent = `Note recorded for ${first?.value.trim()}. This preview build is not connected to a mail server yet; for live correspondence reach ${BRAND.email}.`;
          feedback.classList.add('is-visible');
          enqForm.reset();
        });
      }

      return () => cleanups.forEach((fn) => fn());
    },
  };
}
