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
  /** Destino del enlace. Si no se pasa, abre un correo (comportamiento original). */
  href?: string;
};

const DEFAULT_HREF =
  "mailto:skippermaquina@gmail.com?subject=Website%20by%20Eye%20Odin";

export function EyeOdinCredit({ className, href = DEFAULT_HREF }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      className={className}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      aria-label="Website by Eye Odin"
      title="Website by Eye Odin"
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
