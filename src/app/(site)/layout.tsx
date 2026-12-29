import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Assistant } from "@/components/Assistant";
import { FlyingDollar } from "@/components/FlyingDollar";

export const metadata: Metadata = {
  title: "ReferralHub — Best Referral & Cashback Offers",
  description:
    "A curated hub of the best referral and cashback offers for banking, credit cards, investing, and everyday shopping.",
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <Header />
      {children}
      <Footer />
      <Assistant />
      <FlyingDollar />
    </div>
  );
}
