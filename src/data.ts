import { PHOTO_WIDTHS } from './photoManifest';

export interface PhotoSlot {
  code: string;
  label: string;
  caption: string;
  ratio: string;
  tints: [string, string];
  category: 'yard' | 'drink' | 'craft' | 'journal' | 'material';
  route?: string;
}

export interface House {
  slug: string;
  name: string;
  jpName: string;
  district: string;
  year: string;
  role: string;
  address: string;
  transit: string;
  hours: string;
  openHour: number;
  closeHour: number;
  phone: string;
  seats: number;
  areaSqm: number;
  acousticDropDb: number;
  tagline: string;
  summary: string;
  mapPos: { x: number; y: number };
  walkLinks: { to: string; minutes: number }[];
  heroPhoto: PhotoSlot;
  gallery: PhotoSlot[];
  context: string[];
  architecture: string[];
  onBar: string[];
  facts: { label: string; value: string; note: string }[];
  featuredDrinks: string[];
}

export interface DrinkItem {
  slug: string;
  code: string;
  name: string;
  jpName: string;
  category: 'Coffee' | 'Ceremonial Tea' | 'Wagashi' | 'Dusk Salon' | 'Pantry';
  price: string;
  houses: string[];
  origin: string;
  method: string;
  temp: string;
  serving: string;
  tastingNotes: string[];
  shortLine: string;
  story: string[];
  preparation: { step: string; detail: string }[];
  pairingSlug?: string;
  photo: PhotoSlot;
  featuredInTrack?: boolean;
}

export interface CraftItem {
  slug: string;
  name: string;
  jpName: string;
  lead: string;
  shortSpec: string;
  temperature: string;
  vessels: string;
  summary: string;
  story: string[];
  principles: { title: string; detail: string }[];
  relatedHouses: string[];
  photo: PhotoSlot;
}

export interface MaterialSwatch {
  code: string;
  name: string;
  origin: string;
  use: string;
  detail: string;
  tints: [string, string];
}

export interface RitualCollection {
  id: string;
  window: string;
  title: string;
  summary: string;
  recommendedYard: string;
  yardSlug: string;
  highlights: string[];
  photo: PhotoSlot;
}

export interface JournalEntry {
  slug: string;
  tag: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  body: string[];
  quote?: { text: string; by: string; role: string };
  photo: PhotoSlot;
}

export interface Gathering {
  id: string;
  date: string;
  time: string;
  title: string;
  yard: string;
  yardSlug: string;
  seatsLeft: number;
  fee: string;
  summary: string;
}

export interface Artisan {
  name: string;
  role: string;
  yard: string;
  bio: string;
  photo: PhotoSlot;
}

export interface OpenRole {
  title: string;
  yard: string;
  type: string;
  summary: string;
}

export const BRAND = {
  name: 'SEIEN',
  jpName: '静園',
  city: 'Kurotani Bay',
  founded: '2019',
  email: 'hello@seien-kurotani.jp',
  yardsEmail: 'yards@seien-kurotani.jp',
  phone: '+81 78-412-6309',
  address: '142 Canal Quay, Kurotani Bay',
};

export const HERO_PHOTOS: { main: PhotoSlot; inset: PhotoSlot; filmFrames: PhotoSlot[] } = {
  main: {
    code: 'S01',
    label: 'S01 / Kawabata rain basin and cedar eaves at first light',
    caption: 'Granite tsukubai basin catching morning light beneath charred cedar eaves at Kawabata',
    ratio: '16 / 10',
    tints: ['#3D4B45', '#1B2420'],
    category: 'yard',
    route: '/house/kawabata',
  },
  inset: {
    code: 'S02',
    label: 'S02 / Hand-whisked Samidori koicha in black Raku bowl',
    caption: 'Thick ceremonial Samidori koicha resting in a matte black Raku chawan',
    ratio: '4 / 5',
    tints: ['#2F523E', '#18241D'],
    category: 'drink',
    route: '/drink/samidori-koicha',
  },
  filmFrames: [
    {
      code: 'F01',
      label: '00:00-00:15 / Dawn over Canal Quay',
      caption: 'Mist lifting off Kurotani Canal as cedar shutters slide open at 07:15',
      ratio: '16 / 9',
      tints: ['#51615B', '#202926'],
      category: 'yard',
    },
    {
      code: 'F02',
      label: '00:15-00:32 / Rainwater and cast iron',
      caption: 'First drop of 84 C remineralized rainwater meeting hand-stitched cotton flannel',
      ratio: '16 / 9',
      tints: ['#3A403C', '#171B19'],
      category: 'craft',
    },
    {
      code: 'F03',
      label: '00:32-00:48 / Stone mill in Kirigaoka',
      caption: 'Granite mill turning at 30 rpm to grind Wazuka tencha leaf without heat',
      ratio: '16 / 9',
      tints: ['#2F5A44', '#16241D'],
      category: 'craft',
    },
    {
      code: 'F04',
      label: '00:48-01:00 / Dusk lanterns under Arch 4',
      caption: 'Washi pendant glow and warm analog vinyl sound across Tetsudo courtyard',
      ratio: '16 / 9',
      tints: ['#4A463B', '#171918'],
      category: 'yard',
    },
  ],
};

