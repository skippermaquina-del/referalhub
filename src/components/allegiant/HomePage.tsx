import { EyeOdinCredit } from "@/components/EyeOdinCredit";
import { servicePath } from "@/data/allegiant-services";
import { workCopy } from "@/data/allegiant-work";
import { business, copy, paths, serviceAreas, type Lang } from "@/data/allegiant";
import { legalLabels } from "@/data/allegiant-legal";
import { AllegiantShell } from "./AllegiantShell";
import { BrandSearch } from "./BrandSearch";
import { ChannelVideo } from "./ChannelVideo";
import { ContinuousCarousel } from "./ContinuousCarousel";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ScanGallery } from "./ScanGallery";
import { Ribbon } from "./Ribbon";

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="#f26f21" aria-hidden="true">
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
    </svg>
  );
}

/** Página de servicio de cada tarjeta de "servicios" de la portada, en el mismo orden. */
const SERVICE_LINKS = ["refrigerator-repair", "oven-repair", "dishwasher-repair", "washer-repair", undefined];

/** Datos estructurados para Google: solo lo que el negocio ha confirmado. */
function structuredData(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    url: lang === "es" ? "https://allegiantappliance.com/es" : "https://allegiantappliance.com/",
    logo: "https://allegiantappliance.com/studio/allegiant/logo.png",
    image: "https://allegiantappliance.com/allegiant/opengraph-image.jpg",
    description: copy[lang].meta.description,
    telephone: business.phoneDisplay,
    areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
    knowsLanguage: ["en", "es"],
    sameAs: [business.googleMapsUrl, business.youtubeUrl, business.tiktokUrl],
    hasMap: business.googleMapsUrl,
    ...(business.registrationNumber
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "license",
            name: `California BHGS Appliance Registration ${business.registrationNumber}`,
            recognizedBy: {
              "@type": "GovernmentOrganization",
              name: "California Bureau of Household Goods and Services",
              url: "https://bhgs.dca.ca.gov",
            },
          },
        }
      : {}),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: business.weekdayHours.opens,
      closes: business.weekdayHours.closes,
    },
    ...(business.reviewStats
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: business.reviewStats.rating,
            reviewCount: business.reviewStats.count,
          },
        }
      : {}),
  };
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const p = paths(lang);
  const stats = business.reviewStats;

  const trust: { big: string; small: string }[] = [
    { big: `${business.yearsInArea}+`, small: t.trust.years },
    { big: `$${business.diagnosticFee}`, small: t.trust.diagnostic },
    { big: t.trust.warranty, small: t.trust.warrantySmall },
    {
      big: t.trust.licensed,
      small: business.registrationNumber
        ? `${t.trust.licensedSmall} · BHGS #${business.registrationNumber}`
        : t.trust.licensedSmall,
    },
  ];
  if (stats) trust.push({ big: stats.rating, small: `${t.trust.rating} · ${stats.count} ${t.trust.reviews}` });
  trust.push({ big: t.trust.hours, small: t.trust.hoursSmall });

  return (
    <div lang={lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)) }}
      />
      <AllegiantShell lang={lang}>
        {business.offerEnabled && <Ribbon lang={lang} />}
        <Header lang={lang} />
        <main>
          <Hero lang={lang} />

          {/* Barra de confianza: solo datos confirmados */}
          <section className="al-trust" aria-label={t.why.eyebrow}>
            {trust.map((item) => (
              <div key={item.small} className="al-trust-item">
                <div className="al-trust-big">{item.big}</div>
                <div className="al-trust-small">{item.small}</div>
              </div>
            ))}
          </section>

          <section className="al-section al-light al-tone-2">
            <BrandSearch lang={lang} />
          </section>

          <section id="marques" className="al-section al-light">
            <ContinuousCarousel lang={lang} />
          </section>

          <section className="al-section al-light al-tone-2" style={{ paddingBottom: 100 }}>
            <div className="al-grid12 al-section-head">
              <div className="al-eyebrow">{t.why.eyebrow}</div>
              <h2 className="al-h2">{t.why.h2}</h2>
            </div>
            <div className="al-why">
              {t.why.items.map((item) => (
                <div key={item.n} className="al-why-item">
                  <div className="al-num">{item.n}</div>
                  <h3 className="al-why-title">{item.t}</h3>
                  <p className="al-why-text">{item.p}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="savoir" className="al-section al-light">
            <div className="al-services">
              {t.services.items.map((item, i) => (
                <a key={item.n} className="al-service al-service-link" href={servicePath(lang, SERVICE_LINKS[i])}>
                  <span className="al-num">{item.n}</span>
                  <h3>{item.t}</h3>
                  <p>{item.p}</p>
                </a>
              ))}
            </div>
          </section>

          <section className="al-section al-home-work">
            <div className="al-grid12 al-section-head" style={{ marginBottom: 48 }}>
              <div className="al-eyebrow">{workCopy[lang].eyebrow}</div>
              <h2 className="al-h2">
                {workCopy[lang].h1a} <em>{workCopy[lang].h1b}</em>
              </h2>
            </div>
            <div className="al-home-work-grid">
              {workCopy[lang].jobs.slice(0, 3).map((job) => (
                <a key={job.id} href={p.work} className="al-home-work-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fotos ya optimizadas */}
                  <img src={job.photos[0]?.src ?? job.poster} alt={job.photos[0]?.alt ?? job.title} loading="lazy" />
                  <span>{job.title}</span>
                </a>
              ))}
            </div>
            <a className="al-btn-line" href={p.work} style={{ marginTop: 40 }}>
              {lang === "es" ? "Ver todos los trabajos" : "See all real jobs"} →
            </a>
          </section>

          <section className="al-section al-grid12 al-teaser">
            <div style={{ gridColumn: "1 / span 6" }}>
              <div className="al-eyebrow">{t.tourTeaser.eyebrow}</div>
              <h2>
                {t.tourTeaser.h2a} <em>{t.tourTeaser.h2b}</em>
              </h2>
            </div>
            <div style={{ gridColumn: "8 / span 5" }}>
              <p style={{ margin: "0 0 40px", fontSize: 20, lineHeight: 1.8, color: "var(--al-muted)" }}>
                {t.tourTeaser.p}
              </p>
              <a className="al-btn-line" href={p.tour}>{t.tourTeaser.cta}</a>
            </div>
          </section>

          <ScanGallery lang={lang} />

          <section className="al-section al-grid12 al-teaser al-video">
            <div style={{ gridColumn: t.video.wide ? "1 / span 4" : "1 / span 6" }}>
              <div className="al-eyebrow">{t.video.eyebrow}</div>
              <h2>
                {t.video.h2a} <em>{t.video.h2b}</em>
              </h2>
              <p style={{ margin: "28px 0 40px", fontSize: 20, lineHeight: 1.8, color: "var(--al-muted)" }}>
                {t.video.p}
              </p>
              <a className="al-btn-line" href={`https://youtu.be/${t.video.youtubeId}`} target="_blank" rel="noopener noreferrer">
                {t.video.cta}
              </a>
            </div>
            <div style={{ gridColumn: t.video.wide ? "6 / span 7" : "8 / span 5" }}>
              <ChannelVideo
                label={t.video.title}
                sound={t.video.sound}
                src={t.video.src}
                poster={t.video.poster}
                wide={t.video.wide}
              />
            </div>
          </section>

          <section id="reviews" className="al-section al-grid12 al-reviews al-light al-tone-3">
            <div style={{ gridColumn: "1 / span 6" }}>
              <div className="al-eyebrow" style={{ marginBottom: 28 }}>{t.reviews.eyebrow}</div>
              <h2 className="al-h2">{t.reviews.h2}</h2>
            </div>
            <div style={{ gridColumn: "8 / span 5" }}>
              {stats && (
                <div className="al-stars" aria-label={`${stats.rating} / 5`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} />
                  ))}
                  <span>
                    {stats.rating} · {stats.count} {t.trust.reviews}
                  </span>
                </div>
              )}
              <p style={{ margin: "28px 0 40px", fontSize: 20, lineHeight: 1.8, color: "var(--al-muted)" }}>
                {t.reviews.p}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
                <a className="al-btn" href={business.reviewsUrl} target="_blank" rel="noopener noreferrer">
                  {t.reviews.read}
                </a>
                <a className="al-link" href={business.writeReviewUrl} target="_blank" rel="noopener noreferrer">
                  {t.reviews.write}
                </a>
              </div>
            </div>
          </section>

          {business.testimonials.length > 0 && (
            <section className="al-section al-light" style={{ paddingBottom: 100 }}>
              <h2 className="al-h2" style={{ marginBottom: 56 }}>{t.reviews.testimonials}</h2>
              <div className="al-testimonials">
                {business.testimonials.map((q) => (
                  <figure key={q.who} className="al-quote">
                    <div className="al-stars" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} />
                      ))}
                    </div>
                    <blockquote>“{q.text}”</blockquote>
                    <figcaption>{q.who}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section id="faq" className="al-section al-faq al-light">
            <div className="al-grid12">
              <div className="al-eyebrow" style={{ gridColumn: "1 / span 4", paddingTop: 12 }}>{t.faq.eyebrow}</div>
              <div style={{ gridColumn: "5 / span 8" }}>
                <h2 className="al-h2" style={{ marginBottom: 48 }}>{t.faq.h2}</h2>
                <div className="al-faq-list">
                  {t.faq.items.map((item) => (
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

          <section className="al-section al-section-line al-light al-tone-2">
            <div className="al-grid12 al-section-head" style={{ marginBottom: 56 }}>
              <div className="al-eyebrow">{t.areas.eyebrow}</div>
              <h2 className="al-h2">{t.areas.h2}</h2>
            </div>
            <ul className="al-chips" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {serviceAreas.map((area) => (
                <li key={area} className="al-chip">{area}</li>
              ))}
            </ul>
          </section>

          <section id="contact" className="al-contact">
            <div className="al-eyebrow">{t.contact.eyebrow}</div>
            <h2>{t.contact.h2}</h2>
            <div className="al-contact-actions">
              <a className="al-phone-btn" href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a>
            </div>
            <p className="al-contact-assistant">
              {t.contact.assistant}{" "}
              <a href={`tel:${business.assistantPhoneHref}`}>{business.assistantPhoneDisplay}</a>
            </p>
          </section>
        </main>

        <footer className="al-footer">
          <div className="al-grid12">
            <div style={{ gridColumn: "1 / span 5" }}>
              <div className="al-brand">
                <svg viewBox="0 0 1000 1000" width="48" height="48" fill="none" aria-hidden="true">
                  <circle cx="500" cy="500" r="290" fill="#1c2f58" />
                  <path d="M350 184 A350 350 0 1 0 650 184" stroke="#f26f21" strokeWidth="40" strokeLinecap="round" />
                  <path d="M500 192 L368 708 M500 192 L632 708" stroke="#fff" strokeWidth="64" strokeLinecap="round" />
                  <circle cx="500" cy="550" r="45" fill="#f26f21" />
                </svg>
                <span className="al-brand-name" style={{ fontSize: 18 }}>Allegiant</span>
              </div>
              <p style={{ margin: "26px 0 0", maxWidth: 380, fontSize: 17, lineHeight: 1.8, color: "var(--al-muted)" }}>
                {t.footer.blurb}
              </p>
            </div>
            <div style={{ gridColumn: "7 / span 3" }}>
              <div className="al-footer-col-title">{t.footer.contact}</div>
              <div className="al-footer-links">
                <a href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a>
                <a href={`tel:${business.assistantPhoneHref}`}>
                  {t.footer.assistant}: {business.assistantPhoneDisplay}
                </a>
                <span>{t.footer.where}</span>
                <span>{t.footer.hours}</span>
                {business.registrationNumber && (
                  <span>
                    {t.trust.registration} #{business.registrationNumber}
                  </span>
                )}
              </div>
            </div>
            <div style={{ gridColumn: "10 / span 3" }}>
              <div className="al-footer-col-title">{t.footer.explore}</div>
              <div className="al-footer-links">
                <a href="#marques">{t.nav.brands}</a>
                <a href="#reviews">{t.nav.reviews}</a>
                <a href="#faq">{t.nav.faq}</a>
                <a href={p.tour}>{t.nav.tour}</a>
                <a href={p.about}>{t.nav.about}</a>
                <a href={p.blog}>{t.nav.blog}</a>
                <a href={p.tools}>{t.footer.tools}</a>
                <a href={p.work}>{t.footer.work}</a>
                <a href={business.reviewsUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--al-accent)" }}>
                  {t.footer.google}
                </a>
                <a href={business.youtubeUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--al-accent)" }}>
                  {t.footer.youtube}
                </a>
                <a href={business.tiktokUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--al-accent)" }}>
                  {t.footer.tiktok}
                </a>
              </div>
            </div>
          </div>
          <p className="al-legal">{t.footer.legal}</p>
          <p className="al-footer-docs">
            <a href={lang === "es" ? "/allegiant/es/privacy" : "/allegiant/privacy"}>{legalLabels[lang].privacy}</a>
            {" · "}
            <a href={lang === "es" ? "/allegiant/es/terms" : "/allegiant/terms"}>{legalLabels[lang].terms}</a>
            {" · "}
            <a href={lang === "es" ? "/allegiant/es/licenses" : "/allegiant/licenses"}>{legalLabels[lang].licenses}</a>
          </p>
          <div className="al-footer-bottom">
            <span>© {new Date().getFullYear()} {business.name}</span>
            <span>{t.footer.mid}</span>
            <EyeOdinCredit className="al-eyeodin" />
          </div>
        </footer>
      </AllegiantShell>
    </div>
  );
}
