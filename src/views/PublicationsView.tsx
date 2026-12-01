import { Citation } from "../components/Citation";
import PubFilter from "../components/fx/PubFilter";
import { PageHead, PageShell, Section } from "../components/Layout";
import { profileLinks } from "../data/profile";
import { publications, publicationTypeOrder } from "../data/publications";
import type { Locale } from "../data/types";
import { ui } from "../data/ui";

export default function PublicationsView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const groups = publicationTypeOrder
    .map((type) => ({ type, items: publications.filter((p) => p.type === type) }))
    .filter((g) => g.items.length > 0);

  return (
    <PageShell locale={locale} page="publications" altHref={locale === "en" ? "/uk/publications" : "/publications"}>
      <PageHead eyebrow={t.fx.eyebrows.publications} title={t.pub.pageTitle} intro={t.pub.pageIntro}>
        <PubFilter
          label={t.pub.filterLabel}
          allLabel={t.pub.all}
          options={groups.map((g) => ({ id: g.type, label: t.pub.types[g.type], count: g.items.length }))}
        />
      </PageHead>

      {groups.map((g, i) => (
        <div key={g.type} data-pub-group={g.type}>
          <Section
            id={g.type}
            title={t.pub.types[g.type]}
            intro={t.pub.count(g.items.length)}
            variant={i % 2 === 1 ? "tint" : "plain"}
          >
            <ul className="pub-list" data-stagger="">
              {[...g.items]
                .sort((a, b) => b.year - a.year)
                .map((p) => (
                  <li key={p.id} className="pub-card">
                    <Citation pub={p} locale={locale} />
                  </li>
                ))}
            </ul>
          </Section>
        </div>
      ))}

      <Section id="profiles" title={t.sections.profiles} intro={t.pub.source} variant="tint">
        <ul className="link-list">
          {profileLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.legacy ? `${l.label} (${locale === "uk" ? "архів" : "archived"})` : l.label}</a>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
