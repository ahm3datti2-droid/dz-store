import Image from "next/image";
import Link from "next/link";
import { whatsappGeneralUrl } from "@/lib/whatsapp";

const NAV = [
  { href: "/shop", label: "المتجر" },
  { href: "/collections", label: "الكولكشنات" },
  { href: "/offers", label: "العروض" },
  { href: "/about", label: "قصتنا" },
  { href: "/contact", label: "تواصل" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="DZ store — الرئيسية">
          <Image
            src="/logo.svg"
            alt="DZ store — House of Fashion"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
            priority
          />
          <span className="leading-none">
            <span className="block text-lg font-bold tracking-tight text-neutral-900">
              DZ store
            </span>
            <span className="mt-1 block text-[10px] font-medium tracking-[0.28em] text-neutral-500">
              HOUSE OF FASHION
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="التنقل الرئيسي">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.18em] text-neutral-700 transition hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={whatsappGeneralUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-black px-4 py-2 text-xs font-medium tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
        >
          واتساب
        </a>
      </div>
      <nav
        className="flex gap-6 overflow-x-auto border-t border-neutral-100 px-4 py-2.5 md:hidden"
        aria-label="التنقل على الموبايل"
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap text-xs font-medium tracking-[0.14em] text-neutral-700"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
