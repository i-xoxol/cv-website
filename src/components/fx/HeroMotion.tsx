"use client";

import { useEffect, useRef } from "react";

export default function HeroMotion() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const showMotion = window.matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)");
    const clearMotion = () => {
      if (!video.hasAttribute("src")) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
      delete video.dataset.ready;
    };
    const syncMotion = () => {
      if (showMotion.matches && !video.hasAttribute("src")) {
        video.src = "/media/cv-neon-network.mp4";
        void video.play().catch(() => {
          // The canvas and CSS background cover browsers that block autoplay.
        });
      } else if (!showMotion.matches) {
        clearMotion();
      }
    };

    syncMotion();
    showMotion.addEventListener("change", syncMotion);
    return () => {
      showMotion.removeEventListener("change", syncMotion);
      clearMotion();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero__motion"
      aria-hidden="true"
      muted
      playsInline
      preload="none"
      onPlaying={(event) => { event.currentTarget.dataset.ready = ""; }}
    />
  );
}
