import type { Metadata } from "next";
import { WHATSAPP_NUMBER, whatsappGeneralUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "الشحن والاستبدال | DZ store",
  description: "الشحن والاستبدال في DZ store — التوصيل لكل محافظات مصر، والتفاصيل عبر واتساب.",
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
      <p className="eyebrow text-neutral-500">DZ store · House of Fashion</p>
      <h1 className="mt-3 text-4xl font-light tracking-tight md:text-5xl">الشحن والاستبدال</h1>

      <section className="mt-10 border-t-2 border-black pt-8">
        <h2 className="text-2xl font-light tracking-tight">الشحن والتوصيل</h2>
        <ul className="mt-4 list-disc space-y-2 pr-5 leading-relaxed text-neutral-700">
          <li>التوصيل متاح لكل محافظات مصر.</li>
          <li>سعر الشحن ومدة التوصيل حسب المحافظة — اسألي عنهما على واتساب مع طلبك، وهنأكد لك قبل تأكيد الطلب.</li>
          <li>الطلبات تُؤكد عبر واتساب على {WHATSAPP_NUMBER} قبل الشحن.</li>
        </ul>
      </section>

      <section className="mt-10 border-t border-neutral-200 pt-8">
        <h2 className="text-2xl font-light tracking-tight">الاستبدال والاسترجاع</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">
          لو وصلتك قطعة بمقاس غير مناسب أو فيها مشكلة، تواصلي معنا على
          واتساب فور الاستلام وهنرتب معكِ الاستبدال. تفاصيل سياسة الاستبدال
          الكاملة (المدة والشروط) تُؤكد من صاحبة البراند وتُحدَّث هنا فور
          تأكيدها — لا ننشر شروطاً غير مؤكدة.
        </p>
        <a
          href={whatsappGeneralUrl("أهلاً DZ store، عايزة أسأل عن الشحن والاستبدال.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block bg-black px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-white transition hover:bg-neutral-800"
        >
          اسألي واتساب
        </a>
      </section>
    </div>
  );
}
