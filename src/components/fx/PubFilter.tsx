"use client";

import { useState } from "react";
import { publications, publicationTypeOrder } from "../../data/publications";
import type { Locale } from "../../data/types";
import { ui } from "../../data/ui";
import { Citation } from "../Citation";
import { Icon } from "../Icons";

// Match acronyms such as G.H.O.S.T. whether or not the reader types the dots.
function normalize(value: string) {
  return value.toLowerCase().replace(/\./g, "");
}

export default function PubFilter({ locale }: { locale: Locale }) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const t = ui[locale].pub;
  const terms = normalize(query.trim()).split(/\s+/);
  const matches = publications.filter((p) => {
    const text = normalize([p.title, ...p.authors, p.year, p.venue, p.doi, p.summary?.[locale]].join(" "));
    return terms.every((term) => text.includes(term));
  });
  const groups = publicationTypeOrder
    .filter((type) => publications.some((p) => p.type === type))
    .map((type) => ({
      id: type, label: t.types[type],
      items: matches.filter((p) => p.type === type).sort((a, b) => b.year - a.year),
    }));
  const visible = groups.filter((g) => g.items.length && (active === "all" || active === g.id));
  const total = visible.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="wrap bibliography">
      <label className="search">
        <Icon name="search" />
        <input type="search" placeholder={t.search} aria-label={t.search} value={query}
          onChange={(e) => setQuery(e.target.value)} />
      </label>
      <div className="chips" role="group" aria-label={t.filterLabel}>
        {[{ id: "all", label: t.all, items: matches }, ...groups].map((o) => (
          <button key={o.id} type="button" className="chip" aria-pressed={active === o.id} onClick={() => setActive(o.id)}>
            {o.label} <span>{o.items.length}</span>
          </button>
        ))}
      </div>
      <p role="status" className={total ? "visually-hidden" : "lead"}>{total ? t.count(total) : t.none}</p>
      {!total && <button type="button" className="button" onClick={() => { setQuery(""); setActive("all"); }}>{t.reset}</button>}
      {visible.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={g.id + "-title"}>
          <h2 className="section__title" id={g.id + "-title"}>{g.label}</h2>
          <ul className="pub-list">
            {g.items.map((p) => (
              <li key={p.id} className="pub-card">
                <Citation pub={p} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
