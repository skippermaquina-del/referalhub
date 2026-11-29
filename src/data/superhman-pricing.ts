/**
 * Modelo de precios de SuperHman.
 *
 * Los precios base salen del volante de puerta, que ya está impreso: son el
 * «desde». Los recargos de cada opción los puse yo como punto de partida
 * razonable y Andy los tiene que ajustar con los primeros trabajos reales —
 * por eso están acá arriba, en un solo lugar, y no desparramados en la UI.
 *
 * Lo que mueve el precio en este oficio no es la hora: es la condición que no
 * se ve en la foto. Pared de concreto en vez de drywall, un TV de 75 pulgadas
 * en vez de 50, tres parches en vez de uno. Por eso el modelo pregunta eso y
 * no «cuántas horas te lleva».
 *
 * Algunas opciones llevan `warn`: son las que tocan trabajo con licencia o
 * riesgo real. No bloquean la cotización, la marcan — la decisión es de Andy,
 * pero no la toma sin verla.
 */

export type Lang = "en" | "es" | "ru";

export type Option = {
  id: string;
  label: string;
  /** Recargo fijo en dólares. */
  delta?: number;
  /** Multiplicador sobre el subtotal. Se aplica después de los deltas. */
  mult?: number;
  /** Aviso para Andy. No frena nada; se muestra en rojo. */
  warn?: string;
  /**
   * La frase que va al mensaje del cliente, si esta opcion lo amerita.
   *
   * Es otra cosa que `warn`. El aviso es para Andy ("avisalo por escrito");
   * esto ES el aviso escrito. Tenerlos separados evita el agujero que tenia
   * la herramienta: te decia que dijeras algo y despues no lo escribia, asi
   * que habia que tipearlo a mano en cada cotizacion.
   */
  cliente?: Record<Lang, string>;
  /**
   * Reemplaza el nombre del trabajo en el mensaje.
   *
   * Un parche en el techo salia como "Pared parchada y pintada", y habia que
   * corregirlo a mano todas las veces.
   */
  nombra?: Record<Lang, string>;
  /** Como cierra el mensaje. Lo trae la urgencia elegida. */
  cierre?: Record<Lang, string>;
  /**
   * Trabajo que no hay que tomar: con licencia ajena o con un riesgo que
   * primero hay que descartar. A diferencia de `warn`, esto sí frena: el
   * cotizador no deja copiar un mensaje con precio para el cliente.
   */
  block?: true;
  /**
   * Una foto alcanza para contestar esto. Es la lista blanca de lo que la IA
   * puede llegar a sugerir, y se respeta en el servidor, no en el prompt.
   *
   * El tipo de pared no está marcado a propósito: pintados, el drywall y el
   * bloque se ven idénticos, y esa opción es la que más mueve el precio. Una
   * IA igual va a contestar algo, porque siempre contesta algo. Eso se
   * pregunta.
   */
  fromPhoto?: true;
};

export type Choice = {
  id: string;
  label: string;
  /** Varias a la vez (casillas) en vez de una sola (opciones). */
  multiple?: boolean;
  /**
   * Mostrar este grupo solo si otro ya tiene cierto valor.
   *
   * No es cosmético. Un grupo que no viene al caso igual aporta su opción por
   * defecto, con su recargo y su aviso: ajustar unas bisagras terminaba
   * mostrando el aviso de cómo rellenar un agujero. Avisos que no
   * corresponden enseñan a no leer los avisos, y entre ellos están los que
   * frenan un trabajo con licencia.
   */
  showIf?: { choice: string; in: string[] };
  options: Option[];
};

export type Job = {
  id: string;
  label: string;
  /**
   * El nombre en la grilla de trabajos.
   *
   * `label` es la frase completa; en un boton de telefono una frase se parte
   * en tres renglones y la grilla se deforma. Acá va la palabra sola.
   */
  corto: string;
  /** Cómo se nombra el trabajo en el mensaje al cliente. */
  name: Record<Lang, string>;
  base: number;
  /**
   * Se cobra por unidad: el precio base se multiplica por la cantidad.
   *
   * `label` encabeza el campo del formulario ("Cantidad de parches") y
   * `unidad` es el sustantivo suelto, para cuando hay que decir "3 parches".
   */
  perUnit?: { label: string; unidad: string; max: number };
  /**
   * Trabajo que lo describe y lo cotiza Andy.
   *
   * Son siete trabajos contra los cincuenta que aparecen en la calle: un
   * deck, un porton, un buzon, una mosquitera. Para esos, el precio no lo
   * puede saber el modelo, pero los recargos globales si: la zona, el acceso
   * y la urgencia valen igual sea cual sea el trabajo, y son justo los que
   * uno se olvida cuando tira un numero de memoria.
   */
  libre?: true;
  choices: Choice[];
};

/**
 * El tope de la exención de trabajo menor (489.103(9)): $2.500 agregados,
 * mano de obra y materiales juntos, y NO se puede partir el contrato en dos
 * para quedar abajo. Desde `AVISO_TOPE` el cotizador avisa, porque a esa
 * altura la pregunta deja de ser el precio y pasa a ser si se puede tomar.
 */
