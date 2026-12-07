const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export type CategoryId =
  | 'tops'
  | 'outerwear'
  | 'bottoms'
  | 'footwear'
  | 'bags'
  | 'caps'
  | 'socks';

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
  needsRailHook?: boolean;
  colorways: Colorway[];
}

export const CATEGORIES: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'ALL PIECES' },
  { id: 'tops', label: 'TOPS' },
  { id: 'outerwear', label: 'OUTERWEAR' },
  { id: 'bottoms', label: 'PANTS' },
  { id: 'footwear', label: 'SHOES' },
  { id: 'bags', label: 'BAGS' },
  { id: 'caps', label: 'CAPS' },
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
        frontImage: asset('images/shirt-crimson-front.png'),
        backImage: asset('images/shirt-crimson-back.png'),
      },
    ],
  },
  {
    id: 'acid-lightning-hoodie',
    slug: 'acid-lightning-zip-hoodie',
    name: 'LIZUI ACID LIGHTNING ZIP HOODIE',
    shortName: 'Acid Lightning Zip Hoodie',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    price: 210,
    edition: 'ARCHIVE 02',
    description:
      'Heavyweight French terry full-zip hoodie washed in deep navy with neon acid-lime lightning artwork, barbed wire motif, sleeve chain prints, and full-back scissor graphic.',
    specs: [
      '480GSM loopback cotton French terry',
      'Two-way antique silver metal front zipper',
      'Multi-layer puff and screen print artwork',
      'Double-lined structured hood',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1.02,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'navy-acid',
        name: 'NAVY / ACID LIME',
        swatchHex: '#253D63',
        frontImage: asset('images/hoodie-navy-acid-front.png'),
        backImage: asset('images/hoodie-navy-acid-back.png'),
      },
    ],
  },
  {
    id: 'rose-zip-hoodie',
    slug: 'crimson-rose-zip-hoodie',
    name: 'LIZUI ROSE ARCHIVE ZIP HOODIE',
    shortName: 'Rose Archive Zip Hoodie',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    price: 205,
    edition: 'ARCHIVE 03',
    description:
      'Boxy drop-shoulder zip hoodie featuring embroidered hood script, chain-ring and star sleeve prints, and full-back botanical frame graphics across front and rear panels.',
    specs: [
      '460GSM brushed heavyweight fleece',
      'Custom metallic zipper pull and corded drawstrings',
      'Front chest and full-back archival prints',
      'Pre-shrunk garment dye finish',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1.02,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'pitch-rose',
        name: 'PITCH BLACK',
        swatchHex: '#19191B',
        frontImage: asset('images/hoodie-black-rose-front.png'),
        backImage: asset('images/hoodie-black-rose-back.png'),
      },
      {
        id: 'heather-love',
        name: 'HEATHER GREY',
        swatchHex: '#A7AAB0',
        frontImage: asset('images/hoodie-grey-love-front.png'),
        backImage: asset('images/hoodie-grey-love-back.png'),
      },
    ],
  },
  {
    id: 'sherpa-fleece-jacket',
    slug: 'sherpa-love-fleece-jacket',
    name: 'LIZUI BOTANICAL SHERPA FLEECE',
    shortName: 'Botanical Sherpa Fleece',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    price: 255,
    edition: 'ARCHIVE 04',
    description:
      'High-pile thermal fleece zip jacket featuring contrast ripstop chest utility pocket, sleeve botanical appliques, and full-back embroidered rose artwork.',
    specs: [
      '520GSM high-pile recycled sherpa fleece',
      'Nylon ripstop chest pocket with zip closure',
      'Full mesh breathable interior lining',
      'Bound elastic cuffs and waist hem',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1.04,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'black-love',
        name: 'ONYX LOVE',
        swatchHex: '#1D1D1F',
        frontImage: asset('images/fleece-black-love-front.png'),
        backImage: asset('images/fleece-black-love-back.png'),
      },
      {
        id: 'royal-life',
        name: 'ROYAL LIFE',
        swatchHex: '#28458C',
        frontImage: asset('images/fleece-blue-life-front.png'),
        backImage: asset('images/fleece-blue-life-back.png'),
      },
    ],
  },
  {
    id: 'mountain-work-shirt',
    slug: 'mountain-crest-work-shirt',
    name: 'LIZUI MOUNTAIN CREST WORK SHIRT',
    shortName: 'Mountain Work Shirt',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 175,
    edition: 'ARCHIVE 05',
    description:
      'Structured cotton-twill utility overshirt engineered in two graphic editions: a wrap-around monochrome alpine print and a stitched botanical pocket edition.',
    specs: [
      '310GSM brushed cotton workwear twill',
      'All-over discharge or floral chest embroidery',
      'Matte tonal horn buttons',
      'Cropped boxy workwear silhouette',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1.02,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'alpine-mono',
        name: 'ALPINE MONO',
        swatchHex: '#2B2C2E',
        frontImage: asset('images/work-shirt-mountain.png'),
      },
      {
        id: 'botanical-black',
        name: 'BOTANICAL BLACK',
        swatchHex: '#18181A',
        frontImage: asset('images/work-shirt-botanical.png'),
      },
    ],
  },
  {
    id: 'rose-work-overshirt',
    slug: 'rose-twill-work-overshirt',
    name: 'LIZUI TWILL STUDIO OVERSHIRT',
    shortName: 'Twill Studio Overshirt',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 180,
    edition: 'ARCHIVE 06',
    description:
      'Tailored utility overshirt cut from dense Japanese twill across three archive finishes: indigo rose, slate script, and all-over abstract leopard.',
    specs: [
      '300GSM enzyme-washed cotton twill',
      'Twin buttoned flap chest pockets',
      'Chain-stitch sleeve and chest detailing',
      'Straight hem with side vents',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 1,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'indigo-rose',
        name: 'INDIGO ROSE',
        swatchHex: '#2F4668',
        frontImage: asset('images/work-shirt-navy-rose.png'),
      },
      {
        id: 'slate-script',
        name: 'SLATE SCRIPT',
        swatchHex: '#353B48',
        frontImage: asset('images/work-shirt-slate-floral.png'),
      },
      {
        id: 'leopard-ochre',
        name: 'LEOPARD OCHRE',
        swatchHex: '#B9A64C',
        frontImage: asset('images/work-shirt-leopard.png'),
      },
    ],
  },
  {
    id: 'resort-scissors-shirt',
    slug: 'scissors-camp-resort-shirt',
    name: 'LIZUI SCISSORS CAMP RESORT SHIRT',
    shortName: 'Scissors Resort Shirt',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 145,
    edition: 'ARCHIVE 07',
    description:
      'Open camp-collar short-sleeve shirt printed front and back with monochrome scissor-and-poppy collage artwork on fluid drape rayon.',
    specs: [
      '185GSM high-twist viscose rayon',
      'Notched Cuban camp collar',
      'Continuous front and back halftone print',
      'Relaxed summer boxy fit',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 0.98,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'noir-collage',
        name: 'NOIR COLLAGE',
        swatchHex: '#151517',
        frontImage: asset('images/shirt-resort-scissors-front.png'),
        backImage: asset('images/shirt-resort-scissors-back.png'),
      },
    ],
  },
  {
    id: 'graphic-heavy-tee',
    slug: 'archive-heavyweight-graphic-tee',
    name: 'LIZUI ARCHIVE HEAVYWEIGHT TEE',
    shortName: 'Archive Graphic Tee',
    category: 'tops',
    categoryLabel: 'TOPS',
    price: 78,
    edition: 'ARCHIVE 08',
    description:
      'Drop-shoulder 300GSM jersey tee rotating between three signature studio screen prints: Charcoal Halo Rose, Cobalt Vinyl Fist, and Chalk Brick Runner.',
    specs: [
      '300GSM ring-spun carded cotton jersey',
      'High-build plastisol and water-based inks',
      'Thick 1.2-inch ribbed mock-neck collar',
      'Oversized boxy streetwear cut',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rackScale: 0.96,
    rackTopOffset: -2,
    needsRailHook: true,
    colorways: [
      {
        id: 'charcoal-rose',
        name: 'CHARCOAL ROSE',
        swatchHex: '#333436',
        frontImage: asset('images/tee-charcoal-rose.png'),
      },
      {
        id: 'cobalt-vinyl',
        name: 'COBALT VINYL',
        swatchHex: '#435896',
        frontImage: asset('images/tee-cobalt-vinyl.png'),
      },
      {
        id: 'chalk-brick',
        name: 'CHALK BRICK',
        swatchHex: '#EAEAE6',
        frontImage: asset('images/tee-white-brick.png'),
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
    edition: 'ARCHIVE 09',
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
        frontImage: asset('images/tank-distressed-black.png'),
      },
      {
        id: 'raw-bone',
        name: 'RAW BONE',
        swatchHex: '#E5DCCB',
        frontImage: asset('images/tank-distressed-bone.png'),
      },
    ],
  },
  {
    id: 'varsity-jacket',
    slug: 'studio-varsity-jacket-black',
    name: 'LIZUI STUDIO VARSITY JACKET',
    shortName: 'Studio Varsity Jacket',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    price: 340,
    edition: 'ARCHIVE 10',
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
        frontImage: asset('images/varsity-jacket-front.png'),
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
    edition: 'ARCHIVE 11',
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
        frontImage: asset('images/jersey-acid-front.png'),
      },
      {
        id: 'charcoal-lime',
        name: 'STEALTH SLATE',
        swatchHex: '#353839',
        frontImage: asset('images/jersey-acid-front.png'),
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
    edition: 'ARCHIVE 12',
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
        frontImage: asset('images/pants-cargo-charcoal.png'),
      },
      {
        id: 'field-olive',
        name: 'FIELD OLIVE',
        swatchHex: '#4E5440',
        frontImage: asset('images/pants-cargo-charcoal.png'),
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
    edition: 'ARCHIVE 13',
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
        frontImage: asset('images/bag-utility-black.png'),
      },
      {
        id: 'tactical-olive',
        name: 'TACTICAL OLIVE',
        swatchHex: '#4F5541',
        frontImage: asset('images/bag-utility-black.png'),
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
    edition: 'ARCHIVE 14',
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
        frontImage: asset('images/shoes-trail-black.png'),
      },
      {
        id: 'titanium-grey',
        name: 'TITANIUM GREY',
        swatchHex: '#7A7D82',
        frontImage: asset('images/shoes-trail-black.png'),
        filterCss: 'brightness(1.38) contrast(0.92)',
      },
    ],
  },
  {
    id: 'camp-cap-collection',
    slug: 'five-panel-camp-cap',
    name: 'LIZUI 5-PANEL ARCHIVE CAMP CAP',
    shortName: '5-Panel Camp Cap',
    category: 'caps',
    categoryLabel: 'CAPS',
    price: 58,
    edition: 'ARCHIVE 15',
    description:
      'Structured brushed-cotton 5-panel camp cap available in Indigo Scissors and Pitch Carnation embroidery, complete with webbing strap closure and metal eyelets.',
    specs: [
      '100% brushed cotton chino twill',
      'Direct front and side-panel embroidery',
      'Adjustable nylon webbing strap and clasp',
      'Flat-bill structured 5-panel crown',
    ],
    sizes: ['ONE SIZE'],
    rackScale: 0.88,
    rackTopOffset: -4,
    needsRailHook: true,
    colorways: [
      {
        id: 'indigo-scissors',
        name: 'INDIGO SCISSORS',
        swatchHex: '#2E437A',
        frontImage: asset('images/cap-navy-scissors-front.png'),
        backImage: asset('images/cap-navy-scissors-side.png'),
      },
      {
        id: 'pitch-carnation',
        name: 'PITCH CARNATION',
        swatchHex: '#1C1D1F',
        frontImage: asset('images/cap-black-rose-front.png'),
        backImage: asset('images/cap-black-rose-side.png'),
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
    edition: 'ARCHIVE 16',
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
        frontImage: asset('images/socks-crew-black.png'),
      },
    ],
  },
];
