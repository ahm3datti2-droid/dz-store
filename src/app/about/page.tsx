import type { Metadata } from "next";
import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "قصة دنيا | DZ store",
  description:
    "قصة دنيا زكريا: من البيع أونلاين إلى افتتاح محل DONIA في 7 نوفمبر 2025، وفرع جديد في القاهرة قريباً.",
};

const TIMELINE = [
  {
    title: "البداية أونلاين",
    text: "دنيا بدأت تبيع أونلاين — تنزل القطع على إنستجرام، وتلبسها بنفسها، وترد على كل سؤال بنفسها. متابعاتها كبروا معها قطعة ورا قطعة، وبقوا ينادوها «دودو».",
  },
  {
    title: "7 نوفمبر 2025 — افتتاح محل DONIA",
    text: "بعد ما كبر الطلب، فتحت محل DONIA — محل مضيء وواسع، مليان رفوف جاكيتات ومعاطف وسويتات وجينز، واستقبل في يوم الافتتاح زحمة متابعات جايين يشتروا ويتصوروا معها.",
  },
  {
    title: "يونيو 2026 — فرع جديد في القاهرة",
    text: "دنيا أعلنت إنها بتجهز فرع جديد في القاهرة، ولمّحت للعبور والتجمع ومدينة نصر. العنوان النهائي لسه ما اتأكدش — وهنعلن عنه هنا وعلى إنستجرام أول ما يتحدد.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
      <p className="eyebrow text-neutral-500">
        HOUSE OF FASHION
      </p>
      <h1 className="mt-3 text-4xl font-light tracking-tight md:text-5xl">قصة دنيا</h1>
      <p className="mt-5 text-lg font-light leading-relaxed text-neutral-700">
        DZ store مش مجرد محل ملابس — دي قصة بنت بدأت من موبايلها، وبنت
        براند بذوقها وشخصيتها. دنيا زكريا هي وجه البراند: هي اللي بتختار
        القطع، وهي اللي بتلبسها، وهي اللي بترد على متابعاتها بنفسها.
      </p>

      <div className="mt-12">
        {TIMELINE.map((step, i) => (
          <article key={step.title} className="border-t border-neutral-200 py-8 first:border-t-2 first:border-black">
            <p className="text-xs font-medium tracking-[0.28em] text-neutral-500">خطوة {i + 1}</p>
            <h2 className="mt-2 text-2xl font-light tracking-tight">{step.title}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">{step.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 border-y border-black py-12 text-center">
        <h2 className="text-2xl font-light tracking-tight">تابعي الرحلة</h2>
        <p className="mx-auto mt-3 max-w-lg text-neutral-600">
          الجديد بينزل الأول على إنستجرام — كولكشنات، فيديوهات من المحل،
          وإعلان فرع القاهرة أول ما يتحدد.
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block bg-black px-10 py-3.5 text-xs font-medium tracking-[0.2em] text-white transition hover:bg-neutral-800"
        >
          @doniazakariadz
        </a>
        <div className="mt-5">
          <Link href="/shop" className="text-xs font-medium tracking-[0.14em] underline underline-offset-4">
            تسوقي الكولكشن
          </Link>
        </div>
      </div>
    </div>
  );
}
