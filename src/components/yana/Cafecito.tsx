import { cafecito } from "@/data/yana";

/**
 * La invitación a un café.
 *
 * Deliberadamente discreta: contorno en vez de relleno, para que no compita
 * con los botones que sí venden («Consultar por esta obra», «Ofertar»). Es lo
 * que se le ofrece a quien llegó por lo que Yana escribe y no va a comprar un
 * cuadro, así que pide poco y no interrumpe.
 */
export function Cafecito({
  note,
  divider = true,
}: {
  /** El texto de la izquierda, según dónde se use. */
  note: string;
  /** La línea de separación de arriba. Sobra donde la sección ya la trae. */
  divider?: boolean;
}) {
  return (
    <aside
      className={[
        "flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8",
        divider
          ? "mt-14 border-t border-[color:var(--yana-hairline)] pt-8"
          : "mt-8",
      ].join(" ")}
    >
      <p className="text-[15px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
        {note}
      </p>

      <a
        href={cafecito.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[color:var(--yana-accent)] px-6 py-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[color:var(--yana-accent-dim)] transition-colors hover:bg-[color:var(--yana-accent)] hover:text-white"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
          <path d="M16 9.5h1.25a2.5 2.5 0 0 1 0 5H16" />
          <path d="M7.5 2.5v2M11.5 2.5v2" />
        </svg>
        {cafecito.label}
      </a>
    </aside>
  );
}