export const AVISO_TOPE = 1500;
export const TOPE_EXENCION = 2500;

/**
 * Desde cuanto se cobra adelantado, y desde cuanto en tres veces.
 *
 * Esto no sale de ninguna ley: sale de un departamento entero de piso
 * flotante cobrado a la mitad. El problema no fue el precio, fue hacer todo
 * el trabajo antes de cobrarlo todo. Terminado el trabajo, el que debe tiene
 * todo el poder y el que trabajo no tiene ninguno.
 *
 * Partido en tres, lo maximo que se puede perder es un tercio, y se pierde
 * sabiendolo: si no pagaron la etapa anterior, no se empieza la siguiente.
 */
export const PAGO_ADELANTO = 400;
export const PAGO_EN_TRES = 1000;

/** Nadie maneja por menos de esto. Es la regla del protocolo. */
export const MINIMO = 120;

/** Los precios se redondean a múltiplos de esto: un número redondo se discute menos. */
export const REDONDEO = 5;

/**
 * Cuánto cuesta cada pieza después de la primera.
 *
 * Colgar cuatro estantes no es cuatro veces colgar uno: el viaje, sacar las
 * herramientas, tapar el piso y medir se pagan una sola vez. Multiplicar el
 * precio entero por la cantidad da números que ningún cliente acepta y que
 * además son injustos. La primera pieza va completa y las siguientes al 60%.
 */
export const REPETICION = 0.6;

const PARED: Choice = {
  id: "pared",
  label: "Tipo de pared",
  options: [
    { id: "drywall", label: "Drywall con montantes", delta: 0 },
    { id: "metal", label: "Montantes de metal", delta: 15 },
    // En el sur de Florida muchísimas paredes exteriores e interiores son de
    // bloque. Es taladro de percusión, brocas de mampostería y el doble de tiempo.
    { id: "concreto", label: "Concreto o bloque", delta: 45 },
    { id: "nosabe", label: "No sé todavía", delta: 0, warn: "Confirmalo antes de dar el precio: concreto cambia el número." },
  ],
};

