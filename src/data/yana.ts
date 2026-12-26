/**
 * CONTENIDO REAL — Yana Samsonova / Art & Soul
 * =============================================
 * Transcripto del sitio en producción (ysartofsoul.com): copy, obras,
 * colecciones, contacto y paleta de color son los reales de la artista.
 *
 * Las obras siguen sin fotografía: usan el mismo lienzo generativo
 * (`palette` + `seed`) que el resto del sitio, con paletas extraídas de los
 * degradados reales de ysartofsoul.com. Cuando haya fotos, añadir
 * `image: "/yana/obra-x.jpg"` y `components/yana/Artwork.tsx` las usa en
 * lugar del generativo.
 */

export type Palette = {
  /** Color de fondo del lienzo. */
  base: string;
  /** Colores de las manchas, de la más oscura a la más clara. */
  layers: string[];
  /** Color de los trazos finos superpuestos. */
  stroke: string;
};

export type Artwork = {
  slug: string;
  title: string;
  /** Slug de la colección a la que pertenece. Agrupa el visor de colección. */
  collection: string;
  /** Frase corta en cursiva, solo la obra destacada la usa. */
  tagline?: string;
  medium: string;
  dimensions: string;
  /** Texto de sala, 1–2 frases. */
  note: string;
  available: boolean;
  /** Etiqueta de estado sobre la foto: "Vendida", "En proceso". */
  status?: string;
  /** Texto del enlace cuando no es la consulta habitual. */
  cta?: string;
  seed: number;
  palette: Palette;
  /** Ruta a la foto real. Si existe, sustituye al lienzo generativo. */
  image?: string;
  /** Píxeles reales de la foto. La ficha de obra los usa para
   *  mostrarla entera, sin recortar el cuadro. */
  width?: number;
  height?: number;
};

export type Collection = {
  slug: string;
  title: string;
  description: string;
  seed: number;
  palette: Palette;
  /** Foto real de portada. Sin ella se dibuja el degradado generativo. */
  image?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  status: string;
};

// Paletas extraídas de los degradados reales de ysartofsoul.com.
const mar: Palette = {
  base: "#0d333d",
  layers: ["#0f4a55", "#14606b", "#4f9ea6", "#dcbc8a"],
  stroke: "#f4e7d3",
};

const atardecer: Palette = {
  base: "#241531",
  layers: ["#5c2a4a", "#c2541f", "#f2941b", "#ffd98a"],
  stroke: "#ffe3a8",
};

const horizonte: Palette = {
  base: "#2a1d10",
  layers: ["#4a3320", "#7d5733", "#b98b52", "#dcbc8a"],
  stroke: "#f2ebe0",
};

const naturaleza: Palette = {
  base: "#0f1923",
  layers: ["#1d2e1a", "#31502c", "#5e8a4e", "#a8c087"],
  stroke: "#e7ebd6",
};

const realismo: Palette = {
  base: "#241531",
  layers: ["#3d1f36", "#5c2a4a", "#b98b52", "#dcbc8a"],
  stroke: "#f2ebe0",
};

export const artist = {
  name: "Yana Samsonova",
  brand: "Art & Soul",
  role: "Artista plástica en formación",
  headline: "Arte que conecta tu alma con lo que te rodea",
  subhead:
    "Obras originales en acrílico y óleo. Cada pieza es única, firmada y viaja con su certificado de autenticidad.",
  bio: [
    "Soy Yana Samsonova, artista plástica en formación. Pinto para expresar emociones, sensaciones y momentos que no siempre pueden decirse con palabras.",
    "Trabajo con acrílico y óleo, explorando el realismo, la naturaleza y la abstracción. El mar, la luz, los animales y las emociones humanas son mi principal inspiración.",
    "Cada obra es una búsqueda personal: crear imágenes que conecten, transmitan y acompañen a quien las observa.",
    "Creo en el arte como una forma de emocionar, conectar y transformar espacios.",
  ],
  closing: "Bienvenidos a mi mundo de Arte & Soul.",
  whatsapp: "+54 9 2804 61 2293",
  whatsappLink: "https://wa.me/5492804612293",
  email: "syana33.ys@gmail.com",
  instagram: "https://instagram.com/ys_artofthesoul",
  instagramHandle: "@ys_artofthesoul",
  /** Franja de confianza bajo la portada. */
  trust: [
    { title: "Obra original", detail: "Única y auténtica" },
    { title: "Firmada", detail: "Por la artista" },
    { title: "Certificado", detail: "De autenticidad" },
    { title: "Embalaje seguro", detail: "Envíos a todo el país" },
  ],
  /** Franja de condiciones, justo antes del pie. */
  footerTrust: [
    { title: "Envíos", detail: "A todo el país, con embalaje profesional." },
    { title: "Medios de pago", detail: "Transferencia, efectivo o Mercado Pago." },
    { title: "Obra única", detail: "Una vez vendida, ya no estará disponible." },
  ],
};

