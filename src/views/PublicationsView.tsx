import PubFilter from "../components/fx/PubFilter";
import { PageHead, PageShell, Section } from "../components/Layout";
import { profileLinks } from "../data/profile";
import type { Locale } from "../data/types";
import { ui } from "../data/ui";

export default function PublicationsView({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <PageShell locale={locale} page="publications" altHref={locale === "en" ? "/uk/publications" : "/publications"}>
      <PageHead title={t.pub.pageTitle} intro={t.pub.pageIntro} />
      <PubFilter locale={locale} />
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
