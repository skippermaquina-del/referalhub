import type { Metadata } from "next";
import "./globals.css";

/**
 * Esta app sirve varios sitios (ReferralHub, Allegiant, Yana...). Cada uno pone
 * su título y descripción en su propio layout: acá no va ninguno, para que un
 * sitio no herede los de otro (por ejemplo en la página 404).
 *
 * Por el mismo motivo acá tampoco va ninguna tipografía. Estaban Geist y Geist
 * Mono, con sus variables puestas en el `<html>`: eso hace que Next las
 * precargue en todas las páginas de todos los sitios. Medido en la página de
 * Yana, eran 52 KB de los 156 KB de tipografías que bajaba, y Yana no usa
 * ninguna de las dos: tiene las suyas en su propio layout. Geist la usa sólo
 * roomwalk, así que ahora se declara ahí. Geist Mono no la usaba nadie en todo
 * el repositorio.
 */
export const metadata: Metadata = {};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
