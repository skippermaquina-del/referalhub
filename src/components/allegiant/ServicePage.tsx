import { business, serviceAreas, type Lang } from "@/data/allegiant";
import { servicePages, serviceCopy, servicePath, type ServicePage as Service } from "@/data/allegiant-services";
import { AllegiantShell } from "./AllegiantShell";
import { BookButton } from "./BookButton";
import { Header } from "./Header";

/** Llamar / reservar, igual en el principio y en el cierre de la página. */
function Actions({ lang }: { lang: Lang }) {
  const c = serviceCopy[lang];
  return (
    <div className="al-svc-actions">
      <a className="al-btn" href={`tel:${business.phoneHref}`}>
        {c.call} {business.phoneDisplay}
      </a>
      <BookButton className="al-btn-line">{c.book}</BookButton>
    </div>
  );
}

function Closing({ lang }: { lang: Lang }) {
  const c = serviceCopy[lang];
  return (
    <section className="al-section al-svc-cta">
      <h2 className="al-h2">{c.ctaH2}</h2>
      <p>{c.ctaP}</p>
      <Actions lang={lang} />
    </section>
  );
}

function structuredData(lang: Lang, service: Service, faq: { q: string; a: string }[]) {
  const c = serviceCopy[lang];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.repairIn(service.title[lang]),
      serviceType: `${service.title.en} repair`,
      description: service.intro[lang],
      areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
      provider: {
        "@type": "HomeAndConstructionBusiness",
        name: business.name,
        telephone: business.phoneDisplay,
        url: "https://allegiantappliance.com",
      },
      url: `https://allegiantappliance.com${servicePath(lang, service.slug)}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

/** Página de un servicio: /allegiant/services/<slug> (y su versión en español). */
export function ServicePage({ lang, service }: { lang: Lang; service: Service }) {
  const c = serviceCopy[lang];
  const fee = business.diagnosticFee;
  const faq = [c.faqCost(service.mine[lang], fee), c.faqRepairOrReplace(service.mine[lang]), service.faq[lang]];
  const related = service.related
    .map((slug) => servicePages.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));

  return (
    <div lang={lang} className="allegiant">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang, service, faq)) }}
      />
      <AllegiantShell lang={lang}>
        <Header lang={lang} />
        <main>
          <section className="al-section al-svc-hero">
            <nav className="al-svc-crumbs" aria-label="Breadcrumb">
              <a href={servicePath(lang)}>{c.menu}</a> <span aria-hidden="true">/</span> {service.name[lang]}
            </nav>
            <div className="al-eyebrow">{c.eyebrow}</div>
            <h1 className="al-svc-h1">{c.repairIn(service.title[lang])}</h1>
            <p className="al-svc-intro">{service.intro[lang]}</p>
            <Actions lang={lang} />
            <ul className="al-svc-chips">
              <li>{c.chips.diagnostic(fee)}</li>
              <li>{c.chips.licensed}</li>
              <li>{c.chips.warranty}</li>
              <li>{c.chips.hours}</li>
            </ul>
          </section>

          <section className="al-section al-light al-svc-block">
            <h2 className="al-h2">{c.problemsH2}</h2>
            <div className="al-svc-problems">
              {service.problems[lang].map((item) => (
                <div key={item.t} className="al-svc-problem">
                  <h3>{item.t}</h3>
                  <p>{item.p}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="al-section al-light al-tone-2 al-svc-block">
            <h2 className="al-h2">{c.brandsH2}</h2>
            <ul className="al-chips" style={{ listStyle: "none", margin: "40px 0 0", padding: 0 }}>
              {service.brands.map((b) => (
                <li key={b} className="al-chip">{b}</li>
              ))}
            </ul>
            <p className="al-svc-note">{c.brandsMore}</p>
          </section>

          <section className="al-section al-svc-block">
            <h2 className="al-h2">{c.howH2}</h2>
            <ol className="al-svc-steps">
              {c.how.map((step, i) => (
                <li key={step.t}>
                  <span className="al-svc-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.t}</h3>
                  <p>{step.p}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="al-section al-light al-tone-2 al-svc-block">
            <h2 className="al-h2">{c.areaH2}</h2>
            <ul className="al-chips" style={{ listStyle: "none", margin: "40px 0 0", padding: 0 }}>
              {serviceAreas.map((area) => (
                <li key={area} className="al-chip">{area}</li>
              ))}
            </ul>
          </section>

          <section className="al-section al-faq al-light">
            <div className="al-grid12">
              <div className="al-eyebrow" style={{ gridColumn: "1 / span 4", paddingTop: 12 }}>{c.faqH2}</div>
              <div style={{ gridColumn: "5 / span 8" }}>
                <div className="al-faq-list">
                  {faq.map((item) => (
                    <details key={item.q}>
                      <summary>
                        <span>{item.q}</span>
                        <span className="al-faq-icon" aria-hidden="true">
                          <span className="al-faq-plus">+</span>
                          <span className="al-faq-minus">–</span>
                        </span>
                      </summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="al-section al-svc-block">
            <h2 className="al-h2">{c.relatedH2}</h2>
            <div className="al-svc-related">
              {related.map((s) => (
                <a key={s.slug} href={servicePath(lang, s.slug)}>
                  {c.repairIn(s.title[lang])} <span aria-hidden="true">→</span>
                </a>
              ))}
              <a href={servicePath(lang)}>
                {c.allServices} <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>

          <Closing lang={lang} />
        </main>
      </AllegiantShell>
    </div>
  );
}

/** Índice de servicios: /allegiant/services. */
export function ServicesIndex({ lang }: { lang: Lang }) {
  const c = serviceCopy[lang];
  return (
    <div lang={lang} className="allegiant">
      <AllegiantShell lang={lang}>
        <Header lang={lang} />
        <main>
          <section className="al-section al-svc-hero">
            <div className="al-eyebrow">{c.eyebrow}</div>
            <h1 className="al-svc-h1">{c.indexTitle}</h1>
            <p className="al-svc-intro">{c.indexIntro}</p>
            <Actions lang={lang} />
          </section>
          <section className="al-section al-light al-svc-block">
            <div className="al-svc-problems">
              {servicePages.map((s) => (
                <a key={s.slug} href={servicePath(lang, s.slug)} className="al-svc-problem al-svc-card">
                  <h2>{c.repairIn(s.title[lang])}</h2>
                  <p>{s.intro[lang]}</p>
                  <span className="al-svc-more" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </section>
          <Closing lang={lang} />
        </main>
      </AllegiantShell>
    </div>
  );
}
