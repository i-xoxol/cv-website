"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import type { Locale } from "../data/types";
import { localePath, ui } from "../data/ui";

export type PageKey = "home" | "publications" | "teaching" | "cv" | "other";

export default function SiteHeader({ locale, page, altHref }: { locale: Locale; page: PageKey; altHref: string }) {
  const t = ui[locale];
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!navRef.current?.contains(target) && !buttonRef.current?.contains(target)) close(false);
    };
    // Close the panel if the viewport grows into the desktop layout.
    const wide = window.matchMedia("(min-width: 1121px)");
    const onWide = () => {
      if (wide.matches) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      wide.removeEventListener("change", onWide);
    };
  }, [open, close]);

  const home = localePath(locale, "/");
  const onHome = page === "home";
  const anchor = (id: string) => (onHome ? `#${id}` : `${home === "/" ? "" : home}/#${id}`);

  const [section, setSection] = useState("overview");
  useEffect(() => {
    if (!onHome) return;
    const sections = Array.from(document.querySelectorAll("main > section"));
    const update = () => {
      const visible = sections.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.32);
      const id = visible[visible.length - 1]?.id ?? "overview";
      setSection(id === "featured" ? "publications" : id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onHome]);

  const links: { key: string; href: string; label: string; current?: boolean }[] = [
    { key: "overview", href: onHome ? "#overview" : home, label: locale === "uk" ? "Головна" : "Home" },
    { key: "research", href: anchor("research"), label: t.nav.research },
    {
      key: "publications",
      href: localePath(locale, "/publications"),
      label: t.nav.publications,
      current: page === "publications",
    },
    { key: "teaching", href: localePath(locale, "/teaching"), label: t.nav.teaching, current: page === "teaching" },
    { key: "projects", href: anchor("projects"), label: t.nav.projects },
    { key: "about", href: anchor("about"), label: t.nav.about },
    { key: "cv", href: localePath(locale, "/cv"), label: t.nav.cv, current: page === "cv" },
    { key: "contact", href: anchor("contact"), label: t.nav.contact },
  ];

  return (
    <header className="site-header" data-open={open ? "true" : "false"}>
      <div className="wrap site-header__bar" onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(false);
      }}>
        <a className="wordmark" href={home} aria-current={onHome ? "page" : undefined}>
          <span className="wordmark__mark" aria-hidden="true" />
          <span className="wordmark__name">{locale === "uk" ? "Ігор Хохлов" : "Igor Khokhlov"}</span>
        </a>
        <nav id="site-nav" ref={navRef} className="site-nav" aria-label={t.mainNav} data-open={open ? "true" : "false"}>
          <ul className="nav-list">
            {links.map((l) => (
              <li key={l.key}>
                <a href={l.href} aria-current={l.current ? "page" : onHome && section === l.key ? "location" : undefined} onClick={() => setOpen(false)}>
                  {l.key === "contact" && <Icon name="mail" />}{l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-tools">
          <a
            className="lang-link"
            href={altHref}
            hrefLang={locale === "en" ? "uk" : "en"}
            lang={locale === "en" ? "uk" : "en"}
            aria-label={t.switchLanguageLabel}
          >
            <Icon name="globe" />{locale === "en" ? "УКР" : "EN"}
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            aria-label={open ? t.closeMenu : t.menu}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M2.5 5.5h13M2.5 12.5h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
            <span className="menu-button__label">{open ? t.closeMenu : t.menu}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
