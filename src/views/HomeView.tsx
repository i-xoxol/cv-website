import { Citation, ShortRef } from "../components/Citation";
import ContactForm from "../components/ContactForm";
import EntropyChart from "../components/EntropyChart";
import { ArrowIcon, DownloadIcon, Icon } from "../components/Icons";
import { PageShell, Section } from "../components/Layout";
import { Portrait } from "../components/Portrait";
import ResearchCard from "../components/ResearchCard";
import ResearchPrompt from "../components/ResearchPrompt";
import RoutePlayer from "../components/RoutePlayer";
import RoutingTree from "../components/RoutingTree";
import { doiUrl, featuredPublications, publicationById } from "../data/publications";
import { CV_PDF, EMAIL, education, experience, grants, honors, person, personal, profileLinks, talksAndService } from "../data/profile";
import { projects } from "../data/projects";
import { researchThemes } from "../data/research";
import { currentCourses, mentoring } from "../data/teaching";
import type { Locale } from "../data/types";
import { localePath, ui } from "../data/ui";

const profiles = [
  { name: "Email", icon: "mail", href: `mailto:${EMAIL}` },
  ...(["Google Scholar", "GitHub", "LinkedIn"] as const).map((name, i) => ({
    name, icon: (["scholar", "github", "linkedin"] as const)[i],
    href: profileLinks.find((link) => link.label === name)!.href,
  })),
] as const;