export const HOUSES: House[] = [
  {
    slug: 'kawabata',
    name: 'Seien Kawabata',
    jpName: '川端静園',
    district: 'Canal Quarter',
    year: '2019',
    role: 'Roastery and Cedar Courtyard',
    address: '142 Canal Quay, Kurotani Bay',
    transit: '3 min walk from Quay Bridge Tram',
    hours: '07:30-18:00 Daily',
    openHour: 7.5,
    closeHour: 18,
    phone: '+81 78-412-6309',
    seats: 38,
    areaSqm: 340,
    acousticDropDb: 18,
    tagline: 'Converted 1924 timber warehouse opening onto a rain-fed granite basin and weeping maple garden.',
    summary:
      'Our first courtyard sits thirty paces back from the freight boulevard behind a narrow basalt passage. Inside, a 15 kg cast-iron drum roaster shares the double-height hall with a sixteen-seat granite pour-over bar and an open maple yard.',
    mapPos: { x: 210, y: 295 },
    walkLinks: [
      { to: 'Kirigaoka', minutes: 14 },
      { to: 'Tetsudo', minutes: 11 },
    ],
    heroPhoto: {
      code: 'S03',
      label: 'S03 / Kawabata courtyard maple and cedar roof overhang',
      caption: 'Deep yakisugi cedar roof framing the rain-fed granite water court at Kawabata',
      ratio: '16 / 10',
      tints: ['#46554E', '#1E2723'],
      category: 'yard',
      route: '/house/kawabata',
    },
    gallery: [
      {
        code: 'S03',
        label: 'S03 / Kawabata courtyard maple and cedar roof overhang',
        caption: 'Deep yakisugi cedar roof framing the rain-fed granite water court at Kawabata',
        ratio: '16 / 10',
        tints: ['#46554E', '#1E2723'],
        category: 'yard',
      },
      {
        code: 'S04',
        label: 'S04 / Kawabata sixteen-seat basalt flannel-drip counter',
        caption: 'Honed Kurotani basalt counter with recessed copper kettles and low cedar stools',
        ratio: '4 / 3',
        tints: ['#4E534F', '#1B201E'],
        category: 'yard',
      },
      {
        code: 'S05',
        label: 'S05 / Cast-iron Fuji Royal roaster beside north glazing',
        caption: 'Small-batch roasting room separated by acoustic steel-framed glass',
        ratio: '4 / 3',
        tints: ['#3F4340', '#181B19'],
        category: 'craft',
      },
      {
        code: 'S06',
        label: 'S06 / Narrow basalt roji entry path from Canal Quay',
        caption: 'Twelve-meter stone threshold passage lowering street noise before the cedar door',
        ratio: '3 / 4',
        tints: ['#58635E', '#242B28'],
        category: 'yard',
      },
    ],
    context: [
      'When Kenji Morimoto and Sora Takahashi leased Warehouse 142 in late 2018, cargo vans rattled past every forty seconds. Rather than sealing the building behind heavy drywall, Kenji removed two interior bays to carve an open skywell down the center of the plan.',
      'Guests enter off Canal Quay through a twelve-meter stepping-stone passage lined with wet fern and charcoal-stained cedar slats. By the time the sliding cypress door opens, harbor traffic drops by eighteen decibels and the scent of warm cast-iron roast replaces salt air.',
    ],
    architecture: [
      'Original 1924 Douglas fir roof trusses were hand-brushed and left exposed above new mortise-and-tenon Japanese hinoki joinery. Not a single steel bracket interrupts the bar canopy.',
      'Rainwater collected from the standing-seam zinc roof drains down a braided copper chain into a carved granite tsukubai basin in the center of the yard, creating a soft acoustic veil during afternoon storms.',
    ],
    onBar: [
      'Kawabata anchors our coffee program. Every morning at 06:15, Sora calibrates three single-origin washed lots for hand-stitched cotton flannel drip alongside one seasonal dark-roast kissaten blend.',
      'Light usucha matcha and toasted bancha are whisked at the east end of the counter, paired with warm Hokkaido milk shokupan baked in-house at 07:00 and 13:00.',
    ],
    facts: [
      { label: 'Floor area', value: '340 sqm', note: 'Including 96 sqm open-sky maple courtyard' },
      { label: 'Seating', value: '38 seats', note: '16 granite bar seats, 22 courtyard veranda seats' },
      { label: 'Acoustic drop', value: '18 dB', note: 'Measured from Canal Quay curb to inner basin' },
      { label: 'Roaster capacity', value: '15 kg', note: 'Direct-flame cast-iron drum, roasted Mon and Thu' },
    ],
    featuredDrinks: ['kawabata-nel-drip', 'aged-kobe-blend', 'shokupan-cultured-butter', 'yuzu-cold-sencha'],
  },
  {
    slug: 'kirigaoka',
    name: 'Seien Kirigaoka',
    jpName: '霧丘静園',
    district: 'North Ridge Terrace',
    year: '2022',
    role: 'Tea Pavilion and Moss Cloister',
    address: '38 Kirigaoka Steps, Kurotani Bay',
    transit: '6 min uphill walk from Ridge Funicular',
    hours: '09:00-19:00 Daily',
    openHour: 9,
    closeHour: 19,
    phone: '+81 78-412-6314',
    seats: 26,
    areaSqm: 265,
    acousticDropDb: 22,
    tagline: 'Reclaimed hillside stone cistern with a sunken tatami pavilion, stone tencha mill, and hushed moss garden.',
    summary:
      'Set halfway up the stone staircases of North Ridge, Kirigaoka was built for stillness. Shoes come off at the limestone genkan, voices drop naturally, and every bowl of Uji koicha is ground to order on slow granite wheels.',
    mapPos: { x: 470, y: 128 },
    walkLinks: [
      { to: 'Kawabata', minutes: 14 },
      { to: 'Tetsudo', minutes: 16 },
    ],
    heroPhoto: {
      code: 'S07',
      label: 'S07 / Kirigaoka sunken tatami tea room facing moss cloister',
      caption: 'Low horizontal aperture framing wet Kyoto moss and hillside stone wall from tatami floor',
      ratio: '4 / 5',
      tints: ['#395344', '#17231D'],
      category: 'yard',
      route: '/house/kirigaoka',
    },
    gallery: [
      {
        code: 'S07',
        label: 'S07 / Kirigaoka sunken tatami tea room facing moss cloister',
        caption: 'Low horizontal aperture framing wet Kyoto moss and hillside stone wall from tatami floor',
        ratio: '4 / 5',
        tints: ['#395344', '#17231D'],
        category: 'yard',
      },
      {
        code: 'S08',
        label: 'S08 / Granite tencha stone mill in quiet preparation alcove',
        caption: 'Slow-turning stone mill grinding shaded Wazuka tencha at 40 grams per hour',
        ratio: '4 / 3',
        tints: ['#365846', '#192620'],
        category: 'craft',
      },
      {
        code: 'S09',
        label: 'S09 / Tokonoma alcove with single seasonal branch and clay vase',
        caption: 'Plastered earth tokonoma updated weekly with branches pruned from North Ridge',
        ratio: '3 / 4',
        tints: ['#5A615B', '#242926'],
        category: 'yard',
      },
      {
        code: 'S10',
        label: 'S10 / Exterior stone steps and timber lattice fence at Kirigaoka',
        caption: 'Weathered grey slate steps rising into the hillside entrance enclosure',
        ratio: '16 / 10',
        tints: ['#4D5752', '#1F2522'],
        category: 'yard',
      },
    ],
    context: [
      'Kirigaoka occupies a terraced stone retaining yard that once held an old municipal cistern overlooking the harbor fog line. Because no cars can climb Kirigaoka Steps, the only sound at noon is wind brushing cedar needles and kettle steam.',
      'Sora Takahashi designed the tea program around direct harvests from four family estates in Wazuka, Uji, and Yame, storing whole tencha leaf at minus five degrees until the morning it meets our granite mill.',
    ],
    architecture: [
      'Floor levels step down forty centimeters into a sunken rush-mat tea room so seated guests look straight across the moss garden at eye level, turning the surrounding hillside trees into borrowed scenery.',
      'Walls are hand-troweled lime and crushed slate plaster that absorbs echo while shifting from cool silver in morning mist to pale sage in late afternoon sun.',
    ],
    onBar: [
      'Kirigaoka serves no espresso machines. Steam and grinder noise are replaced by cast-iron tetsubin kettles held at 55 C for first-infusion gyokuro and 78 C for hand-whisked koicha.',
      'Each tea flight arrives with a hand-shaped seasonal nerikiri wagashi sculpted that morning by pastry chef Haruka Mizuno.',
    ],
    facts: [
      { label: 'Floor area', value: '265 sqm', note: 'Including 110 sqm enclosed moss cloister' },
      { label: 'Seating', value: '26 seats', note: '8 tea-bar seats, 12 tatami, 6 garden bench' },
      { label: 'Mill speed', value: '30 rpm', note: 'Zero-heat granite grinding preserves leaf aroma' },
      { label: 'Elevation', value: '64 m', note: 'Overlooking Kurotani Bay harbor mist line' },
    ],
    featuredDrinks: ['samidori-koicha', 'yame-ice-gyokuro', 'kuromame-nerikiri', 'roasted-kukicha'],
  },
  {
    slug: 'tetsudo',
    name: 'Seien Tetsudo',
    jpName: '鉄道静園',
    district: 'Foundry Arcade',
    year: '2025',
    role: 'Glass Kissaten and Dusk Listening Yard',
    address: '710 Foundry Walk, Arch 4, Kurotani Bay',
    transit: '1 min walk from Foundry Central Station',
    hours: '08:00-23:00 Daily',
    openHour: 8,
    closeHour: 23,
    phone: '+81 78-412-6328',
    seats: 44,
    areaSqm: 410,
    acousticDropDb: 19,
    tagline: 'Vaulted masonry rail arch framing a glass-enclosed bamboo lightwell, morning kissaten, and evening vinyl listening yard.',
    summary:
      'Carved beneath a 1931 brick viaduct in the city center, Tetsudo flips its mood with the sun. By morning it pours brisk flannel coffee for commuters seeking ten quiet minutes; after 18:00 washi lanterns lower and custom horn speakers fill the arch with analog vinyl.',
    mapPos: { x: 645, y: 268 },
    walkLinks: [
      { to: 'Kawabata', minutes: 11 },
      { to: 'Kirigaoka', minutes: 16 },
    ],
    heroPhoto: {
      code: 'S11',
      label: 'S11 / Tetsudo vaulted arch interior and bamboo glass lightwell at dusk',
      caption: 'Brick viaduct arch meeting frameless glass bamboo courtyard and warm lantern light',
      ratio: '16 / 10',
      tints: ['#464A45', '#151817'],
      category: 'yard',
      route: '/house/tetsudo',
    },
    gallery: [
      {
        code: 'S11',
        label: 'S11 / Tetsudo vaulted arch interior and bamboo glass lightwell at dusk',
        caption: 'Brick viaduct arch meeting frameless glass bamboo courtyard and warm lantern light',
        ratio: '16 / 10',
        tints: ['#464A45', '#151817'],
        category: 'yard',
      },
      {
        code: 'S12',
        label: 'S12 / Custom cedar acoustic horn speakers and vinyl wall at Tetsudo',
        caption: '1,400 archival records shelved beside hand-turned Japanese cedar speaker horns',
        ratio: '4 / 3',
        tints: ['#3F4641', '#141716'],
        category: 'craft',
      },
      {
        code: 'S13',
        label: 'S13 / Evening non-alcoholic smoked hojicha tea-tail over clear ice',
        caption: 'Hand-carved crystal ice block in thin-walled glass at the dusk counter',
        ratio: '3 / 4',
        tints: ['#4B4A3E', '#191B1A'],
        category: 'drink',
      },
      {
        code: 'S14',
        label: 'S14 / Morning sunlight through black steel mullions onto kissaten booths',
        caption: 'Deep walnut booths along the north wall catching low morning shadow lines',
        ratio: '4 / 3',
        tints: ['#525A55', '#1D2220'],
        category: 'yard',
      },
    ],
    context: [
      'Most rail arches feel cavernous and loud. To break the tunnel effect, Kenji sliced a glass-walled bamboo lightwell directly inside the vaulted brick shell so natural rain and shifting daylight anchor the middle of the room.',
      'At six each evening, staff dim the overhead rail washes, light twelve handmade Mino washi lanterns, and switch the counter from daylight coffee to botanical tea-tails and slow-played LPs.',
    ],
    architecture: [
      'Acoustic cedar ceiling baffles suspended inside the brick curve tame train rumble overhead into a faint low hum while letting delicate acoustic jazz and ambient records breathe without harsh reflection.',
      'Every table top is milled from salvaged Kurotani shipyard teak, paired with custom steel reading lamps calibrated to 2400 K warm candlelight.',
    ],
    onBar: [
      'Day service pairs dark-roasted aged Kobe blend and thick-cut matcha milk toast with swift counter hospitality.',
      'Evening service features zero-proof botanical infusions: smoked hojicha tonic with green sansho pepper, cold-steeped soba-cha espresso highball, and chilled roasted chestnut parfait.',
    ],
    facts: [
      { label: 'Floor area', value: '410 sqm', note: 'Vaulted rail arch with 68 sqm interior bamboo yard' },
      { label: 'Seating', value: '44 seats', note: '12 counter stools, 32 listening booth seats' },
      { label: 'Vinyl library', value: '1,420 LPs', note: '1968-1994 Japanese jazz, folk, and ambient pressings' },
      { label: 'Evening service', value: '18:00-23:00', note: 'Tea-tails, flannel coffee, and quiet conversation' },
    ],
    featuredDrinks: ['smoked-hojicha-sansho', 'aged-kobe-blend', 'shokupan-cultured-butter', 'soba-espresso-highball'],
  },
];