export const JOBS: Job[] = [
  {
    id: "tv",
    label: "Colgar TV",
    corto: "TV",
    name: { en: "TV mounted on the wall", es: "TV montado en la pared", ru: "Установка телевизора" },
    base: 150,
    choices: [
      {
        id: "tamano",
        label: "Tamaño del TV",
        options: [
          { id: "s", fromPhoto: true, label: "Hasta 50\"", delta: 0 },
          { id: "m", fromPhoto: true, label: "50 a 65\"", delta: 25 },
          { id: "l", fromPhoto: true, label: "Más de 65\"", delta: 60, warn: "Arriba de 65\" suele hacer falta otra persona para levantarlo." },
        ],
      },
      PARED,
      {
        id: "soporte",
        label: "Soporte",
        options: [
          { id: "tiene", label: "El cliente lo tiene", delta: 0 },
          {
            id: "compro",
            label: "Lo compro yo",
            delta: 0,
            warn: "El soporte lo paga el cliente aparte, con recibo. No lo incluyas en el precio.",
            cliente: {
              es: "El soporte lo compro yo y te paso el recibo: va aparte de este precio.",
              en: "I will buy the mount and give you the receipt — that is separate from this price.",
              ru: "Кронштейн куплю я и отдам вам чек — он оплачивается отдельно от этой цены.",
            },
          },
        ],
      },
      {
        id: "extras",
        label: "Extras",
        multiple: true,
        options: [
          { id: "cables", label: "Esconder cables HDMI en la pared", delta: 90 },
          { id: "chimenea", fromPhoto: true, label: "Arriba de la chimenea", delta: 70, warn: "Casi siempre es concreto y queda alto: confirmá el tipo de pared." },
          { id: "soundbar", fromPhoto: true, label: "Barra de sonido también", delta: 45 },
          { id: "tomacorriente", block: true, label: "Mover el tomacorriente adentro de la pared", delta: 0, warn: "NO. Eso es trabajo eléctrico con licencia (Cap. 489). Pasale un electricista." },
        ],
      },
    ],
  },
  {
    id: "pared",
    label: "Parchar y pintar pared o techo",
    corto: "Pared",
    name: { en: "Drywall patched and painted", es: "Pared parchada y pintada", ru: "Заделка и покраска стены" },
    base: 120,
    perUnit: { label: "Cantidad de parches", unidad: "parches", max: 8 },
    choices: [
      {
        id: "donde",
        label: "Dónde",
        options: [
          { id: "muro", fromPhoto: true, label: "Pared", delta: 0 },
          {
            id: "techo",
            fromPhoto: true,
            label: "Techo",
            delta: 35,
            warn: "En el techo todo lleva más: masillás con los brazos arriba, la masilla se cae y hay que lijar parado en la escalera. No lo cotices como una pared.",
            nombra: { en: "Ceiling patched and painted", es: "Techo parchado y pintado", ru: "Заделка и покраска потолка" },
            cliente: {
              es: "Es en el techo, así que necesita una mano más de masilla y más tiempo de secado que una pared.",
              en: "It is on the ceiling, so it needs an extra coat of compound and longer drying time than a wall.",
              ru: "Это на потолке, поэтому нужен дополнительный слой шпаклёвки и больше времени на высыхание, чем на стене.",
            },
          },
        ],
      },
      {
        id: "tamano",
        label: "Tamaño del agujero",
        options: [
          { id: "s", fromPhoto: true, label: "Chico, hasta 15 cm", delta: 0 },
          { id: "m", fromPhoto: true, label: "Mediano, hasta 40 cm", delta: 35 },
          {
            id: "l",
            fromPhoto: true,
            label: "Grande, necesita refuerzo atrás",
            delta: 80,
            cliente: {
              es: "El agujero es grande, así que lleva un refuerzo de madera por detrás antes del parche. Eso es lo que hace que no se vuelva a hundir.",
              en: "The hole is big, so it gets a wood backer behind the patch first. That is what keeps it from sinking again later.",
              ru: "Отверстие большое, поэтому сзади ставится деревянная подложка. Именно это не даёт заплатке просесть снова.",
            },
          },
        ],
      },
      {
        id: "pintura",
        label: "Pintura",
        options: [
          { id: "tiene", label: "El cliente tiene la pintura", delta: 0 },
          {
            id: "match",
            label: "Hay que igualar el color",
            delta: 40,
            warn: "Igualar color nunca sale perfecto. Avisalo antes, por escrito.",
            cliente: {
              es: "Voy a igualar el color lo más cerca que se pueda, pero te lo digo de entrada: una pintura vieja cambia de tono con el sol y el parche puede quedar apenas distinto con cierta luz. Si querés que no se note nada, hay que repintar toda la superficie, no solo el parche.",
              en: "I will match the color as closely as I can, but I want to say up front: old paint shifts tone with sunlight, so the patch can read slightly different in some light. If you want it invisible, the whole surface has to be repainted, not just the patch.",
              ru: "Подберу цвет максимально близко, но скажу сразу: старая краска выгорает, и заплатка может чуть отличаться при некотором освещении. Если нужно совсем незаметно — перекрашивать всю поверхность, а не только заплатку.",
            },
          },
          { id: "pared", label: "Pintar la pared entera", delta: 110 },
        ],
      },
      {
        id: "textura",
        label: "Textura",
        options: [
          { id: "lisa", fromPhoto: true, label: "Lisa", delta: 0 },
          { id: "knockdown", fromPhoto: true, label: "Knockdown o naranja", delta: 30 },
          { id: "popcorn", fromPhoto: true, block: true, label: "Popcorn en el techo", delta: 45, warn: "Si la casa es anterior a 1980, el popcorn puede tener asbesto. No lo lijes ni lo raspes: mandalo a analizar." },
        ],
      },
    ],
  },
  {
    id: "puerta",
    label: "Arreglar puerta",
    corto: "Puerta",
    name: { en: "Door repair", es: "Arreglo de la puerta", ru: "Ремонт двери" },
    base: 90,
    choices: [
      {
        id: "que",
        label: "Qué hay que hacer",
        options: [
          { id: "ajuste", label: "Ajustar bisagras o cepillar", delta: 0 },
          { id: "herrajes", label: "Cambiar picaporte o cerradura", delta: 35 },
          { id: "recolgar", label: "Descolgar y volver a colgar", delta: 60 },
          { id: "marco", fromPhoto: true, label: "El marco está fuera de escuadra", delta: 95, warn: "Marco torcido puede ser asentamiento de la casa. Mirá bien antes de prometer que cierra." },
          {
            id: "agujero",
            fromPhoto: true,
            label: "Agujero o golpe en la hoja",
            delta: 85,
            warn: "Va a quedar visible con luz rasante: decilo POR ESCRITO antes de empezar. Y lleva dos visitas, porque la espuma y la masilla tienen que secar.",
            cliente: {
              es: "Dos cosas antes de empezar: el arreglo se va a notar un poco si la luz le pega de costado, y necesita dos visitas porque el relleno y la masilla tienen que secar. Si preferís que quede como nueva, cambiar la hoja sale parecido y queda perfecta.",
              en: "Two things up front: the repair will show a little in raking light, and it needs two visits because the filler and compound have to dry. If you want it like new, replacing the door slab costs about the same and comes out perfect.",
              ru: "Два момента: ремонт будет немного заметен при боковом свете, и нужны два визита — наполнителю и шпаклёвке надо высохнуть. Если хотите как новую, замена полотна стоит примерно столько же и выглядит идеально.",
            },
          },
          { id: "cambiarhoja", label: "Cambiar la hoja entera", delta: 150, warn: "Medí alto, ancho y espesor, y de qué lado abre. Fijate si la hoja nueva viene con los huecos del picaporte y las bisagras hechos: si no, es otra hora de trabajo." },
        ],
      },
      {
        id: "tipo",
        label: "Tipo de puerta",
        options: [
          { id: "interior", fromPhoto: true, label: "Interior", delta: 0 },
          { id: "exterior", fromPhoto: true, label: "Exterior", delta: 40 },
          { id: "corrediza", fromPhoto: true, label: "Corrediza de vidrio", delta: 70, warn: "Las corredizas pesan muchísimo. No la levantes solo." },
        ],
      },
      {
        id: "relleno",
        label: "Hueca o maciza",
        showIf: { choice: "que", in: ["agujero", "cambiarhoja"] },
        options: [
          { id: "hueca", fromPhoto: true, label: "Hueca (panel moldeado)", delta: 0, warn: "Hueca: adentro hay aire y cartón. Si la tapás, primero rellenás la cavidad (espuma o un refuerzo) y dejás curar, porque la masilla no se agarra de nada. Si la cambiás, la hoja sale $40-80 y queda perfecta: decile las dos opciones." },
          { id: "maciza", fromPhoto: true, label: "Maciza o de madera", delta: 40, warn: "Maciza: la masilla tiene de dónde agarrarse, pero el color de la madera no se iguala. Si está barnizada y no pintada, avisale que se va a ver." },
          { id: "nose", label: "No sé todavía", delta: 0, warn: "Golpeala con el nudillo: si suena a tambor es hueca. Confirmalo antes de dar el precio." },
        ],
      },
    ],
  },
  {
    id: "muebles",
    label: "Armar muebles",
    corto: "Muebles",
    name: { en: "Furniture assembled", es: "Muebles armados", ru: "Сборка мебели" },
    base: 120,
    perUnit: { label: "Cantidad de muebles", unidad: "muebles", max: 10 },
    choices: [
      {
        id: "complejidad",
        label: "Qué es",
        options: [
          { id: "simple", fromPhoto: true, label: "Mesa de luz, silla, estantería chica", delta: 0 },
          { id: "medio", fromPhoto: true, label: "Cómoda, escritorio, cama", delta: 40 },
          { id: "grande", fromPhoto: true, label: "Placard, ropero, modular grande", delta: 110, warn: "Un ropero grande puede llevar medio día. Cotizá por tiempo, no por pieza." },
        ],
      },
      {
        id: "extras",
        label: "Extras",
        multiple: true,
        options: [
          { id: "anclar", label: "Anclar a la pared (antivuelco)", delta: 25 },
          { id: "sacar", label: "Sacar y llevarse el embalaje", delta: 30 },
        ],
      },
    ],
  },
  {
    id: "colgar",
    label: "Colgar estantes, cortinas, espejos",
    corto: "Colgar",
    name: { en: "Shelves, curtains and mirrors hung", es: "Estantes, cortinas y espejos colgados", ru: "Полки, карнизы и зеркала" },
    base: 100,
    perUnit: { label: "Cuántas piezas", unidad: "piezas", max: 12 },
    choices: [
      PARED,
      {
        id: "que",
        label: "Qué es",
        options: [
          { id: "liviano", fromPhoto: true, label: "Cuadro, espejo chico, cortina", delta: 0 },
          { id: "estante", fromPhoto: true, label: "Estante flotante", delta: 20 },
          { id: "pesado", fromPhoto: true, label: "Espejo grande o estante cargado", delta: 45, warn: "Arriba de 25 kg tiene que ir a montante o anclaje de carga. No confíes en el tarugo de plástico." },
        ],
      },
    ],
  },
  {
    id: "focos",
    label: "Cambiar focos y luces",
    corto: "Luces",
    name: { en: "Light bulbs replaced", es: "Focos cambiados", ru: "Замена лампочек" },
    base: 70,
    perUnit: { label: "Cuántas luces", unidad: "luces", max: 20 },
    choices: [
      {
        id: "que",
        label: "Qué hay que hacer",
        options: [
          { id: "bombilla", fromPhoto: true, label: "Solo cambiar la bombilla", delta: 0 },
          { id: "enchufe", label: "Lámpara de pie o de mesa (se enchufa)", delta: 0, warn: "Esto no toca el cableado de la casa, así que no es trabajo con licencia. Si el cable o la ficha están dañados, no la arregles: que la cambie." },
          { id: "bombillas", label: "Bombillas que compro yo", delta: 20, warn: "Las bombillas las paga el cliente aparte, con recibo. Sacale foto al zócalo antes de ir a comprarlas." },
          {
            id: "artefacto",
            fromPhoto: true,
            block: true,
            label: "Cambiar o colgar el artefacto de luz",
            delta: 0,
            warn: "NO. La ley electrica regula el cableado de la ESTRUCTURA, no los aparatos. Por eso el que cambia el motor de un lavarropas no precisa licencia: trabaja adentro de una maquina enchufada. Descolgar un artefacto de la caja del techo y empalmar con el cable de la casa es lo otro. Pasale un electricista.",
          },
          {
            id: "falta",
            fromPhoto: true,
            block: true,
            label: "Falta un artefacto entero (base vacía)",
            delta: 0,
            warn: "NO. Colgarlo es empalmar con el cable de la casa, igual que cambiarlo. La ley electrica regula el cableado de la ESTRUCTURA, no los aparatos. Por eso el que cambia el motor de un lavarropas no precisa licencia: trabaja adentro de una maquina enchufada. Descolgar un artefacto de la caja del techo y empalmar con el cable de la casa es lo otro.",
          },
        ],
      },
      {
        id: "altura",
        label: "A qué altura",
        options: [
          { id: "normal", fromPhoto: true, label: "Se llega con escalera chica", delta: 0 },
          { id: "alto", fromPhoto: true, label: "Techo alto o escalera grande", delta: 40, warn: "Techo alto con escalera grande: no vayas solo si tenés que estirarte." },
          { id: "colgante", fromPhoto: true, label: "Colgante sobre barra o mesada", delta: 25, warn: "Arriba de una mesada de piedra, tapala. Un foco que cae la pica." },
        ],
      },
    ],
  },
  {
    id: "otro",
    label: "Otro trabajo",
    corto: "Otro",
    name: { en: "The work we talked about", es: "El trabajo que hablamos", ru: "Работа, о которой говорили" },
    base: 120,
    libre: true,
    choices: [
      {
        id: "cuidado",
        label: "Antes de tomarlo, ¿algo de esto?",
        multiple: true,
        options: [
          {
            id: "electrico",
            block: true,
            label: "Toca cables, un artefacto o el tablero",
            delta: 0,
            warn: "NO, si es el cableado de la casa. La ley electrica regula el cableado de la ESTRUCTURA, no los aparatos. Por eso el que cambia el motor de un lavarropas no precisa licencia: trabaja adentro de una maquina enchufada. Descolgar un artefacto de la caja del techo y empalmar con el cable de la casa es lo otro. Un aparato que se enchufa es otra cosa.",
          },
          {
            id: "plomeria",
            block: true,
            label: "Hay que abrir pared o piso, o tocar cañería",
            delta: 0,
            warn: "NO. La exención cubre reparaciones menores, no líneas nuevas ni abrir para llegar al caño. Pasale un plomero.",
          },
          {
            id: "permiso",
            block: true,
            label: "Necesita permiso de la ciudad",
            delta: 0,
            warn: "NO. Lo que lleva permiso necesita licencia aunque salga barato. El monto no cambia nada acá.",
          },
          {
            id: "resortes",
            block: true,
            label: "Resortes de portón de garaje",
            delta: 0,
            warn: "NO, y esta no es por la licencia: los resortes de torsión guardan muchísima energía y lastiman gente todos los años. Eso lo hace una empresa de portones, con las herramientas que van.",
          },
          {
            id: "estructura",
            block: true,
            label: "Techo, A/C, o estructura que sostiene algo",
            delta: 0,
            warn: "NO. Techo y A/C son oficios con licencia aparte, y lo estructural lleva permiso. Si el deck apoya en eso, es otro trabajo.",
          },
          {
            id: "altura",
            label: "Arriba de 2 metros o en escalera grande",
            delta: 45,
            warn: "En altura no vayas solo. Y si hay que estirarse desde la escalera, no es la escalera que va.",
          },
          {
            id: "afuera",
            label: "Es afuera, a la intemperie",
            delta: 25,
            warn: "Afuera: materiales para exterior y tornillos galvanizados. Y mirá el pronóstico antes de agendar.",
          },
        ],
      },
    ],
  },
  {
    id: "plomeria",
    label: "Plomería menor",
    corto: "Plomería",
    name: { en: "Minor plumbing repair", es: "Arreglo de plomería", ru: "Мелкий сантехнический ремонт" },
    base: 110,
    choices: [
      {
        id: "que",
        label: "Qué hay que hacer",
        options: [
          { id: "junta", label: "Junta, O-ring o cartucho de canilla", delta: 0 },
          { id: "aireador", label: "Aireador o cabezal de ducha", delta: 0 },
          { id: "flexible", label: "Manguera flexible de alimentación", delta: 15, warn: "Cerrá las llaves de paso y probá que cierren de verdad ANTES de desarmar nada." },
          { id: "inodoro", label: "Herrajes del inodoro (flotante, sapito)", delta: 20 },
          { id: "canilla", label: "Cambiar la canilla entera", delta: 60, warn: "Canilla entera: confirmá que las llaves de paso cierren, y que abajo del bacha haya lugar para la llave." },
          { id: "destapar", label: "Destapar un desagüe", delta: 40, warn: "Destapar con chupón o sonda de mano está bien. Si hay que sacar el inodoro o abrir el sifón de pared, ya no." },
          {
            id: "caneria",
            block: true,
            label: "Mover o agregar cañería",
            delta: 0,
            warn: "NO. La exención cubre reparaciones menores, no líneas nuevas ni mover cañería. Eso es plomería con licencia.",
          },
          {
            id: "abrirpared",
            block: true,
            label: "Hay que abrir la pared o el piso",
            delta: 0,
            warn: "NO. Si hay que abrir para llegar al caño, ya no es una reparación menor. Pasale un plomero.",
          },
          {
            id: "calefon",
            block: true,
            label: "Calentador de agua",
            delta: 0,
            warn: "NO. Lleva permiso, y lo que lleva permiso necesita licencia aunque salga barato.",
          },
        ],
      },
      {
        id: "estado",
        label: "Cómo está",
        options: [
          { id: "sano", fromPhoto: true, label: "Se ve sano", delta: 0 },
          {
            id: "oxido",
            fromPhoto: true,
            label: "Hay óxido o verdín en las bases",
            delta: 35,
            warn: "Las tuercas oxidadas se parten. Llevá repuestos y avisale al cliente ANTES de empezar que puede aparecer más trabajo.",
            cliente: {
              es: "Veo óxido en las bases. Voy a ir con cuidado, pero una tuerca oxidada a veces se parte al aflojarla. Si pasa, paro y te aviso antes de seguir — no te cobro nada extra sin hablarlo.",
              en: "I can see corrosion at the base. I will work carefully, but a rusted nut sometimes snaps when loosened. If that happens I stop and tell you before going on — nothing extra gets charged without talking first.",
              ru: "Вижу ржавчину у основания. Буду работать аккуратно, но ржавая гайка иногда ломается при откручивании. Если так случится, остановлюсь и сообщу вам — ничего дополнительного без согласования.",
            },
          },
          { id: "viejo", fromPhoto: true, label: "Instalación vieja, todo duro", delta: 45, warn: "Instalación vieja: una llave de paso que no cerró en 20 años puede no cerrar hoy. Si gotea, parás y llamás al plomero." },
        ],
      },
    ],
  },
];

