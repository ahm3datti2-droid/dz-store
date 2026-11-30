import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import {
  CATEGORY_PHOTOS,
  FEED_POSTS,
  HERO_PHOTO,
} from "@/data/instagram";
import ProductCard from "@/components/ProductCard";
import SiteImage from "@/components/SiteImage";
import { INSTAGRAM_URL } from "@/lib/whatsapp";

const CATEGORY_LABELS: Record<string, string> = {
  "فساتين": "فساتين ماكسي",
  "أطقم وسوت": "أطقم وسوت",
  "بليزر وجاكيتات": "بليزر وجاكيتات",
  "كارديجان": "كارديجان",
  "بناطيل وجينز": "بناطيل وجينز",
};

export default function HomePage() {
  // Only products with a verified real photo are featured on the homepage.
  const featured = PRODUCTS.filter((p) => p.image);
  const winter = PRODUCTS.filter((p) => p.collection === "Winter 2027");

  return (
    <div>
      {/* Offer strip — clearer, with the offer named */}
      <div className="border-b border-neutral-200 bg-black px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.2em] text-white">
        اشتري قطعتين واحصلي على الثالثة مجاناً — الجاكيتات والشيرتات والبناطيل ·{" "}
        <Link href="/offers" className="underline underline-offset-4">
          شوفي العرض
        </Link>
      </div>

      {/* Hero — editorial split: real Winter 2027 photo + headline */}
      <section className="border-b border-black px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center md:gap-14">
          <div>
            <p className="eyebrow text-neutral-500">
              DZ store · House of Fashion
            </p>
            <h1
              className="mt-6 font-light leading-none tracking-tight text-neutral-900"
              dir="ltr"
              style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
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
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-block bg-black px-10 py-4 text-xs font-medium tracking-[0.2em] text-white transition hover:bg-neutral-800"
              >
                تسوقي الكولكشن
              </Link>
              <Link
                href="/offers"
                className="inline-block border border-black px-10 py-4 text-xs font-medium tracking-[0.2em] transition hover:bg-black hover:text-white"
              >
                عرض 2 + 1 مجاناً
              </Link>
            </div>
            <p className="mt-8 text-xs tracking-wide text-neutral-500">
              {winter.length} قطع جديدة · أكثر من 155 ألف متابعة على إنستجرام · مقاسات M حتى 2XL · توصيل لكل محافظات مصر
            </p>
          </div>
          <div>
            <SiteImage
              photoKey={HERO_PHOTO}
              alt="دنيا زكريا بالجاكيت الأحمر والجينز الواسع — كولكشن Winter 2027"
              eager
            />
            <p className="mt-3 text-xs text-neutral-500">
              من فيديو كولكشن Winter 2027 داخل محل DONIA —{" "}
              <a
                href="https://www.instagram.com/reel/DemP8CMo3f1/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                شاهدي الفيديو على إنستجرام
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Categories — real photo tiles */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <h2 className="text-2xl font-light tracking-tight">تسوقي حسب النوع</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          {CATEGORIES.map((label) => (
            <Link
              key={label}
              href={`/shop?category=${encodeURIComponent(label)}`}
              className="group block"
            >
              <div className="overflow-hidden">
                <SiteImage
                  photoKey={CATEGORY_PHOTOS[label]}
                  alt={CATEGORY_LABELS[label] ?? label}
                  className="transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 flex items-center justify-between border-b border-neutral-300 pb-3 text-sm font-medium tracking-wide transition group-hover:border-black">
                {label}
                <span aria-hidden="true">←</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products — all with real photos */}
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
        {/* Size guide note */}
        <p className="mt-12 border border-neutral-200 bg-neutral-50 px-5 py-4 text-center text-sm leading-relaxed text-neutral-700">
          المقاسات من M حتى 2XL — وتأكيد المقاس المتاح لكل قطعة بيكون على
          واتساب قبل الطلب، والسعر كمان عبر واتساب.
        </p>
      </section>

      {/* Story teaser — with the real opening-day photo */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-10 border-t border-black pt-12 md:grid-cols-2 md:gap-16">
          <div>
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
            <div className="mt-10 grid grid-cols-3 gap-6">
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
          <div>
            <SiteImage
              photoKey="store-opening"
              alt="دنيا زكريا يوم افتتاح محل DONIA في 7 نوفمبر 2025"
            />
            <p className="mt-3 text-xs text-neutral-500">
              يوم افتتاح محل DONIA — 7 نوفمبر 2025
            </p>
          </div>
        </div>
      </section>

      {/* Instagram feed — real recent posts */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 md:px-8">
        <div className="border-t border-neutral-200 pt-10 text-center">
          <h2 className="text-2xl font-light tracking-tight">من إنستجرام @doniazakariadz</h2>
          <p className="mx-auto mt-3 max-w-lg text-neutral-600">
            كل كولكشن جديد بينزل الأول على إنستجرام — فيديوهات من داخل المحل،
            ودنيا بتلبس القطع بنفسها.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {FEED_POSTS.map((post) => (
            <a
              key={post.postUrl}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              aria-label={`${post.caption} — ${post.date}`}
            >
              <div className="overflow-hidden">
                <SiteImage
                  photoKey={post.key}
                  alt={post.caption}
                  className="transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-sm font-medium leading-snug text-neutral-900">
                {post.caption}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                {post.date} · {post.likes.toLocaleString("en-US")} إعجاب
              </p>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-black px-10 py-3.5 text-xs font-medium tracking-[0.2em] transition hover:bg-black hover:text-white"
          >
            @doniazakariadz على إنستجرام
          </a>
        </div>
      </section>
    </div>
  );
}
