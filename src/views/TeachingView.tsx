import { PageHead, PageShell, Section } from "../components/Layout";
import { EMAIL } from "../data/profile";
import { currentCourses, mentoring, teachingMethods, teachingPortfolio, teachingStatement } from "../data/teaching";
import type { Locale } from "../data/types";
import { ui } from "../data/ui";

export default function TeachingView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <PageShell locale={locale} page="teaching" altHref={locale === "en" ? "/uk/teaching" : "/teaching"}>
      <PageHead eyebrow={t.fx.eyebrows.teaching} title={t.teaching.pageTitle} intro={t.teaching.pageIntro} />

      <Section id="current" eyebrow="fall-2026" title={t.teaching.current} intro={t.teaching.privateNote}>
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
              {c.publicMaterials && (
                <p className="course-links">
                  {t.teaching.publicMaterials}:{" "}
                  {c.publicMaterials.map((m) => (
                    <a key={m.href} href={m.href}>
                      {m.label[locale]}
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="approach" eyebrow="method" title={t.teaching.approach} variant="tint">
        <p className="lead" data-reveal="">
          {teachingStatement[locale]}
        </p>
        <ul className="method-grid block" data-stagger="">
          {teachingMethods.map((m) => (
            <li key={m.title.en} className="card">
              <h3 className="card__title">{m.title[locale]}</h3>
              <p className="card__body">{m.body[locale]}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="portfolio" eyebrow="portfolio" title={t.teaching.portfolio} intro={t.teaching.portfolioNote}>
        {teachingPortfolio.map((g, i) => (
          <div key={g.id} className={i ? "block" : undefined}>
            <h3 className="subhead">{g.label[locale]}</h3>
            <ul className="portfolio" lang="en" data-stagger="">
              {g.courses.map((c) => (
                <li key={c.title} className={c.code ? undefined : "no-code"}>
                  {c.code && <span className="portfolio__code">{c.code}</span>}
                  <span>{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section id="mentoring" eyebrow={t.fx.eyebrows.mentoring} title={t.sections.mentoring} variant="tint">
        <div className="two-col" data-reveal="">
          <div>
            <h3 className="subhead">{t.teaching.mentoringKinds}</h3>
            <ul className="checklist">
              {mentoring.kinds.map((k) => (
                <li key={k.en}>{k[locale]}</li>
              ))}
            </ul>
          </div>
          <blockquote className="quote">
            <p>{mentoring.example[locale]}</p>
            <p className="quote__note">
              {mentoring.invitation[locale]} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </blockquote>
        </div>
      </Section>
    </PageShell>
  );
}
