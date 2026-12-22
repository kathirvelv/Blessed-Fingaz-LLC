export const BUSINESS = {
  name: 'Blessed Fingaz LLC',
  shortName: 'Blessed Fingaz',
  tagline: 'Precision Hair Artistry & Healthy Hair Care',
  category: 'Independent Hair Salon',
  phoneDisplay: '+1 (919) 396-8118',
  phoneHref: 'tel:+19193968118',
  street: '2739 NC-55 Ste 208',
  city: 'Cary',
  state: 'NC',
  zip: '27519',
  country: 'United States',
  fullAddress: '2739 NC-55 Ste 208, Cary, NC 27519, United States',
  serviceArea: 'Cary & Morrisville, NC',
  coordinates: {
    lat: 35.7855638,
    lng: -78.871416,
  },
  mapsUrl:
    'https://www.google.com/maps/place/Blessed+Fingaz+LLC/data=!4m7!3m6!1s0x89aced1b251af73b:0xedc21d095b0b8f58!8m2!3d35.7855638!4d-78.871416!16s%2Fg%2F11nbmxw9tx!19sChIJO_caJRvtrIkRWI8LWwkdwu0',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=35.7855638,-78.871416',
  embedMapUrl:
    'https://maps.google.com/maps?q=35.7855638,-78.871416&z=15&output=embed',
  appointmentNote: 'By appointment — call to confirm availability & custom quotes.',
};

export const SERVICE_CATEGORIES = [
  'All',
  'Braids & Protective',
  'Locs & Natural',
  'Styling & Silk Press',
  'Care & Treatments',
];

export const SERVICES = [
  {
    id: 'knotless-braids',
    category: 'Braids & Protective',
    title: 'Knotless Box Braids',
    duration: 'Consultation / Varies by size',
    priceNote: 'Call for quote',
    description:
      'Lightweight, tension-free knotless braids with razor-clean parting designed to protect your natural edges and move effortlessly from day one.',
    highlights: ['Gentle on scalp & edges', 'Small, medium & large parting', 'Custom length options'],
    image: '/images/style-braids.jpg',
    imageAlt: 'Sleek knotless box braids with precision parting',
    featured: true,
  },
  {
    id: 'stitch-braids',
    category: 'Braids & Protective',
    title: 'Stitch & Feed-In Braids',
    duration: 'Consultation / Varies by pattern',
    priceNote: 'Call for quote',
    description:
      'Sculpted, symmetrical stitch cornrows and sleek feed-in designs crafted for bold definition, neat longevity, and a polished finish.',
    highlights: ['Custom geometric patterns', 'Smooth sleek tucking', 'Optional subtle cuffs'],
    image: '/images/style-stitch.jpg',
    imageAlt: 'Precision geometric stitch cornrow braids',
    featured: true,
  },
  {
    id: 'loc-retwist',
    category: 'Locs & Natural',
    title: 'Loc Maintenance & Styling',
    duration: 'Consultation / Full session',
    priceNote: 'Call for quote',
    description:
      'Cleanse, palm-roll or interlocking maintenance, and elevated updo or two-strand styling tailored to nurture strong, thriving locs.',
    highlights: ['Clarifying scalp cleanse', 'Neat tension-balanced retwist', 'Updo & barrel styling'],
    image: '/images/style-locs.jpg',
    imageAlt: 'Sculpted healthy locs styled in a crown updo',
    featured: true,
  },
  {
    id: 'silk-press',
    category: 'Styling & Silk Press',
    title: 'Signature Silk Press & Blowout',
    duration: '90–120 mins approx.',
    priceNote: 'Call for quote',
    description:
      'Deep hydration wash, heat-protected tension blowout, and glass-smooth press that delivers bouncy movement and luminous natural shine.',
    highlights: ['Moisture-balanced prep', 'Heat protection priority', 'Trim available upon request'],
    image: '/images/style-silkpress.jpg',
    imageAlt: 'Glossy silky-smooth blowout and silk press hairstyle',
    featured: true,
  },
  {
    id: 'curl-definition',
    category: 'Styling & Silk Press',
    title: 'Natural Curl Sculpt & Finish',
    duration: '60–90 mins approx.',
    priceNote: 'Call for quote',
    description:
      'Customized wash-and-go styling, twist-outs, and dimensional curl framing designed to maximize bounce, hydration, and frizz control.',
    highlights: ['Custom curl cream layering', 'Diffused volume finish', 'Frizz-resistant sealing'],
    image: '/images/style-curls.jpg',
    imageAlt: 'Defined voluminous curls with warm honey-bronze highlights',
    featured: false,
  },
  {
    id: 'scalp-ritual',
    category: 'Care & Treatments',
    title: 'Restorative Scalp & Hydration Ritual',
    duration: '45–60 mins approx.',
    priceNote: 'Call for quote',
    description:
      'A calming botanical oil massage paired with warm steam therapy and a nourishing mask to reset the scalp and revive dry, stressed strands.',
    highlights: ['Botanical oil scalp massage', 'Deep conditioning mask', 'Ideal pre-braid prep'],
    image: '/images/ritual-care.jpg',
    imageAlt: 'Amber botanical hair oil, wooden comb, and spa towels on travertine',
    featured: false,
  },
  {
    id: 'protective-takedown',
    category: 'Care & Treatments',
    title: 'Gentle Takedown & Detangling',
    duration: 'Consultation / By style',
    priceNote: 'Call for quote',
    description:
      'Patient, breakage-minimizing braid or style removal followed by methodical detangling and a refreshing moisture treatment.',
    highlights: ['Minimal shedding technique', 'Thorough buildup removal', 'Ready for next install'],
    image: '/images/studio-suite.jpg',
    imageAlt: 'Private luxury styling chair and arched brushed-gold mirror',
    featured: false,
  },
  {
    id: 'private-consultation',
    category: 'Locs & Natural',
    title: 'One-on-One Hair Consultation',
    duration: '15–20 mins',
    priceNote: 'Call to schedule',
    description:
      'Review your hair goals, texture history, protective style timeline, and maintenance plan before your full appointment in Suite 208.',
    highlights: ['Personalized style roadmap', 'Exact quote & timing', 'Prep checklist included'],
    image: '/images/hero-salon.jpg',
    imageAlt: 'Warm minimalist interior of Blessed Fingaz LLC salon',
    featured: false,
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Waist-Length Knotless Braids',
    category: 'Braids',
    caption: 'Clean parting with feather-light tension and natural movement.',
    image: '/images/style-braids.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-2',
    title: 'Sculpted Loc Crown Updo',
    category: 'Locs',
    caption: 'Refreshed retwist finished into an editorial formal silhouette.',
    image: '/images/style-locs.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-3',
    title: 'Luminous Silk Press',
    category: 'Silk Press',
    caption: 'Mirror-like gloss and soft bounce built on healthy hydration.',
    image: '/images/style-silkpress.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-4',
    title: 'Geometric Stitch Cornrows',
    category: 'Braids',
    caption: 'Precision stitch work accented with minimalist brushed-gold cuffs.',
    image: '/images/style-stitch.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-5',
    title: 'Honey-Bronze Defined Curls',
    category: 'Natural',
    caption: 'Voluminous curl definition glowing with soft warmth.',
    image: '/images/style-curls.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    title: 'Botanical Scalp Care Ritual',
    category: 'Studio',
    caption: 'Restorative treatment prep using gentle combs and warm linens.',
    image: '/images/ritual-care.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-7',
    title: 'Private Suite 208 Chair',
    category: 'Studio',
    caption: 'An intimate, quiet Cary studio tailored for unhurried care.',
    image: '/images/studio-suite.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-8',
    title: 'The Sanctuary Space',
    category: 'Studio',
    caption: 'Warm light, calm textures, and dedicated one-on-one attention.',
    image: '/images/hero-salon.jpg',
    aspect: 'landscape',
  },
];

