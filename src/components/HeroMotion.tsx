"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "../data/types";

const preference = "cv.motion.paused";

export default function HeroMotion({ locale }: { locale: Locale }) {
  const film = useRef<HTMLVideoElement>(null);
  const toggle = useRef<() => void>();
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    const video = film.current!;
    const hero = video.closest<HTMLElement>(".hero")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const network = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let paused = false;
    try { paused = localStorage.getItem(preference) === "true"; } catch { /* Storage is optional. */ }
    let wanted = !paused && !reduce.matches && !network?.saveData;
    let inView = false;
    let disposed = false;
    let failed = false;

    function sync() {
      setEnabled(wanted);
      if (!wanted || !inView || document.hidden) {
        hero.dataset.motion = "paused";
        video.pause();
        return;
      }

      hero.dataset.motion = "running";
      if (failed) return; // The vector traces still work without a video decoder.
      if (!video.src) video.src = "/media/signal.mp4";
      video.muted = true;
      video.play().catch((error: DOMException) => {
        if (disposed || error.name === "AbortError") return;
        if (error.name === "NotAllowedError") {
          wanted = false;
          sync();
        } else {
          failed = true;
        }
      });
    }

    toggle.current = () => {
      wanted = !wanted;
      paused = !wanted;
      try { localStorage.setItem(preference, String(paused)); } catch { /* Session only. */ }
      sync();
    };
    function onPreference() {
      wanted = !paused && !reduce.matches && !network?.saveData;
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(video.parentElement!);
    reduce.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      disposed = true;
      delete hero.dataset.motion;
      observer.disconnect();
      reduce.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  const label = locale === "uk"
    ? (enabled ? "Призупинити анімацію" : "Увімкнути анімацію")
    : (enabled ? "Pause animation" : "Play animation");

  return (
    <>
      <video className="signal-film" ref={film} muted loop playsInline preload="none"
        disablePictureInPicture aria-hidden="true" tabIndex={-1} />
      {enabled !== null && (
        <button type="button" className="motion-toggle" onClick={() => toggle.current?.()}
          aria-label={label} title={label}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {enabled ? <path d="M6 5h4v14H6zm8 0h4v14h-4z" /> : <path d="M7 4l13 8-13 8z" />}
          </svg>
        </button>
      )}
    </>
  );
}
