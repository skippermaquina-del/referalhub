/**
 * Firma del estudio que hizo el sitio (Eye Odin): el símbolo solo, chico, para
 * el pie de página. Toma el color del texto alrededor, así se adapta al fondo.
 *
 * Compartido entre sitios. Cada uno pasa su propia clase para el tamaño, la
 * opacidad y la alineación, que dependen de su pie: `al-eyeodin` en Allegiant,
 * `yana-eyeodin` en la página de Yana.
 */

type Props = {
  className?: string;
};

export function EyeOdinCredit({ className }: Props) {
  return (
    // Al estudio, no a un `mailto:`: el correo no abría nada en la mayoría de
    // los navegadores, así que la firma parecía no tener enlace. De paso deja
    // de publicar una dirección personal en el HTML de los dos sitios.
    <a
      className={className}
      href="https://eyeodindesign.com"
      target="_blank"
      rel="noopener"
      aria-label="Sitio hecho por Eye Odin"
      title="Sitio hecho por Eye Odin"
    >
      <svg viewBox="0 0 126 62" height="16" aria-hidden="true">
        {/* Raya inclinada de 6 de grosor (perpendicular), igual que el trazo
            del rombo. Misma inclinación y altura que antes (de y=55 a y=7,
            eje de (13,55) a (27,7)), con los extremos planos. El ancho
            horizontal es 6 / cos(16,3°) ≈ 6,25. Versión 3 del diseñador
            ("2 · MISMO GROSOR"); aproximada hasta tener el SVG original. */}
        <path d="M9.875 55 23.875 7h6.25L16.125 55Z" fill="currentColor" />
        <path
          d="M34 31 76 7l40 24-40 24Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="miter"
        />
        <path d="M76 21 86 39H66Z" fill="currentColor" />
      </svg>
    </a>
  );
}
