import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SiteImage from "@/components/SiteImage";
import { OFFER_PHOTO } from "@/data/instagram";
import { whatsappGeneralUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "العروض | DZ store",
  description: "عرض Buy 2 Get 1 Free على الجاكيتات والشيرتات والبناطيل في DZ store.",
};

export default function OffersPage() {
  const eligible = PRODUCTS.filter((p) =>
    ["بليزر وجاكيتات", "بناطيل وجينز"].includes(p.category)
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <div className="grid gap-10 border-y border-black py-12 md:grid-cols-2 md:items-center">
        <div className="text-center md:text-start">
          <p className="eyebrow text-neutral-500" dir="ltr">
            NEW OFFERS
          </p>
          <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-light tracking-tight md:text-5xl">
            اشتري قطعتين… والثالثة علينا
          </h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-neutral-600">
            عرض Buy 2 Get 1 Free — اشتري قطعتين من الجاكيتات أو الشيرتات أو
            البناطيل، واحصلي على قطعة ثالثة مجاناً. ممكن تخلطي بين الألوان
            والموديلات.
          </p>
          <a
            href={whatsappGeneralUrl("أهلاً DZ store، عايزة أستفيد من عرض اشتري 2 واحصلي على 1 مجاناً.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block bg-black px-10 py-4 text-xs font-medium tracking-[0.2em] text-white transition hover:bg-neutral-800"
          >
            اسألي عن العرض واتساب
          </a>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <SiteImage
            photoKey={OFFER_PHOTO}
            alt="دنيا تعرض قطع العرض — اشتري 2 واحصلي على 1 مجاناً"
            eager
          />
          <p className="mt-3 text-center text-xs text-neutral-500">
            من فيديو العرض على إنستجرام —{" "}
            <a
              href="https://www.instagram.com/reel/Dciwls5tIT5/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              شاهديه هنا
            </a>
          </p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-light tracking-tight">قطع مشمولة في العرض</h2>
        <p className="mt-2 text-neutral-600">
          الجاكيتات والبناطيل أدناه مشمولة — اسألي على واتساب عن الشيرتات
          المتاحة حالياً ضمن العرض، لأن تشكيلتها بتتغير.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {eligible.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-neutral-200 pt-8">
        <h2 className="text-xl font-light tracking-tight">شروط العرض</h2>
        <ul className="mt-4 list-disc space-y-2 pr-5 leading-relaxed text-neutral-700">
          <li>القطعة المجانية هي الأقل سعراً من الثلاث قطع.</li>
          <li>مسموح الخلط بين الألوان والموديلات المشمولة.</li>
          <li>العرض ساري حتى نفاد الكمية — أكّدي التوفر على واتساب قبل الطلب.</li>
          <li>لأي تفصيلة إضافية عن العرض، راسلينا واتساب على 01273210328.</li>
        </ul>
        <Link href="/shop" className="mt-6 inline-block text-xs font-medium tracking-[0.14em] underline underline-offset-4">
          شوفي كل المنتجات
        </Link>
      </section>
    </div>
  );
}
