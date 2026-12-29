"use client";

import { business, copy, paths, type Lang } from "@/data/allegiant";
import { serviceCopy, servicePages, servicePath } from "@/data/allegiant-services";
import { useBooking } from "./AllegiantShell";
import { PowerMark } from "./PowerMark";

const power = {
  en: { on: "Turn the logo on", off: "Turn the logo off" },
  es: { on: "Encender el logo", off: "Apagar el logo" },
};

/** Cabecera fija: el botón de reservar y el teléfono quedan siempre a la vista. */
export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const p = paths(lang);
  const { openBook } = useBooking();

  return (
    <header className="al-header">
      <div className="al-brand">
        <div className="al-brand-mark">
          <PowerMark compact label={power[lang]} />
        </div>
        <a href={p.home} className="al-brand-name">Allegiant</a>
      </div>
      <nav className="al-nav" aria-label="Principal">
        <div className="al-nav-menu al-nav-text">
          <a className="al-nav-menu-trigger" href={servicePath(lang)} aria-haspopup="true">
            {serviceCopy[lang].menu}
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2.5 4.5 6 8l3.5-3.5" />
            </svg>
          </a>
          <div className="al-nav-dropdown">
            {servicePages.map((s) => (
              <a key={s.slug} href={servicePath(lang, s.slug)}>{s.name[lang]}</a>
            ))}
            <a className="al-nav-dropdown-all" href={servicePath(lang)}>{serviceCopy[lang].allServices} →</a>
          </div>
        </div>
        <a className="al-nav-text" href={`${p.home}#marques`}>{t.nav.brands}</a>
        <a className="al-nav-text al-nav-optional" href={`${p.home}#reviews`}>{t.nav.reviews}</a>
        <a className="al-nav-text al-nav-optional" href={`${p.home}#faq`}>{t.nav.faq}</a>
        <a className="al-nav-text" href={p.tour}>{t.nav.tour}</a>
        <a className="al-nav-text" href={p.about}>{t.nav.about}</a>
        <div className="al-lang">
          <a href={paths("en").home} hrefLang="en" aria-current={lang === "en"} aria-label="English">EN</a>
          <a href={paths("es").home} hrefLang="es" aria-current={lang === "es"} aria-label="Español">ES</a>
        </div>
        <a className="al-nav-text al-nav-phone" href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a>
        <a className="al-nav-call" href={`tel:${business.phoneHref}`} aria-label={`${t.hero.call} ${business.phoneDisplay}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          <span>{t.hero.call}</span>
        </a>
        <button type="button" className="al-nav-book" onClick={openBook}>{t.nav.book}</button>
      </nav>
    </header>
  );
}