export const DRINKS: DrinkItem[] = [
  {
    slug: 'kawabata-nel-drip',
    code: 'DR-01',
    name: 'Kawabata Nel-Drip Single Origin',
    jpName: '川端ネルドリップ',
    category: 'Coffee',
    price: '¥880',
    houses: ['kawabata', 'tetsudo'],
    origin: 'Sidama Bensa Washed, 2,140 m',
    method: 'Hand-stitched cotton flannel',
    temp: '84 C',
    serving: '160 ml in Mashiko stoneware',
    tastingNotes: ['White peach', 'Bergamot peel', 'Silky cacao finish'],
    shortLine: 'Slow-poured through unbleached cotton flannel for oil-rich clarity without bitterness.',
    story: [
      'Flannel dripping asks for patience that paper filters skip. Our baristas keep cotton filters immersed in chilled filtered water between pours, wringing each cloth by hand seconds before dosing 24 grams of coarsely ground washed Sidama beans.',
      'Because cotton retains natural coffee lipids while holding back fine sediment, the cup lands with the weight of broth and the perfume of orchard blossom. We brew at 84 C rather than boiling so sweetness stays rounded as the cup cools in the courtyard air.',
    ],
    preparation: [
      { step: 'Dose and grind', detail: '24 g coarse burr grind, rested 9 days after cast-iron roast' },
      { step: 'Bloom', detail: '45 second center spiral with 40 ml remineralized rainwater at 84 C' },
      { step: 'Slow extraction', detail: 'Three unbroken laminar pours totaling 160 ml over 3 minutes 10 seconds' },
    ],
    pairingSlug: 'shokupan-cultured-butter',
    photo: {
      code: 'S15',
      label: 'S15 / Flannel nel-drip pour into glazed Mashiko stoneware cup',
      caption: 'Thin stream of water from gooseneck copper kettle over blooming flannel filter',
      ratio: '4 / 5',
      tints: ['#4A4B44', '#191C1A'],
      category: 'drink',
      route: '/drink/kawabata-nel-drip',
    },
    featuredInTrack: true,
  },
  {
    slug: 'samidori-koicha',
    code: 'DR-02',
    name: 'Wazuka Samidori Koicha',
    jpName: '和束さみどり濃茶',
    category: 'Ceremonial Tea',
    price: '¥1,350',
    houses: ['kirigaoka', 'kawabata'],
    origin: 'Wazuka Valley, Kyoto (First Harvest)',
    method: 'Stone-milled same morning, kneaded thick tea',
    temp: '78 C',
    serving: '45 ml in black Raku chawan + spring water',
    tastingNotes: ['Sweet kelp umami', 'Fresh edamame', 'Long cedar sweetness'],
    shortLine: 'Single-cultivar shaded tencha ground at 30 rpm and kneaded into a glossy, paint-thick bowl.',
    story: [
      'Most cafes whisk matcha thin with milk and syrup to hide astringency. Our Samidori harvest comes from a single south-facing plot in Wazuka shaded under woven reed screens for twenty-six days before hand-picking in May.',
      'At Kirigaoka, four grams of stone-milled leaf meet just 35 milliliters of soft 78 C water. Instead of frothing, the tea host folds and kneads the paste slowly with an eighty-prong Takayama bamboo chasen until it glistens like wet jade.',
    ],
    preparation: [
      { step: 'Stone milling', detail: 'Ground fresh each morning at 30 rpm on carved granite wheels' },
      { step: 'Sifting', detail: 'Double-sifted through fine horsehair mesh into pre-warmed Raku chawan' },
      { step: 'Kneading', detail: '35 ml at 78 C folded gently with bamboo whisk, served beside seasonal nerikiri' },
    ],
    pairingSlug: 'kuromame-nerikiri',
    photo: {
      code: 'S02',
      label: 'S02 / Hand-whisked Samidori koicha in black Raku bowl',
      caption: 'Thick ceremonial Samidori koicha resting in a matte black Raku chawan',
      ratio: '4 / 5',
      tints: ['#2F523E', '#18241D'],
      category: 'drink',
      route: '/drink/samidori-koicha',
    },
    featuredInTrack: true,
  },
  {
    slug: 'yame-ice-gyokuro',
    code: 'DR-03',
    name: 'Yame Ice-Melt Gyokuro',
    jpName: '八女氷出し玉露',
    category: 'Ceremonial Tea',
    price: '¥1,180',
    houses: ['kirigaoka'],
    origin: 'Hoshino Village, Yame (Fukuoka)',
    method: 'Three-hour ice melt in Tokoname shiboridashi',
    temp: '4 C then 55 C',
    serving: 'Three progressive infusions',
    tastingNotes: ['Dashi broth', 'Sweet pea shoot', 'Zero bitterness'],
    shortLine: 'Whole shade-grown needles steeped drop by drop under melting spring-water ice.',
    story: [
      'Cold extraction unlocks L-theanine amino acids while leaving bitter catechins dormant inside the leaf. We place eight grams of Hoshino gyokuro needles into a flat clay shiboridashi under three clear ice cubes and let gravity do the work.',
      'After the chilled first sip, your host pours a warm 55 C second steep and a fragrant 70 C third steep. At the end, the tender spent leaves are dressed with two drops of yuzu ponzu to eat with bamboo chopsticks.',
    ],
    preparation: [
      { step: 'First infusion', detail: 'Ice-melt concentrate poured chilled into tiny porcelain ochoko cup' },
      { step: 'Second infusion', detail: '55 C cooled kettle water steeped for 40 seconds' },
      { step: 'Leaf finish', detail: 'Warm softened leaves served on a small slate plate with aged ponzu' },
    ],
    pairingSlug: 'kuromame-nerikiri',
    photo: {
      code: 'S16',
      label: 'S16 / Yame gyokuro ice melt in flat Tokoname clay shiboridashi',
      caption: 'Unfurling dark green gyokuro needles glistening under clear melting ice in clay vessel',
      ratio: '4 / 5',
      tints: ['#3D5B4E', '#1A2722'],
      category: 'drink',
      route: '/drink/yame-ice-gyokuro',
    },
    featuredInTrack: true,
  },
  {
    slug: 'smoked-hojicha-sansho',
    code: 'DR-04',
    name: 'Smoked Hojicha and Green Sansho',
    jpName: '燻製焙じ茶と実山椒',
    category: 'Dusk Salon',
    price: '¥1,100',
    houses: ['tetsudo'],
    origin: 'Shigaraki Stem Roast + Wakayama Sansho',
    method: 'Chilled vacuum extraction over hand-cut ice',
    temp: '3 C',
    serving: '180 ml over hand-chiseled crystal ice',
    tastingNotes: ['Cedar smoke', 'Citrus tingle', 'Toasted hazelnut'],
    shortLine: 'Our signature zero-proof dusk tea-tail built for the vinyl hours under Arch 4.',
    story: [
      'Created for guests who want the ritual and complexity of an evening cocktail without alcohol. We dark-roast first-flush karigane tea stems in a small clay horoku pan, steep them cold for fourteen hours, and clarify the infusion with fresh Wakayama green sansho peppercorns.',
      'Poured over a single hand-sawed block of clear ice in thin Kimura glass, the first sip smells like cedar hearth smoke before lifting into bright citrus spice.',
    ],
    preparation: [
      { step: 'Stem roasting', detail: 'Karigane stems pan-roasted in small ceramic horoku until amber' },
      { step: 'Cold steep', detail: '14 hours at 4 C with bruised green sansho and sudachi zest' },
      { step: 'Service', detail: 'Stirred over clear crystal block, finished with expressed yuzu oil' },
    ],
    photo: {
      code: 'S13',
      label: 'S13 / Evening non-alcoholic smoked hojicha tea-tail over clear ice',
      caption: 'Hand-carved crystal ice block in thin-walled glass at the dusk counter',
      ratio: '4 / 5',
      tints: ['#4B4A3E', '#191B1A'],
      category: 'drink',
      route: '/drink/smoked-hojicha-sansho',
    },
    featuredInTrack: true,
  },
  {
    slug: 'aged-kobe-blend',
    code: 'DR-05',
    name: '1924 Aged Kissaten Blend',
    jpName: '深煎り喫茶ブレンド',
    category: 'Coffee',
    price: '¥780',
    houses: ['kawabata', 'tetsudo'],
    origin: 'Sumatra Mandheling + Colombia Huila (Aged 18 mo)',
    method: 'Cast-iron deep roast, nel-drip or siphon',
    temp: '82 C',
    serving: '150 ml with optional unheated cream',
    tastingNotes: ['Dark chocolate', 'Black fig', 'Cedar spice'],
    shortLine: 'Honoring old port-city kissaten culture with syrupy depth and a spotless finish.',
    story: [
      'Sora spent six winters in Kobe studying aged-bean roasting under retired kissaten masters. By resting green Sumatran beans in breathable burlap inside our temperature-controlled loft for eighteen months, sharp green acids soften into deep dried-fruit sweetness.',
      'Roasting slowly on cast iron brings out dark cocoa richness without charred ash. Drink it black, or float one spoon of unheated Hokkaido cream across the surface.',
    ],
    preparation: [
      { step: 'Cast-iron roast', detail: '17-minute slow curve through early second crack on Fuji Royal drum' },
      { step: 'Extraction', detail: '28 g high-ratio flannel drip yielding dense 150 ml demitasse-style cup' },
      { step: 'Finishing', detail: 'Served in pre-heated thin porcelain cup with chilled glass of house water' },
    ],
    pairingSlug: 'shokupan-cultured-butter',
    photo: {
      code: 'S17',
      label: 'S17 / Dark kissaten coffee in porcelain cup on dark teak tray',
      caption: 'Deep mahogany brew with rising steam beside a small glass of spring water',
      ratio: '4 / 5',
      tints: ['#3B3A36', '#141514'],
      category: 'drink',
      route: '/drink/aged-kobe-blend',
    },
    featuredInTrack: true,
  },
  {
    slug: 'kuromame-nerikiri',
    code: 'DR-06',
    name: 'Mist Stone Kuromame Wagashi',
    jpName: '霧石黒豆練り切り',
    category: 'Wagashi',
    price: '¥680',
    houses: ['kirigaoka', 'kawabata'],
    origin: 'Tanba Black Soybean + White Kidney Bean Paste',
    method: 'Hand-sculpted daily with wooden sankaku-bera',
    temp: 'Room temp (19 C)',
    serving: 'Single piece on unglazed Bizen slate plate',
    tastingNotes: ['Toasted sesame', 'Gentle cane sugar', 'Velvet bean center'],
    shortLine: 'Sculpted each morning to echo rain-wet granite pebbles in the Kirigaoka moss garden.',
    story: [
      'Chef Haruka Mizuno changes our nerikiri motif every fifteen days to follow the seventy-two micro-seasons. This piece wraps slow-simmered Tanba black soybeans inside stone-colored white bean paste tinted lightly with bamboo charcoal.',
      'Its restraint is deliberate: low sweetness wakes the palate immediately before a bowl of koicha or chilled gyokuro without coating the tongue.',
    ],
    preparation: [
      { step: 'Anko cooking', detail: 'White Hokkaido beans simmered in copper pan for 4 hours' },
      { step: 'Center filling', detail: 'Soft roasted Tanba kuromame glazed lightly in muscovado syrup' },
      { step: 'Shaping', detail: 'Hand-pressed through linen cloth and scored with boxwood spatula' },
    ],
    pairingSlug: 'samidori-koicha',
    photo: {
      code: 'S18',
      label: 'S18 / Hand-sculpted grey-stone wagashi on dark Bizen ceramic plate',
      caption: 'Minimalist charcoal-tinted nerikiri sweet resting beside a hand-carved kuromoji pick',
      ratio: '4 / 5',
      tints: ['#5B605C', '#222624'],
      category: 'drink',
      route: '/drink/kuromame-nerikiri',
    },
    featuredInTrack: true,
  },
  {
    slug: 'shokupan-cultured-butter',
    code: 'DR-07',
    name: 'Thick-Cut Shokupan and Sea-Salt Butter',
    jpName: '厚切り食パンと発酵バター',
    category: 'Wagashi',
    price: '¥760',
    houses: ['kawabata', 'tetsudo'],
    origin: 'Hokkaido Spring Wheat + Noto Sea Salt',
    method: '4.5 cm slab toasted over binchotan hearth',
    temp: 'Served warm',
    serving: 'Cross-scored thick toast with whipped butter and chestnut honey',
    tastingNotes: ['Toasted wheat crust', 'Cultured cream', 'Delicate sea salt'],
    shortLine: 'Classic kissaten morning toast, baked twice daily and seared over white oak charcoal.',
    story: [
      'No morning coffee house in Japan feels complete without thick white milk bread. We ferment our dough for eighteen hours with natural rice-koji starter, bake small Pullman loaves at dawn, and slice them four and a half centimeters thick.',
      'Cross-scoring the top lets cultured Hokkaido butter melt straight into the feathered crumb while the underside stays crisp from a brief pass above binchotan embers.',
    ],
    preparation: [
      { step: 'Fermentation', detail: '18-hour cold sponge using stone-milled wheat and cultured milk' },
      { step: 'Grilling', detail: 'Seared 90 seconds over glowing binchotan charcoal grill' },
      { step: 'Topping', detail: 'Whipped salted butter cube plus optional dark chestnut blossom honey' },
    ],
    pairingSlug: 'kawabata-nel-drip',
    photo: {
      code: 'S19',
      label: 'S19 / Thick-cut cross-scored shokupan toast with melting butter',
      caption: 'Golden charcoal-toasted milk bread on matte stoneware plate beside flannel coffee',
      ratio: '4 / 5',
      tints: ['#686153', '#272520'],
      category: 'drink',
      route: '/drink/shokupan-cultured-butter',
    },
    featuredInTrack: true,
  },
  {
    slug: 'yuzu-cold-sencha',
    code: 'DR-08',
    name: 'Shizuoka Asamushi Cold Sencha',
    jpName: '静岡浅蒸し水出し煎茶',
    category: 'Ceremonial Tea',
    price: '¥820',
    houses: ['kawabata', 'kirigaoka', 'tetsudo'],
    origin: 'Kawane Mountain, Shizuoka',
    method: '8-hour cold spring-water infusion',
    temp: '6 C',
    serving: '220 ml in hand-blown glass',
    tastingNotes: ['Crisp pine needle', 'Green melon', 'Bright clean finish'],
    shortLine: 'Light-steamed mountain sencha cold-brewed overnight for golden clarity.',
    story: [
      'Grown along steep misty river bends in Kawane, light-steamed asamushi sencha keeps its needle shape intact and yields a pale gold liquor instead of cloudy green.',
      'Available at all three courtyards throughout the day as a refreshing bridge between the street and the quiet interior.',
    ],
    preparation: [
      { step: 'Ratio', detail: '14 g whole mountain needles per liter of 42 ppm soft water' },
      { step: 'Steeping', detail: '8 hours in chilled glass carafe with zero agitation' },
      { step: 'Pour', detail: 'Decanted gently into thin-rimmed glassware without ice dilution' },
    ],
    photo: {
      code: 'S20',
      label: 'S20 / Pale gold cold-steeped sencha in tall clear glass',
      caption: 'Luminous pale green-gold tea catching side courtyard window light',
      ratio: '4 / 5',
      tints: ['#4B6454', '#1E2922'],
      category: 'drink',
      route: '/drink/yuzu-cold-sencha',
    },
  },
  {
    slug: 'soba-espresso-highball',
    code: 'DR-09',
    name: 'Roasted Soba and Espresso Highball',
    jpName: '蕎麦茶エスプレッソハイボール',
    category: 'Dusk Salon',
    price: '¥980',
    houses: ['tetsudo'],
    origin: 'Nagano Tartary Buckwheat + Washed Ethiopia',
    method: 'Carbonated buckwheat tea layered with chilled ristretto',
    temp: '4 C',
    serving: '200 ml tall glass',
    tastingNotes: ['Toasted grain', 'Blackberry', 'Dry effervescence'],
    shortLine: 'Sparkling toasted buckwheat tea topped with a slow-floating ristretto veil.',
    story: [
      'Designed by our evening counter team for late-night listeners at Tetsudo. Crisp sparkling buckwheat tea brings nutty warmth without caffeine overload, lifted by a half-shot of bright washed Ethiopian ristretto.',
    ],
    preparation: [
      { step: 'Base', detail: 'Chilled Nagano soba-cha force-carbonated to fine champagne bubbles' },
      { step: 'Float', detail: '20 ml chilled single-origin ristretto poured over the back of a spoon' },
      { step: 'Aroma', detail: 'Single twist of fresh green kabosu peel' },
    ],
    photo: {
      code: 'S21',
      label: 'S21 / Layered soba tea and chilled espresso highball at evening bar',
      caption: 'Dark coffee veil settling slowly through golden sparkling buckwheat tea',
      ratio: '4 / 5',
      tints: ['#49473E', '#181918'],
      category: 'drink',
      route: '/drink/soba-espresso-highball',
    },
  },
  {
    slug: 'roasted-kukicha',
    code: 'DR-10',
    name: 'Kawabata Roastery Tin and Stoneware Kyusu',
    jpName: '焙煎豆缶と常滑急須',
    category: 'Pantry',
    price: '¥3,600',
    houses: ['kawabata', 'kirigaoka', 'tetsudo'],
    origin: 'Kurotani Roastery + Tokoname Kiln',
    method: '200 g nitrogen-flushed steel tin or unglazed clay pot',
    temp: 'Home ritual',
    serving: 'Includes fold-out water and temperature guide',
    tastingNotes: ['Seasonal micro-lots', 'Wazuka tencha tins', 'Wheel-thrown vessels'],
    shortLine: 'Bring the courtyard extraction ritual home with weekly roast tins and small-batch Tokoname pots.',
    story: [
      'Every Monday and Thursday afternoon, we seal 200-gram brushed steel tins directly from the Kawabata cooling tray alongside 30-gram tins of Kirigaoka stone-milled matcha and wheel-thrown clay kyusu made exclusively for our three yards.',
      'Available at all three counters or reserved online for pickup within forty-eight hours.',
    ],
    preparation: [
      { step: 'Roast tins', detail: 'Whole bean 200 g tins stamped with roast date and water target' },
      { step: 'Matcha tins', detail: '30 g air-tight Wazuka Samidori milled within 72 hours of purchase' },
      { step: 'Clay vessels', detail: 'Unglazed Tokoname kyusu and Mashiko flannel-drip mugs' },
    ],
    photo: {
      code: 'S22',
      label: 'S22 / Brushed steel coffee tin and unglazed Tokoname kyusu teapot',
      caption: 'Minimalist pantry objects arranged on honed slate ledge',
      ratio: '4 / 3',
      tints: ['#515854', '#1E2321'],
      category: 'drink',
      route: '/drink/roasted-kukicha',
    },
  },
];

