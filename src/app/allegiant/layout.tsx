import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAds } from "@/components/allegiant/GoogleAds";
import "./allegiant.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-al-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-al-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://allegiantappliance.com"),
  title: "Allegiant Appliances",
  description:
    "Appliance repair in Los Angeles for luxury and everyday brands. $85 diagnostic visit, applied to the repair. Call (323) 578-4010.",
  robots: { index: true, follow: true },
  openGraph: { siteName: "Allegiant Appliances", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function AllegiantLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${serif.variable} ${sans.variable} allegiant`}>
      <GoogleAds />
      {children}
      <Analytics />
    </div>
  );
}