/** Recargos que aplican a cualquier trabajo. */
export const GLOBALES: Choice[] = [
  {
    id: "zona",
    label: "Zona",
    options: [
      { id: "broward", label: "Broward", delta: 0 },
      { id: "dade", label: "Miami-Dade norte", delta: 20 },
      { id: "boca", label: "Boca Raton", delta: 25 },
      { id: "lejos", label: "Más lejos", delta: 50, warn: "Arriba de 45 minutos, el viaje se come la ganancia. Cotizá alto o pasá." },
    ],
  },
  {
    id: "acceso",
    label: "Acceso",
    multiple: true,
    options: [
      { id: "sinascensor", label: "Piso alto sin ascensor", delta: 35 },
      { id: "condo", label: "Condominio con reserva de ascensor y seguro", delta: 40, warn: "Muchos condos exigen certificado de seguro para dejarte trabajar. Preguntá antes de agendar." },
    ],
  },
  {
    id: "urgencia",
    label: "Urgencia",
    options: [
      { id: "normal", label: "Esta semana", mult: 1 },
      {
        id: "rapido",
        label: "En 48 horas",
        mult: 1.15,
        cierre: {
          es: "Puedo estar ahí dentro de las próximas 48 horas. ¿Te confirmo?",
          en: "I can be there within the next 48 hours. Shall I confirm?",
          ru: "Могу приехать в течение 48 часов. Подтверждаю?",
        },
      },
      {
        id: "hoy",
        label: "Hoy o mañana",
        mult: 1.3,
        cierre: {
          es: "Puedo pasar hoy o mañana. Decime a qué hora te sirve y lo agendo.",
          en: "I can come today or tomorrow. Tell me what time works and I will book it.",
          ru: "Могу приехать сегодня или завтра. Скажите, во сколько удобно, и я запишу.",
        },
      },
    ],
  },
];

