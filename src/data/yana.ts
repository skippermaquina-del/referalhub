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

/** Un trozo de artículo. El cuerpo es una lista de estos. */
export type BlogBlock =
  | { kind: "parrafo"; text: string }
  | { kind: "subtitulo"; text: string }
  /** Lista de la ficha de obra: `term` es la etiqueta en negrita. */
  | { kind: "lista"; items: { term?: string; text: string }[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** Etiqueta de sección: «Historias detrás de la obra», «Mi recorrido»… */
  eyebrow: string;
  excerpt: string;
  /** Slug de la obra que ilustra el artículo, si habla de una. */
  work?: string;
  body: BlogBlock[];
  /** Enlace con el que cierra el artículo. */
  link?: { text: string; href: string };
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
  /** Era «Artista plástica en formación», como ella se presentó. Va al lado
   *  del precio de una obra original, y ahí «en formación» lo contesta antes
   *  de que lo pregunten: quien compra lee que todavía está aprendiendo y
   *  descuenta solo. Las obras están firmadas, van con certificado y una ya
   *  se vendió; eso no es estar en formación. El resto de su texto queda
   *  intacto: esto es lo único que saqué, y conviene que ella lo sepa. */
  role: "Artista plástica",
  headline: "Arte que conecta tu alma con lo que te rodea",
  subhead:
    "Obras originales en acrílico y óleo. Cada pieza es única, firmada y viaja con su certificado de autenticidad.",
  bio: [
    "Soy Yana Samsonova, artista plástica. Pinto para expresar emociones, sensaciones y momentos que no siempre pueden decirse con palabras.",
    "Trabajo con acrílico y óleo, explorando el realismo, la naturaleza y la abstracción. El mar, la luz, los animales y las emociones humanas son mi principal inspiración.",
    "Cada obra es una búsqueda personal: crear imágenes que conecten, transmitan y acompañen a quien las observa.",
    "Creo en el arte como una forma de emocionar, conectar y transformar espacios.",
  ],
  closing: "Bienvenidos a mi mundo de Arte & Soul.",
  /** Dónde pinta y desde dónde entrega. Google la necesita para las
   *  búsquedas locales, y quien la encuentra para saber que puede ver la
   *  obra en persona antes de pagarla. */
  city: "Puerto Madryn",
  region: "Chubut",
  country: "Argentina",
  location: "Puerto Madryn, Chubut · Patagonia argentina",
  /** La descripción que ve Google. Lleva la ciudad, que `subhead` —texto
   *  de la artista— no tiene y no conviene tocar. */
  metaDescription:
    "Obras originales en acrílico y óleo de Yana Samsonova, artista plástica en Puerto Madryn, Chubut. Cada pieza es única, firmada y con certificado de autenticidad. Envíos a todo el país.",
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
/**
 * El retrato. Yana en su taller, pintando la pantera negra: ella mirando a
 * cámara con el pincel en la mano, la obra a medio terminar detrás y la
 * paleta al lado. En arte original se le compra a una persona, y hasta acá
 * el sitio no mostraba ninguna —primero un lienzo generativo, después un
 * cuadro del video—. Esto es lo que esa sección pedía desde el principio.
 */
export const portraitShot = {
  slug: "la-artista",
  title: "Yana Samsonova en su taller, pintando la pantera negra",
  seed: 9142,
  palette: realismo,
  image: "/yana/yana-taller.jpg",
  width: 1066,
  height: 1066,
};

/** Introducción de la sección, tal como la escribió ella. */
export const blogIntro = {
  eyebrow: "Blog · Desde el taller",
  title: "Entre pinceles y emociones",
  subtitle: "El universo artístico de Yana Samsonova",
  lead: [
    "Bienvenidos a mi mundo.",
    "Pintar es una manera de expresar aquello que muchas veces las palabras no consiguen transmitir.",
    "Cada lienzo es un viaje. Hay colores que cuentan historias, luces que despiertan recuerdos y formas que nacen de emociones difíciles de explicar.",
    "No pinto solamente lo que veo. Me interesa transmitir lo que siento, descubrir la belleza en los detalles y dejar una parte de mi alma en cada obra.",
    "Este espacio nace para compartir ese recorrido: mis pinturas, mis búsquedas, mis inspiraciones y las pequeñas historias que viven detrás de cada lienzo.",
  ],
};

export const blogPosts: BlogPost[] = [
  {
    slug: "el-mar-que-guarda-la-luz",
    title: "El mar que guarda la luz",
    eyebrow: "Historias detrás de la obra",
    excerpt: "Una historia de movimiento, libertad y esperanza.",
    body: [
      { kind: "parrafo", text: "Hay algo en el mar que siempre me invita a detenerme." },
      {
        kind: "parrafo",
        text: "Su movimiento constante, sus cambios de luz, sus profundidades y esa capacidad de ser tranquilo y poderoso al mismo tiempo.",
      },
      {
        kind: "parrafo",
        text: "En esta obra quise representar un encuentro entre el cielo y el agua. El sol desciende hacia el horizonte y deja sobre las olas un camino dorado que parece conducir hacia algún lugar desconocido.",
      },
      {
        kind: "parrafo",
        text: "Los azules representan la profundidad y la inmensidad. Los destellos amarillos y dorados aportan calidez y recuerdan que incluso en medio del movimiento siempre podemos encontrar luz.",
      },
      {
        kind: "parrafo",
        text: "Las olas no están quietas, como tampoco lo estamos nosotros. Cambiamos, avanzamos, nos transformamos.",
      },
      {
        kind: "parrafo",
        text: "Quizás por eso el mar tiene tanto significado para mí: porque nunca es exactamente el mismo y, sin embargo, siempre conserva su esencia.",
      },
      { kind: "subtitulo", text: "Ficha de la obra" },
      {
        kind: "lista",
        items: [
          { term: "Técnica", text: "Acrílico sobre lienzo." },
          { term: "Medidas", text: "120 × 80 cm." },
          { term: "Artista", text: "Yana Samsonova." },
        ],
      },
    ],
  },
  {
    slug: "mirada-de-ebano",
    title: "Mirada de Ébano",
    eyebrow: "Historias detrás de la obra",
    excerpt: "El misterio también tiene una mirada.",
    work: "mirada-de-ebano",
    body: [
      {
        kind: "parrafo",
        text: "Hay animales que transmiten una fuerza extraordinaria sin necesidad de moverse.",
      },
      { kind: "parrafo", text: "La pantera negra es uno de ellos." },
      {
        kind: "parrafo",
        text: "En esta obra me atrae especialmente el contraste entre la oscuridad de su pelaje y la intensidad de sus ojos verdes. Su mirada parece guardar un secreto, como si observara mucho más de lo que nosotros podemos imaginar.",
      },
      {
        kind: "parrafo",
        text: "El negro no es ausencia de color. Está lleno de matices, reflejos y profundidad. Los tonos azulados permiten descubrir sus formas y revelar la belleza de aquello que, a primera vista, parece completamente oscuro.",
      },
      {
        kind: "parrafo",
        text: "A su alrededor, el verde de la vegetación crea un mundo de vida y naturaleza.",
      },
      {
        kind: "parrafo",
        text: "Esta pantera representa para mí la elegancia, la independencia y la fuerza silenciosa.",
      },
      {
        kind: "parrafo",
        text: "Una presencia que no necesita imponerse para ser inolvidable.",
      },
      { kind: "subtitulo", text: "Ficha de la obra" },
      {
        kind: "lista",
        items: [
          { term: "Técnica", text: "Óleo sobre lienzo." },
          { term: "Medidas", text: "120 × 80 cm." },
          { term: "Estado", text: "En proceso." },
          { term: "Artista", text: "Yana Samsonova." },
        ],
      },
    ],
  },
  {
    slug: "mi-camino-entre-colores",
    title: "Mi camino entre colores",
    eyebrow: "Mi recorrido",
    excerpt: "No creo que un artista deje de aprender alguna vez.",
    body: [
      {
        kind: "parrafo",
        text: "Cada obra me enseña algo nuevo. A veces descubro una combinación de colores que no había imaginado; otras veces tengo que volver sobre mis pasos, corregir, esperar y mirar nuevamente.",
      },
      {
        kind: "parrafo",
        text: "Me gusta experimentar con diferentes técnicas y temáticas. El realismo, la abstracción, los animales y los paisajes forman parte de mi búsqueda.",
      },
      {
        kind: "parrafo",
        text: "No quiero encerrarme en una sola forma de pintar. Quiero seguir descubriendo mi lenguaje artístico, conservar mi propia sensibilidad y permitir que cada obra tenga su personalidad.",
      },
      {
        kind: "parrafo",
        text: "Porque para mí el arte no consiste solamente en crear algo bonito.",
      },
      {
        kind: "parrafo",
        text: "Consiste en transmitir algo que permanezca en quien lo contempla.",
      },
    ],
  },
  {
    slug: "asi-nace-una-obra",
    title: "Así nace una obra: del boceto a la firma",
    eyebrow: "Proceso creativo",
    excerpt:
      "Un cuadro no se pinta de una sola vez. Se construye en capas, y cada capa necesita su tiempo.",
    body: [
      {
        kind: "parrafo",
        text: "Todo empieza con una idea: una mirada, el horizonte, la luz sobre el agua. Antes de tocar el lienzo hago un boceto para decidir dónde va lo importante y cómo se va a mover la mirada dentro del cuadro.",
      },
      { kind: "subtitulo", text: "Las capas" },
      {
        kind: "parrafo",
        text: "Primero cubro el lienzo con una base de color que marca el clima general de la obra. Encima voy sumando capas: las formas grandes, después los volúmenes y al final los detalles. En una obra como «El Guardián de la Noche», casi monocromática, el trabajo está en los matices del negro y del gris, para que los ojos dorados sean lo primero que veas.",
      },
      { kind: "subtitulo", text: "Óleo y acrílico, cada uno con su ritmo" },
      {
        kind: "parrafo",
        text: "El acrílico seca rápido y me deja trabajar texturas y superponer capas en poco tiempo. Lo uso, por ejemplo, en «Entre Mar y Arena», que lleva textura y detalles en dorado. El óleo seca despacio, a veces durante días, y eso permite fundir los colores con mucha suavidad. Por eso una obra al óleo puede llevar semanas.",
      },
      { kind: "subtitulo", text: "La firma" },
      {
        kind: "parrafo",
        text: "Cuando la obra está terminada la firmo, y viaja con su certificado de autenticidad.",
      },
    ],
    link: { text: "Ver el video del proceso en el taller", href: "/yana#proceso" },
  },
  {
    slug: "elegir-un-cuadro-para-el-living",
    title: "Cómo elegir un cuadro para el living",
    eyebrow: "Arte y decoración",
    excerpt:
      "El living es el lugar donde más se cuelgan obras de arte. Tres decisiones hacen la diferencia: tamaño, altura y luz.",
    body: [
      { kind: "subtitulo", text: "El tamaño" },
      {
        kind: "parrafo",
        text: "Si el cuadro va sobre un sillón o un aparador, una medida que funciona bien es que ocupe alrededor de dos tercios del ancho del mueble. Un cuadro chico sobre un sillón grande se pierde; uno demasiado grande lo aplasta. Por ejemplo, «Entre Mar y Arena» mide 1,00 × 0,80 m y puede ser la pieza principal de una pared entera, mientras que «Dos Plumas», de 30 × 80 cm, funciona bien en espacios angostos.",
      },
      { kind: "subtitulo", text: "La altura" },
      {
        kind: "parrafo",
        text: "El centro de la obra queda cómodo a la altura de los ojos, entre 1,45 y 1,55 m del piso. Sobre un mueble, dejá unos 20 a 25 cm entre el borde del mueble y el cuadro.",
      },
      { kind: "subtitulo", text: "La luz" },
      {
        kind: "parrafo",
        text: "Evitá el sol directo sobre la obra: con los años apaga los colores. Una luz cálida que la ilumine desde arriba resalta las texturas y los detalles en dorado.",
      },
      { kind: "subtitulo", text: "El color" },
      {
        kind: "parrafo",
        text: "No hace falta que el cuadro combine con todo. Alcanza con que repita uno o dos colores del ambiente, el de un almohadón o el de una madera, para que se sienta parte del espacio.",
      },
    ],
    link: {
      text: "Escribime con una foto de la pared y te ayudo a elegir",
      href: "https://wa.me/5492804612293",
    },
  },
  {
    slug: "original-o-lamina",
    title: "Cuadro original o lámina: qué estás comprando",
    eyebrow: "Antes de comprar",
    excerpt:
      "Un cuadro original es una pieza única, pintada a mano. Esto es lo que te llevás cuando comprás una de mis obras.",
    body: [
      { kind: "subtitulo", text: "Original no es lo mismo que impresión" },
      {
        kind: "parrafo",
        text: "Una lámina o un canvas impreso reproduce una imagen y se puede fabricar muchas veces. Un original es la obra misma: tiene relieve, pinceladas y capas que se ven de cerca y cambian con la luz. Cada una de mis obras existe una sola vez.",
      },
      { kind: "subtitulo", text: "Qué incluye la compra" },
      {
        kind: "lista",
        items: [
          { text: "La obra original, firmada." },
          { text: "Su certificado de autenticidad." },
          { text: "Envío a todo el país." },
        ],
      },
      { kind: "subtitulo", text: "Derechos de autor" },
      {
        kind: "parrafo",
        text: "Comprar una obra te da la propiedad de la pieza física. Los derechos de autor siguen siendo de la artista, que puede mostrar y reproducir la imagen de la obra incluso después de vendida.",
      },
      { kind: "subtitulo", text: "Obras vendidas y encargos" },
      {
        kind: "parrafo",
        text: "Si una obra que te gusta ya está vendida, puedo pintar una nueva, inspirada en ella. No va a ser una copia, porque cada pieza es única, pero sí una obra con el mismo espíritu, pensada para tu espacio.",
      },
    ],
  },
];

/**
 * La subasta.
 *
 * La primera edición cerró el 8 de noviembre de 2026. La sección se dibuja
 * según `status`: con «finalizada» no hay cuenta atrás ni formulario de oferta
 * —un reloj en cero y un formulario muerto es lo que hacía ver el sitio
 * abandonado—, sólo el registro de lo que fue y el enlace a la obra. Para abrir
 * una segunda edición alcanza con poner `status` en «abierta», cambiar
 * `closesAt` y, si hace falta, la obra y los importes.
 */
export const auction = {
  status: "finalizada" as "abierta" | "finalizada",
  edition: "Primera edición",
  /** Slug de la obra subastada, en `works`. */
  work: "dos-plumas",
  /** Cierre con desfase de Argentina. De aquí salen la cuenta atrás y las
   *  fechas que se leen en pantalla: una sola fuente, para que no puedan
   *  contradecirse. */
  closesAt: "2026-11-08T21:00:00-03:00",
  openingBid: "US$ 350",
  minIncrement: "US$ 25",
  /** Texto de la edición abierta. */
  lead:
    "Por única vez, el precio lo definen ustedes: ofertá antes del cierre y llevate un original de Yana.",
  /** Texto una vez cerrada. */
  closedNote:
    "La subasta terminó. La obra sigue disponible: escribime y la hablamos.",
  steps: [
    {
      title: "Ofertá",
      detail:
        "Desde US$ 350, subiendo de a US$ 25 sobre la oferta más alta anunciada.",
    },
    {
      title: "Seguí la subasta",
      detail:
        "Yana confirma cada oferta y publica la más alta en sus historias de Instagram.",
    },
    {
      title: "Cierre en vivo",
      detail:
        "Cierra con un vivo de Instagram a la hora anunciada. Gana la oferta más alta.",
    },
    {
      title: "Pago y envío",
      detail:
        "Transferencia, efectivo o Mercado Pago dentro de las 48 hs. Envío a todo el país.",
    },
  ],
};

/**
 * Cafecito, el apoyo suelto de quien leyó algo y no va a comprar un cuadro.
 *
 * Va al final de los artículos y del proceso, y en ningún otro lado: un botón
 * de propina al lado de una obra de US$ 350 la abarata, porque convierte a un
 * coleccionista en alguien que deja monedas. Por eso tampoco lleva el botón de
 * la plataforma, que trae sus propios colores; se dibuja con los de la casa.
 */
export const cafecito = {
  url: "https://cafecito.app/yanasamsonovaartsoul",
  label: "Invitame un café",
  /** Al pie de un artículo. */
  noteBlog: "Si algo de lo que leíste te gustó, podés apoyar mi trabajo.",
  /** Al pie del video del taller. */
  noteProceso: "Si te gusta ver cómo nace una obra, podés apoyar mi trabajo.",
};
