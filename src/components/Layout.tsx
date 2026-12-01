import type { ReactNode } from "react";
import type { Locale } from "../data/types";
import { CV_PDF, EMAIL, profileLinks } from "../data/profile";
import { localePath, ui } from "../data/ui";
import Effects from "./fx/Effects";
import SiteHeader, { type PageKey } from "./SiteHeader";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  more,
  tint = false,
  variant,
  stacked = false,
  backdrop,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  more?: ReactNode;
  /** Kept for compatibility; same as variant="tint". */
  tint?: boolean;
  variant?: "plain" | "tint" | "dark";
  stacked?: boolean;
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  const tone = variant ?? (tint ? "tint" : "plain");
  return (
    <section id={id} className={`band band--${tone}`} aria-labelledby={`${id}-title`}>
      {backdrop && (
        <div className="band__backdrop" aria-hidden="true">
          {backdrop}
        </div>
      )}
      <div className={stacked ? "wrap section section--stacked" : "wrap section"}>
        <div className="section__head" data-reveal="">
          {eyebrow && (
            <p className="eyebrow" aria-hidden="true">
              {eyebrow}
            </p>
          )}
          <h2 className="section__title" id={`${id}-title`}>
            {title}
          </h2>
          {intro && <p className="section__intro">{intro}</p>}
          {more && <p className="section__more">{more}</p>}
        </div>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}

/** Opening block for interior pages: eyebrow, large title, intro and an optional aside. */
export function PageHead({
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="wrap page-head__grid">
        <div className="page-head__main">
          {eyebrow && (
            <p className="eyebrow hero-in" aria-hidden="true">
              {eyebrow}
            </p>
          )}
          <h1 className="page-head__title hero-in">{title}</h1>
          {intro && <p className="page-head__intro hero-in">{intro}</p>}
        </div>
        {aside && <div className="page-head__aside hero-in">{aside}</div>}
      </div>
      {children && <div className="wrap page-head__extra hero-in">{children}</div>}
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const name = locale === "uk" ? "Ігор Хохлов" : "Igor Khokhlov";
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__id">
          <p className="site-footer__name">{name}</p>
          <p>
            © {new Date().getFullYear()} {name}, Sacred Heart University.{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
        <nav className="site-footer__nav" aria-label={locale === "uk" ? "Сторінки сайту" : "Site pages"}>
          <ul className="site-footer__links">
            <li>
              <a href={localePath(locale, "/publications")}>{t.nav.publications}</a>
            </li>
            <li>
              <a href={localePath(locale, "/teaching")}>{t.nav.teaching}</a>
            </li>
            <li>
              <a href={localePath(locale, "/cv")}>{t.nav.cv}</a>
            </li>
            <li>
              <a href={CV_PDF} download>
                {t.cta.cv}
              </a>
            </li>
          </ul>
        </nav>
        <ul className="site-footer__links" aria-label={t.sections.profiles}>
          {profileLinks
            .filter((l) => !l.legacy)
            .map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
        </ul>
      </div>
    </footer>
  );
}

export function PageShell({
  locale,
  page,
  altHref,
  children,
}: {
  locale: Locale;
  page: PageKey;
  altHref: string;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        {ui[locale].skip}
      </a>
      <SiteHeader locale={locale} page={page} altHref={altHref} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} />
      <Effects />
    </>
  );
}
