import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { HtmlLang } from "@/components/HtmlLang";
import { Ambient, TiltCards } from "@/components/yana/Ambient";
import { HummingbirdCursor } from "@/components/yana/HummingbirdCursor";
import { Inter, Playfair_Display, Petit_Formal_Script } from "next/font/google";
import { artist } from "@/data/yana";
import "./yana.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-yana-sans",
  display: "swap",
});

// Serif elegante para titulares, en línea con la tipografía del sitio real.
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-yana-serif",
  display: "swap",
});

// Cursiva para la firma / wordmark del logo ("Yana Samsonova").
const script = Petit_Formal_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yana-script",
  display: "swap",
});

const YANA_URL = "https://www.ysartofsoul.com";

export const metadata: Metadata = {
  metadataBase: new URL(YANA_URL),
  title: `${artist.name} — ${artist.brand}`,
  description: artist.metaDescription,
  // Sin canonical, el apex y el dominio de Vercel cuentan como sitios
  // duplicados frente a Google.
  alternates: { canonical: YANA_URL },
  openGraph: {
    title: `${artist.name} — ${artist.brand}`,
    description: artist.metaDescription,
    type: "profile",
    url: YANA_URL,
    locale: "es_AR",
    // Sin esto el enlace viaja sin foto por WhatsApp e Instagram, que es
    // justo donde más circula.
    images: [{ url: "/yana/og.jpg", width: 1200, height: 630, alt: artist.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${artist.name} — ${artist.brand}`,
    description: artist.metaDescription,
    images: ["/yana/og.jpg"],
  },
};

export default function YanaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // El layout raíz declara lang="en" porque lo comparten los sitios en
    // inglés de esta app. Marcarlo en este div no alcanzaba: lo que leen el
    // lector de pantalla y el traductor del navegador es el <html>, y ahí
    // seguía diciendo inglés sobre una página entera en español. HtmlLang lo
    // corrige al cargar, que es el patrón que ya usa Allegiant.
    <div
      lang="es-AR"
      className={`${inter.variable} ${playfair.variable} ${script.variable} yana`}
    >
      <HtmlLang lang="es-AR" />
      <Ambient />
      {children}
      <HummingbirdCursor />
      <TiltCards />
      {/* Medición solo en el sitio de Yana: esta app sirve varios y los demás
          no pidieron analítica. Vercel Web Analytics no usa cookies ni
          identifica personas, así que no hace falta cartel de consentimiento. */}
      <Analytics />
    </div>
  );
}