export const CRAFTS: CraftItem[] = [
  {
    slug: 'flannel-drip',
    name: 'Flannel-Drip Coffee',
    jpName: 'ネルドリップ',
    lead: 'Sora Takahashi',
    shortSpec: '84 C · 24 g dose · 3m 10s laminar pour',
    temperature: '82-86 C',
    vessels: 'Unbleached cotton flannel + copper gooseneck',
    summary: 'Hand-sewn cotton cloth filtration delivering velvety texture and quiet aromatic lift.',
    story: [
      'Paper strips coffee of the fine aromatic oils that give a cup tactile weight on the palate. In traditional Japanese kissaten, flannel cloth bridges espresso viscosity and filter clarity.',
      'Each SEIEN cloth is boiled in spent coffee grounds before first service, rinsed only in clean remineralized water, and retired after forty pours to be composted with our garden mulch.',
    ],
    principles: [
      { title: 'Zero agitation', detail: 'Water meets the bed as a steady thread barely two millimeters wide.' },
      { title: 'Lower heat', detail: 'Brewing at 82-86 C protects delicate floral esters and prevents dry astringency.' },
      { title: 'Resting', detail: 'Every roast rests seven to ten days so carbon dioxide escapes naturally before extraction.' },
    ],
    relatedHouses: ['kawabata', 'tetsudo'],
    photo: HERO_PHOTOS.filmFrames[1],
  },
  {
    slug: 'stone-milled-koicha',
    name: 'Stone-Milled Koicha',
    jpName: '石臼挽き濃茶',
    lead: 'Naoko Hasegawa',
    shortSpec: '30 rpm granite mill · 78 C · Wazuka tencha',
    temperature: '76-80 C',
    vessels: 'Granite chausu + Takayama 80-prong chasen',
    summary: 'Single-cultivar shaded leaf ground cold each dawn and kneaded to a luminous paste.',
    story: [
      'Matcha loses its brightest volatile oils within days of grinding. Keeping a pair of slow-turning granite chausu mills at Kirigaoka lets us grind only what guests drink that week.',
      'At thirty revolutions per minute, stone friction never heats the leaf past ambient room temperature, keeping the cup emerald and deeply savory.',
    ],
    principles: [
      { title: 'Single cultivar', detail: 'We never blend across prefectures; every harvest carries its plot name.' },
      { title: 'Cold storage', detail: 'Whole tencha leaf rests at minus 5 C until forty-eight hours before milling.' },
      { title: 'Kneaded texture', detail: 'Koicha is folded slowly rather than whipped so sweetness concentrates on the tongue.' },
    ],
    relatedHouses: ['kirigaoka', 'kawabata'],
    photo: HOUSES[1].gallery[1],
  },
  {
    slug: 'water-and-roast',
    name: 'Roastery and Water Lab',
    jpName: '焙煎と水質研究',
    lead: 'Sora Takahashi',
    shortSpec: '42 ppm mineral target · 15 kg cast-iron drum',
    temperature: '198-212 C drop',
    vessels: 'Fuji Royal direct-flame roaster + rainwater remineralizer',
    summary: 'Because coffee and tea are ninety-eight percent water, we treat water chemistry as our primary ingredient.',
    story: [
      'Kurotani Bay tap water fluctuates seasonally from hard winter runoff to soft spring snowmelt. In 2020 we installed a dedicated reverse-osmosis and mineral-dosing plant beneath Kawabata, calibrating magnesium and calcium bicarbonate to exactly 42 ppm for tea and 58 ppm for flannel coffee.',
      'Beside the water room sits our 15 kg cast-iron Fuji Royal drum roaster. Heavy iron radiates even infrared warmth through the bean core, creating clean sweetness across both bright washed lots and aged kissaten blends.',
    ],
    principles: [
      { title: 'Dual mineral lines', detail: '42 ppm ultra-soft line for Uji teas; 58 ppm balanced line for coffee extraction.' },
      { title: 'Zero chaff waste', detail: 'Roast chaff is delivered weekly to Mashiko ceramicists for natural wood-ash glazes.' },
      { title: 'Public cupping', detail: 'Every Friday at 15:00 the roastery doors open for free comparative tastings.' },
    ],
    relatedHouses: ['kawabata'],
    photo: HOUSES[0].gallery[2],
  },
  {
    slug: 'single-cultivar-gyokuro',
    name: 'Single-Cultivar Gyokuro',
    jpName: '単一品種玉露',
    lead: 'Naoko Hasegawa',
    shortSpec: '4 C ice melt + 55 C second steep · Yame',
    temperature: '4-70 C',
    vessels: 'Flat unglazed Tokoname shiboridashi',
    summary: 'Three-stage tea service tracing a single handful of shaded needles from chilled essence to warm broth.',
    story: [
      'Gyokuro asks the guest to slow down to the rhythm of the leaf. Beginning with a chilled ice-melt extract concentrates savory umami to a single spoonful; subsequent warm pours open floral aroma and finish with tender edible leaves.',
    ],
    principles: [
      { title: 'Covered shade', detail: 'Twenty-one days under natural straw canopies boosts chlorophyll and L-theanine.' },
      { title: 'Cooling vessels', detail: 'Water passes through clay yuzamashi pitchers to settle cleanly at 55 C.' },
      { title: 'Whole-leaf respect', detail: 'Nothing is wasted; the final leaves are seasoned lightly and enjoyed.' },
    ],
    relatedHouses: ['kirigaoka'],
    photo: DRINKS[2].photo,
  },
  {
    slug: 'seasonal-wagashi',
    name: 'Seasonal Wagashi and Hearth Bread',
    jpName: '季節の和菓子と食パン',
    lead: 'Haruka Mizuno',
    shortSpec: '72 micro-seasons · Copper-pan anko · Binchotan toast',
    temperature: 'Baked 07:00 & 13:00',
    vessels: 'Hand-hammered copper pans + boxwood carving tools',
    summary: 'Restrained confections and charcoal-seared milk bread calibrated specifically to pair with tea and coffee.',
    story: [
      'Haruka trained for nine years in a Kyoto confectionary before joining SEIEN. Her calendar follows the traditional seventy-two micro-seasons, translating wet moss, first plum frost, and harbor mist into delicate bean-paste sweets.',
    ],
    principles: [
      { title: 'Quiet sweetness', detail: 'Unrefined wasanbon sugar supports tea aroma instead of overpowering it.' },
      { title: 'Morning dough', detail: 'Koji-fermented shokupan loaves bake twice daily for Kawabata and Tetsudo.' },
      { title: 'Local harvest', detail: 'Chestnuts, yuzu, black soybeans, and figs come from coastal orchards within 90 km.' },
    ],
    relatedHouses: ['kirigaoka', 'kawabata', 'tetsudo'],
    photo: DRINKS[5].photo,
  },
  {
    slug: 'courtyard-acoustics',
    name: 'Courtyard Acoustics and Vinyl',
    jpName: '中庭音響とレコード',
    lead: 'Daichi Fujimoto',
    shortSpec: '18-22 dB street attenuation · Custom cedar horns',
    temperature: 'Ambient listening',
    vessels: 'Hand-turned cedar horn speakers + direct-drive turntables',
    summary: 'Silence designed with timber baffles, water basins, and warm analog sound after dusk.',
    story: [
      'Quietness is never empty silence. At Kawabata and Kirigaoka, falling rainwater and soft lime plaster absorb sharp urban frequencies so conversation at two meters never feels intrusive. At Tetsudo, custom cedar horn speakers reproduce 1970s Japanese jazz and ambient records at conversational volume.',
    ],
    principles: [
      { title: 'Threshold buffers', detail: 'Stepping-stone passages decouple street rumble before guests enter.' },
      { title: 'Natural absorption', detail: 'Woven tatami, lime plaster, and slatted cedar eliminate metallic café clatter.' },
      { title: 'Dusk programming', detail: 'Full LP sides play unbroken from 18:00 to 23:00 with printed sleeve notes on every table.' },
    ],
    relatedHouses: ['tetsudo', 'kawabata', 'kirigaoka'],
    photo: HOUSES[2].gallery[1],
  },
  {
    slug: 'kiln-ceramics',
    name: 'Kyushu and Mashiko Clay',
    jpName: '器と窯元協働',
    lead: 'Kenji Morimoto',
    shortSpec: '3 partner kilns · Chaff-ash glaze · Tactile rims',
    temperature: '1,260 C wood & gas firing',
    vessels: 'Hand-thrown stoneware, Raku chawan, Tokoname clay',
    summary: 'Every cup lip thickness and bowl weight is commissioned alongside our three partner kilns.',
    story: [
      'A drink tastes different through thick stoneware than through thin porcelain. We partner with three independent ceramic workshops in Mashiko, Tokoname, and Karatsu, sending them our roasted coffee chaff each quarter to burn into mineral-rich ash glazes.',
    ],
    principles: [
      { title: 'Rim geometry', detail: 'Flared thin lips direct aromatic washed coffees; rounded thick lips cushion koicha.' },
      { title: 'Circular glaze', detail: 'Roastery chaff ash gives our Kawabata mugs their faint olive-grey speckle.' },
      { title: 'Kintsugi repair', detail: 'Chipped courtyard vessels are mended in urushi lacquer and returned to daily service.' },
    ],
    relatedHouses: ['kawabata', 'kirigaoka', 'tetsudo'],
    photo: DRINKS[9].photo,
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    code: 'M01',
    name: 'Charred Hinoki',
    origin: 'Yoshino Timber Guild',
    use: 'Roof soffits, entry slats, and acoustic ceiling baffles',
    detail: 'Lightly scorched and wire-brushed cedar resists harbor salt while giving each yard a dry resinous scent after rain.',
    tints: ['#313734', '#161A18'],
  },
  {
    code: 'M02',
    name: 'Kurotani Basalt',
    origin: 'North Coast Quarry, 18 km',
    use: 'Sixteen-seat pour-over bars, stepping stones, and rain basins',
    detail: 'Honed dark volcanic stone stays cool under the palm in August and deepens to ink black whenever rainwater touches its grain.',
    tints: ['#464D49', '#1D2220'],
  },
  {
    code: 'M03',
    name: 'Wazuka Tencha Leaf',
    origin: 'Takahashi Family Plot, Kyoto',
    use: 'Stone-milled koicha, usucha, and seasonal infusions',
    detail: 'Reed-shaded first-harvest leaf picked by hand in May, steamed immediately, and milled cold each morning in Kirigaoka.',
    tints: ['#2E5C45', '#152A1F'],
  },
  {
    code: 'M04',
    name: 'Chaff-Ash Glaze',
    origin: 'Mashiko Partner Kiln',
    use: 'Flannel-drip mugs, tasting tumblers, and wagashi plates',
    detail: 'Coffee silverskin from our Kawabata drum roaster is fired into wood-ash glaze, producing a quiet sage-stone speckle on raw clay.',
    tints: ['#68726C', '#2B312E'],
  },
];

