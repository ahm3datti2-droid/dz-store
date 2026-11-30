import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { INSTAGRAM_URL } from "@/lib/whatsapp";

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 8);
  const winter = PRODUCTS.filter((p) => p.collection === "Winter 2027");

  return (
    <div>
      {/* Offer strip */}
      <div className="border-b border-neutral-200 bg-white px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.2em] text-black">
        اشتري قطعتين واحصلي على الثالثة مجاناً — الجاكيتات والشيرتات والبناطيل ·{" "}
        <Link href="/offers" className="underline underline-offset-4">
          التفاصيل
        </Link>
      </div>

      {/* Hero — full-bleed editorial */}
      <section className="border-b border-black px-4 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-neutral-500">
            DZ store · House of Fashion
          </p>
          <h1
            className="mt-6 font-light leading-none tracking-tight text-neutral-900"
            dir="ltr"
            style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}
          >
            WINTER 2027
          </h1>
          <h2 className="mt-6 max-w-2xl text-2xl font-light leading-snug text-neutral-900 md:text-3xl">
            كولكشن شتاء 2027 من DZ store
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600">
            موضة حريمي محتشمة بذوق دنيا زكريا — فساتين ماكسي، أطقم، بليزر
            وجاكيتات شتوية. اختاري اللي يعجبك، واطلبيه على واتساب في خطوة
            واحدة. السعر عبر واتساب.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-block bg-black px-10 py-4 text-xs font-medium tracking-[0.2em] text-white transition hover:bg-neutral-800"
            >
              تسوقي الكولكشن
            </Link>
          </div>
          <p className="mt-8 text-xs tracking-wide text-neutral-500">
            {winter.length} قطع جديدة · أكثر من 155 ألف متابعة على إنستجرام · مقاسات M حتى 2XL · توصيل لكل محافظات مصر
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <h2 className="text-2xl font-light tracking-tight">تسوقي حسب النوع</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-5">
          {[
            { label: "فساتين", href: "/shop?category=فساتين" },
            { label: "أطقم وسوت", href: "/shop?category=أطقم وسوت" },
            { label: "بليزر وجاكيتات", href: "/shop?category=بليزر وجاكيتات" },
            { label: "كارديجان", href: "/shop?category=كارديجان" },
            { label: "بناطيل وجينز", href: "/shop?category=بناطيل وجينز" },
          ].map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="border-b border-neutral-300 pb-3 text-sm font-medium tracking-wide transition hover:border-black hover:text-black"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div className="flex items-end justify-between gap-4 border-t border-neutral-200 pt-10">
          <h2 className="text-2xl font-light tracking-tight">قطع مختارة لكِ</h2>
          <Link href="/shop" className="text-xs font-medium tracking-[0.14em] underline underline-offset-4">
            كل المنتجات
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Story teaser */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="border-t border-black pt-12 md:flex md:items-start md:gap-16">
          <div className="md:w-2/3">
            <p className="eyebrow text-neutral-500">قصتنا</p>
            <h2 className="mt-4 text-3xl font-light tracking-tight">من الأونلاين… لمحل DONIA</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-neutral-600">
              بدأت دنيا تبيع أونلاين، وكبرت معها ثقة متابعاتها قطعة ورا قطعة،
              لحد ما فتحت محل DONIA في 7 نوفمبر 2025. والنهاردة بنجهز فرع
              جديد في القاهرة — قريباً.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block border border-black px-8 py-3 text-xs font-medium tracking-[0.2em] transition hover:bg-black hover:text-white"
            >
              اقرئي قصة دنيا
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 md:mt-0 md:w-1/3">
            <div className="border-s border-neutral-200 ps-4">
              <p className="text-3xl font-light">+155K</p>
              <p className="mt-1 text-xs text-neutral-500">متابعة إنستجرام</p>
            </div>
            <div className="border-s border-neutral-200 ps-4">
              <p className="text-3xl font-light">7,084</p>
              <p className="mt-1 text-xs text-neutral-500">منشور</p>
            </div>
            <div className="border-s border-neutral-200 ps-4">
              <p className="text-3xl font-light">M–2XL</p>
              <p className="mt-1 text-xs text-neutral-500">المقاسات</p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 text-center md:px-8">
        <h2 className="text-2xl font-light tracking-tight">تابعي الجديد أول بأول</h2>
        <p className="mx-auto mt-3 max-w-lg text-neutral-600">
          كل كولكشن جديد بينزل الأول على إنستجرام — فيديوهات من داخل المحل،
          ودنيا بتلبس القطع بنفسها.
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block border border-black px-10 py-3.5 text-xs font-medium tracking-[0.2em] transition hover:bg-black hover:text-white"
        >
          @doniazakariadz على إنستجرام
        </a>
      </section>
    </div>
  );
}