export default function HomeView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const uk = locale === "uk";
  const contactIntro = process.env.CV_WEBSITE_PREVIEW === "1" ? t.contact.previewIntro : t.contact.intro;
  const ghost = publicationById("ghost-icissp-2026")!;
  const altHref = uk ? "/" : "/uk";
  const allPapers = (
    <a className="more-link" href={localePath(locale, "/publications")}>
      {t.cta.allPublications} <ArrowIcon />
    </a>
  );

  return (
    <PageShell locale={locale} page="home" altHref={altHref}>
      <section className="hero" id="overview" aria-labelledby="hero-name">
        <div className="wrap hero__grid">
          <div className="hero__head">
            <ResearchPrompt topics={researchThemes.map((theme) => theme.title[locale])} />
            <h1 id="hero-name">
              {person.name[locale]}<span aria-hidden="true">.</span>
              <span className="glitch" aria-hidden="true" data-text={person.name[locale] + "."} />
            </h1>
            <p className="hero__role">{person.title[locale]}</p>
            <p className="affiliation">
              <span><Icon name="campus" />{person.institution}</span>
              <span><Icon name="location" />{person.location[locale]}</span>
            </p>
          </div>
          <Portrait locale={locale} />
          <div className="hero__body">
            <p className="hero__intro">{person.intro[locale]}</p>
            <div className="actions">
              <a className="button button--primary" href={CV_PDF} download>
                <DownloadIcon /> {t.cta.cv}
              </a>
              <a className="button" href="#research">
                {t.cta.research} <ArrowIcon />
              </a>
            </div>
            <ul className="profiles">
              {profiles.map((p) => (
                <li key={p.name}>
                  <a href={p.href}><Icon name={p.icon} /><span>{p.name === "Email" && uk ? "Пошта" : p.name}</span></a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section id="research" title={t.sections.research} more={allPapers}>
        <ul className="themes">
          {researchThemes.map((theme) => (
            <li key={theme.id} className="theme" id={`research-${theme.id}`}>
              <ResearchCard id={theme.id} title={theme.title[locale]} summary={theme.summary[locale]} closeLabel={t.closeMenu}>
                <div className="theme__content">
                  <p className="tag">{theme.statusNote[locale]}</p>
                  <dl className="facts">
                    <dt>{t.research.question}</dt>
                    <dd>{theme.question[locale]}</dd>
                    <dt>{t.research.method}</dt>
                    <dd>{theme.method[locale]}</dd>
                    <dt>{t.research.output}</dt>
                    <dd>{theme.output[locale]}</dd>
                  </dl>
                  {(theme.publications.length > 0 || theme.links) && (
                    <>
                      <p className="subhead">{t.research.related}</p>
                      <ul className="related">
                        {theme.publications.map((id) => {
                          const p = publicationById(id);
                          return p && <li key={id}><ShortRef pub={p} locale={locale} /></li>;
                        })}
                        {theme.links?.map((l) => (
                          <li key={l.href}><a href={l.href}>{l.label[locale]}</a></li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </ResearchCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="featured" title={t.featured.heading} variant="tint">
        <div className="feature">
          <article className="paper">
            <p className="eyebrow" lang="en">ICISSP 2026 · {ghost.details}</p>
            <h3 lang="en"><a href={doiUrl(ghost.doi!)}>{ghost.title}</a></h3>
            <p className="muted" lang="en">Igor Khokhlov, Yuriy Khokhlov &amp; Owen Weissman</p>
            <p className="lead">{ghost.summary![locale]}</p>
            <div className="actions">
              <a className="button button--primary" href={ghost.pdfUrl}>
                {uk ? "Стаття (PDF)" : "Read paper (PDF)"} <ArrowIcon />
              </a>
              <a className="button" href={ghost.codeUrl}>
                <Icon name="github" />{uk ? "Код і дані" : "Code & data"}
              </a>
            </div>
            <p className="pub__links"><a href={doiUrl(ghost.doi!)}>DOI {ghost.doi}</a>
              <a href={ghost.url}>{uk ? "Конференція" : "Conference listing"}</a>
            </p>
          </article>
          <div className="figure-panel">
            <figure>
              <RoutePlayer locale={locale}>
                <RoutingTree title={t.hero.figureTitle} description={t.hero.figureCaption} />
              </RoutePlayer>
              <figcaption>{t.hero.figureCaption}</figcaption>
            </figure>
            <details>
              <summary>{t.featured.entropyTitle}</summary>
              <EntropyChart locale={locale} title={t.featured.entropyTitle} caption={t.featured.entropyCaption}
                depthLabel={t.featured.depth} bitsLabel={t.featured.bits} branchingLabel={t.featured.branching} />
            </details>
          </div>
        </div>
      </Section>

      <Section id="publications" title={t.sections.publications} more={allPapers}>
        <ul className="pub-list">
          {featuredPublications.filter((p) => p.id !== ghost.id).map((p) => (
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
        <ul className="courses courses--short">
          {currentCourses.map((c) => (
            <li key={c.code} className="course">
              <p className="course__code">{c.code}</p>
              <h3 className="course__title" lang="en">
                {c.title}
              </h3>
              <a href={`${localePath(locale, "/teaching")}#${c.code.split(" ")[0]}`} className="more-link">
                {uk ? "Опис курсу" : "Course details"} <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Projects */}
      <Section id="projects" title={t.sections.projects} intro={t.sections.projectsIntro}>
        <ul className="projects">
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
        <ol className="timeline">
          {grants.map((g) => (
            <li key={g.title} className="timeline__item">
              <p className="timeline__date">{g.dates}</p>
              <div>
                <p className="timeline__title" lang="en">
                  {g.title}
                </p>
                <p className="timeline__context">
                  {g.href ? <a href={g.href}>{g.sponsor}</a> : g.sponsor}. {g.role[locale]}. {g.kind[locale]}.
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
        <div className="two-col">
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
        <ol className="timeline">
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
      <Section id="about" title={t.nav.about} more={<a className="more-link" href={localePath(locale, "/cv")}>{t.cta.htmlCv} <ArrowIcon /></a>}>
        <div className="prose prose--lead">
          {person.bio.map((p) => (
            <p key={p.en}>{p[locale]}</p>
          ))}
        </div>
        <div className="block two-col">
          <div>
            <h3 className="subhead">{t.sections.experience}</h3>
            <ol className="timeline timeline--compact">
              {experience.map((e) => (
                <li key={e.dates.en} className="timeline__item">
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
          <div>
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
            <h3 className="subhead block">{t.sections.honors}</h3>
            <ol className="timeline timeline--compact">
              {honors.map((award) => (
                <li key={award.title.en} className="timeline__item">
                  <p className="timeline__date">{award.year}</p>
                  <div>
                    <p className="timeline__title">{award.title[locale]}</p>
                    <p className="timeline__context">{award.sponsor}</p>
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
          <div>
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
          <div className="form-panel">
            <ContactForm locale={locale} />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
