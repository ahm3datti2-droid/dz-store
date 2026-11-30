"use client";

import { useState } from "react";
import { CDN_IMAGES } from "@/data/instagram";

/**
 * Real photo from @doniazakariadz, with a resilient fallback chain:
 *   1. local copy in public/products/<key>.jpg  (durable — lives in the repo)
 *   2. Instagram CDN URL                        (signed; expires 2026-12-04)
 *   3. plain black/white editorial block        (never a broken image icon)
 *
 * Plain <img> on purpose — no next/image remotePatterns needed.
 * All photos render at a consistent 3:4 aspect ratio with object-cover.
 */
export default function SiteImage({
  photoKey,
  alt,
  className = "",
  aspectClass = "aspect-[3/4]",
  eager = false,
}: {
  photoKey: string;
  alt: string;
  className?: string;
  /** Aspect ratio utility, e.g. "aspect-[3/4]" (default) or "aspect-[16/9]". */
  aspectClass?: string;
  eager?: boolean;
}) {
  const [stage, setStage] = useState(0);
  const cdn = CDN_IMAGES[photoKey];

  if (stage >= 2 || (!cdn && stage >= 1)) {
    return (
      <div
        className={`flex ${aspectClass} w-full flex-col items-center justify-center bg-neutral-900 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-xl font-light tracking-[0.2em]">DZ store</span>
        <span className="mt-3 h-px w-10 bg-white opacity-60" aria-hidden="true" />
        <span className="mt-3 text-[10px] font-medium tracking-[0.28em] opacity-60">
          صورة المنتج قريباً
        </span>
      </div>
    );
  }

  const src = stage === 0 ? `/products/${photoKey}.jpg` : cdn;
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setStage((s) => s + 1)}
      className={`${aspectClass} w-full object-cover object-top ${className}`}
    />
  );
}
