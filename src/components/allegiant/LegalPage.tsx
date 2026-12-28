import type { Lang } from "@/data/allegiant";
import { paths } from "@/data/allegiant";
import { legalLabels, licenses, privacy, terms, type Doc } from "@/data/allegiant-legal";
import { AllegiantShell } from "./AllegiantShell";
import { Header } from "./Header";

/** Privacidad, términos y licencias: misma estructura, distinto texto. */
type Kind = "privacy" | "terms" | "licenses";
const DOCS = { privacy, terms, licenses };

export function LegalPage({ lang, kind }: { lang: Lang; kind: Kind }) {
  const doc: Doc = DOCS[kind][lang];
  const L = legalLabels[lang];
  const p = paths(lang);
  const others = (Object.keys(DOCS) as Kind[]).filter((k) => k !== kind);
  const href = (k: Kind) => (lang === "es" ? `/allegiant/es/${k}` : `/allegiant/${k}`);

  return (
    <div lang={lang}>
      <AllegiantShell lang={lang}>
        <Header lang={lang} />
        <main>
          <section className="al-section al-light al-tone-2">
            <article className="al-doc">
              <h1 className="al-h2">{doc.title}</h1>
              <p className="al-doc-updated">
                {L.updatedLabel}: {doc.updated}
              </p>
              <p className="al-doc-intro">{doc.intro}</p>
              {doc.sections.map((s, i) => (
                <section key={i} id={s.h.startsWith("7. SMS") ? "sms" : undefined}>
                  {s.h && <h2 className="al-doc-h">{s.h}</h2>}
                  {s.p?.map((t, j) => (
                    <p key={j}>{t}</p>
                  ))}
                  {s.ul && (
                    <ul>
                      {s.ul.map((t, j) => (
                        <li key={j}>{t}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <p className="al-doc-links">
                {others.map((k) => (
                  <span key={k}>
                    <a href={href(k)}>{L[k]}</a>
                    {" · "}
                  </span>
                ))}
                <a href={p.home}>{L.backHome}</a>
              </p>
            </article>
          </section>
        </main>
      </AllegiantShell>
    </div>
  );
}