export const RITUAL_COLLECTIONS: RitualCollection[] = [
  {
    id: 'morning-stillness',
    window: '07:30-10:30',
    title: 'Morning Stillness',
    summary: 'Step off the quay before the avenue fills. Freshly brewed Sidama flannel drip, charcoal-seared shokupan with salted cultured butter, and bright morning shadow across the granite rain basin.',
    recommendedYard: 'Seien Kawabata',
    yardSlug: 'kawabata',
    highlights: ['Kawabata Nel-Drip Single Origin', 'Thick-Cut Shokupan and Sea-Salt Butter', 'Open roastery skylight seating'],
    photo: {
      code: 'S23',
      label: 'S23 / Morning light across Kawabata cedar counter and steam rising',
      caption: 'Raking early daylight across basalt bar with single stoneware mug and toast plate',
      ratio: '16 / 10',
      tints: ['#5A6660', '#232B27'],
      category: 'yard',
    },
  },
  {
    id: 'afternoon-shade',
    window: '13:00-17:00',
    title: 'Afternoon Shade and Tea',
    summary: 'Climb the stone stairs to North Ridge when midday glare peaks. Sit at moss-level on rush tatami for three slow steeps of Yame ice-melt gyokuro or stone-milled Samidori koicha paired with seasonal wagashi.',
    recommendedYard: 'Seien Kirigaoka',
    yardSlug: 'kirigaoka',
    highlights: ['Wazuka Samidori Koicha', 'Yame Ice-Melt Gyokuro', 'Mist Stone Kuromame Wagashi'],
    photo: {
      code: 'S24',
      label: 'S24 / Quiet afternoon tea service overlooking damp green moss yard',
      caption: 'Chawan, bamboo whisk, and stoneware wagashi plate framed beside open shoji screen',
      ratio: '16 / 10',
      tints: ['#355846', '#16251D'],
      category: 'yard',
    },
  },
  {
    id: 'dusk-listening',
    window: '18:00-23:00',
    title: 'Dusk Vinyl and Tea-Tails',
    summary: 'As commuter trains ease overhead, Arch 4 softens under Mino washi lanterns. Settle into salvaged teak booths for smoked hojicha sansho tea-tails, soba espresso highballs, and uninterrupted analog LP sides.',
    recommendedYard: 'Seien Tetsudo',
    yardSlug: 'tetsudo',
    highlights: ['Smoked Hojicha and Green Sansho', 'Roasted Soba and Espresso Highball', 'Unbroken 1970s Japanese jazz LPs'],
    photo: {
      code: 'S25',
      label: 'S25 / Lantern-lit listening booth and bamboo lightwell at Tetsudo',
      caption: 'Warm paper lantern reflections on glass bamboo yard with vinyl turntable spinning',
      ratio: '16 / 10',
      tints: ['#48483E', '#141716'],
      category: 'yard',
    },
  },
];

