import Link from "next/link";
import type { Product } from "@/data/products";
import { whatsappOrderUrl } from "@/lib/whatsapp";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col bg-white">
      <Link
        href={`/product/${product.slug}`}
        className="block"
        aria-label={product.name}
      >
        <ProductVisual product={product} />
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[11px] font-medium tracking-[0.18em] text-neutral-500">
            {product.category} · {product.collection}
          </span>
          {product.badge && (
            <span className="text-[11px] font-medium tracking-[0.18em] text-black">
              {product.badge}
            </span>
          )}
        </div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-2 text-base font-medium leading-snug text-neutral-900 hover:underline hover:underline-offset-4">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          {product.colors.join("، ")} · {product.sizes.join(" · ")}
        </p>
        <p className="mt-2 text-sm font-medium text-neutral-900">
          السعر عبر واتساب
        </p>
        <div className="mt-4 flex items-center gap-4">
          <a
            href={whatsappOrderUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
          >
            اطلبي واتساب
          </a>
          <Link
            href={`/product/${product.slug}`}
            className="text-xs font-medium tracking-[0.14em] text-neutral-600 underline underline-offset-4 transition hover:text-black"
          >
            التفاصيل
          </Link>
        </div>
      </div>
    </article>
  );
}
