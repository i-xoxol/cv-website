/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { Citation, ShortRef } from "../components/Citation";
import ContactForm from "../components/ContactForm";
import EntropyChart from "../components/EntropyChart";
import DataRain from "../components/fx/DataRain";
import HeroCanvas from "../components/fx/HeroCanvas";
import HeroMotion from "../components/fx/HeroMotion";
import Typewriter from "../components/fx/Typewriter";
import { ArrowIcon, ThemeIcon } from "../components/Icons";
import { PageShell, Section } from "../components/Layout";
import RoutingTree from "../components/RoutingTree";
import { doiUrl, featuredPublications, publicationById, publications } from "../data/publications";
import {
  CV_PDF,
  EMAIL,
  education,
  experience,
  grants,
  person,
  personal,
  profileLinks,
  talksAndService,
} from "../data/profile";
import { projects } from "../data/projects";
import { researchThemes } from "../data/research";
import { currentCourses, mentoring } from "../data/teaching";
import type { Locale } from "../data/types";
import { localePath, ui } from "../data/ui";

export const PORTRAIT = "/images/igor-khokhlov-portrait.jpg";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomeView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const fx = t.fx;
  const uk = locale === "uk";
  const contactIntro = process.env.CV_WEBSITE_PREVIEW === "1" ? t.contact.previewIntro : t.contact.intro;
  const ghost = publicationById("ghost-icissp-2026")!;
  const altHref = locale === "en" ? "/uk" : "/";
  const [first, ...rest] = person.name[locale].split(" ");

  const paths = [
    { href: "#research", label: t.nav.research, note: uk ? "Питання, методи, результати" : "Questions, methods, outputs" },
    { href: localePath(locale, "/publications"), label: t.nav.publications, note: `${publications.length} ${fx.stats.pubs}` },
    { href: localePath(locale, "/teaching"), label: t.nav.teaching, note: `${currentCourses.length} ${fx.stats.courses}` },
    { href: localePath(locale, "/cv"), label: t.nav.cv, note: t.cv.updated },
    { href: "#contact", label: t.nav.contact, note: EMAIL },
  ];

  return (
    <PageShell locale={locale} page="home" altHref={altHref}>
      {/* Introduction */}
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero__backdrop" aria-hidden="true">
          <HeroMotion />
          <HeroCanvas />
        </div>

        <div className="wrap hero__grid">
          <div className="hero__head">
            <p className="hero-terminal hero-in" style={delay(0)}>
              <span className="hero-terminal__prompt" aria-hidden="true">
                &gt;_
              </span>
              <span className="hero-terminal__cmd" aria-hidden="true">
                {fx.prompt}
              </span>
              <span className="hero-terminal__sep" aria-hidden="true">
                {"//"}
              </span>
              <span className="hero-terminal__out">
                <Typewriter words={fx.words} label={fx.researching} />
              </span>
            </p>
            <p className="hero__kicker hero-in" style={delay(60)}>
              <span>{person.unit}</span>
              <span>{person.institution}</span>
            </p>
            <h1 className="hero__name hero-in" id="hero-name" style={delay(120)}>
              <span className="hero__first">{first}</span> <span className="hero__last">{rest.join(" ")}</span>
            </h1>
            <p className="hero__role hero-in" style={delay(200)}>
              {person.title[locale]}
            </p>
          </div>

          <div className="hero__visual hero-in" style={delay(240)}>
            <figure className="portrait credential">
              <div className="credential__bar" aria-hidden="true">
                <span className="credential__pulse">
                  <span className="credential__dot" />
                  <span>{fx.badgeRole}</span>
                </span>
                <span className="credential__inst">SHU</span>
              </div>
              <div className="portrait__frame">
                <img
                  className="portrait__photo"
                  src={PORTRAIT}
                  alt={person.name[locale]}
                  width={600}
                  height={900}
                  fetchPriority="high"
                />
              </div>
              <figcaption className="portrait__caption">
                <span className="portrait__name">{person.honorific[locale]}</span>
                <span className="credential__loc">{person.location[locale]}</span>
              </figcaption>
            </figure>

            <div className="topology-card">
              <RoutingTree className="hero__tree" title={t.hero.figureTitle} description={t.hero.figureCaption} />
              <div className="topology-card__meta" aria-hidden="true">
                <p className="topology-card__title">{t.hero.figureTitle}</p>
                <p className="topology-card__sub">G.H.O.S.T. · 81 → 1</p>
              </div>
            </div>
          </div>

          <div className="hero__body">
            <p className="hero__intro hero-in" style={delay(300)}>
              {person.intro[locale]}
            </p>
            <div className="actions hero-in" style={delay(380)}>
              <a className="button button--primary" href="#research">
                {t.cta.research}
                <ArrowIcon />
              </a>
              <a className="button" href={localePath(locale, "/publications")}>
                {t.cta.publications}
              </a>
              <a className="button" href={localePath(locale, "/teaching")}>
                {t.cta.teaching}
              </a>
              <a className="button button--quiet" href={CV_PDF} download>
                <DownloadIcon />
                {t.cta.cv}
              </a>
            </div>
            <p className="hero__contact hero-in" style={delay(460)}>
              <span className="hero__contact-label">{t.emailLabel}</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span className="hero__contact-sep" aria-hidden="true" />
              <a href="https://github.com/i-xoxol">GitHub</a>
            </p>
          </div>
        </div>

        <nav className="wrap hero-index hero-in" style={delay(540)} aria-label={uk ? "Основні розділи" : "Main sections"}>
          <ol className="hero-index__list">
            {paths.map((p) => (
              <li key={p.href}>
                <a className="hero-index__link" href={p.href}>
                  <span className="hero-index__label">{p.label}</span>
                  <span className="hero-index__note">{p.note}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* Featured publication */}
      <Section
        id="featured"
        title={t.featured.heading}
        variant="dark"
        stacked
        backdrop={<DataRain density={0.55} />}
      >
        <div className="feature">
          <div className="paper-stack" data-reveal="">
            <article className="paper-sheet" lang="en">
              <p className="paper-sheet__running">
                <span>ICISSP 2026</span>
                <span>{ghost.details}</span>
              </p>
              <h3 className="paper-sheet__title">
                <a href={doiUrl(ghost.doi!)}>{ghost.title}</a>
              </h3>
              <p className="paper-sheet__authors">Igor Khokhlov, Yuriy Khokhlov and Owen Weissman</p>
              <p className="paper-sheet__venue">
                <em>{ghost.venue}</em>
              </p>
              <div className="paper-sheet__abstract" lang={locale}>
                <p className="paper-sheet__label">{uk ? "Коротко" : "In brief"}</p>
                <p>{ghost.summary![locale]}</p>
              </div>
              <p className="paper-sheet__doi">
                DOI <a href={doiUrl(ghost.doi!)}>{ghost.doi}</a>
              </p>
            </article>
          </div>

          <div className="feature__side">
            <p className="status status--live">
              <span className="dot" aria-hidden="true" />
              {t.research.status.published}
            </p>
            <div className="chart-panel" data-reveal="">
              <EntropyChart
                locale={locale}
                title={t.featured.entropyTitle}
                caption={t.featured.entropyCaption}
                depthLabel={t.featured.depth}
                bitsLabel={t.featured.bits}
                branchingLabel={t.featured.branching}
              />
            </div>
            <div className="actions">
              <a className="button button--primary" href={ghost.pdfUrl}>
                {uk ? "Читати статтю (PDF)" : "Read the paper (PDF)"}
                <ArrowIcon />
              </a>
              <a className="button" href={ghost.codeUrl}>
                {uk ? "Код і дані симуляцій" : "Simulation code and data"}
              </a>
              <a className="button button--quiet" href={ghost.url}>
                {uk ? "Сторінка конференції" : "Conference listing"}
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Research themes */}
      <Section id="research" title={t.sections.research} intro={t.sections.researchIntro}>
        <ol className="themes" data-stagger="">
          {researchThemes.map((theme) => (
            <li key={theme.id} className="theme" id={`research-${theme.id}`}>
              <div className="theme__index" aria-hidden="true">
                <span className="theme__icon">
                  <ThemeIcon id={theme.id} />
                </span>
              </div>
              <div className="theme__body">
                <h3 className="theme__title">{theme.title[locale]}</h3>
                <p className={`status ${theme.status === "in-progress" ? "status--pending" : "status--live"}`}>
                  <span className="dot" aria-hidden="true" />
                  {theme.statusNote[locale]}
                </p>
                <p className="theme__summary">{theme.summary[locale]}</p>
                <details className="theme__details">
                  <summary>{fx.details}</summary>
                  <dl className="facts">
                    <div>
                      <dt>{t.research.question}</dt>
                      <dd>{theme.question[locale]}</dd>
                    </div>
                    <div>
                      <dt>{t.research.method}</dt>
                      <dd>{theme.method[locale]}</dd>
                    </div>
                    <div>
                      <dt>{t.research.output}</dt>
                      <dd>{theme.output[locale]}</dd>
                    </div>
                  </dl>
                  {(theme.publications.length > 0 || theme.links) && (
                    <div className="related">
                      <p className="related__label">{t.research.related}</p>
                      <ul>
                        {theme.publications.map((id) => {
                          const p = publicationById(id);
                          return p ? (
                            <li key={id}>
                              <ShortRef pub={p} />
                            </li>
                          ) : null;
                        })}
                        {theme.links?.map((l) => (
                          <li key={l.href}>
                            <a href={l.href}>{l.label[locale]}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </details>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Selected publications */}
      <Section
        id="publications"
        title={t.sections.publications}
        intro={t.sections.publicationsIntro}
        more={
          <a className="more-link" href={localePath(locale, "/publications")}>
            {t.cta.allPublications}
            <ArrowIcon />
          </a>
        }
        variant="tint"
      >
        <ul className="pub-list" data-stagger="">
          {featuredPublications.map((p) => (
            <li key={p.id} className="pub-card">
              <Citation pub={p} locale={locale} showSummary />
            </li>
          ))}
        </ul>
      </Section>

      {/* Teaching */}
      <Section
        id="teaching"
        title={t.sections.teaching}
        intro={t.sections.teachingIntro}
        more={
          <a className="more-link" href={localePath(locale, "/teaching")}>
            {t.cta.allTeaching}
            <ArrowIcon />
          </a>
        }
      >
        <ul className="courses" data-stagger="">
          {currentCourses.map((c) => (
            <li key={c.code} className="course">
              <p className="course__code">{c.code}</p>
              <h3 className="course__title" lang="en">
                {c.title}
              </h3>
              <p className="course__meta">
                {c.level[locale]}, {c.term[locale]}
              </p>
              <p className="course__body">{c.description[locale]}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Projects */}
      <Section id="projects" title={t.sections.projects} intro={t.sections.projectsIntro}>
        <ul className="projects" data-stagger="">
          {projects.map((p) => {
            const repo = p.links.find((l) => l.href.includes("github.com"));
            return (
              <li key={p.id} className="project">
                <p className="project__top">
                  <span className="project__repo" lang="en">
                    {repo ? repo.href.replace("https://github.com/", "github / ") : p.id}
                  </span>
                  <span className={`tag ${p.id === "ghost" ? "tag--accent" : ""}`}>{p.kind[locale]}</span>
                </p>
                <h3 className="project__name" lang="en">
                  {p.name}
                </h3>
                <p className="project__desc">{p.description[locale]}</p>
                <p className="project__scope">{p.scope[locale]}</p>
                <p className="pub__links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label[locale]}
                    </a>
                  ))}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Grants */}
      <Section id="grants" title={t.sections.grants} variant="tint">
        <ol className="timeline" data-stagger="">
          {grants.map((g) => (
            <li key={g.title} className="timeline__item">
              <p className="timeline__date">{g.dates}</p>
              <div>
                <p className="timeline__title" lang="en">
                  {g.title}
                </p>
                <p className="timeline__context">
                  {g.sponsor}. {g.role[locale]}. {g.kind[locale]}.
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Mentoring */}
      <Section
        id="mentoring"
        title={t.sections.mentoring}
        more={
          <a className="more-link" href={`${localePath(locale, "/teaching")}#mentoring`}>
            {t.cta.allTeaching}
            <ArrowIcon />
          </a>
        }
      >
        <div className="two-col" data-reveal="">
          <ul className="checklist">
            {mentoring.kinds.map((k) => (
              <li key={k.en}>{k[locale]}</li>
            ))}
          </ul>
          <blockquote className="quote">
            <p>{mentoring.example[locale]}</p>
            <p className="quote__note">{mentoring.invitation[locale]}</p>
          </blockquote>
        </div>
      </Section>

      {/* Talks and service */}
      <Section id="talks" title={t.sections.talks} variant="tint">
        <ol className="timeline" data-stagger="">
          {talksAndService.map((s) => (
            <li key={s.title.en} className="timeline__item">
              <p className="timeline__date">{s.date[locale]}</p>
              <div>
                <p className="timeline__title">{s.href ? <a href={s.href}>{s.title[locale]}</a> : s.title[locale]}</p>
                <p className="timeline__context">{s.context[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* About */}
      <Section id="about" title={t.nav.about}>
        <div className="prose prose--lead" data-reveal="">
          {person.bio.map((p) => (
            <p key={p.en}>{p[locale]}</p>
          ))}
        </div>
        <div className="block two-col">
          <div data-reveal="">
            <h3 className="subhead">{t.sections.experience}</h3>
            <ol className="timeline timeline--compact">
              {experience.map((e) => (
                <li key={e.role.en} className="timeline__item">
                  <p className="timeline__date">{e.dates[locale]}</p>
                  <div>
                    <p className="timeline__title">{e.role[locale]}</p>
                    <p className="timeline__context">
                      {e.place}
                      {e.note ? `. ${e.note[locale]}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal="">
            <h3 className="subhead">{t.sections.education}</h3>
            <ol className="timeline timeline--compact">
              {education.map((e) => (
                <li key={e.year} className="timeline__item">
                  <p className="timeline__date">{e.year}</p>
                  <div>
                    <p className="timeline__title">{e.degree[locale]}</p>
                    <p className="timeline__context">{e.place}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="subhead block">{t.sections.personal}</h3>
            <p className="muted">{personal[locale]}</p>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title={t.sections.contact} variant="dark" stacked>
        <div className="contact-grid">
          <div data-reveal="">
            <p className="contact-intro">{contactIntro}</p>
            <p className="contact-email">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <h3 className="subhead block">{t.sections.profiles}</h3>
            <ul className="link-list">
              {profileLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.legacy ? `${l.label} (${uk ? "архів" : "archived"})` : l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="form-panel" data-reveal="">
            <ContactForm locale={locale} />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M9 2.5v9M5.2 7.8 9 11.6l3.8-3.8M3 14.5h12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
