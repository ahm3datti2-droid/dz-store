import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/whatsapp";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DZ store — Donia Zakaria | House of Fashion",
    template: "%s | DZ store",
  },
  description:
    "DZ store — House of Fashion: موضة حريمي محتشمة. فساتين ماكسي، أطقم وسوت، بليزر وجاكيتات، كارديجان وبناطيل واسعة. كولكشن Winter 2027. الطلب عبر واتساب 01273210328.",
  keywords: [
    "DZ store",
    "Donia Zakaria",
    "دنيا زكريا",
    "موضة محتشمة",
    "فساتين محجبات",
    "Winter 2027",
  ],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: SITE_URL,
    siteName: "DZ store — House of Fashion",
    title: "DZ store — Donia Zakaria | House of Fashion",
    description:
      "موضة حريمي محتشمة — فساتين، أطقم، بليزر وجاكيتات. الطلب عبر واتساب.",
    images: [{ url: "/logo.svg", width: 274, height: 277, alt: "DZ store logo" }],
  },
  twitter: {
    card: "summary",
    title: "DZ store — Donia Zakaria | House of Fashion",
    description: "موضة حريمي محتشمة — الطلب عبر واتساب 01273210328.",
    images: ["/logo.svg"],
  },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} bg-white text-neutral-900 antialiased`}>
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <a
          href="https://wa.me/201273210328?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20DZ%20store%D8%8C%20%D8%B9%D8%A7%D9%8A%D8%B2%D8%A9%20%D8%A3%D8%B3%D8%A3%D9%84%20%D8%B9%D9%86%20%D8%A7%D9%84%D9%83%D9%88%D9%84%D9%83%D8%B4%D9%86."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل واتساب"
          className="fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center bg-black text-xl text-white transition hover:bg-neutral-800"
        >
          <span aria-hidden="true">✆</span>
        </a>
      </body>
    </html>
  );
}