export type Seleccion = Record<string, string | string[]>;

export type Resultado = {
  total: number;
  base: number;
  cantidad: number;
  lineas: { label: string; delta: number }[];
  multiplicador: { label: string; mult: number } | null;
  avisos: string[];
  /** True si el total lo levantó el mínimo y no el trabajo. */
  tocoMinimo: boolean;
  /** True si alguna opción elegida es trabajo que no hay que tomar. */
  bloqueado: boolean;
  /** Las opciones elegidas, para que el mensaje al cliente pueda leerlas. */
  elegidas: Option[];
  /**
   * Lo que falta para que esto sea una cotizacion de verdad.
   *
   * Un trabajo libre sin precio no vale el minimo: no vale nada todavia.
   * Antes salia "$120" y un mensaje completo listo para mandar, que es justo
   * lo que no tiene que poder pasar.
   */
  falta: string[];
  /**
   * Para un trabajo libre, como lo describio Andy.
   *
   * Vive aca y no como un parametro aparte de `mensaje` a proposito: cuando
   * el mismo dato viaja por dos caminos, tarde o temprano uno de los dos
   * llega vacio y sale "El trabajo que hablamos: $120" por un trabajo de dos
   * mil dolares.
   */
  descripcion: string;
};

/** ¿Este grupo viene al caso con lo que hay elegido? */
export function grupoVisible(choice: Choice, sel: Seleccion): boolean {
  if (!choice.showIf) return true;
  const valor = sel[choice.showIf.choice];
  const actuales = Array.isArray(valor) ? valor : [valor];
  return actuales.some((v) => typeof v === "string" && choice.showIf!.in.includes(v));
}

