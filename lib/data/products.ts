import type { Product } from "./types";

const UNSPLASH = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products: Product[] = [
  {
    id: "atlas-runner-01",
    slug: "atlas-runner-bone",
    brand: "Atlas",
    category: "runner",
    price: 138,
    currency: "USD",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorway: { en: "Bone / Sand", es: "Hueso / Arena" },
    name: {
      en: "Atlas Runner — Bone",
      es: "Atlas Runner — Hueso",
    },
    description: {
      en: "A daily runner built on a firm foam midsole and breathable mesh upper. True to size, neutral ride, soft heel hold.",
      es: "Un runner para todos los días con mediasuela firme y upper de malla transpirable. Fiel a la talla, pisada neutra, talón suave.",
    },
    images: [
      {
        src: UNSPLASH("photo-1542291026-7eec264c27ff"),
        alt: {
          en: "Atlas Runner in bone colorway on a concrete surface",
          es: "Atlas Runner en color hueso sobre cemento",
        },
      },
      {
        src: UNSPLASH("photo-1606107557195-0e29a4b5b4aa"),
        alt: {
          en: "Side view of the Atlas Runner's mesh upper",
          es: "Vista lateral del upper de malla del Atlas Runner",
        },
      },
    ],
    featured: true,
    bestseller: true,
  },
  {
    id: "atlas-court-02",
    slug: "atlas-court-ivory",
    brand: "Atlas",
    category: "court",
    price: 112,
    currency: "USD",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorway: { en: "Ivory / Gum", es: "Marfil / Caramelo" },
    name: {
      en: "Atlas Court — Ivory",
      es: "Atlas Court — Marfil",
    },
    description: {
      en: "A low-profile court classic in full-grain leather with a gum outsole. Cleans up with a damp cloth and ages well.",
      es: "Un clásico de cancha de perfil bajo en cuero plena flor con suela de caramelo. Se limpia con paño húmedo y envejece bien.",
    },
    images: [
      {
        src: UNSPLASH("photo-1552346154-21d32810aba3"),
        alt: {
          en: "Pair of ivory court sneakers on a light background",
          es: "Par de zapatillas de cancha marfil sobre fondo claro",
        },
      },
      {
        src: UNSPLASH("photo-1515347619252-60a4bf4fff4f"),
        alt: {
          en: "Close-up of leather upper on the Atlas Court",
          es: "Primer plano del upper de cuero del Atlas Court",
        },
      },
    ],
    featured: true,
    bestseller: true,
  },
  {
    id: "orbit-low-03",
    slug: "orbit-low-cobalt",
    brand: "Orbit",
    category: "lifestyle",
    price: 124,
    currency: "USD",
    sizes: [7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colorway: { en: "Cobalt / White", es: "Cobalto / Blanco" },
    name: {
      en: "Orbit Low — Cobalt",
      es: "Orbit Low — Cobalto",
    },
    description: {
      en: "A lifestyle low with a sculpted foam midsole and quilted suede panels. Wear with denim or cropped trousers.",
      es: "Un low lifestyle con mediasuela esculpida y paneles de ante acolchados. Combina con jeans o pantalones cortos.",
    },
    images: [
      {
        src: UNSPLASH("photo-1600185365483-26d7a4cc7519"),
        alt: {
          en: "Cobalt blue low-top sneaker on a neutral background",
          es: "Zapatilla low-top azul cobalto en fondo neutro",
        },
      },
      {
        src: UNSPLASH("photo-1560769629-975ec94e6a86"),
        alt: {
          en: "Top-down view of the Orbit Low's lacing",
          es: "Vista superior del cordón del Orbit Low",
        },
      },
    ],
    featured: true,
    newArrival: true,
  },
  {
    id: "orbit-high-04",
    slug: "orbit-high-onyx",
    brand: "Orbit",
    category: "high-top",
    price: 156,
    currency: "USD",
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorway: { en: "Onyx / Black", es: "Ónix / Negro" },
    name: {
      en: "Orbit High — Onyx",
      es: "Orbit High — Ónix",
    },
    description: {
      en: "An all-black high top with a padded collar and recycled laces. Strong silhouette, zero hardware glare.",
      es: "Un high-top todo negro con cuello acolchado y cordones reciclados. Silueta fuerte, cero brillos.",
    },
    images: [
      {
        src: UNSPLASH("photo-1608231387042-66d1773070a5"),
        alt: {
          en: "Black high-top sneaker photographed on a dark background",
          es: "High-top negro fotografiado sobre fondo oscuro",
        },
      },
      {
        src: UNSPLASH("photo-1551107696-a4b0c5a0d9a2"),
        alt: {
          en: "Detail of the Orbit High's padded collar",
          es: "Detalle del cuello acolchado del Orbit High",
        },
      },
    ],
    featured: true,
  },
  {
    id: "meridian-trail-05",
    slug: "meridian-trail-slate",
    brand: "Meridian",
    category: "runner",
    price: 168,
    currency: "USD",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colorway: { en: "Slate / Moss", es: "Pizarra / Musgo" },
    name: {
      en: "Meridian Trail — Slate",
      es: "Meridian Trail — Pizarra",
    },
    description: {
      en: "A rugged trail runner with lugged outsole and TPU cage. Handles city grit and weekend dirt roads without theater.",
      es: "Runner de trail robusto con suela con tacos y caja TPU. Aguanta la ciudad y caminos de fin de semana sin drama.",
    },
    images: [
      {
        src: UNSPLASH("photo-1595341888016-a392ef81b7de"),
        alt: {
          en: "Trail runner on a rocky surface",
          es: "Runner de trail sobre superficie rocosa",
        },
      },
      {
        src: UNSPLASH("photo-1520256862855-398228c41684"),
        alt: {
          en: "Close-up of a trail sneaker's lugged outsole",
          es: "Primer plano de la suela con tacos de un runner trail",
        },
      },
    ],
    featured: true,
    newArrival: true,
  },
  {
    id: "meridian-lo-06",
    slug: "meridian-lo-clay",
    brand: "Meridian",
    category: "lifestyle",
    price: 118,
    currency: "USD",
    sizes: [7, 7.5, 8, 9, 9.5, 10, 11],
    colorway: { en: "Clay / Cream", es: "Arcilla / Crema" },
    name: {
      en: "Meridian Lo — Clay",
      es: "Meridian Lo — Arcilla",
    },
    description: {
      en: "A warm-toned low with nubuck overlays and a flat foam midsole. Sits between runner and casual.",
      es: "Un low en tonos cálidos con refuerzos de nobuk y mediasuela plana. Entre runner y casual.",
    },
    images: [
      {
        src: UNSPLASH("photo-1549298916-b41d501d3772"),
        alt: {
          en: "Warm-toned low sneaker on a textured surface",
          es: "Zapatilla low en tono cálido sobre textura",
        },
      },
      {
        src: UNSPLASH("photo-1556906781-9a412961c28c"),
        alt: {
          en: "Side view of a nubuck sneaker",
          es: "Vista lateral de zapatilla de nobuk",
        },
      },
    ],
    bestseller: true,
  },
  {
    id: "halo-clean-07",
    slug: "halo-clean-white",
    brand: "Halo",
    category: "court",
    price: 98,
    currency: "USD",
    sizes: [6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colorway: { en: "Triple White", es: "Blanco total" },
    name: {
      en: "Halo Clean — White",
      es: "Halo Clean — Blanco",
    },
    description: {
      en: "Our minimalist white sneaker: full-grain leather, tonal stitching, and a low, comfortable last.",
      es: "Nuestra zapatilla blanca minimalista: cuero plena flor, costuras al tono y horma baja cómoda.",
    },
    images: [
      {
        src: UNSPLASH("photo-1514989940723-e8e51635b782"),
        alt: {
          en: "All-white leather sneaker on a white studio background",
          es: "Zapatilla de cuero blanco total en fondo blanco de estudio",
        },
      },
      {
        src: UNSPLASH("photo-1579338559194-a162d19bf842"),
        alt: {
          en: "Detail of stitching on a white leather sneaker",
          es: "Detalle de costuras en zapatilla de cuero blanco",
        },
      },
    ],
    bestseller: true,
  },
  {
    id: "halo-sprint-08",
    slug: "halo-sprint-rust",
    brand: "Halo",
    category: "runner",
    price: 148,
    currency: "USD",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorway: { en: "Rust / Cream", es: "Óxido / Crema" },
    name: {
      en: "Halo Sprint — Rust",
      es: "Halo Sprint — Óxido",
    },
    description: {
      en: "A lively runner with a carbon-plate-free propulsive foam. Good for daily miles, not marketing claims.",
      es: "Un runner ágil con espuma propulsiva sin placa de carbono. Bueno para correr a diario, no para promesas de marketing.",
    },
    images: [
      {
        src: UNSPLASH("photo-1491553895911-0055eca6402d"),
        alt: {
          en: "Running shoes laid on a concrete floor",
          es: "Zapatillas de running sobre suelo de cemento",
        },
      },
      {
        src: UNSPLASH("photo-1544441893-675973e31985"),
        alt: {
          en: "Close-up of a running shoe's foam midsole",
          es: "Primer plano de mediasuela de espuma",
        },
      },
    ],
    newArrival: true,
  },
  {
    id: "pulse-low-09",
    slug: "pulse-low-graphite",
    brand: "Pulse",
    category: "lifestyle",
    price: 128,
    currency: "USD",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 11],
    colorway: { en: "Graphite / Silver", es: "Grafito / Plata" },
    name: {
      en: "Pulse Low — Graphite",
      es: "Pulse Low — Grafito",
    },
    description: {
      en: "A clean graphite low with reflective heel tab. Subtle tech details on a wearable silhouette.",
      es: "Un low grafito limpio con talón reflectivo. Detalles técnicos sutiles en una silueta usable.",
    },
    images: [
      {
        src: UNSPLASH("photo-1539185441755-769473a23570"),
        alt: {
          en: "Graphite-colored sneaker on a plain background",
          es: "Zapatilla color grafito en fondo plano",
        },
      },
      {
        src: UNSPLASH("photo-1597248881519-db089d3744a5"),
        alt: {
          en: "Top-down view of a dark gray sneaker",
          es: "Vista superior de zapatilla gris oscuro",
        },
      },
    ],
  },
  {
    id: "pulse-mid-10",
    slug: "pulse-mid-sage",
    brand: "Pulse",
    category: "high-top",
    price: 142,
    currency: "USD",
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorway: { en: "Sage / Bone", es: "Salvia / Hueso" },
    name: {
      en: "Pulse Mid — Sage",
      es: "Pulse Mid — Salvia",
    },
    description: {
      en: "A mid-top in muted sage canvas with a soft suede toe box. Quiet confidence, easy to pair.",
      es: "Un mid-top en lona verde salvia con puntera de ante. Confianza silenciosa, fácil de combinar.",
    },
    images: [
      {
        src: UNSPLASH("photo-1587563871167-1ee9c731aefb"),
        alt: {
          en: "Mid-top sneaker in a soft green tone",
          es: "Mid-top en tono verde suave",
        },
      },
      {
        src: UNSPLASH("photo-1511556820780-d912e42b4980"),
        alt: {
          en: "Side detail of a canvas mid-top sneaker",
          es: "Detalle lateral de mid-top de lona",
        },
      },
    ],
    newArrival: true,
  },
  {
    id: "nova-classic-11",
    slug: "nova-classic-navy",
    brand: "Nova",
    category: "court",
    price: 108,
    currency: "USD",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colorway: { en: "Navy / White", es: "Azul marino / Blanco" },
    name: {
      en: "Nova Classic — Navy",
      es: "Nova Classic — Azul marino",
    },
    description: {
      en: "A navy leather court classic with a white side stripe. Clean, versatile, and quietly retro.",
      es: "Un clásico de cancha en cuero azul marino con banda lateral blanca. Limpio, versátil y discretamente retro.",
    },
    images: [
      {
        src: UNSPLASH("photo-1525966222134-fcfa99b8ae77"),
        alt: {
          en: "Navy and white court sneaker from a three-quarter angle",
          es: "Zapatilla de cancha azul marino y blanca en ángulo tres cuartos",
        },
      },
      {
        src: UNSPLASH("photo-1605348532760-6753d2c43329"),
        alt: {
          en: "Pair of navy court sneakers laid on paper",
          es: "Par de zapatillas azul marino sobre papel",
        },
      },
    ],
  },
  {
    id: "nova-trail-12",
    slug: "nova-trail-olive",
    brand: "Nova",
    category: "runner",
    price: 174,
    currency: "USD",
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorway: { en: "Olive / Bronze", es: "Oliva / Bronce" },
    name: {
      en: "Nova Trail — Olive",
      es: "Nova Trail — Oliva",
    },
    description: {
      en: "An off-road runner with a protective TPU mudguard and aggressive lug outsole. Built for weekends.",
      es: "Runner off-road con refuerzo TPU y suela de tacos agresivos. Hecho para los fines de semana.",
    },
    images: [
      {
        src: UNSPLASH("photo-1460353581641-37baddab0fa2"),
        alt: {
          en: "Olive trail runner on a wooden surface",
          es: "Runner de trail oliva sobre superficie de madera",
        },
      },
      {
        src: UNSPLASH("photo-1542280756-74b2f55e73ab"),
        alt: {
          en: "Outdoor shot of a trail sneaker on leaves",
          es: "Toma al aire libre de runner trail sobre hojas",
        },
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 6): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getBestsellers(limit = 4): Product[] {
  return products.filter((p) => p.bestseller).slice(0, limit);
}

export function getNewArrivals(limit = 4): Product[] {
  return products.filter((p) => p.newArrival).slice(0, limit);
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProduct(slug);
  if (!current) return [];
  return products
    .filter((p) => p.slug !== slug && p.category === current.category)
    .slice(0, limit);
}