export const JOURNAL: JournalEntry[] = [
  {
    slug: 'autumn-tencha-arrival',
    tag: 'Harvest',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    title: 'Autumn-Rested Wazuka Tencha Arrives at the Kirigaoka Stone Mill',
    excerpt: 'After six months resting in cool ceramic jars, our May-picked Samidori harvest opens with rounded sweetness and deep cedar aroma.',
    author: 'Sora Takahashi',
    authorRole: 'Co-Founder and Tea Agronomist',
    body: [
      'In traditional tea calendars, November marks kuchikiri, the unsealing of the storage jars filled during spring harvest. Resting shaded tencha leaf in cool stillness rounds off bright grassy edges into a calm, savory sweetness.',
      'This week Naoko Hasegawa loaded the first twelve kilograms of our single-plot Samidori into the Kirigaoka granite chausu. At thirty revolutions per minute, each hour produces just enough powder for nine bowls of koicha.',
      'Guests visiting Kirigaoka through December can taste the autumn-rested lot alongside May-milled archive leaf to feel how six months of quiet storage alters body and finish.',
    ],
    quote: {
      text: 'Good tea rarely shouts in its first month. Give the leaf six quiet seasons in darkness and it begins to speak in complete sentences.',
      by: 'Sora Takahashi',
      role: 'Co-Founder, SEIEN',
    },
    photo: {
      code: 'S26',
      label: 'S26 / Freshly stone-milled emerald tencha powder on cedar tray',
      caption: 'Fine mound of Samidori matcha resting beside granite mill edge in soft north light',
      ratio: '4 / 3',
      tints: ['#2E5C44', '#16261E'],
      category: 'journal',
      route: '/journal/autumn-tencha-arrival',
    },
  },
  {
    slug: 'eighteen-decibels-of-quiet',
    tag: 'Architecture',
    date: 'Nov 04, 2026',
    readTime: '5 min read',
    title: 'How Twelve Meters of Stone Passage Cut Canal Traffic by Eighteen Decibels',
    excerpt: 'Why we gave away twenty percent of Kawabata floor area to an open-air entry yard before a guest ever smells coffee.',
    author: 'Kenji Morimoto',
    authorRole: 'Co-Founder and Spatial Architect',
    body: [
      'Every real-estate advisor told us we were wasting prime frontage on Canal Quay. Instead of putting glass windows and pastry displays flush with the sidewalk, we set the cedar door twelve meters back behind staggered stone walls.',
      'Sound behaves like light until you force it to turn two corners past porous timber and wet foliage. By the time a visitor crosses the third stepping stone, truck brake squeal drops by eighteen decibels and breathing slows involuntarily.',
      'That threshold is not ornament. It is the first instrument of the cafe, preparing the senses before water touches coffee or tea.',
    ],
    quote: {
      text: 'A courtyard is a room whose ceiling is the weather. Once you step past the threshold, the city becomes distant wallpaper.',
      by: 'Kenji Morimoto',
      role: 'Spatial Architect, SEIEN',
    },
    photo: HOUSES[0].gallery[3],
  },
  {
    slug: 'chaff-ash-glaze-mashiko',
    tag: 'Craft',
    date: 'Oct 21, 2026',
    readTime: '3 min read',
    title: 'Turning Four Hundred Kilograms of Coffee Chaff into Stoneware Glaze',
    excerpt: 'Inside our year-long glaze trials with Mashiko potter Renji Sato, transforming roastery byproduct into speckled winter mugs.',
    author: 'Kenji Morimoto',
    authorRole: 'Co-Founder and Spatial Architect',
    body: [
      'Roasting coffee on a cast-iron drum produces baskets of papery silverskin chaff every week. Most roasteries bag it for landfill. Last winter we began shipping clean dry chaff in cotton sacks to Mashiko potter Renji Sato.',
      'Washed and sieved into mineral wood-ash glaze, the potassium-rich chaff melts at 1,260 C into a muted sage-grey satin finish speckled with iron flecks. Every new mug at Kawabata now carries the literal trace of last winter roasts.',
    ],
    photo: {
      code: 'S27',
      label: 'S27 / Hand-thrown ceramic mugs cooling on timber kiln shelf',
      caption: 'Row of speckled grey-green ash-glazed stoneware mugs beside raw clay test tiles',
      ratio: '4 / 3',
      tints: ['#5E6862', '#262B28'],
      category: 'journal',
      route: '/journal/chaff-ash-glaze-mashiko',
    },
  },
  {
    slug: 'vinyl-under-arch-four',
    tag: 'Listening',
    date: 'Oct 08, 2026',
    readTime: '4 min read',
    title: 'Why Tetsudo Plays Full Vinyl Sides Uninterrupted After Six',
    excerpt: 'Designing an evening listening program around warm cedar horns, 1970s Tokyo jazz pressings, and conversational quiet.',
    author: 'Daichi Fujimoto',
    authorRole: 'Acoustic and Vinyl Curator',
    body: [
      'Algorithmic cafe playlists flatten an evening into endless wallpaper. Under Arch 4, we pull one record from the shelf, place the sleeve on a brass rail behind the bar, and let all twenty minutes of side A unfold cleanly.',
      'Our horn enclosures were turned from seasoned cedar to avoid harsh tweeter glare, letting piano overtones and upright bass stay full even at low evening volume.',
    ],
    photo: HOUSES[2].gallery[1],
  },
  {
    slug: 'rainwater-mineral-log',
    tag: 'Research',
    date: 'Sep 24, 2026',
    readTime: '4 min read',
    title: 'Water Log No. 14: Why Soft 42 ppm Water Matters for Shaded Uji Leaf',
    excerpt: 'Notes from our subterranean filtration plant beneath Kawabata and why we run two separate water lines to every bar.',
    author: 'Sora Takahashi',
    authorRole: 'Co-Founder and Tea Agronomist',
    body: [
      'Minerals act as anchors for flavor compounds. High bicarbonate water flattens bright floral coffees and turns delicate gyokuro muddy and metallic. Ultra-distilled water tastes hollow and papery.',
      'Running dual mineral lines lets us serve Uji tea at 42 ppm softness while flannel coffee extracts cleanly at 58 ppm with gentle magnesium lift.',
    ],
    photo: HOUSES[0].gallery[1],
  },
  {
    slug: 'seventy-two-micro-seasons',
    tag: 'Culinary',
    date: 'Sep 10, 2026',
    readTime: '3 min read',
    title: 'Sculpting Rain and Frost: Winter Wagashi Calendar with Haruka Mizuno',
    excerpt: 'Five upcoming nerikiri shapes inspired by Kurotani Bay winter mornings, from wet harbor slate to early camellia buds.',
    author: 'Haruka Mizuno',
    authorRole: 'Head Wagashi and Hearth Chef',
    body: [
      'A wagashi should be understood in half a second before the first bite. This winter we are reducing color pigments to natural bamboo charcoal, toasted soybean flour, and gardenia seed, letting carved ridges catch window shadow across the plate.',
    ],
    photo: DRINKS[5].photo,
  },
];

