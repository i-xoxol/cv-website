import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";


const sans = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://igor.khokhlov.org"),
  title: "Dr. Igor Khokhlov | Cybersecurity, Sacred Heart University",
  description: "Assistant Professor of Cybersecurity at Sacred Heart University.",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#070e19",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = headers().get("x-site-lang") === "uk" ? "uk" : "en";
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`}>
      <body className="site">{children}</body>
    </html>
  );
}