export const works: Artwork[] = [
  {
    slug: "entre-mar-y-arena",
    collection: "abstracto",
    title: "Entre Mar y Arena",
    tagline: "Fluir es recordar quién sos",
    medium: "Acrílico con textura y detalles en dorado",
    dimensions: "1,00 × 0,80 m",
    note: "Donde la fuerza del mar se encuentra con la calma de la tierra. Texturas que invitan a sentir y líneas doradas que representan los caminos del alma. Pensada para espacios que buscan armonía, energía y sofisticación.",
    available: true,
    seed: 4471,
    palette: mar,
    image: "/yana/obras/entre-mar-y-arena.jpg",
    width: 1131,
    height: 1400,
  },
  {
    slug: "atardecer-sobre-el-mar",
    collection: "realismo",
    title: "Atardecer sobre el mar",
    medium: "Acrílico sobre lienzo",
    dimensions: "60 × 80 cm",
    note: "Una escena marina llena de luz y movimiento.",
    available: true,
    seed: 2087,
    palette: mar,
    image: "/yana/obras/atardecer-sobre-el-mar.jpg",
    width: 566,
    height: 789,
  },
  {
    slug: "hacia-el-horizonte",
    collection: "figurativo-contemporaneo",
    title: "Hacia el Horizonte",
    medium: "Óleo y acrílico sobre lienzo",
    dimensions: "50 × 70 cm",
    note: "Una obra que invita a soltar, confiar y seguir.",
    available: true,
    seed: 1042,
    palette: realismo,
    image: "/yana/obras/hacia-el-horizonte.jpg",
    width: 835,
    height: 1220,
  },
  {
    slug: "abundancia-en-cristal",
    collection: "naturaleza-muerta",
    title: "Abundancia en Cristal",
    medium: "Acrílico sobre lienzo",
    dimensions: "60 × 100 cm",
    note: "Una obra que celebra la generosidad de la naturaleza y la elegancia de los pequeños rituales compartidos.",
    available: true,
    seed: 5310,
    palette: naturaleza,
    image: "/yana/obras/abundancia-en-cristal.jpg",
    width: 829,
    height: 1348,
  },
  {
    slug: "donde-nace-la-calma",
    collection: "realismo",
    title: "Donde Nace la Calma",
    medium: "Óleo sobre tela",
    dimensions: "70 × 80 cm",
    note: "El horizonte como punto de encuentro entre el cielo y el océano: serenidad, amplitud y contemplación.",
    available: true,
    seed: 6180,
    palette: mar,
    image: "/yana/obras/donde-nace-la-calma.jpg",
    width: 807,
    height: 716,
  },
  {
    slug: "el-guardian-de-la-noche",
    collection: "realismo",
    title: "El Guardián de la Noche",
    medium: "Óleo sobre tela",
    dimensions: "60 × 70 cm",
    note: "Un retrato felino de paleta casi monocromática, donde los ojos dorados se vuelven todo el protagonismo.",
    available: false,
    status: "Vendida",
    cta: "Encargar una obra inspirada en esta",
    seed: 7310,
    palette: realismo,
    image: "/yana/obras/el-guardian-de-la-noche.jpg",
    width: 1400,
    height: 1204,
  },
  {
    slug: "mirada-salvaje",
    collection: "realismo",
    title: "Mirada Salvaje",
    medium: "Óleo sobre tela",
    dimensions: "60 × 80 cm",
    note: "Un leopardo en primer plano cuya mirada transmite fuerza, concentración y libertad indomable.",
    available: false,
    status: "En proceso",
    cta: "Obra en proceso",
    seed: 8120,
    palette: realismo,
    image: "/yana/obras/mirada-salvaje.jpg",
    width: 703,
    height: 925,
  },
  {
    slug: "mirada-de-ebano",
    collection: "realismo",
    title: "Mirada de Ébano",
    medium: "Óleo sobre lienzo",
    dimensions: "120 × 80 cm",
    note: "Una pantera negra de ojos verdes entre la vegetación: elegancia, independencia y fuerza silenciosa.",
    available: false,
    status: "En proceso",
    cta: "Obra en proceso",
    seed: 8890,
    palette: realismo,
    image: "/yana/obras/mirada-de-ebano.jpg",
    width: 1280,
    height: 720,
  },
  {
    slug: "dos-plumas",
    collection: "abstracto",
    title: "Dos Plumas",
    medium: "Acrílico sobre lienzo",
    dimensions: "30 × 80 cm",
    note: "Una obra delicada que celebra la ligereza y el equilibrio: dos plumas suspendidas evocan libertad, alma y el vínculo sutil entre lo terrenal y lo espiritual.",
    available: true,
    seed: 3340,
    palette: naturaleza,
    image: "/yana/obras/dos-plumas.jpg",
    width: 506,
    height: 984,
  },
  {
    slug: "marea-dorada",
    collection: "realismo",
    title: "Marea Dorada",
    medium: "Acrílico sobre lienzo",
    dimensions: "50 × 100 cm",
    note: "El mar en su instante más luminoso: olas y arena dorada se funden en una escena que transmite calma, movimiento y la belleza serena del paisaje costero.",
    available: true,
    seed: 4910,
    palette: mar,
    image: "/yana/obras/marea-dorada.jpg",
    width: 924,
    height: 1400,
  },
  {
    slug: "abundancia-natural",
    collection: "naturaleza-muerta",
    title: "Abundancia Natural",
    medium: "Acrílico sobre lienzo (tríptico)",
    dimensions: "150 × 100 cm",
    note: "Un tríptico que celebra la naturaleza a través de manzanas, uvas y hojas envueltas en un movimiento orgánico que guía la mirada entre paneles. Las uvas simbolizan prosperidad y unión; las manzanas, vida y renovación.",
    available: true,
    seed: 5560,
    palette: naturaleza,
    image: "/yana/obras/abundancia-natural.jpg",
    width: 1400,
    height: 849,
  },
];

