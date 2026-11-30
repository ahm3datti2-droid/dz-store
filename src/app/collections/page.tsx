import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { COLLECTION_PHOTOS } from "@/data/instagram";
import ProductCard from "@/components/ProductCard";
import SiteImage from "@/components/SiteImage";

export const metadata: Metadata = {
  title: "الكولكشنات | DZ store",
  description: "كولكشن Winter 2027 وكولكشن Dz Store — فساتين، أطقم، جاكيتات شتوية.",
};

const COLLECTIONS = [
  {
    name: "Winter 2027",
    description:
      "أحدث كولكشن معلن — جاكيت أحمر بسحّاب، بومبر سويدي بني، جاكيت جلد أسود، وفساتين ماكسي بألوان الشتا.",
    note: "اتعرض في فيديو داخل محل DONIA في أكتوبر 2026.",
  },
  {
    name: "Dz Store",
    description:
      "الكولكشن الأساسي — الأطقم بأربع ألوان، الكارديجان الوردي، البليزر الكريمي، والجينز الواسع اللي بيتكرر في إطلالات دنيا.",
    note: "قطع متوفرة طول الموسم حسب التوفر.",
  },
];

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="eyebrow text-neutral-500">DZ store · House of Fashion</p>
      <h1 className="mt-3 text-4xl font-light tracking-tight md:text-5xl">الكولكشنات</h1>
      <p className="mt-3 text-neutral-600">
        كل كولكشن ليه شخصيته — اختاري الكولكشن وشوفي قطعه.
      </p>
      {COLLECTIONS.map((c) => {
        const items = PRODUCTS.filter((p) => p.collection === c.name);
        return (
          <section key={c.name} className="mt-14 border-t border-black pt-8">
            <h2 className="text-3xl font-light tracking-tight" dir="ltr">{c.name}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
              {c.description}
            </p>
            <p className="mt-2 text-sm text-neutral-500">{c.note}</p>
            <p className="mt-2 text-xs font-medium tracking-[0.18em] text-neutral-500">{items.length} قطع</p>
            <div className="mt-8 overflow-hidden">
              <SiteImage
                photoKey={COLLECTION_PHOTOS[c.name]}
                alt={`كولكشن ${c.name} — دنيا زكريا`}
                aspectClass="aspect-[16/9] md:aspect-[21/9]"
              />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
            <div className="mt-6">
              <Link href="/shop" className="text-xs font-medium tracking-[0.14em] underline underline-offset-4">
                شوفي كل المنتجات
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
