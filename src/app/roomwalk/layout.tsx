import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "@roomwalk/roomwalk.css";
import "./roomwalk-demo.css";

/** Geist vive acá y no en el layout de arriba porque roomwalk es el único que
 *  la usa: `.rwd` la pide en `roomwalk-demo.css`. Puesta en el raíz, Next la
 *  precargaba en todos los sitios, Yana incluida, que tiene las suyas. */
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Walk the hub — ReferralHub",
  description:
    "The ReferralHub offers, laid out as an apartment you walk through: scroll to move from room to room.",
};

export default function RoomWalkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /* `contents` a propósito: este div no genera caja, así que no puede alterar
     la maquetación del recorrido —que vive de alturas y de desplazamiento—
     pero la variable de la tipografía igual se hereda hacia abajo. */
  return <div className={`${geist.variable} contents`}>{children}</div>;
}