export const collections: Collection[] = [
  {
    slug: "realismo",
    title: "Realismo",
    description: "El mar, los animales y la naturaleza, retratados con fidelidad y detalle.",
    seed: 7310,
    palette: realismo,
    image: "/yana/obras/el-guardian-de-la-noche.jpg",
  },
  {
    slug: "figurativo-contemporaneo",
    title: "Figurativo contemporáneo",
    description: "Realismo estilizado, con influencias expresivas.",
    seed: 1042,
    palette: realismo,
    image: "/yana/obras/hacia-el-horizonte.jpg",
  },
  {
    slug: "abstracto",
    title: "Abstracto",
    description: "Formas y color libres, más allá de la representación literal.",
    seed: 4471,
    palette: mar,
    image: "/yana/obras/entre-mar-y-arena.jpg",
  },
  {
    slug: "naturaleza-muerta",
    title: "Naturaleza Muerta",
    description: "Objetos y frutos cotidianos, elevados a protagonistas.",
    seed: 5310,
    palette: naturaleza,
    image: "/yana/obras/abundancia-en-cristal.jpg",
  },
];

/** Retrato / imagen que acompaña la sección «La artista». */
export const portraitShot = {
  slug: "la-artista",
  title: "Yana Samsonova",
  seed: 9142,
  palette: realismo,
};

export const blogPosts: BlogPost[] = [
  {
    slug: "arte-y-decoracion",
    title: "Arte y decoración",
    excerpt:
      "Cómo elegir una obra según la luz, el tamaño de la pared y los colores que ya tenés en casa.",
    status: "Próximamente",
  },
  {
    slug: "proceso-creativo",
    title: "Proceso creativo",
    excerpt:
      "Del boceto a la última capa: cómo nace una obra con textura y por qué cada una lleva su tiempo.",
    status: "Próximamente",
  },
];
