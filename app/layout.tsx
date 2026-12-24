import type { Metadata } from "next";
import { Archivo, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const notoKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-noto-kr",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "KCC · Korean Culture Club EMSI Casablanca",
  description:
    "Le Korean Culture Club de l'EMSI Casablanca. K-pop, gastronomie, langue, K-drama et culture coréenne. Connect, Learn, Share.",
  icons: { icon: "/images/insta/logo.webp", apple: "/images/insta/logo.webp" },
  openGraph: {
    title: "KCC · Korean Culture Club EMSI Casablanca",
    description:
      "La Corée, à Casablanca. Le club de culture coréenne de l'EMSI. Connect, Learn, Share.",
    type: "website",
    locale: "fr_MA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${archivo.variable} ${notoKr.variable}`}>
      <body>{children}</body>
    </html>
  );
}
