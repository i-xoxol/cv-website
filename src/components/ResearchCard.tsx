"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ThemeIcon } from "./Icons";

interface Props {
  id: string;
  title: string;
  summary: string;
  closeLabel: string;
  children: ReactNode;
}

export default function ResearchCard({ id, title, summary, closeLabel, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => {
    setEnhanced(typeof HTMLDialogElement !== "undefined" && !!HTMLDialogElement.prototype.showModal);
  }, []);

  const label = (
    <>
      <span className="theme__icon"><ThemeIcon id={id} /></span>
      <span className="theme__plus" aria-hidden="true" />
      <span className="theme__title">{title}</span>
      <span className="theme__summary">{summary}</span>
    </>
  );

  if (!enhanced) {
    return <details><summary className="theme__trigger">{label}</summary>{children}</details>;
  }

  return (
    <>
      <button className="theme__trigger" type="button" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog ref={ref} aria-labelledby={id + "-heading"} className="research-dialog"
        onClick={(event) => { if (event.target === event.currentTarget) ref.current?.close(); }}>
        <div>
          <header>
            <h3 id={id + "-heading"}>{title}</h3>
            <button type="button" aria-label={closeLabel} onClick={() => ref.current?.close()}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5l14 14M5 19 19 5" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </header>
          {children}
        </div>
      </dialog>
    </>
  );
}
