"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CATEGORIES, PRODUCTS, SIZES } from "@/data/products";
import ProductCard from "@/components/ProductCard";

function ShopContent() {
  const params = useSearchParams();
  const initialCategory = params.get("category") ?? "الكل";
  const [category, setCategory] = useState(initialCategory);
  const [size, setSize] = useState("الكل");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== "الكل" && p.category !== category) return false;
      if (size !== "الكل" && !p.sizes.includes(size)) return false;
      if (query.trim()) {
        const q = query.trim();
        const hay = `${p.name} ${p.category} ${p.collection} ${p.colors.join(" ")} ${p.description}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, size, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <p className="eyebrow text-neutral-500">DZ store · House of Fashion</p>
      <h1 className="mt-3 text-4xl font-light tracking-tight md:text-5xl">المتجر</h1>
      <p className="mt-3 text-neutral-600">
        كل منتجات DZ store — السعر عبر واتساب، والمقاسات من M حتى 2XL.
      </p>
      <p className="mt-3 border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm leading-relaxed text-neutral-700">
        دليل المقاسات: كل القطع متوفرة بمقاسات M وL وXL و2XL حسب التوفر —
        أكّدي المقاس المناسب لقطعتك على واتساب قبل الطلب، وهنساعدك تختاري
        المقاس الصح.
      </p>

      <div className="mt-8 flex flex-col gap-3 border-y border-neutral-200 py-5 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحثي باسم المنتج أو اللون… مثال: فستان وردي"
          className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black md:max-w-sm"
          aria-label="بحث في المنتجات"
        />
        <p className="text-xs font-medium tracking-[0.18em] text-neutral-500">
          {filtered.length} منتج
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" aria-label="فلترة حسب النوع">
        {["الكل", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`border px-4 py-2 text-xs font-medium tracking-[0.14em] transition ${
              category === c
                ? "border-black bg-black text-white"
                : "border-neutral-300 bg-white hover:border-black"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" aria-label="فلترة حسب المقاس">
        {["الكل", ...SIZES].map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`border px-4 py-2 text-xs font-medium tracking-[0.14em] transition ${
              size === s
                ? "border-black bg-black text-white"
                : "border-neutral-300 bg-white hover:border-black"
            }`}
          >
            {s === "الكل" ? "كل المقاسات" : s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 border-t border-neutral-200 py-10 text-center text-sm font-medium">
          مفيش نتيجة مطابقة — جرّبي كلمة تانية أو شيلي الفلتر.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 md:px-8">جاري تحميل المتجر…</div>}>
      <ShopContent />
    </Suspense>
  );
}
