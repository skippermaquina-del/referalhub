/**
 * Páginas por servicio de Allegiant (/allegiant/services/<slug>), una por tipo
 * de electrodoméstico, en inglés y en español.
 *
 * Solo datos ciertos del negocio: diagnóstico de $85 que se descuenta del
 * arreglo, presupuesto claro antes de empezar, horario, zona de servicio y
 * marcas que se reparan. Nada de "mismo día", garantías o reseñas que el
 * negocio todavía no confirmó.
 */

import type { Lang } from "./allegiant";

type L<T> = Record<Lang, T>;

export type ServicePage = {
  slug: string;
  /** Nombre corto para el menú: "Refrigerator", "Heladera". */
  name: L<string>;
  /** Lo que va antes de "repair" en el título: "Refrigerator", "Refrigeradores". */
  title: L<string>;
  /** "my refrigerator" / "mi refrigerador", para las preguntas frecuentes. */
  mine: L<string>;
  intro: L<string>;
  problems: L<{ t: string; p: string }[]>;
  brands: string[];
  /** Pregunta propia del equipo, además de las comunes a todos. */
  faq: L<{ q: string; a: string }>;
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "refrigerator-repair",
    mine: { en: "my refrigerator", es: "mi refrigerador" },
    name: { en: "Refrigerator", es: "Refrigerador" },
    title: { en: "Refrigerator", es: "Refrigeradores" },
    intro: {
      en: "Built-in, column, French-door and side-by-side refrigerators: Vadim finds why yours stopped cooling, leaks or got loud, and fixes it in your kitchen.",
      es: "Refrigeradores empotrados, de columna, French-door y side-by-side: Vadim encuentra por qué el tuyo dejó de enfriar, gotea o hace ruido, y lo repara en tu cocina.",
    },
    problems: {
      en: [
        { t: "Not cooling", p: "Dirty condenser coils, a failed fan motor, a faulty start relay or a sealed-system problem. The diagnosis tells which one." },
        { t: "Freezer works, fridge is warm", p: "Usually an iced-over evaporator from a defrost failure, or a damper that no longer opens." },
        { t: "Leaking water", p: "A clogged defrost drain, a cracked water line or a loose filter housing." },
        { t: "Loud or clicking", p: "Worn fan motors, a struggling compressor or ice hitting a fan blade." },
        { t: "Ice and water dispenser", p: "Frozen fill tubes, inlet valves and dispenser switches." },
      ],
      es: [
        { t: "No enfría", p: "Serpentines del condensador sucios, un motor de ventilador quemado, un relé de arranque o una falla del sistema sellado. El diagnóstico dice cuál es." },
        { t: "El congelador funciona y el refrigerador no", p: "Casi siempre es el evaporador cubierto de hielo por una falla del deshielo, o una compuerta que ya no abre." },
        { t: "Gotea agua", p: "Un desagüe de deshielo tapado, una manguera de agua rota o el portafiltro flojo." },
        { t: "Ruidoso o hace clic", p: "Motores de ventilador gastados, un compresor forzado o hielo que roza un aspa." },
        { t: "Dispensador de hielo y agua", p: "Tubos de llenado congelados, válvulas de entrada e interruptores del dispensador." },
      ],
    },
    brands: ["Sub-Zero", "Thermador", "Viking", "Miele", "Gaggenau", "Liebherr", "Fisher & Paykel", "Monogram", "Dacor", "Samsung", "LG", "Whirlpool", "GE", "KitchenAid", "Frigidaire", "Bosch"],
    faq: {
      en: { q: "What should I do while my refrigerator is warm?", a: "Keep the doors closed, move the most perishable food to a cooler with ice and check that the condenser area is not blocked. Then call: the sooner the diagnosis, the less food you lose." },
      es: { q: "¿Qué hago mientras el refrigerador está caliente?", a: "Mantén las puertas cerradas, pasa lo más perecedero a una hielera y revisa que nada tape la zona del condensador. Después llama: cuanto antes el diagnóstico, menos comida se pierde." },
    },
    related: ["ice-maker-repair", "wine-cooler-repair", "dishwasher-repair"],
  },
  {
    slug: "ice-maker-repair",
    mine: { en: "my ice maker", es: "mi máquina de hielo" },
    name: { en: "Ice maker", es: "Máquina de hielo" },
    title: { en: "Ice Maker", es: "Máquinas de Hielo" },
    intro: {
      en: "Built-in ice machines and refrigerator ice makers that stopped making ice, make small cubes or leak.",
      es: "Máquinas de hielo empotradas y fabricadores de hielo del refrigerador que dejaron de hacer hielo, lo hacen chico o gotean.",
    },
    problems: {
      en: [
        { t: "No ice at all", p: "A frozen fill tube, a failed water inlet valve or an ice maker module that stopped cycling." },
        { t: "Small or hollow cubes", p: "Low water pressure, a clogged water filter or scale buildup." },
        { t: "Ice tastes or smells bad", p: "An old filter and a machine that needs cleaning and sanitizing." },
        { t: "Leaking under the unit", p: "A blocked drain, a cracked reservoir or a loose water connection." },
        { t: "Bin overfills or stays empty", p: "A faulty bin thermostat or level sensor." },
      ],
      es: [
        { t: "No hace hielo", p: "Un tubo de llenado congelado, la válvula de entrada de agua o un módulo que dejó de funcionar." },
        { t: "Cubos chicos o huecos", p: "Poca presión de agua, filtro tapado o sarro acumulado." },
        { t: "El hielo tiene mal sabor u olor", p: "Un filtro viejo y una máquina que necesita limpieza y desinfección." },
        { t: "Gotea por debajo", p: "Un desagüe tapado, un depósito rajado o una conexión de agua floja." },
        { t: "El depósito se llena de más o queda vacío", p: "Un termostato del depósito o un sensor de nivel con falla." },
      ],
    },
    brands: ["Sub-Zero", "Viking", "Thermador", "Monogram", "Fisher & Paykel", "Samsung", "LG", "Whirlpool", "GE", "KitchenAid", "Frigidaire"],
    faq: {
      en: { q: "How often should an ice machine be cleaned?", a: "Most built-in ice machines need a cleaning and sanitizing cycle every six months, more often with hard water. Scale is the most common reason they slow down." },
      es: { q: "¿Cada cuánto hay que limpiar una máquina de hielo?", a: "La mayoría de las máquinas empotradas necesitan limpieza y desinfección cada seis meses, más seguido con agua dura. El sarro es la causa más común de que produzcan menos." },
    },
    related: ["refrigerator-repair", "wine-cooler-repair", "dishwasher-repair"],
  },
  {
    slug: "wine-cooler-repair",
    mine: { en: "my wine cooler", es: "mi cava de vinos" },
    name: { en: "Wine cooler", es: "Cava de vinos" },
    title: { en: "Wine Cooler", es: "Cavas de Vino" },
    intro: {
      en: "Wine storage that drifts from its temperature puts a collection at risk. Vadim repairs built-in wine columns, undercounter units and dual-zone coolers.",
      es: "Una cava que no mantiene la temperatura pone en riesgo la colección. Vadim repara columnas de vino empotradas, cavas bajo mesada y de dos zonas.",
    },
    problems: {
      en: [
        { t: "Too warm or temperature swings", p: "A failing fan, a thermistor reading wrong or a door gasket that no longer seals." },
        { t: "One zone works, the other doesn't", p: "Usually a zone sensor, fan or control board." },
        { t: "Frost or condensation inside", p: "A worn gasket or a blocked drain line." },
        { t: "Noisy or vibrating", p: "Fan motors and compressor mounts; vibration is bad for wine." },
        { t: "Display or lights off", p: "Control boards, switches and LED drivers." },
      ],
      es: [
        { t: "Muy caliente o temperatura inestable", p: "Un ventilador que falla, un termistor que mide mal o un burlete que ya no sella." },
        { t: "Una zona funciona y la otra no", p: "Casi siempre es el sensor de esa zona, un ventilador o la placa de control." },
        { t: "Escarcha o condensación adentro", p: "Un burlete gastado o el desagüe tapado." },
        { t: "Ruido o vibración", p: "Motores de ventilador y soportes del compresor; la vibración le hace mal al vino." },
        { t: "Pantalla o luces apagadas", p: "Placas de control, interruptores y drivers de LED." },
      ],
    },
    brands: ["Sub-Zero", "Liebherr", "Miele", "Thermador", "Viking", "Fisher & Paykel", "Monogram", "Dacor", "GE", "Bosch"],
    faq: {
      en: { q: "What temperature should my wine cooler hold?", a: "Around 55°F (13°C) for long-term storage, with little variation. If yours swings more than a few degrees, have it checked before it affects the bottles." },
      es: { q: "¿Qué temperatura debe mantener mi cava?", a: "Unos 13 °C (55 °F) para guardar a largo plazo, con poca variación. Si se mueve más de unos grados, conviene revisarla antes de que afecte las botellas." },
    },
    related: ["refrigerator-repair", "ice-maker-repair", "oven-repair"],
  },
  {
    slug: "oven-repair",
    mine: { en: "my oven or range", es: "mi horno o estufa" },
    name: { en: "Oven & range", es: "Horno y estufa" },
    title: { en: "Oven & Range", es: "Hornos y Estufas" },
    intro: {
      en: "Wall ovens, ranges and steam ovens that won't heat, heat unevenly or show an error code.",
      es: "Hornos de pared, estufas y hornos a vapor que no calientan, calientan desparejo o muestran un código de error.",
    },
    problems: {
      en: [
        { t: "Oven won't heat", p: "A failed bake or broil element, igniter, temperature sensor or control board." },
        { t: "Uneven or wrong temperature", p: "A convection fan, a sensor out of calibration or a worn door seal." },
        { t: "Error codes on the display", p: "Each brand has its own codes; Vadim reads them and tests the part they point to." },
        { t: "Door won't unlock after self-clean", p: "A lock motor or latch switch." },
        { t: "Gas oven slow to light", p: "A weak igniter is the usual cause. If you smell gas, leave the house and call your gas company first." },
      ],
      es: [
        { t: "El horno no calienta", p: "Una resistencia de horneado o gratinado, el encendedor, el sensor de temperatura o la placa de control." },
        { t: "Temperatura desigual o incorrecta", p: "El ventilador de convección, un sensor descalibrado o el burlete de la puerta gastado." },
        { t: "Códigos de error en la pantalla", p: "Cada marca tiene sus códigos; Vadim los lee y prueba la pieza que indican." },
        { t: "La puerta no se destraba después de la autolimpieza", p: "El motor de la traba o el interruptor del pestillo." },
        { t: "El horno a gas tarda en encender", p: "Casi siempre es un encendedor débil. Si hueles a gas, sal de la casa y llama primero a la compañía de gas." },
      ],
    },
    brands: ["Wolf", "Thermador", "Viking", "Miele", "Gaggenau", "La Cornue", "Dacor", "Monogram", "Smeg", "Bosch", "GE", "Samsung", "LG", "Whirlpool", "KitchenAid", "Frigidaire"],
    faq: {
      en: { q: "Is it safe to keep using an oven that heats unevenly?", a: "Usually yes, but it wastes energy and ruins food, and a failing element can get worse. If you see sparks or smell gas, turn it off and call." },
      es: { q: "¿Es seguro seguir usando un horno que calienta desparejo?", a: "En general sí, pero gasta más energía y arruina la comida, y una resistencia que falla puede empeorar. Si ves chispas o hueles a gas, apágalo y llama." },
    },
    related: ["cooktop-repair", "microwave-repair", "dishwasher-repair"],
  },
  {
    slug: "cooktop-repair",
    mine: { en: "my cooktop", es: "mi parrilla" },
    name: { en: "Cooktop", es: "Parrilla / anafe" },
    title: { en: "Cooktop", es: "Parrillas y Anafes" },
    intro: {
      en: "Gas, electric and induction cooktops and rangetops: burners that click, won't light or won't heat.",
      es: "Parrillas a gas, eléctricas y de inducción: quemadores que hacen clic, no encienden o no calientan.",
    },
    problems: {
      en: [
        { t: "Burner keeps clicking", p: "Moisture or food on the igniter, a misaligned burner cap or a faulty spark switch." },
        { t: "Burner won't light", p: "A clogged burner port, a weak igniter or a gas valve problem." },
        { t: "Weak or uneven flame", p: "Clogged ports or a regulator issue." },
        { t: "Induction zone not heating", p: "A failed power board, a coil or a pan the cooktop doesn't detect." },
        { t: "Electric element dead", p: "A burned-out element, a switch or a loose connection." },
      ],
      es: [
        { t: "El quemador no para de hacer clic", p: "Humedad o restos de comida en el encendedor, una tapa del quemador mal puesta o un interruptor de chispa con falla." },
        { t: "El quemador no enciende", p: "Orificios tapados, un encendedor débil o un problema de la válvula de gas." },
        { t: "Llama débil o desigual", p: "Orificios tapados o un problema del regulador." },
        { t: "Una zona de inducción no calienta", p: "La placa de potencia, una bobina o una olla que la parrilla no detecta." },
        { t: "Una hornalla eléctrica no funciona", p: "Una resistencia quemada, un interruptor o una conexión floja." },
      ],
    },
    brands: ["Wolf", "Thermador", "Viking", "Miele", "Gaggenau", "Dacor", "Monogram", "Bosch", "GE", "Samsung", "KitchenAid", "Frigidaire"],
    faq: {
      en: { q: "My burner clicks after cleaning. Is it broken?", a: "Often not: water got into the igniter. Let it dry for a few hours with the cap off. If it still clicks, the spark switch or module needs a look." },
      es: { q: "El quemador hace clic después de limpiarlo. ¿Se rompió?", a: "Muchas veces no: le entró agua al encendedor. Déjalo secar unas horas sin la tapa. Si sigue haciendo clic, hay que revisar el interruptor o el módulo de chispa." },
    },
    related: ["oven-repair", "microwave-repair", "refrigerator-repair"],
  },
  {
    slug: "dishwasher-repair",
    mine: { en: "my dishwasher", es: "mi lavavajillas" },
    name: { en: "Dishwasher", es: "Lavavajillas" },
    title: { en: "Dishwasher", es: "Lavavajillas" },
    intro: {
      en: "Integrated and freestanding dishwashers that won't drain, don't clean or leave water on the floor.",
      es: "Lavavajillas integrados y de libre instalación que no desagotan, no lavan bien o dejan agua en el piso.",
    },
    problems: {
      en: [
        { t: "Won't drain", p: "A clogged filter, a blocked drain hose or a failed drain pump." },
        { t: "Dishes come out dirty", p: "Clogged spray arms, a weak wash pump or a filter that needs cleaning." },
        { t: "Leaking", p: "A door gasket, a loose hose or a cracked tub fitting." },
        { t: "Not drying", p: "A heating element, a vent fan or rinse aid settings." },
        { t: "Won't start or shows an error", p: "A door latch, a control board or a water supply problem." },
      ],
      es: [
        { t: "No desagota", p: "Un filtro tapado, la manguera de desagüe obstruida o una bomba de desagüe quemada." },
        { t: "La vajilla sale sucia", p: "Brazos rociadores tapados, una bomba de lavado débil o un filtro que hay que limpiar." },
        { t: "Pierde agua", p: "El burlete de la puerta, una manguera floja o una conexión rajada de la cuba." },
        { t: "No seca", p: "Una resistencia, el ventilador de ventilación o el abrillantador mal regulado." },
        { t: "No arranca o muestra un error", p: "La traba de la puerta, la placa de control o un problema con la entrada de agua." },
      ],
    },
    brands: ["Miele", "Bosch", "Thermador", "Gaggenau", "Fisher & Paykel", "Monogram", "KitchenAid", "Samsung", "LG", "Whirlpool", "GE", "Maytag", "Frigidaire"],
    faq: {
      en: { q: "There is standing water in my dishwasher. What can I check?", a: "Clean the filter at the bottom of the tub and make sure the drain hose isn't kinked. If the water is still there, the drain pump likely needs replacing." },
      es: { q: "Quedó agua en el fondo del lavavajillas. ¿Qué puedo revisar?", a: "Limpia el filtro del fondo de la cuba y fíjate que la manguera de desagüe no esté doblada. Si el agua sigue ahí, probablemente hay que cambiar la bomba de desagüe." },
    },
    related: ["washer-repair", "refrigerator-repair", "oven-repair"],
  },
  {
    slug: "washer-repair",
    mine: { en: "my washer", es: "mi lavadora" },
    name: { en: "Washer", es: "Lavadora" },
    title: { en: "Washer", es: "Lavadoras" },
    intro: {
      en: "Front-load, top-load and stacked washers that won't spin, won't drain, leak or shake.",
      es: "Lavadoras de carga frontal, superior y apiladas que no centrifugan, no desagotan, pierden agua o se sacuden.",
    },
    problems: {
      en: [
        { t: "Won't drain", p: "A clogged drain pump filter, a blocked hose or a failed pump." },
        { t: "Won't spin", p: "A worn belt, a lid or door switch, a motor or a control problem." },
        { t: "Leaking", p: "A torn door boot, a loose hose or a pump seal." },
        { t: "Shaking or loud when spinning", p: "Worn shocks, suspension springs or drum bearings." },
        { t: "Bad smell", p: "Mold in the door boot and drain; cleaning and a few habits usually fix it." },
      ],
      es: [
        { t: "No desagota", p: "El filtro de la bomba tapado, una manguera obstruida o la bomba quemada." },
        { t: "No centrifuga", p: "Una correa gastada, el interruptor de la tapa o la puerta, el motor o la placa de control." },
        { t: "Pierde agua", p: "El fuelle de la puerta roto, una manguera floja o el sello de la bomba." },
        { t: "Se sacude o hace ruido al centrifugar", p: "Amortiguadores gastados, resortes de la suspensión o rodamientos del tambor." },
        { t: "Mal olor", p: "Moho en el fuelle de la puerta y en el desagüe; limpiarlos y algunos hábitos suelen resolverlo." },
      ],
    },
    brands: ["Miele", "Samsung", "LG", "Whirlpool", "Maytag", "GE", "Electrolux", "Bosch", "Kenmore", "Amana", "Frigidaire"],
    faq: {
      en: { q: "My washer stopped with water inside. What now?", a: "Turn it off and unplug it. Many front-loaders have a small drain filter behind a panel at the bottom; draining it there with towels ready often frees a clog. If it won't drain, call." },
      es: { q: "La lavadora se paró con agua adentro. ¿Qué hago?", a: "Apágala y desenchúfala. Muchas de carga frontal tienen un filtro detrás de una tapita abajo; vaciarla por ahí, con toallas a mano, muchas veces destapa la obstrucción. Si no desagota, llama." },
    },
    related: ["dryer-repair", "dishwasher-repair", "refrigerator-repair"],
  },
  {
    slug: "dryer-repair",
    mine: { en: "my dryer", es: "mi secadora" },
    name: { en: "Dryer", es: "Secadora" },
    title: { en: "Dryer", es: "Secadoras" },
    intro: {
      en: "Gas and electric dryers that don't heat, take too long, squeak or won't tumble.",
      es: "Secadoras a gas y eléctricas que no calientan, tardan demasiado, chirrían o no giran.",
    },
    problems: {
      en: [
        { t: "No heat", p: "A heating element, thermal fuse, gas igniter or gas valve coil." },
        { t: "Takes too long to dry", p: "A clogged vent is the most common cause, and a fire risk. Then sensors and thermostats." },
        { t: "Drum won't turn", p: "A broken drive belt, an idler pulley or the motor." },
        { t: "Squeaking or thumping", p: "Worn drum rollers, glides or the idler pulley." },
        { t: "Shuts off early", p: "An overheating motor, a moisture sensor or a thermostat." },
      ],
      es: [
        { t: "No calienta", p: "La resistencia, el fusible térmico, el encendedor de gas o las bobinas de la válvula de gas." },
        { t: "Tarda mucho en secar", p: "La causa más común es el conducto de salida tapado, que además es riesgo de incendio. Después, sensores y termostatos." },
        { t: "El tambor no gira", p: "La correa cortada, la polea tensora o el motor." },
        { t: "Chirría o golpea", p: "Rodillos del tambor, deslizadores o la polea tensora gastados." },
        { t: "Se apaga antes de tiempo", p: "El motor recalentado, el sensor de humedad o un termostato." },
      ],
    },
    brands: ["Samsung", "LG", "Whirlpool", "Maytag", "GE", "Electrolux", "Bosch", "Miele", "Kenmore", "Amana", "Frigidaire", "Hotpoint"],
    faq: {
      en: { q: "How often should a dryer vent be cleaned?", a: "Clean the lint screen every load and have the vent duct cleaned about once a year. A clogged vent makes the dryer slow and is a common cause of dryer fires." },
      es: { q: "¿Cada cuánto hay que limpiar el conducto de la secadora?", a: "El filtro de pelusa, en cada carga, y el conducto de salida, más o menos una vez por año. Un conducto tapado hace que seque lento y es una causa común de incendios." },
    },
    related: ["washer-repair", "dishwasher-repair", "oven-repair"],
  },
  {
    slug: "microwave-repair",
    mine: { en: "my microwave", es: "mi microondas" },
    name: { en: "Microwave", es: "Microondas" },
    title: { en: "Microwave", es: "Microondas" },
    intro: {
      en: "Built-in, drawer and over-the-range microwaves, including speed ovens, that run but don't heat or won't start.",
      es: "Microondas empotrados, de cajón y sobre la estufa, incluidos los hornos rápidos, que funcionan pero no calientan o no arrancan.",
    },
    problems: {
      en: [
        { t: "Runs but doesn't heat", p: "A failed magnetron, diode, capacitor or high-voltage fuse. These parts hold dangerous voltage, so leave them to a technician." },
        { t: "Won't start", p: "A door switch, a fuse or the control board." },
        { t: "Turntable not turning", p: "The turntable motor or coupler." },
        { t: "Sparking inside", p: "A damaged waveguide cover or metal inside the cavity. Stop using it until it's checked." },
        { t: "Drawer won't open or close", p: "Drawer motor, gears or sensors." },
      ],
      es: [
        { t: "Funciona pero no calienta", p: "El magnetrón, el diodo, el capacitor o el fusible de alta tensión. Esas piezas guardan un voltaje peligroso: déjalas para un técnico." },
        { t: "No arranca", p: "Un interruptor de la puerta, un fusible o la placa de control." },
        { t: "El plato no gira", p: "El motor del plato o el acople." },
        { t: "Saltan chispas adentro", p: "La tapa de la guía de ondas dañada o algo metálico adentro. Deja de usarlo hasta que lo revisen." },
        { t: "El cajón no abre o no cierra", p: "El motor del cajón, los engranajes o los sensores." },
      ],
    },
    brands: ["Wolf", "Thermador", "Miele", "Viking", "Monogram", "Dacor", "GE", "Samsung", "LG", "Whirlpool", "KitchenAid", "Frigidaire"],
    faq: {
      en: { q: "Is it worth repairing a built-in microwave?", a: "Usually yes for built-in and drawer models: replacing one means matching the cabinet cutout and trim. Over-the-range models depend on age and the part; Vadim tells you honestly after the diagnosis." },
      es: { q: "¿Conviene reparar un microondas empotrado?", a: "En los empotrados y de cajón casi siempre sí: cambiarlo obliga a coincidir con el hueco y el marco del mueble. En los de sobre la estufa depende de la antigüedad y la pieza; Vadim te lo dice con honestidad después del diagnóstico." },
    },
    related: ["oven-repair", "cooktop-repair", "dishwasher-repair"],
  },
];