export const GATHERINGS: Gathering[] = [
  {
    id: 'g1',
    date: 'Dec 06',
    time: '15:00-16:30',
    title: 'Open Roastery Cupping: Winter Washed Highland Lots',
    yard: 'Seien Kawabata',
    yardSlug: 'kawabata',
    seatsLeft: 6,
    fee: 'Complimentary',
    summary: 'Side-by-side tasting of three Ethiopian and Colombian winter arrivals with Sora Takahashi.',
  },
  {
    id: 'g2',
    date: 'Dec 11',
    time: '10:00-11:30',
    title: 'Granite Mill to Chawan: Introduction to Koicha',
    yard: 'Seien Kirigaoka',
    yardSlug: 'kirigaoka',
    seatsLeft: 4,
    fee: '¥3,200',
    summary: 'Grind Wazuka tencha by hand, knead thick tea with bamboo whisk, and pair with two winter wagashi.',
  },
  {
    id: 'g3',
    date: 'Dec 14',
    time: '19:30-22:00',
    title: 'Listening Evening: 1974-1982 Japanese Modal Jazz Pressings',
    yard: 'Seien Tetsudo',
    yardSlug: 'tetsudo',
    seatsLeft: 9,
    fee: '¥2,400 (includes one tea-tail)',
    summary: 'Four full vinyl sides introduced by Daichi Fujimoto with smoked hojicha and soba infusions.',
  },
  {
    id: 'g4',
    date: 'Dec 19',
    time: '14:00-16:00',
    title: 'Mashiko Ash-Glaze Vessel Trunk Show and Talk',
    yard: 'Seien Kawabata',
    yardSlug: 'kawabata',
    seatsLeft: 12,
    fee: 'Free entry',
    summary: 'Meet potter Renji Sato and inspect forty one-off mugs glazed with SEIEN coffee chaff ash.',
  },
  {
    id: 'g5',
    date: 'Dec 22',
    time: '08:30-10:00',
    title: 'Winter Solstice Quiet Pour and Binchotan Toast',
    yard: 'Seien Kirigaoka',
    yardSlug: 'kirigaoka',
    seatsLeft: 5,
    fee: '¥2,800',
    summary: 'Early-morning yuzu-scented tea and hearth bread as first winter light crosses the moss cloister.',
  },
];

export const ARTISANS: Artisan[] = [
  {
    name: 'Kenji Morimoto',
    role: 'Co-Founder and Spatial Architect',
    yard: 'All three yards',
    bio: 'Trained in Kanazawa sukiya-zukuri timber carpentry and acoustic concrete architecture. Designs each courtyard spatial sequence, lighting curve, and kiln vessel specification.',
    photo: {
      code: 'A01',
      label: 'A01 / Kenji Morimoto inspecting cedar joinery profile in workshop',
      caption: 'Candid profile beside hand-planed hinoki beam and architectural scale drawings',
      ratio: '3 / 4',
      tints: ['#4B534E', '#1E2320'],
      category: 'craft',
    },
  },
  {
    name: 'Sora Takahashi',
    role: 'Co-Founder, Tea Agronomist and Head Roaster',
    yard: 'Kawabata and Kirigaoka',
    bio: 'Grew up among Wazuka Valley tea terraces before apprenticing at a Kobe kissaten roastery. Oversees farm relationships, water mineralization, and weekly cast-iron roasting.',
    photo: {
      code: 'A02',
      label: 'A02 / Sora Takahashi checking roast trier beside Fuji Royal drum',
      caption: 'Hands inspecting medium-roasted beans under cool north-facing warehouse glazing',
      ratio: '3 / 4',
      tints: ['#424943', '#191D1B'],
      category: 'craft',
    },
  },
  {
    name: 'Naoko Hasegawa',
    role: 'Tea Pavilion Director',
    yard: 'Seien Kirigaoka',
    bio: 'Sixteen years in Urasenke tea study and Kyushu single-cultivar sourcing. Leads stone milling, water temperature training, and Kirigaoka seasonal tokonoma arrangements.',
    photo: {
      code: 'A03',
      label: 'A03 / Naoko Hasegawa whisking koicha in Kirigaoka sunken room',
      caption: 'Focused hands folding dark green tea paste beside woven tatami border',
      ratio: '3 / 4',
      tints: ['#365445', '#17231D'],
      category: 'craft',
    },
  },
  {
    name: 'Haruka Mizuno',
    role: 'Head Wagashi and Hearth Chef',
    yard: 'Kirigaoka and Kawabata',
    bio: 'Former Kyoto confectionary artisan shaping seasonal nerikiri sweets and fermenting eighteen-hour milk shokupan loaves for morning counter service.',
    photo: {
      code: 'A04',
      label: 'A04 / Haruka Mizuno carving nerikiri with wooden spatula',
      caption: 'Close view of linen-wrapped bean paste shaped on pale hinoki workboard',
      ratio: '3 / 4',
      tints: ['#5D615B', '#252825'],
      category: 'craft',
    },
  },
  {
    name: 'Daichi Fujimoto',
    role: 'Acoustic and Dusk Salon Lead',
    yard: 'Seien Tetsudo',
    bio: 'Sound designer and archivist programming Tetsudo 1,420-record library and developing zero-proof botanical infusions for evening service under Arch 4.',
    photo: {
      code: 'A05',
      label: 'A05 / Daichi Fujimoto cueing vinyl LP beside cedar horn speaker',
      caption: 'Warm evening lantern light catching turntable platter and dark walnut shelving',
      ratio: '3 / 4',
      tints: ['#47473F', '#161817'],
      category: 'craft',
    },
  },
  {
    name: 'Renji Sato',
    role: 'Partner Ceramicist (Mashiko)',
    yard: 'Kiln Collaborator',
    bio: 'Third-generation wood-kiln potter translating SEIEN roasted coffee chaff into matte ash glazes and throwing custom-rim pour-over cups.',
    photo: {
      code: 'A06',
      label: 'A06 / Renji Sato trimming stoneware cup foot on kick wheel',
      caption: 'Clay-dusted hands shaping raw stoneware mug rim in sunlit Mashiko studio',
      ratio: '3 / 4',
      tints: ['#555C57', '#212523'],
      category: 'craft',
    },
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    title: 'Senior Flannel-Drip Barista',
    yard: 'Seien Kawabata',
    type: 'Full-time',
    summary: 'Lead morning calibration, train junior pour-over staff, and host Friday open cuppings.',
  },
  {
    title: 'Tea Counter Host',
    yard: 'Seien Kirigaoka',
    type: 'Full-time',
    summary: 'Prepare stone-milled koicha and ice-melt gyokuro while maintaining unhurried tatami hospitality.',
  },
  {
    title: 'Evening Salon Bartender (Zero-Proof)',
    yard: 'Seien Tetsudo',
    type: 'Evening shift',
    summary: 'Craft botanical tea-tails, carve clear crystal ice, and manage unbroken LP playback from 18:00-23:00.',
  },
  {
    title: 'Morning Shokupan Baker',
    yard: 'Seien Kawabata',
    type: 'Early shift (04:30-12:30)',
    summary: 'Ferment and bake daily milk loaves and assist Haruka Mizuno with seasonal anko preparation.',
  },
];