function opcionesElegidas(choices: Choice[], sel: Seleccion): Option[] {
  const out: Option[] = [];
  for (const c of choices) {
    if (!grupoVisible(c, sel)) continue;
    const v = sel[c.id];
    if (v === undefined) continue;
    const ids = Array.isArray(v) ? v : [v];
    for (const id of ids) {
      const o = c.options.find((x) => x.id === id);
      if (o) out.push(o);
    }
  }
  return out;
}

/**
 * @param base Para un trabajo `libre`, el precio que puso Andy. Los recargos
 *   globales y el minimo se aplican igual que en cualquier otro.
 */
export function cotizar(
  job: Job,
  sel: Seleccion,
  cantidad = 1,
  base?: number,
  descripcion?: string,
): Resultado {
  const n = job.perUnit ? Math.max(1, Math.min(cantidad, job.perUnit.max)) : 1;
  const elegidas = [...opcionesElegidas(job.choices, sel), ...opcionesElegidas(GLOBALES, sel)];

  // Los recargos globales (viaje, acceso) se cobran una sola vez: manejás una
  // vez y subís la escalera una vez. Los del trabajo sí escalan, pero con la
  // repetición aplicada a partir de la segunda pieza.
  const globalIds = new Set(GLOBALES.flatMap((c) => c.options.map((o) => o.id)));
  /** 1 pieza = 1. 4 piezas = 1 + 3 × 0,6 = 2,8. */
  const factor = 1 + (n - 1) * REPETICION;

  const propio =
    job.libre && typeof base === "number" && Number.isFinite(base) && base > 0
      ? Math.min(Math.trunc(base), 20000)
      : job.base;
  let subtotal = propio * factor;
  const lineas: { label: string; delta: number }[] = [];

  for (const o of elegidas) {
    if (!o.delta) continue;
    const esGlobal = globalIds.has(o.id);
    const monto = esGlobal ? o.delta : o.delta * factor;
    subtotal += monto;
    lineas.push({
      label: !esGlobal && n > 1 ? `${o.label} (${n} piezas)` : o.label,
      delta: Math.round(monto),
    });
  }

  const conMult = elegidas.find((o) => o.mult && o.mult !== 1);
  if (conMult?.mult) subtotal *= conMult.mult;

  const redondeado = Math.round(subtotal / REDONDEO) * REDONDEO;
  const total = Math.max(redondeado, MINIMO);

  return {
    total,
    base: Math.round(propio * factor),
    cantidad: n,
    lineas,
    multiplicador: conMult?.mult ? { label: conMult.label, mult: conMult.mult } : null,
    avisos: [
      ...elegidas.map((o) => o.warn).filter((w): w is string => Boolean(w)),
      ...(total >= AVISO_TOPE
        ? [
            total >= TOPE_EXENCION
              ? `$${total} pasa el tope de $${TOPE_EXENCION} de la exención de trabajo menor. Si este trabajo es de los que necesitan licencia de contratista, no lo podés tomar — y partirlo en dos facturas tampoco vale. Si no necesita licencia (armar muebles, colgar cosas), el tope no aplica: fijate cuál de los dos es.`
              : `Ojo con el monto: la exención de trabajo menor llega hasta $${TOPE_EXENCION} agregados, mano de obra y materiales juntos, y no se puede partir en dos contratos. Si el trabajo crece, te quedás sin margen.`,
          ]
        : []),
    ],
    tocoMinimo: redondeado < MINIMO,
    bloqueado: elegidas.some((o) => o.block),
    elegidas,
    descripcion: job.libre ? (descripcion ?? "").trim() : "",
    falta: job.libre
      ? [
          ...(descripcion?.trim() ? [] : ["decir qué trabajo es"]),
          ...(typeof base === "number" && Number.isFinite(base) && base > 0
            ? []
            : ["poner el precio"]),
        ]
      : [],
  };
}

