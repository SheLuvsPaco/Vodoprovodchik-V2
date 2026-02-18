import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileFloatingCTA from "@/components/MobileFloatingCTA";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ВиК Услуги Варна — Бърза и надеждна ВиК помощ",
  description:
    "Професионални ВиК услуги във Варна. Аварийна помощ 24/7, отпушване, смяна на тръби, монтаж на санитария. Обадете се сега: +359 98 822 0674",
  keywords: "ВиК, водопроводчик, Варна, аварийна помощ, отпушване, сантехник, ВиК услуги",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased font-[family-name:var(--font-body)] bg-white text-gray-800`}
      >
        <Header />
        <main className="pb-16 sm:pb-0">{children}</main>
        <Footer />
        <MobileFloatingCTA />
      </body>
    </html>
  );
}
