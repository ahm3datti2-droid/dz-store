import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct, relatedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ProductVisual from "@/components/ProductVisual";
import { whatsappOrderUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = getProduct(params.slug);
  if (!product) return { title: "المنتج غير موجود | DZ store" };
  return {
    title: `${product.name} | DZ store`,
    description: `${product.name} — ${product.category}، مقاسات ${product.sizes.join("، ")}، ألوان ${product.colors.join("، ")}. السعر عبر واتساب.`,
    openGraph: {
      title: `${product.name} | DZ store`,
      description: product.description,
      images: [{ url: "/logo.svg", alt: product.name }],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <nav className="text-xs tracking-wide text-neutral-500" aria-label="مسار التنقل">
        <Link href="/" className="hover:underline hover:underline-offset-4">الرئيسية</Link>
        {" / "}
        <Link href="/shop" className="hover:underline hover:underline-offset-4">المتجر</Link>
        {" / "}
        <span className="font-medium text-neutral-900">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <ProductVisual product={product} large />
        </div>
        <div>
          {product.badge && (
            <span className="text-[11px] font-medium tracking-[0.28em] text-neutral-500">
              {product.badge}
            </span>
          )}
          <h1 className="mt-3 text-3xl font-light tracking-tight md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-sm text-neutral-500">
            {product.category} · كولكشن {product.collection}
          </p>
          <p className="mt-5 leading-relaxed text-neutral-700">{product.description}</p>

          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="eyebrow text-neutral-900">الألوان المتاحة</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <span key={c} className="border border-neutral-300 px-4 py-2 text-sm">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="eyebrow text-neutral-900">المقاسات المتاحة</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <span key={s} className="border border-black px-4 py-2 text-sm font-medium">
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-neutral-500">
              لو المقاس اللي عايزاه مش موجود، اسألي على واتساب عن توفره.
            </p>
          </div>

          <p className="mt-8 text-xl font-light tracking-tight">السعر عبر واتساب</p>
          <p className="mt-1 text-sm text-neutral-500">
            الأسعار لا تُنشر على الموقع — اسألي عن سعر القطعة على واتساب
            وهنرد عليكِ بتأكيد التوفر والمقاس.
          </p>

          <a
            href={whatsappOrderUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block bg-black px-6 py-4 text-center text-xs font-medium tracking-[0.2em] text-white transition hover:bg-neutral-800"
          >
            اطلبيها على واتساب — {product.name}
          </a>
          <p className="mt-3 text-center text-xs text-neutral-500">
            الرسالة هتوصل جاهزة باسم المنتج — زوّدي اللون والمقاس قبل الإرسال.
          </p>
          {product.postUrl && (
            <p className="mt-4 text-center text-sm">
              <a
                href={product.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                شاهدي القطعة على إنستجرام
              </a>
            </p>
          )}
        </div>
      </div>

      <section className="mt-20 border-t border-neutral-200 pt-10">
        <h2 className="text-2xl font-light tracking-tight">منتجات مشابهة</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {relatedProducts(product).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
