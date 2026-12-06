export type CategoryId = 'tops' | 'bottoms' | 'footwear' | 'bags' | 'socks';

export interface Colorway {
  id: string;
  name: string;
  swatchHex: string;
  tagImage?: string;
  frontImage: string;
  backImage?: string;
  filterCss?: string;
}

export interface FashionItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  edition: string;
  description: string;
  specs: string[];
  sizes: string[];
  rackScale: number;
  rackTopOffset: number;
  colorways: Colorway[];
}

export const CATEGORIES: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'ALL PIECES' },
  { id: 'tops', label: 'TOPS' },
  { id: 'bottoms', label: 'PANTS' },
  { id: 'footwear', label: 'SHOES' },
  { id: 'bags', label: 'BAGS' },
  { id: 'socks', label: 'SOCKS' },
];

export const CATALOG: FashionItem[] = [
  {
    id: 'crimson-ls-shirt',
    slug: 'crimson-memory-ls-shirt',
    name: 'LIZUI CRIMSON INK LS SHIRT',
    shortName: 'Crimson Ink LS Shirt',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 165,
    edition: 'ARCHIVE 01',
    description:
      'Crisp heavyweight cotton poplin button-down featuring hand-applied crimson ink splatters across the chest pocket and cuff, finished with graphic handprint artwork across the back panel.',
    specs: [
      '280GSM combed cotton poplin',
      'Custom crimson screen and splatter treatment',
      'Mother-of-pearl front button placket',
      'Relaxed boxy tailored cut',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1,
    rackTopOffset: 0,
    colorways: [
      {
        id: 'chalk-crimson',
        name: 'CHALK / CRIMSON',
        swatchHex: '#F3F2EE',
        frontImage: '/images/shirt-crimson-front.png',
        backImage: '/images/shirt-crimson-back.png',
      },
    ],
  },
  {
    id: 'distressed-tank',
    slug: 'distressed-painted-logo-tank',
    name: 'LIZUI DISTRESSED LOGO TANK TOP',
    shortName: 'Distressed Logo Tank',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 85,
    edition: 'ARCHIVE 02',
    description:
      'Sleeveless heavyweight jersey tank finished with enzyme garment wash, raw micro-distressing at the collar and hem, paint speckles, and stencil chest branding.',
    specs: [
      '320GSM enzyme-washed cotton jersey',
      'Hand-finished collar and hem distressing',
      'Crackle water-based stencil print',
      'Drop-armhole boxy silhouette',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 0.94,
    rackTopOffset: -4,
    colorways: [
      {
        id: 'onyx-black',
        name: 'ONYX BLACK',
        swatchHex: '#1D1D1F',
        frontImage: '/images/tank-distressed-black.png',
      },
      {
        id: 'raw-bone',
        name: 'RAW BONE',
        swatchHex: '#E5DCCB',
        frontImage: '/images/tank-distressed-bone.png',
      },
    ],
  },
  {
    id: 'varsity-jacket',
    slug: 'studio-varsity-jacket-black',
    name: 'LIZUI STUDIO VARSITY JACKET',
    shortName: 'Studio Varsity Jacket',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 340,
    edition: 'ARCHIVE 03',
    description:
      'Heavy Melton wool torso paired with grained cream sleeves, striped rib-knit trim, tonal snap buttons, and raised chenille chest lettering.',
    specs: [
      '600GSM Melton wool body with pebbled sleeves',
      'Custom raised chenille chest typography',
      'Quilted satin interior lining with welt pocket',
      'Heavyweight striped rib-knit collar and cuffs',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1.04,
    rackTopOffset: -4,
    colorways: [
      {
        id: 'pitch-cream',
        name: 'BLACK / CREAM',
        swatchHex: '#18181A',
        frontImage: '/images/varsity-jacket-front.png',
      },
    ],
  },
  {
    id: 'acid-pitch-jersey',
    slug: 'acid-pitch-football-jersey',
    name: 'LIZUI ACID PITCH JERSEY',
    shortName: 'Acid Pitch Jersey',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 120,
    edition: 'ARCHIVE 04',
    description:
      'Oversized breathable micro-mesh pitch jersey in acid-lime and forest-green colorblocking with contrast V-neck rib and athletic chest crest.',
    specs: [
      '220GSM breathable athletic pinhole mesh',
      'Cut-and-sew acid-lime and forest panel construction',
      'Sublimated crest with satin-stitch border',
      'Dropped shoulder oversized fit',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 0.98,
    rackTopOffset: -2,
    colorways: [
      {
        id: 'acid-forest',
        name: 'ACID LIME / FOREST',
        swatchHex: '#9EFF00',
        frontImage: '/images/jersey-acid-front.png',
      },
      {
        id: 'charcoal-lime',
        name: 'STEALTH SLATE',
        swatchHex: '#353839',
        frontImage: '/images/jersey-acid-front.png',
        filterCss: 'saturate(0.35) contrast(1.1) brightness(0.88)',
      },
    ],
  },
  {
    id: 'double-knee-cargo',
    slug: 'double-knee-cargo-pant',
    name: 'LIZUI DOUBLE-KNEE CARGO PANT',
    shortName: 'Double-Knee Cargo Pant',
    category: 'bottoms',
    categoryLabel: 'PANTS',
    price: 195,
    edition: 'ARCHIVE 05',
    description:
      'Wide-leg utility cargo trousers crafted from stone-washed charcoal duck canvas with articulated double-knee paneling, bellows pockets, and matte metal rivets.',
    specs: [
      '14oz stone-washed cotton duck canvas',
      'Reinforced double-knee and bellows cargo pockets',
      'Brushed metal tack button and YKK zip fly',
      'Relaxed straight-wide leg opening',
    ],
    sizes: ['28', '30', '32', '34'],
    rackScale: 1.02,
    rackTopOffset: 4,
    colorways: [
      {
        id: 'washed-charcoal',
        name: 'WASHED CHARCOAL',
        swatchHex: '#434548',
        frontImage: '/images/pants-cargo-charcoal.png',
      },
      {
        id: 'field-olive',
        name: 'FIELD OLIVE',
        swatchHex: '#4E5440',
        frontImage: '/images/pants-cargo-charcoal.png',
        filterCss: 'sepia(0.32) hue-rotate(42deg) saturate(1.15) brightness(0.95)',
      },
    ],
  },
  {
    id: 'utility-crossbody-bag',
    slug: 'utility-crossbody-tote',
    name: 'LIZUI UTILITY CROSSBODY BAG',
    shortName: 'Utility Crossbody Bag',
    category: 'bags',
    categoryLabel: 'BAGS',
    price: 155,
    edition: 'ARCHIVE 06',
    description:
      'Structured waxed-canvas and ballistic nylon messenger crossbody bag equipped with twin matte-silver carabiner clips, side bottle sleeves, and tonal woven branding.',
    specs: [
      'Water-resistant waxed canvas and ballistic nylon',
      'Custom matte-silver carabiner flap hardware',
      'Padded 14-inch internal sleeve and dual front pockets',
      'Adjustable heavy webbing shoulder strap',
    ],
    sizes: ['ONE SIZE'],
    rackScale: 0.92,
    rackTopOffset: -6,
    colorways: [
      {
        id: 'carbon-black',
        name: 'CARBON BLACK',
        swatchHex: '#1E1F22',
        frontImage: '/images/bag-utility-black.png',
      },
      {
        id: 'tactical-olive',
        name: 'TACTICAL OLIVE',
        swatchHex: '#4F5541',
        frontImage: '/images/bag-utility-black.png',
        filterCss: 'sepia(0.35) hue-rotate(48deg) saturate(1.1)',
      },
    ],
  },
  {
    id: 'trail-sneaker',
    slug: 'sculpted-trail-sneaker',
    name: 'LIZUI SCULPTED TRAIL SNEAKER',
    shortName: 'Sculpted Trail Sneaker',
    category: 'footwear',
    categoryLabel: 'SHOES',
    price: 260,
    edition: 'ARCHIVE 07',
    description:
      'Multi-paneled technical trail runner combining ballistic mesh, matte synthetic overlays, quick-pull acid-lime cord toggles, and high-traction lugged outsoles.',
    specs: [
      'Breathable ripstop mesh with welded TPU overlays',
      'Quick-lock speed lace system with acid-lime toggle',
      'Dual-density cushioned EVA midsole',
      'Deep-lug all-terrain rubber outsole',
    ],
    sizes: ['40', '41', '42', '43', '44'],
    rackScale: 0.9,
    rackTopOffset: -8,
    colorways: [
      {
        id: 'obsidian-lime',
        name: 'OBSIDIAN / ACID LIME',
        swatchHex: '#18181A',
        frontImage: '/images/shoes-trail-black.png',
      },
      {
        id: 'titanium-grey',
        name: 'TITANIUM GREY',
        swatchHex: '#7A7D82',
        frontImage: '/images/shoes-trail-black.png',
        filterCss: 'brightness(1.38) contrast(0.92)',
      },
    ],
  },
  {
    id: 'ribbed-crew-socks',
    slug: 'ribbed-jacquard-crew-socks',
    name: 'LIZUI RIBBED JACQUARD SOCKS',
    shortName: 'Ribbed Crew Socks',
    category: 'socks',
    categoryLabel: 'SOCKS',
    price: 28,
    edition: 'ARCHIVE 08',
    description:
      'Heavy-gauge combed cotton athletic crew socks knitted with acid-lime cuff stripes, integrated LIZUI jacquard wordmark, and cushioned terry footbed.',
    specs: [
      '82% combed cotton, 15% nylon, 3% elastane',
      'High-density jacquard cuff lettering',
      'Arch compression band and cushioned sole',
      'Pre-washed to minimize shrinkage',
    ],
    sizes: ['ONE SIZE (39-44)'],
    rackScale: 0.84,
    rackTopOffset: -8,
    colorways: [
      {
        id: 'black-acid',
        name: 'BLACK / ACID LIME',
        swatchHex: '#9EFF00',
        frontImage: '/images/socks-crew-black.png',
      },
    ],
  },
];
