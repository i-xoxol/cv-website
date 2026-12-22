const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Line icons for research themes, keyed by theme id. */
export function ThemeIcon({ id }: { id: string }) {
  switch (id) {
    case "metadata-privacy":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
          <circle cx="6" cy="16" r="2.5" />
          <circle cx="26" cy="7" r="2.2" />
          <circle cx="26" cy="16" r="2.2" />
          <circle cx="26" cy="25" r="2.2" />
          <path d="M8.5 16h6M14.5 16l9-8M14.5 16h9M14.5 16l9 8" strokeDasharray="2 2.4" />
          <path d="M14.5 16l9-8" />
        </svg>
      );
    case "ai-security":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
          <rect x="9" y="9" width="14" height="14" rx="2.5" />
          <path d="M13 3v6M19 3v6M13 23v6M19 23v6M3 13h6M3 19h6M23 13h6M23 19h6" />
          <path d="M13.5 18.5l2-5 2 5M14.2 17h2.6M19.5 13.5v5" />
        </svg>
      );
    case "data-quality":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
          <circle cx="16" cy="16" r="2.4" />
          <path d="M11 11a7 7 0 0 0 0 10M21 11a7 7 0 0 1 0 10M7.2 7.2a12.5 12.5 0 0 0 0 17.6M24.8 7.2a12.5 12.5 0 0 1 0 17.6" />
        </svg>
      );
    case "android-security":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
          <rect x="8" y="3" width="16" height="26" rx="3" />
          <path d="M14 6h4" />
          <path d="M16 12l5 2v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6v-4z" />
        </svg>
      );
    case "bec":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
          <rect x="3" y="7" width="22" height="16" rx="2.5" />
          <path d="M3.5 8.5l10.5 8 10.5-8" />
          <circle cx="25" cy="23" r="5" />
          <path d="M25 20.6v2.8M25 25.3v.1" />
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
          <path d="m2 12 14-7 14 7-14 7-14-7Zm6 3v8c6 4 10 4 16 0v-8m5-2v10" />
        </svg>
      );
    default:
      return null;
  }
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...common}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...common}>
      <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" {...common}>
      <path d="M10 2v10m-4-4 4 4 4-4M3 12v4q0 1 1 1h12q1 0 1-1v-4" />
    </svg>
  );
}

const paths = {
  mail: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6",
  location: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
  campus: "m2 8 10-6 10 6H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20",
  scholar: "m1 9 11-6 11 6-11 6L1 9Zm4 3v5q7 5 14 0v-5m3-2v7",
  github: "M9 21.5v-3c-4 1.3-4-2-6-2.6m12 5.6v-3.8c0-1.2-.4-1.8-1-2.3 3.3-.4 6.6-1.6 6.6-7 0-1.4-.5-2.6-1.5-3.6.3-1 .3-2.1-.1-3.2-1.5 0-3 1-4.1 1.6a14 14 0 0 0-5.8 0C8 2.6 6.5 1.6 5 1.6c-.4 1.1-.4 2.2-.1 3.2a5.2 5.2 0 0 0-1.5 3.6c0 5.4 3.3 6.6 6.6 7-.6.5-1 1.1-1 2.3v1",
  linkedin: "M3 3h18v18H3ZM7 10v7m0-10h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4",
  search: "M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l6 6",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...common}><path d={paths[name]} /></svg>;
}
