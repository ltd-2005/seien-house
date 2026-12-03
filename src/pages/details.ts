import gsap from 'gsap';
import {
  ALL_PHOTO_PLATES,
  ARTISANS,
  BRAND,
  CRAFTS,
  DRINKS,
  HOUSES,
  JOURNAL,
  OPEN_ROLES,
  PREP_PHOTOS,
  escapeHtml,
  renderPlaceholder,
} from '../data';
import { openMorphDialog } from '../morphDialog';
import { bindPointerInteractions, prefersReduced } from '../motion';
import type { PageModule } from '../router';

export function housePage(
  slug: string,
  openReserve: (yard?: string) => void
): PageModule {
  const idx = Math.max(
    0,
    HOUSES.findIndex((h) => h.slug === slug)
  );
  const house = HOUSES[idx] || HOUSES[0];
  const nextHouse = HOUSES[(idx + 1) % HOUSES.length];
  const yardDrinks = DRINKS.filter((d) => house.featuredDrinks.includes(d.slug));

  return {
    title: `${house.name} | SEIEN Kurotani Bay`,
    description: house.tagline,
    label: house.name,
    kicker: house.district,
    render: () => `
      <section class="detail-hero">
        <div class="wrap">
          <div class="crumb-bar">
            <a href="/#yards" data-link class="text-arrow-btn">← Back to all yards</a>
            <span class="mono-label">${escapeHtml(house.role)} · ${house.areaSqm} sqm</span>
          </div>

          <div class="detail-hero-grid">
            <div>
              <span class="eyebrow">${escapeHtml(house.district)} · Est. ${house.year}</span>
              <h1 class="t-hero" data-reveal="mask" data-immediate>
                <span class="mask-line"><span>${escapeHtml(house.name)}</span></span>
              </h1>
            </div>
            <div style="display:flex;flex-direction:column;gap:16px" data-reveal="up" data-immediate>
              <p class="t-lead">${escapeHtml(house.tagline)}</p>
              <div style="display:flex;gap:12px;flex-wrap:wrap">
                <button type="button" class="cta-pill" id="house-reserve-btn" data-magnetic>
                  <span class="cta-pill__bg"></span>
                  <span class="cta-pill__text">↳ Reserve a seat</span>
                </button>
                <span class="tool-pill" style="pointer-events:none">${escapeHtml(house.hours)}</span>
              </div>
            </div>
          </div>

          <div style="margin-top:clamp(28px,4vw,48px)" data-reveal="clip-up">
            <div class="yard-link-wrap">
              ${renderPlaceholder(house.heroPhoto, { showCaption: true })}
            </div>
          </div>
        </div>
      </section>

      <!-- Anchored Populous-style Showcase Chapter Navigation -->
      <nav class="chapter-nav" aria-label="Courtyard sections">
        <div class="wrap chapter-nav__inner">
          <div class="chapter-links">
            <a href="#ch-context">Context</a>
            <a href="#ch-architecture">Architecture</a>
            <a href="#ch-bar">On the bar</a>
            <a href="#ch-figures">Facts and figures</a>
            <a href="#ch-practical">Practical info</a>
          </div>
          <span class="mono-label">${escapeHtml(house.address)}</span>
        </div>
      </nav>

      <section class="band" id="ch-context">
        <div class="wrap narrative-split">
          <div>
            <h2 class="t-h2">Context and threshold</h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:18px" data-reveal="up">
            ${house.context.map((p) => `<p class="t-body">${escapeHtml(p)}</p>`).join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface" id="ch-architecture">
        <div class="wrap">
          <div class="narrative-split" style="margin-bottom:40px">
            <div>
              <h2 class="t-h2">Spatial architecture</h2>
            </div>
            <div style="display:flex;flex-direction:column;gap:18px" data-reveal="up">
              ${house.architecture.map((p) => `<p class="t-body">${escapeHtml(p)}</p>`).join('')}
            </div>
          </div>

          <div class="plate-grid-2">
            ${house.gallery
              .slice(1, 3)
              .map(
                (slot) => `
                  <div class="yard-link-wrap">
                    ${renderPlaceholder(slot, { showCaption: true })}
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered" id="ch-bar">
        <div class="wrap">
          <div class="narrative-split" style="margin-bottom:40px">
            <div>
              <h2 class="t-h2">On the bar at ${escapeHtml(house.name.replace('Seien ', ''))}</h2>
            </div>
            <div style="display:flex;flex-direction:column;gap:18px">
              ${house.onBar.map((p) => `<p class="t-body">${escapeHtml(p)}</p>`).join('')}
            </div>
          </div>

          <div class="menu-cards-grid" data-stagger-group>
            ${yardDrinks
              .map(
                (d) => `
                  <a href="/drink/${d.slug}" data-link class="menu-index-card" data-stagger-item data-cursor="Read pour">
                    ${renderPlaceholder(d.photo, { showCaption: false })}
                    <div class="menu-index-card__body">
                      <div class="menu-index-card__head">
                        <h3 class="menu-index-card__title">${escapeHtml(d.name)}</h3>
                        <span class="menu-index-card__price">${escapeHtml(d.price)}</span>
                      </div>
                      <p class="menu-index-card__desc">${escapeHtml(d.shortLine)}</p>
                      <div class="menu-index-card__foot">
                        <span>${escapeHtml(d.temp)}</span>
                        <span>↳ Open story</span>
                      </div>
                    </div>
                  </a>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface" id="ch-figures">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Architectural dossier</span>
            <h2 class="t-h2">Facts and figures</h2>
            <p class="t-body">
              Measured specifications for ${escapeHtml(house.name)} across floor area, acoustics, seating, and primary equipment.
            </p>
            <div class="narrative-plate card-tilt">
              ${renderPlaceholder(house.gallery[3] || house.heroPhoto, { showCaption: true })}
            </div>
          </div>
          <div class="facts-cards-grid" data-stagger-group>
            ${house.facts
              .map(
                (f, fIdx) => `
                  <div class="fact-tile" data-stagger-item>
                    <div class="fact-tile__head">
                      <span class="mono-label">${escapeHtml(f.label)}</span>
                      <span class="fact-tile__num">0${fIdx + 1}</span>
                    </div>
                    <div class="fact-tile__val">${escapeHtml(f.value)}</div>
                    <p class="t-body" style="font-size:0.88rem">${escapeHtml(f.note)}</p>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered" id="ch-practical">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Arriving on foot</span>
            <h2 class="t-h2">Practical info</h2>
            <p class="t-body">
              Walk-ins are always welcome at our stone counters. Reserve ahead for tatami tea flights or evening vinyl booths.
            </p>
          </div>
          <div class="facts-cards-grid" data-stagger-group>
            <div class="fact-tile" data-stagger-item>
              <div class="fact-tile__head">
                <span class="mono-label">Address & transit</span>
                <span class="fact-tile__num">01</span>
              </div>
              <h3 class="fact-tile__title">${escapeHtml(house.address)}</h3>
              <p class="t-body" style="font-size:0.88rem">${escapeHtml(house.transit)}</p>
            </div>
            <div class="fact-tile" data-stagger-item>
              <div class="fact-tile__head">
                <span class="mono-label">Hours & telephone</span>
                <span class="fact-tile__num">02</span>
              </div>
              <h3 class="fact-tile__title">${escapeHtml(house.hours)}</h3>
              <p class="t-body" style="font-size:0.88rem">${escapeHtml(house.phone)}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="next-object-band">
        <div class="wrap">
          <a href="/house/${nextHouse.slug}" data-link class="next-object-link" data-cursor="Next yard">
            <div>
              <span class="mono-label">Next courtyard in Kurotani Bay</span>
              <div class="t-h1" style="margin-top:8px">${escapeHtml(nextHouse.name)}</div>
            </div>
            <span class="cta-pill">
              <span class="cta-pill__bg"></span>
              <span class="cta-pill__text">↳ Continue</span>
            </span>
          </a>
        </div>
      </section>
    `,
    mount: (root) => {
      root.querySelector('#house-reserve-btn')?.addEventListener('click', () => {
        openReserve(`${house.name.replace('Seien ', '')} (${house.district})`);
      });
    },
  };
}

export function drinkPage(slug: string, openReserve: (yard?: string, exp?: string) => void): PageModule {
  const idx = Math.max(
    0,
    DRINKS.findIndex((d) => d.slug === slug)
  );
  const drink = DRINKS[idx] || DRINKS[0];
  const nextDrink = DRINKS[(idx + 1) % DRINKS.length];
  const paired = drink.pairingSlug ? DRINKS.find((d) => d.slug === drink.pairingSlug) : undefined;
  const availableHouses = HOUSES.filter((h) => drink.houses.includes(h.slug));
  const prepPhotoMap: Record<string, string> = {
    Coffee: 'P-COFFEE-01',
    'Ceremonial Tea': 'P-TEA-01',
    Wagashi: 'P-WAGASHI-01',
    'Dusk Salon': 'P-DUSK-01',
  };
  const prepCompanion =
    PREP_PHOTOS[prepPhotoMap[drink.category]] ||
    CRAFTS.find((c) => c.slug === 'kiln-ceramics')?.photo ||
    availableHouses[0]?.gallery[1] ||
    drink.photo;

  return {
    title: `${drink.name} | SEIEN Menu Story`,
    description: drink.shortLine,
    label: drink.name,
    kicker: drink.category,
    render: () => `
      <section class="detail-hero">
        <div class="wrap">
          <div class="crumb-bar">
            <a href="/#menu-index" data-link class="text-arrow-btn">← Back to menu index</a>
            <span class="mono-label">${escapeHtml(drink.code)} · ${escapeHtml(drink.category)}</span>
          </div>

          <div class="detail-hero-grid" style="align-items:start">
            <div style="display:flex;flex-direction:column;gap:20px">
              <div>
                <span class="eyebrow">${escapeHtml(drink.origin)}</span>
                <h1 class="t-h1" data-reveal="mask" data-immediate>
                  <span class="mask-line"><span>${escapeHtml(drink.name)}</span></span>
                </h1>
                <p class="mono-label" style="margin-top:10px" lang="ja">${escapeHtml(drink.jpName)} · ${escapeHtml(drink.price)}</p>
              </div>
              <p class="t-lead" data-reveal="up" data-immediate>${escapeHtml(drink.shortLine)}</p>

              <div class="tasting-pills">
                ${drink.tastingNotes.map((n) => `<span class="tasting-chip">${escapeHtml(n)}</span>`).join('')}
              </div>

              <div class="facts-cards-grid">
                <div class="fact-tile">
                  <span class="mono-label">Method</span>
                  <strong class="fact-tile__title">${escapeHtml(drink.method)}</strong>
                </div>
                <div class="fact-tile">
                  <span class="mono-label">Temperature</span>
                  <strong class="fact-tile__title">${escapeHtml(drink.temp)}</strong>
                </div>
                <div class="fact-tile" style="grid-column:1/-1">
                  <span class="mono-label">Vessel and serving</span>
                  <strong class="fact-tile__title">${escapeHtml(drink.serving)}</strong>
                </div>
              </div>

              <div style="display:flex;gap:12px;flex-wrap:wrap">
                <button type="button" class="cta-pill" id="drink-reserve-btn" data-magnetic>
                  <span class="cta-pill__bg"></span>
                  <span class="cta-pill__text">↳ Reserve a seat for this pour</span>
                </button>
              </div>
            </div>

            <div data-reveal="clip-up">
              ${renderPlaceholder(drink.photo, { showCaption: true })}
            </div>
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Origin & harvest</span>
            <h2 class="t-h2">Harvest and craft story</h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:18px">
            ${drink.story.map((p) => `<p class="t-body">${escapeHtml(p)}</p>`).join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Step-by-step ritual · ${escapeHtml(drink.temp)}</span>
            <h2 class="t-h2">How we prepare it</h2>
            <p class="t-body">${escapeHtml(drink.method)} — served in ${escapeHtml(drink.serving.toLowerCase())}.</p>
            <div class="narrative-plate card-tilt">
              ${renderPlaceholder(prepCompanion, { showCaption: true })}
            </div>
          </div>
          <div class="facts-cards-grid${drink.preparation.length === 3 ? ' facts-cards-grid--bento-3' : ''}" data-stagger-group>
            ${drink.preparation
              .map(
                (step, sIdx) => `
                  <div class="fact-tile" data-stagger-item>
                    <div class="fact-tile__head">
                      <span class="mono-label">Stage 0${sIdx + 1}</span>
                      <span class="fact-tile__num">0${sIdx + 1}</span>
                    </div>
                    <h3 class="fact-tile__title">${escapeHtml(step.step)}</h3>
                    <p class="t-body" style="font-size:0.92rem">${escapeHtml(step.detail)}</p>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Across Kurotani Bay</span>
            <h2 class="t-h2">Where to drink it</h2>
            <p class="t-body">
              Prepared to order at ${availableHouses.map((h) => h.name.replace('Seien ', '')).join(' and ')}.
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:18px">
            <div class="facts-cards-grid${availableHouses.length === 1 ? ' facts-cards-grid--1' : ''}" data-stagger-group>
              ${availableHouses
                .map(
                  (h) => `
                    <a href="/house/${h.slug}" data-link class="yard-mini-card" data-stagger-item data-cursor="Explore yard">
                      ${renderPlaceholder(h.heroPhoto, { showCaption: false })}
                      <div class="yard-mini-card__body">
                        <span class="mono-label">${escapeHtml(h.district)}</span>
                        <strong class="fact-tile__title">${escapeHtml(h.name)}</strong>
                        <span class="t-body" style="font-size:0.84rem">${escapeHtml(h.hours)}</span>
                        <span class="yard-mini-card__cta">↳ Enter courtyard</span>
                      </div>
                    </a>
                  `
                )
                .join('')}
            </div>
            ${
              paired
                ? `
                  <div style="margin-top:8px">
                    <span class="mono-label" style="display:block;margin-bottom:10px">Suggested counter pairing</span>
                    <a href="/drink/${paired.slug}" data-link class="menu-index-card" data-cursor="Read pairing">
                      ${renderPlaceholder(paired.photo, { showCaption: false })}
                      <div class="menu-index-card__body">
                        <div class="menu-index-card__head">
                          <h3 class="menu-index-card__title">${escapeHtml(paired.name)}</h3>
                          <span class="menu-index-card__price">${escapeHtml(paired.price)}</span>
                        </div>
                        <p class="menu-index-card__desc">${escapeHtml(paired.shortLine)}</p>
                      </div>
                    </a>
                  </div>
                `
                : ''
            }
          </div>
        </div>
      </section>

      <section class="next-object-band">
        <div class="wrap">
          <a href="/drink/${nextDrink.slug}" data-link class="next-object-link" data-cursor="Next pour">
            <div>
              <span class="mono-label">Next menu story</span>
              <div class="t-h1" style="margin-top:8px">${escapeHtml(nextDrink.name)}</div>
            </div>
            <span class="cta-pill">
              <span class="cta-pill__bg"></span>
              <span class="cta-pill__text">↳ Read next</span>
            </span>
          </a>
        </div>
      </section>
    `,
    mount: (root) => {
      root.querySelector('#drink-reserve-btn')?.addEventListener('click', () => {
        const firstYard = availableHouses[0];
        openReserve(
          firstYard ? `${firstYard.name.replace('Seien ', '')} (${firstYard.district})` : undefined,
          drink.name
        );
      });
    },
  };
}

export function craftPage(slug: string): PageModule {
  const idx = Math.max(
    0,
    CRAFTS.findIndex((c) => c.slug === slug)
  );
  const craft = CRAFTS[idx] || CRAFTS[0];
  const nextCraft = CRAFTS[(idx + 1) % CRAFTS.length];
  const yards = HOUSES.filter((h) => craft.relatedHouses.includes(h.slug));
  const craftPrepMap: Record<string, string> = {
    'flannel-drip': 'P-COFFEE-01',
    'water-and-roast': 'P-COFFEE-01',
    'stone-milled-koicha': 'P-TEA-01',
    'single-cultivar-gyokuro': 'P-TEA-01',
    'seasonal-wagashi': 'P-WAGASHI-01',
    'courtyard-acoustics': 'P-DUSK-01',
  };
  const principleCompanion = PREP_PHOTOS[craftPrepMap[craft.slug]] || yards[0]?.gallery[1] || craft.photo;

  return {
    title: `${craft.name} | SEIEN Craft`,
    description: craft.summary,
    label: craft.name,
    kicker: 'Craft Dossier',
    render: () => `
      <section class="detail-hero">
        <div class="wrap">
          <div class="crumb-bar">
            <a href="/#craft" data-link class="text-arrow-btn">← Back to disciplines</a>
            <span class="mono-label">Lead: ${escapeHtml(craft.lead)}</span>
          </div>
          <div class="detail-hero-grid">
            <div>
              <span class="eyebrow">${escapeHtml(craft.temperature)}</span>
              <h1 class="t-h1" data-reveal="mask" data-immediate>
                <span class="mask-line"><span>${escapeHtml(craft.name)}</span></span>
              </h1>
              <p class="mono-label" style="margin-top:10px" lang="ja">${escapeHtml(craft.jpName)}</p>
            </div>
            <div>
              <p class="t-lead">${escapeHtml(craft.summary)}</p>
              <p class="mono-label" style="margin-top:14px">${escapeHtml(craft.vessels)}</p>
            </div>
          </div>
          <div style="margin-top:34px" data-reveal="clip-up">
            ${renderPlaceholder(craft.photo, { showCaption: true })}
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Discipline field notes</span>
            <h2 class="t-h2">Notes from the yard</h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:18px">
            ${craft.story.map((p) => `<p class="t-body">${escapeHtml(p)}</p>`).join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Workshop standards · ${escapeHtml(craft.lead)}</span>
            <h2 class="t-h2">Working principles</h2>
            <p class="t-body">${escapeHtml(craft.vessels)}.</p>
            <div class="narrative-plate card-tilt">
              ${renderPlaceholder(principleCompanion, { showCaption: true })}
            </div>
          </div>
          <div class="facts-cards-grid${craft.principles.length === 3 ? ' facts-cards-grid--bento-3' : ''}" data-stagger-group>
            ${craft.principles
              .map(
                (p, pIdx) => `
                  <div class="fact-tile" data-stagger-item>
                    <div class="fact-tile__head">
                      <span class="mono-label">Principle 0${pIdx + 1}</span>
                      <span class="fact-tile__num">0${pIdx + 1}</span>
                    </div>
                    <h3 class="fact-tile__title">${escapeHtml(p.title)}</h3>
                    <p class="t-body" style="font-size:0.92rem">${escapeHtml(p.detail)}</p>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Courtyard locations</span>
            <h2 class="t-h2">Practiced at</h2>
            <p class="t-body">Visit the houses where this discipline is calibrated daily.</p>
          </div>
          <div class="facts-cards-grid${yards.length === 1 ? ' facts-cards-grid--1' : ''}" data-stagger-group>
            ${yards
              .map(
                (h) => `
                  <a href="/house/${h.slug}" data-link class="yard-mini-card" data-stagger-item data-cursor="Explore yard">
                    ${renderPlaceholder(h.heroPhoto, { showCaption: false })}
                    <div class="yard-mini-card__body">
                      <span class="mono-label">${escapeHtml(h.district)}</span>
                      <strong class="fact-tile__title">${escapeHtml(h.name)}</strong>
                      <span class="t-body" style="font-size:0.84rem">${escapeHtml(h.role)}</span>
                      <span class="yard-mini-card__cta">↳ Explore yard</span>
                    </div>
                  </a>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="next-object-band">
        <div class="wrap">
          <a href="/craft/${nextCraft.slug}" data-link class="next-object-link" data-cursor="Next craft">
            <div>
              <span class="mono-label">Next discipline</span>
              <div class="t-h1" style="margin-top:8px">${escapeHtml(nextCraft.name)}</div>
            </div>
            <span class="cta-pill">
              <span class="cta-pill__bg"></span>
              <span class="cta-pill__text">↳ Continue</span>
            </span>
          </a>
        </div>
      </section>
    `,
    mount: () => {},
  };
}

export function journalPage(slug: string): PageModule {
  const idx = Math.max(
    0,
    JOURNAL.findIndex((j) => j.slug === slug)
  );
  const post = JOURNAL[idx] || JOURNAL[0];
  const nextPost = JOURNAL[(idx + 1) % JOURNAL.length];

  return {
    title: `${post.title} | SEIEN Journal`,
    description: post.excerpt,
    label: post.tag,
    kicker: post.date,
    render: () => `
      <article class="detail-hero">
        <div class="wrap">
          <div class="crumb-bar">
            <a href="/#journal" data-link class="text-arrow-btn">← Back to journal</a>
            <span class="mono-label">${escapeHtml(post.tag)} · ${escapeHtml(post.date)} · ${escapeHtml(post.readTime)}</span>
          </div>
          <div class="sec-stack" style="max-width:920px">
            <h1 class="t-h1" data-reveal="mask" data-immediate>
              <span class="mask-line"><span>${escapeHtml(post.title)}</span></span>
            </h1>
            <p class="t-lead">${escapeHtml(post.excerpt)}</p>
            <span class="mono-label">By ${escapeHtml(post.author)}, ${escapeHtml(post.authorRole)}</span>
          </div>
          <div data-reveal="clip-up">
            ${renderPlaceholder(post.photo, { showCaption: true })}
          </div>
        </div>
      </article>

      <section class="band band--bordered band--surface">
        <div class="wrap" style="max-width:780px;display:flex;flex-direction:column;gap:20px">
          ${post.body.map((p) => `<p class="t-body" style="font-size:1.06rem">${escapeHtml(p)}</p>`).join('')}
          ${
            post.quote
              ? `
                <blockquote class="quote-pull">
                  <p>“${escapeHtml(post.quote.text)}”</p>
                  <footer>${escapeHtml(post.quote.by)} - ${escapeHtml(post.quote.role)}</footer>
                </blockquote>
              `
              : ''
          }
        </div>
      </section>

      <section class="next-object-band">
        <div class="wrap">
          <a href="/journal/${nextPost.slug}" data-link class="next-object-link" data-cursor="Next story">
            <div>
              <span class="mono-label">Next journal entry</span>
              <div class="t-h2" style="margin-top:8px">${escapeHtml(nextPost.title)}</div>
            </div>
            <span class="cta-pill">
              <span class="cta-pill__bg"></span>
              <span class="cta-pill__text">↳ Read story</span>
            </span>
          </a>
        </div>
      </section>
    `,
    mount: () => {},
  };
}

export function catalogPage(): PageModule {
  return {
    title: 'Photo Index and Catalog | SEIEN Kurotani Bay',
    description: 'Browse all SEIEN courtyard spaces, drinks, vessels, and seasonal studies in visual masonry or architectural list view.',
    label: 'Photo Index',
    kicker: 'Complete Archive',
    render: () => `
      <section class="detail-hero">
        <div class="wrap">
          <div class="crumb-bar">
            <a href="/" data-link class="text-arrow-btn">← Return home</a>
            <span class="mono-label">${ALL_PHOTO_PLATES.length} plates indexed</span>
          </div>
          <div class="sec-bar">
            <div class="sec-stack" style="margin-bottom:0">
              <h1 class="t-h1" data-reveal="mask" data-immediate>
                <span class="mask-line"><span>Spaces, pours, and vessels</span></span>
              </h1>
              <p class="t-lead">Switch between staggered visual plates and structured index rows. Every plate links directly to its full story.</p>
            </div>
            <div class="chip-strip" role="group" aria-label="Switch catalog view mode">
              <button type="button" class="tool-pill is-active" data-cat-view="grid">Visual Grid</button>
              <button type="button" class="tool-pill" data-cat-view="list">Index List</button>
            </div>
          </div>

          <div class="index-toolbar">
            <div class="chip-strip" role="group" aria-label="Filter plates by subject">
              ${[
                { id: 'all', label: 'All plates' },
                { id: 'yard', label: 'Courtyards' },
                { id: 'drink', label: 'Drinks and wagashi' },
                { id: 'craft', label: 'Craft and kilns' },
                { id: 'journal', label: 'Journal' },
              ]
                .map(
                  (f, i) => `
                    <button type="button" class="tool-pill${i === 0 ? ' is-active' : ''}" data-cat-filter="${f.id}">
                      ${f.label}
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div id="catalog-mount"></div>
        </div>
      </section>
    `,
    mount: (root) => {
      let view: 'grid' | 'list' = 'grid';
      let filter = 'all';
      let pointerCleanup: (() => void) | null = null;
      const mountEl = root.querySelector<HTMLElement>('#catalog-mount');

      const draw = (animate = false) => {
        if (!mountEl) return;
        pointerCleanup?.();
        const items = ALL_PHOTO_PLATES.filter((p) => filter === 'all' || p.category === filter);
        if (view === 'grid') {
          mountEl.innerHTML = `
            <div class="catalog-masonry">
              ${items
                .map((slot) => {
                  const href = slot.route || '/house/kawabata';
                  return `
                    <a href="${href}" data-link class="catalog-card card-tilt" data-cursor="Inspect">
                      ${renderPlaceholder(slot, { showCaption: true })}
                      <span class="mono-label">${escapeHtml(slot.category)} · ${escapeHtml(slot.ratio)}</span>
                    </a>
                  `;
                })
                .join('')}
            </div>
          `;
        } else {
          mountEl.innerHTML = `
            <div class="catalog-list-view">
              ${items
                .map((slot) => {
                  const href = slot.route || '/house/kawabata';
                  return `
                    <a href="${href}" data-link class="catalog-list-row" data-cursor="Inspect">
                      <span class="mono-label">${escapeHtml(slot.code)}</span>
                      <strong>${escapeHtml(slot.caption)}</strong>
                      <span class="mono-label">${escapeHtml(slot.category)}</span>
                      <span class="mono-label">↳ Open</span>
                    </a>
                  `;
                })
                .join('')}
            </div>
          `;
        }

        pointerCleanup = bindPointerInteractions(mountEl);
        if (animate && !prefersReduced()) {
          const cards = mountEl.querySelectorAll<HTMLElement>('.catalog-card, .catalog-list-row');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.38, stagger: 0.025, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
      };

      root.querySelectorAll<HTMLButtonElement>('[data-cat-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          view = (btn.dataset.catView as 'grid' | 'list') || 'grid';
          root.querySelectorAll<HTMLButtonElement>('[data-cat-view]').forEach((b) =>
            b.classList.toggle('is-active', b === btn)
          );
          draw(true);
        });
      });

      root.querySelectorAll<HTMLButtonElement>('[data-cat-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          filter = btn.dataset.catFilter || 'all';
          root.querySelectorAll<HTMLButtonElement>('[data-cat-filter]').forEach((b) =>
            b.classList.toggle('is-active', b === btn)
          );
          draw(true);
        });
      });
      draw(false);
      return () => pointerCleanup?.();
    },
  };
}

export function aboutPage(): PageModule {
  return {
    title: 'Story, Artisans and Careers | SEIEN Kurotani Bay',
    description: 'The founders, craftspeople, water stewardship, and open roles behind SEIEN across Kurotani Bay.',
    label: 'Our Story',
    kicker: 'Founders and Craft',
    render: () => `
      <section class="detail-hero">
        <div class="wrap">
          <div class="crumb-bar">
            <a href="/" data-link class="text-arrow-btn">← Return home</a>
            <span class="mono-label">Founded ${BRAND.founded} · ${BRAND.city}</span>
          </div>
          <div class="detail-hero-grid">
            <div>
              <h1 class="t-hero" data-reveal="mask" data-immediate>
                <span class="mask-line"><span>Architecture in</span></span>
                <span class="mask-line"><span>service of a <em>pause</em></span></span>
              </h1>
            </div>
            <div style="display:flex;flex-direction:column;gap:16px">
              <p class="t-lead">
                SEIEN began in 2019 when architect Kenji Morimoto and tea agronomist Sora Takahashi converted a waterfront lumber warehouse into a quiet rain courtyard.
              </p>
              <p class="t-body">
                Our goal was never to multiply identical storefronts. Each of our three Kurotani Bay houses answers the exact micro-climate, light angle, and urban rhythm of its block.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface" id="artisans">
        <div class="wrap">
          <div class="sec-stack">
            <h2 class="t-h1">The people holding the yards</h2>
            <p class="t-lead">Six full-time craft leads and partner makers guiding timber, tea, coffee, pastry, clay, and sound.</p>
          </div>
          <div class="artisans-grid" data-stagger-group>
            ${ARTISANS.map(
              (a) => `
                <article class="artisan-card" data-stagger-item>
                  ${renderPlaceholder(a.photo, { showCaption: false })}
                  <span class="mono-label">${escapeHtml(a.yard)}</span>
                  <h3 class="t-h3">${escapeHtml(a.name)}</h3>
                  <span class="mono-label" style="color:var(--accent)">${escapeHtml(a.role)}</span>
                  <p class="t-body" style="font-size:0.9rem">${escapeHtml(a.bio)}</p>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>

      <section class="band band--bordered" id="stewardship">
        <div class="wrap narrative-split">
          <div class="narrative-lead-col">
            <span class="eyebrow">Environmental stewardship</span>
            <h2 class="t-h1">Water, soil, and zero single-use cups</h2>
            <p class="t-lead">
              Quiet spaces carry a quiet duty to the growers, rivers, and kilns that feed them.
            </p>
            <div class="narrative-plate card-tilt">
              ${renderPlaceholder(JOURNAL[2].photo, { showCaption: true })}
            </div>
          </div>
          <div class="facts-cards-grid" data-stagger-group>
            <div class="fact-tile" data-stagger-item>
              <div class="fact-tile__head">
                <span class="mono-label">Ceramic borrow ring</span>
                <span class="fact-tile__num">01</span>
              </div>
              <div class="fact-tile__val">0 paper cups</div>
              <p class="t-body" style="font-size:0.88rem">Returnable stoneware tumblers drop off at any of our three Kurotani Bay yards.</p>
            </div>
            <div class="fact-tile" data-stagger-item>
              <div class="fact-tile__head">
                <span class="mono-label">Direct farm lots</span>
                <span class="fact-tile__num">02</span>
              </div>
              <div class="fact-tile__val">100% traced</div>
              <p class="t-body" style="font-size:0.88rem">Multi-year harvest contracts with four Japanese tea estates and six highland coffee growers.</p>
            </div>
            <div class="fact-tile" data-stagger-item>
              <div class="fact-tile__head">
                <span class="mono-label">Chaff and spent leaf</span>
                <span class="fact-tile__num">03</span>
              </div>
              <div class="fact-tile__val">400 kg / yr</div>
              <p class="t-body" style="font-size:0.88rem">Roastery chaff becomes Mashiko glaze; tea leaf composts our Kirigaoka moss beds.</p>
            </div>
            <div class="fact-tile" data-stagger-item>
              <div class="fact-tile__head">
                <span class="mono-label">Kintsugi repair</span>
                <span class="fact-tile__num">04</span>
              </div>
              <div class="fact-tile__val">Every vessel</div>
              <p class="t-body" style="font-size:0.88rem">Chipped courtyard cups are mended with natural urushi lacquer rather than discarded.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="band band--bordered band--surface" id="careers">
        <div class="wrap">
          <div class="sec-stack">
            <h2 class="t-h1">We cannot hold these yards without you</h2>
            <p class="t-lead">Four open roles across Kawabata, Kirigaoka, and Tetsudo. Paid four-week craft onboarding included for every hire.</p>
          </div>
          <div class="gatherings-grid" data-stagger-group>
            ${OPEN_ROLES.map(
              (r) => `
                <article class="gathering-card" data-stagger-item>
                  <div class="gathering-card__top">
                    <span class="mono-label">${escapeHtml(r.yard)}</span>
                    <span class="mono-label">${escapeHtml(r.type)}</span>
                  </div>
                  <h3 class="t-h3">${escapeHtml(r.title)}</h3>
                  <p class="t-body" style="font-size:0.9rem">${escapeHtml(r.summary)}</p>
                  <div class="gathering-card__foot">
                    <span class="mono-label">Kurotani Bay</span>
                    <a href="/#enquiry" data-link class="text-arrow-btn">↳ Start an enquiry</a>
                  </div>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>
    `,
    mount: (root) => {
      root.querySelectorAll<HTMLElement>('.artisan-card').forEach((card, i) => {
        const artisan = ARTISANS[i];
        if (!artisan) return;
        card.style.cursor = 'pointer';
        card.setAttribute('data-cursor', 'Meet artisan');
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        const launch = () => {
          openMorphDialog(card, {
            kicker: artisan.yard,
            title: artisan.name,
            subtitle: artisan.role,
            photo: artisan.photo,
            specs: [
              { label: 'Primary yard', value: artisan.yard },
              { label: 'Discipline', value: artisan.role },
            ],
            paragraphs: [
              artisan.bio,
              'Visitors can meet our leads during weekly open cuppings, stone-mill sessions, and evening vinyl listening programs across Kurotani Bay.',
            ],
            primaryCta: {
              label: '↳ View gatherings calendar',
              href: '/#gatherings',
            },
          });
        };
        card.addEventListener('click', launch);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            launch();
          }
        });
      });
    },
  };
}
