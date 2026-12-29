import Image from "next/image";

import { artist } from "@/data/yana";

/** El logotipo de Yana, en el único lugar donde se define.
 *
 *  Estaba repetido en seis sitios —la barra, los dos pies y las cabeceras de
 *  obra y de blog— y en los seis faltaba `sizes`. Sin `sizes`, Next arma un
 *  srcset corto de 1x y 2x a partir del `width` que se le declara, que acá es
 *  el del archivo: 1016. En un teléfono de densidad 3 el navegador se lleva la
 *  variante de 2048 px de ancho para pintar un logo de 81 px. Medido en un
 *  iPhone 13: 116 KB, el archivo más pesado de la página de blog entera, que
 *  pesaba 349 KB en total.
 *
 *  Con `sizes` Next genera el srcset completo y el navegador elige por el
 *  ancho real. El alto más grande que usa el sitio es el del pie de la
 *  portada, `h-16`: 64 px de alto son 118 px de ancho con la proporción del
 *  archivo, y 120 px cubre eso con margen. Las demás apariciones son más
 *  chicas, así que un solo valor sirve para todas y no hay que acordarse de
 *  ajustarlo en cada una.
 *
 *  Que sea un componente y no seis copias con `sizes` pegado es a propósito:
 *  seis copias es exactamente lo que dejó que se desviaran. */
export function Wordmark({
  className,
  priority,
}: {
  className: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/yana/logo-wordmark.png"
      alt={`${artist.name} — ${artist.brand}`}
      width={1016}
      height={550}
      sizes="120px"
      priority={priority}
      className={className}
    />
  );
}
