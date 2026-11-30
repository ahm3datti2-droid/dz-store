import type { Metadata } from "next";
import {
  FACEBOOK_GROUP_URL,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
  whatsappGeneralUrl,
} from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "تواصل معنا | DZ store",
  description:
    "تواصلي مع DZ store على واتساب 01273210328، أو إنستجرام @doniazakariadz، أو جروب فيسبوك.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
      <p className="eyebrow text-neutral-500">DZ store · House of Fashion</p>
      <h1 className="mt-3 text-4xl font-light tracking-tight md:text-5xl">تواصل معنا</h1>
      <p className="mt-3 text-neutral-600">
        أسهل وأسرع طريقة للطلب والاستفسار هي واتساب — رسالتك بتوصل جاهزة
        باسم المنتج.
      </p>

      <div className="mt-10 grid gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
        <a
          href={whatsappGeneralUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white p-8 transition hover:bg-neutral-50"
        >
          <h2 className="text-xl font-light tracking-tight">واتساب</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">للطلبات والاستفسار عن السعر والتوفر والمقاسات</p>
          <p className="mt-5 text-sm font-medium tracking-wide" dir="ltr">{WHATSAPP_NUMBER}</p>
        </a>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white p-8 transition hover:bg-neutral-50"
        >
          <h2 className="text-xl font-light tracking-tight">إنستجرام</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">الكولكشنات الجديدة والفيديوهات من داخل المحل</p>
          <p className="mt-5 text-sm font-medium tracking-wide" dir="ltr">@doniazakariadz</p>
        </a>
        <a
          href={FACEBOOK_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white p-8 transition hover:bg-neutral-50"
        >
          <h2 className="text-xl font-light tracking-tight">جروب فيسبوك</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            جروب DZ store على فيسبوك — تابعي الجديد والعروض
          </p>
          <p className="mt-5 text-sm font-medium underline underline-offset-4">افتحي الجروب</p>
        </a>
      </div>

      <section className="mt-12 border-t border-black pt-8">
        <h2 className="text-2xl font-light tracking-tight">الفروع</h2>
        <p className="mt-3 leading-relaxed text-neutral-700">
          محل DONIA — الفرع الوحيد حالياً: الإسماعيلية، السلطان حسين،
          شارع الجيش، أمام قهوة المستكاوي القديمة.
        </p>
        <p className="mt-3 leading-relaxed text-neutral-700">
          مواعيد الشتاء: يومياً من 12 ظهراً حتى 11 مساءً. للطلب والاستفسار:
          واتساب 01273210328 أو 01023111119.
        </p>
        <p className="mt-3 text-sm text-neutral-500">
          العنوان والمواعيد ورقم التواصل الثاني من منشورات دنيا على
          إنستجرام (29 نوفمبر 2026). فرع القاهرة الجديد قيد التجهيز —
          العنوان هيتعلن هنا وعلى إنستجرام أول ما يتأكد.
        </p>
      </section>
    </div>
  );
}
