import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.scss";

// ── Шрифти ──
// Cera Pro (основний шрифт макета) — Regular і Medium, інші накреслення не використовуються.
// Georgia (цифри, ціни, «2026») — системний шрифт, підключення не потребує.
// Fixel Text Medium — кнопки.

const body = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "./fonts/CeraPro-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/CeraPro-Medium.woff", weight: "500", style: "normal" },
  ],
});

const button = localFont({
  variable: "--font-button",
  display: "swap",
  src: [{ path: "./fonts/FixelText-Medium.woff2", weight: "500", style: "normal" }],
});

export const metadata: Metadata = {
  title: "FACE&BODY 2026 — конгрес естетичної медицини",
  description:
    "FACE&BODY 2026 — найочікуваніший конгрес року в естетичній медицині. 8–9 листопада 2026, Львів, Emily Resort.",
  openGraph: {
    type: "website",
    siteName: "FACE&BODY 2026",
    title: "FACE&BODY 2026",
    description: "Два дні наукової програми, сучасних технологій, практичних кейсів та зустрічей із провідними експертами галузі.",
    locale: "uk_UA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${body.variable} ${button.variable}`}>
      <body>{children}</body>
    </html>
  );
}