export const ALL_PHOTO_PLATES: PhotoSlot[] = [
  HERO_PHOTOS.main,
  HERO_PHOTOS.inset,
  ...HOUSES.flatMap((h) => h.gallery.map((g) => ({ ...g, route: `/house/${h.slug}` }))),
  ...DRINKS.filter((d) => d.photo.code !== 'S02' && d.photo.code !== 'S13').map((d) => d.photo),
  JOURNAL[0].photo,
  JOURNAL[2].photo,
  ...RITUAL_COLLECTIONS.map((r) => ({ ...r.photo, route: `/house/${r.yardSlug}` })),
];

const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export const READY_PHOTOS: Record<string, string> = {
  S01: 'photos/S01.webp',
  S02: 'photos/S02.webp',
  S03: 'photos/S03.webp',
  S04: 'photos/S04.webp',
  S05: 'photos/S05.webp',
  S06: 'photos/S06.webp',
  S07: 'photos/S07.webp',
  S08: 'photos/S08.webp',
  S09: 'photos/S09.webp',
  S10: 'photos/S10.webp',
  S11: 'photos/S11.webp',
  S12: 'photos/S12.webp',
  S13: 'photos/S13.webp',
  S14: 'photos/S14.webp',
  S15: 'photos/S15.webp',
  S16: 'photos/S16.webp',
  S17: 'photos/S17.webp',
  S18: 'photos/S18.webp',
  S19: 'photos/S19.webp',
  S20: 'photos/S20.webp',
  S21: 'photos/S21.webp',
  S22: 'photos/S22.webp',
  S23: 'photos/S23.webp',
  S24: 'photos/S07.webp',
  S25: 'photos/S11.webp',
  S26: 'photos/S08.webp',
  S27: 'photos/S27.webp',
  F01: 'photos/S03.webp',
  F02: 'photos/S15.webp',
  F03: 'photos/S08.webp',
  F04: 'photos/S11.webp',
  'WSE-A': 'photos/S05.webp',
  'WSE-B': 'photos/WSE-B.webp',
  M01: 'photos/M01.webp',
  M02: 'photos/M02.webp',
  M03: 'photos/M03.webp',
  M04: 'photos/M04.webp',
  A01: 'photos/A01.webp',
  A02: 'photos/A02.webp',
  A03: 'photos/A03.webp',
  A04: 'photos/A04.webp',
  A05: 'photos/A05.webp',
  A06: 'photos/A06.webp',
  'MAP-LIGHT': 'photos/MAP-LIGHT.webp',
  'MAP-DARK': 'photos/MAP-DARK.webp',
  'FOOTER-01': 'photos/FOOTER-01.webp',
  'P-TEA-01': 'photos/P-TEA-01.webp',
  'P-COFFEE-01': 'photos/P-COFFEE-01.webp',
  'P-WAGASHI-01': 'photos/P-WAGASHI-01.webp',
  'P-DUSK-01': 'photos/P-DUSK-01.webp',
};

export const PREP_PHOTOS: Record<string, PhotoSlot> = {
  'P-TEA-01': {
    code: 'P-TEA-01',
    label: 'P-TEA-01 / Horsehair silk sifting and stone-milled Uji koicha ritual',
    caption: 'Fine horsehair sifting of stone-milled Uji matcha into a pre-warmed black Raku chawan beside a steaming cast-iron tetsubin',
    ratio: '4 / 3',
    tints: ['#2F523E', '#141B18'],
    category: 'craft',
  },
  'P-COFFEE-01': {
    code: 'P-COFFEE-01',
    label: 'P-COFFEE-01 / Hand-stitched cotton flannel nel-drip bloom',
    caption: 'Aged matte copper gooseneck pouring 84 C remineralized rainwater into an unbleached cotton flannel bloom over Mashiko stoneware',
    ratio: '4 / 3',
    tints: ['#3D4540', '#161B18'],
    category: 'craft',
  },
  'P-WAGASHI-01': {
    code: 'P-WAGASHI-01',
    label: 'P-WAGASHI-01 / Hand-carved seasonal nerikiri on planed hinoki',
    caption: 'River-stone grey nerikiri shaped with boxwood tools on planed hinoki beside dark Bizen plates and roasted black soybeans',
    ratio: '4 / 3',
    tints: ['#5A615B', '#1C221F'],
    category: 'craft',
  },
  'P-DUSK-01': {
    code: 'P-DUSK-01',
    label: 'P-DUSK-01 / Cedar acoustic horn and dusk tea-tail at Tetsudo',
    caption: 'Hand-turned cedar speaker horn, archival vinyl, and chilled smoked hojicha over clear carved ice under warm washi lantern glow',
    ratio: '4 / 3',
    tints: ['#3B3E39', '#111614'],
    category: 'craft',
  },
};

/* ---- Photo formats and widths (built by tools/make-photos.py) ---- */
let useAvif = false;
/** Resolves once we know whether this browser decodes AVIF. Await it before rendering photos. */
export const photoFormatReady: Promise<void> =
  typeof Image === 'undefined'
    ? Promise.resolve()
    : new Promise<void>((res) => {
        const t = new Image();
        t.onload = () => {
          useAvif = t.width > 0;
          res();
        };
        t.onerror = () => res();
        t.src =
          'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKW1kYXQSAAoIGAAGiAhoNCAyExlHh4Yhh5555oAAAJBAyRxhQr4=';
      });

/** True on Save-Data, 2G/3G, a reported downlink under 3 Mbps, or with ?slow in the address. */
export const slowNet: boolean = (() => {
  if (typeof navigator === 'undefined') return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string; downlink?: number } })
    .connection;
  const dl = c?.downlink ?? 0;
  return (
    !!c?.saveData ||
    /2g|3g/.test(c?.effectiveType || '') ||
    (dl > 0 && dl < 3) ||
    /[?&]slow\b/.test(location.search)
  );
})();

/** `sizes` for a frame that is `cssWidth` wide: 2x at most (1x first on slow links), 10% upscale allowed. */
export function photoSizes(cssWidth: number, sharp = !slowNet): string {
  const dpr = window.devicePixelRatio || 1;
  const eff = Math.min(dpr, sharp ? 2 : 1);
  return `${Math.max(120, Math.round((cssWidth * 0.9 * eff) / dpr))}px`;
}

const stemOf = (rel: string): string => rel.replace(/\.webp$/, '');
const ext = (): string => (useAvif ? 'avif' : 'webp');

function variant(stem: string, w: number, max: number): string {
  return `${BASE_URL}${stem}${w === max ? '' : `-${w}`}.${ext()}`;
}

/** Full-size file for a photo code, in the best format this browser decodes. */
export function photoUrl(code: string): string | null {
  const rel = READY_PHOTOS[code];
  return rel ? `${BASE_URL}${stemOf(rel)}.${ext()}` : null;
}

/** srcset (w descriptors) for a photo code or a bare stem such as `photos/shoji-courtyard`. */
export function photoSrcset(codeOrStem: string): string | null {
  const stem = READY_PHOTOS[codeOrStem] ? stemOf(READY_PHOTOS[codeOrStem]) : codeOrStem;
  const widths = PHOTO_WIDTHS[stem.replace(/^photos\//, '')];
  if (!widths) return null;
  const max = widths[widths.length - 1];
  return widths.map((w) => `${variant(stem, w, max)} ${w}w`).join(', ');
}

/** Ready-made attributes for an <img> that shows photo `code`. */
export function photoImgAttrs(codeOrStem: string, sizes: string): string {
  const stem = READY_PHOTOS[codeOrStem] ? stemOf(READY_PHOTOS[codeOrStem]) : codeOrStem;
  const widths = PHOTO_WIDTHS[stem.replace(/^photos\//, '')];
  const srcset = photoSrcset(codeOrStem);
  if (!widths || !srcset) return `src="${BASE_URL}${stem}.${ext()}"`;
  const mid = widths.find((w) => w >= 800) ?? widths[widths.length - 1];
  return `src="${variant(stem, mid, widths[widths.length - 1])}" srcset="${srcset}" sizes="${sizes}"`;
}

/* Fallback until the loader measures the frame and writes exact sizes. */
const PH_SIZES = '(max-width: 767px) 90vw, 40vw';

export function renderPlaceholder(
  slot: PhotoSlot,
  opts?: { className?: string; showCaption?: boolean; interactive?: boolean; cursor?: string; eager?: boolean }
): string {
  const cls = opts?.className ? ` ${opts.className}` : '';
  const cursorAttr = opts?.cursor ? ` data-cursor="${opts.cursor}"` : '';
  const src = photoUrl(slot.code);
  const showCap = !src && opts?.showCaption !== false;
  const loadAttr = opts?.eager
    ? 'loading="eager" fetchpriority="high" decoding="async"'
    : 'loading="lazy" decoding="async"';

  return `
    <figure class="ph${src ? ' ph--photo' : ''}${cls}" style="--r:${slot.ratio};--a:${slot.tints[0]};--b:${slot.tints[1]};"${cursorAttr}>
      <div class="ph-in" ${src ? '' : `role="img" aria-label="Photo to come: ${escapeHtml(slot.caption)}"`}>
        ${
          src
            ? `<img class="ph-img" ${photoImgAttrs(slot.code, PH_SIZES)} alt="${escapeHtml(slot.caption)}" ${loadAttr} onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-loaded')" />`
            : ''
        }
        <span class="ph-glint" aria-hidden="true"></span>
      </div>
      ${
        showCap
          ? `<figcaption class="ph-cap"><span class="ph-code">${escapeHtml(slot.code)}</span><span class="ph-text">${escapeHtml(slot.caption)}</span></figcaption>`
          : ''
      }
    </figure>
  `;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