/**
 * Como se cobra, segun el monto.
 *
 * Va en el mensaje, antes de empezar, dicho por la herramienta y no por el
 * en una conversacion incomoda. Esa es la idea: que el precio y la forma de
 * pago queden acordados cuando todavia no invirtio nada, y no parado en el
 * departamento con el trabajo terminado.
 */
export function terminosPago(total: number, lang: Lang): string {
  if (total >= PAGO_EN_TRES) {
    return {
      es: "Lo cobro en tres partes: un tercio al empezar, un tercio a mitad de camino y el último al terminar. Así vos tampoco arriesgás nada por adelantado.",
      en: "I split the payment in three: a third to start, a third at the halfway point, and the last part when it is finished. That way you are not paying for anything before you see it.",
      ru: "Оплата в три части: треть при начале, треть в середине и последняя часть по завершении. Так вы не платите вперёд за то, чего ещё не видели.",
    }[lang];
  }
  if (total >= PAGO_ADELANTO) {
    return {
      es: "La mitad al empezar y la otra mitad al terminar, el mismo día.",
      en: "Half when I start and half when the work is done, the same day.",
      ru: "Половина при начале и половина по окончании, в тот же день.",
    }[lang];
  }
  return {
    es: "Se paga al terminar, el mismo día.",
    en: "Payment when the job is done, the same day.",
    ru: "Оплата по окончании работы, в тот же день.",
  }[lang];
}