export function findService(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}

export function servicePath(lang: Lang, slug?: string) {
  const base = lang === "es" ? "/allegiant/es/services" : "/allegiant/services";
  return slug ? `${base}/${slug}` : base;
}

/** Textos de la página que no cambian de un servicio a otro. */
export const serviceCopy: L<{
  menu: string;
  allServices: string;
  repairIn: (title: string) => string;
  eyebrow: string;
  indexTitle: string;
  indexIntro: string;
  problemsH2: string;
  brandsH2: string;
  brandsMore: string;
  howH2: string;
  how: { t: string; p: string }[];
  areaH2: string;
  faqH2: string;
  faqCost: (mine: string, fee: number) => { q: string; a: string };
  faqRepairOrReplace: (mine: string) => { q: string; a: string };
  relatedH2: string;
  ctaH2: string;
  ctaP: string;
  call: string;
  book: string;
  chips: { diagnostic: (fee: number) => string; licensed: string; warranty: string; hours: string };
  metaDescription: (title: string, fee: number) => string;
}> = {
  en: {
    menu: "Services",
    allServices: "All services",
    repairIn: (title) => `${title} Repair in Los Angeles`,
    eyebrow: "Appliance repair · Los Angeles",
    indexTitle: "Appliance Repair Services in Los Angeles",
    indexIntro: "Refrigeration, cooking, dishwashing and laundry, for luxury and everyday brands. Pick your appliance to see common problems and how a visit works.",
    problemsH2: "Common problems we fix",
    brandsH2: "Brands we repair",
    brandsMore: "And every other major brand. If it plugs in, we can look at it.",
    howH2: "How a visit works",
    how: [
      { t: "Call or book online", p: "Tell us the appliance, brand and what it is doing. We confirm a visit window." },
      { t: "Diagnosis at your home", p: "Vadim finds the cause and gives you a clear quote before any work. The diagnostic visit is applied to the repair." },
      { t: "Repair", p: "Most repairs are done on the spot. If a part has to be ordered, we schedule the return visit." },
    ],
    areaH2: "Where we work",
    faqH2: "Questions",
    faqCost: (mine, fee) => ({
      q: `How much does it cost to repair ${mine}?`,
      a: `The diagnostic visit is $${fee} and it is applied to the repair if you go ahead. After the diagnosis Vadim gives you a clear price for the repair before starting any work.`,
    }),
    faqRepairOrReplace: (mine) => ({
      q: `Should I repair or replace ${mine}?`,
      a: "It depends on the age of the appliance, the part and its price. Built-in and luxury appliances are almost always worth repairing. Vadim tells you honestly when a repair doesn't make sense.",
    }),
    relatedH2: "Other services",
    ctaH2: "Ready when you are.",
    ctaP: "Monday to Friday, 9am to 7pm. Saturday by request.",
    call: "Call",
    book: "Request a visit",
    chips: {
      diagnostic: (fee) => `$${fee} diagnostic, applied to the repair`,
      licensed: "Licensed & insured · BHGS #A51506",
      warranty: "1-year parts warranty · 1 month on labor",
      hours: "Mon–Fri 9am–7pm",
    },
    metaDescription: (title, fee) => `${title} repair in Los Angeles by Allegiant Appliances. Luxury and everyday brands. $${fee} diagnostic visit, applied to the repair. Call (323) 578-4010.`,
  },
  es: {
    menu: "Servicios",
    allServices: "Todos los servicios",
    repairIn: (title) => `Reparación de ${title} en Los Ángeles`,
    eyebrow: "Reparación de electrodomésticos · Los Ángeles",
    indexTitle: "Servicios de reparación de electrodomésticos en Los Ángeles",
    indexIntro: "Refrigeración, cocina, lavavajillas y lavandería, de marcas de lujo y de uso diario. Elige tu equipo para ver las fallas más comunes y cómo es la visita.",
    problemsH2: "Fallas comunes que reparamos",
    brandsH2: "Marcas que reparamos",
    brandsMore: "Y todas las demás marcas importantes. Si se enchufa, lo podemos revisar.",
    howH2: "Cómo es la visita",
    how: [
      { t: "Llama o reserva en línea", p: "Cuéntanos el equipo, la marca y qué está haciendo. Confirmamos un horario de visita." },
      { t: "Diagnóstico en tu casa", p: "Vadim encuentra la causa y te da un presupuesto claro antes de empezar. La visita de diagnóstico se descuenta del arreglo." },
      { t: "Reparación", p: "La mayoría de los arreglos se hacen en el momento. Si hay que pedir una pieza, coordinamos la vuelta." },
    ],
    areaH2: "Dónde trabajamos",
    faqH2: "Preguntas",
    faqCost: (mine, fee) => ({
      q: `¿Cuánto cuesta reparar ${mine}?`,
      a: `La visita de diagnóstico cuesta $${fee} y se descuenta del arreglo si sigues adelante. Después del diagnóstico, Vadim te da un precio claro de la reparación antes de empezar.`,
    }),
    faqRepairOrReplace: (mine) => ({
      q: `¿Conviene reparar o cambiar ${mine}?`,
      a: "Depende de la antigüedad del equipo, la pieza y su precio. Los equipos empotrados y de lujo casi siempre conviene repararlos. Vadim te dice con honestidad cuando un arreglo no tiene sentido.",
    }),
    relatedH2: "Otros servicios",
    ctaH2: "Cuando lo necesites.",
    ctaP: "Lunes a viernes de 9 a 19 h. Sábados a pedido.",
    call: "Llamar",
    book: "Solicitar visita",
    chips: {
      diagnostic: (fee) => `Diagnóstico $${fee}, se descuenta del arreglo`,
      licensed: "Con licencia y seguro · BHGS #A51506",
      warranty: "Garantía: 1 año en piezas · 1 mes en mano de obra",
      hours: "Lun–Vie 9–19 h",
    },
    metaDescription: (title, fee) => `Reparación de ${title.toLowerCase()} en Los Ángeles con Allegiant Appliances. Marcas de lujo y de uso diario. Diagnóstico $${fee}, se descuenta del arreglo. Llama al (323) 578-4010.`,
  },
};
