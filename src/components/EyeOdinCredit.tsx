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
        <path d="M8 55 22 7h10L18 55Z" fill="currentColor" />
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