export const PILLARS = [
  {
    number: '01',
    title: 'Healthy Hair First',
    description:
      'Every style begins with scalp wellness, gentle tension, and hydration so your hair looks as vibrant after takedown as it does the day you leave.',
  },
  {
    number: '02',
    title: 'Architectural Parting',
    description:
      'Crisp symmetry and thoughtful sectioning define our signature finish — whether you book sleek knotless braids, stitch patterns, or loc work.',
  },
  {
    number: '03',
    title: 'Calm Suite Experience',
    description:
      'Located privately inside 2739 NC-55 Ste 208 in Cary, you receive focused one-on-one artistry without the rush of a crowded walk-in floor.',
  },
];

export const FAQS = [
  {
    question: 'Where is Blessed Fingaz LLC located?',
    answer:
      'We are located at 2739 NC-55 Ste 208, Cary, NC 27519 — conveniently accessible for guests coming from Cary, Morrisville, and surrounding Triangle neighborhoods.',
  },
  {
    question: 'How do I book an appointment or get a service quote?',
    answer:
      'Call us directly at +1 (919) 396-8118 or send an appointment request through our Contact page. Because braiding, locs, and silk press pricing varies with length, density, and style detail, we confirm final quotes and prep tips personally before your visit.',
  },
  {
    question: 'How should I prepare my hair before arriving?',
    answer:
      'When we confirm your appointment, we will let you know whether to arrive freshly cleansed and blown out or if a wash and scalp treatment is included in your session.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer:
      'To give every client dedicated, unhurried time in Suite 208, appointments are strongly recommended. Give us a quick call at +1 (919) 396-8118 to check same-day availability.',
  },
];
