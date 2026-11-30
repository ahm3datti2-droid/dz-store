import type { Product } from "@/data/products";
import SiteImage from "./SiteImage";

/**
 * Real product photo from @doniazakariadz (local copy first, Instagram CDN
 * as a short-lived fallback). Products with no verified matching photo yet
 * keep the flat black/white editorial placeholder, clearly marked.
 */
export default function ProductVisual({
  product,
  large = false,
}: {
  product: Product;
  large?: boolean;
}) {
  if (product.image) {
    return (
      <SiteImage
        photoKey={product.image}
        alt={product.name}
        eager={large}
      />
    );
  }

  const dark = product.slug.length % 2 === 0;
  return (
    <div
      className={`relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden ${
        dark ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-900"
      }`}
      role="img"
      aria-label={`صورة ${product.name} — ستُستبدل بصورة المنتج الحقيقية`}
    >
      <span
        className="relative font-light tracking-[0.2em]"
        style={{ fontSize: large ? "1.75rem" : "1.25rem" }}
      >
        DZ store
      </span>
      <span className="relative mt-3 h-px w-10 bg-current opacity-60" aria-hidden="true" />
      <span className="relative mt-3 text-xs font-medium tracking-[0.28em]">
        {product.monogram}
      </span>
      <span className="absolute bottom-4 left-0 right-0 text-center text-[10px] font-medium tracking-[0.28em] opacity-60">
        صورة المنتج قريباً
      </span>
    </div>
  );
}