/**
 * Lo que se le contesta al cliente cuando el trabajo no hay que tomarlo.
 *
 * Decir que no también es una respuesta, y queda mejor dicha a tiempo que
 * después de romper algo. Sirve igual para el trabajo eléctrico con licencia
 * y para el popcorn que puede tener asbesto: en los dos casos va un
 * especialista, no él.
 */
export function mensajeNoTomo(lang: Lang): string {
  if (lang === "es") {
    return `Hola. Esa parte no la puedo tomar: necesita un especialista con licencia.\n\nTe lo digo antes y no después, porque hacerlo mal te sale mucho más caro. Si querés te paso un contacto de confianza.\n\nEl resto del trabajo sí lo puedo hacer, avisame.`;
  }
  if (lang === "ru") {
    return `Здравствуйте. Эту часть я взять не могу: нужен специалист с лицензией.\n\nГоворю сразу, а не потом, — сделать плохо обойдётся вам дороже. Если хотите, дам контакт проверенного мастера.\n\nОстальную работу сделать могу, напишите мне.`;
  }
  return `Hi. I can't take that part — it needs a licensed specialist.\n\nI'd rather tell you now than after something goes wrong. I'm happy to pass you someone I trust.\n\nThe rest of the job I can do, just let me know.`;
}

/** El mensaje que se le manda al cliente. Es el paso 4 del protocolo. */
/**
 * El mensaje que se le manda al cliente.
 *
 * Para un trabajo libre usa `r.descripcion` tal cual en los tres idiomas: el
 * cliente que escribe en ruso igual entiende el nombre de su propio trabajo,
 * y traducirlo a ciegas seria peor.
 */
export function mensaje(job: Job, r: Resultado, lang: Lang): string {
  // Sin lo que falta no hay mensaje. Devolver uno completo con el minimo
  // adentro es como se manda un presupuesto de $120 por un trabajo de $2.000.
  if (r.falta.length > 0) return "";
  if (r.bloqueado) return mensajeNoTomo(lang);

  const t = {
    es: {
      hola: "Hola, te paso el precio.",
      incluye: "Incluye el trabajo y los materiales chicos.",
      foto: "Si al llegar el trabajo resulta más grande de lo que se ve en la foto, te aviso y lo hablamos antes de empezar — no te lo cobro sin avisarte.",
      cierre: "¿Te viene bien que pase esta semana?",
    },
    en: {
      hola: "Hi, here's the price.",
      incluye: "That covers the work and small materials.",
      foto: "If it turns out bigger than the photo showed, I'll tell you and we agree on it before I start — I never add to the bill without asking first.",
      cierre: "Does this week work for you?",
    },
    ru: {
      hola: "Здравствуйте! Вот цена.",
      incluye: "Включая работу и мелкие материалы.",
      foto: "Если на месте окажется больше работы, чем видно на фото, я сначала скажу вам и мы обсудим — ничего не делаю без согласования.",
      cierre: "Подойдёт, если приеду на этой неделе?",
    },
  }[lang];

  // El nombre lo puede cambiar una opcion: un parche en el techo no es una
  // pared, y corregirlo a mano cada vez es justo lo que no tiene que pasar.
  const renombra = r.elegidas.find((o) => o.nombra)?.nombra;
  const nombre = job.libre && r.descripcion ? r.descripcion : (renombra ?? job.name)[lang];
  const q = r.cantidad > 1 ? `${r.cantidad}× ` : "";

  // Lo que hay que decirle al cliente por las opciones elegidas. Esto ES el
  // "avisalo por escrito" de los avisos, ya escrito.
  const avisos = r.elegidas
    .map((o) => o.cliente?.[lang])
    .filter((x): x is string => Boolean(x))
    .map((x) => `· ${x}`);

  const cierre = r.elegidas.find((o) => o.cierre)?.cierre?.[lang] ?? t.cierre;

  return [
    t.hola,
    `${q}${nombre}: $${r.total}`,
    t.incluye,
    ...(avisos.length ? [avisos.join("\n")] : []),
    t.foto,
    terminosPago(r.total, lang),
    cierre,
  ].join("\n\n");
}


/**
 * ¿Puede la IA sugerir esta opción mirando una foto?
 *
 * Busca la opción de verdad dentro del trabajo, en vez de confiar en una
 * lista de ids sueltos: los ids se repiten entre trabajos ("s", "m" y "l"
 * están en el tamaño del TV y en el del agujero), así que una lista plana
 * dejaría pasar una sugerencia del trabajo equivocado.
 *
 * Los globales (zona, acceso, urgencia) nunca entran: no están en la foto.
 */
export function puedeSugerir(job: Job, choiceId: string, optionId: string): boolean {
  const choice = job.choices.find((c) => c.id === choiceId);
  return Boolean(choice?.options.find((o) => o.id === optionId)?.fromPhoto);
}
