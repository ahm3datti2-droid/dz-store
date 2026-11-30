import Image from "next/image";
import Link from "next/link";
import {
  FACEBOOK_GROUP_URL,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
  whatsappGeneralUrl,
} from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black bg-white text-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="DZ store"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <div>
              <p className="text-lg font-bold tracking-tight">DZ store</p>
              <p className="mt-1 text-[10px] font-medium tracking-[0.28em] text-neutral-500">
                HOUSE OF FASHION
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-600">
            موضة حريمي محتشمة — فساتين، أطقم، بليزر وجاكيتات، كارديجان
            وبناطيل. الطلب عبر واتساب، والسعر يُسأل عنه على واتساب.
          </p>
        </div>
        <div>
          <h3 className="eyebrow text-neutral-900">تسوقي</h3>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            <li><Link className="hover:text-black" href="/shop">المتجر</Link></li>
            <li><Link className="hover:text-black" href="/collections">الكولكشنات</Link></li>
            <li><Link className="hover:text-black" href="/offers">العروض</Link></li>
            <li><Link className="hover:text-black" href="/shop?category=فساتين">فساتين</Link></li>
            <li><Link className="hover:text-black" href="/shop?category=بليزر وجاكيتات">بليزر وجاكيتات</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="eyebrow text-neutral-900">المتجر</h3>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            <li><Link className="hover:text-black" href="/about">قصة دنيا</Link></li>
            <li><Link className="hover:text-black" href="/shipping">الشحن والاستبدال</Link></li>
            <li><Link className="hover:text-black" href="/contact">تواصل معنا</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="eyebrow text-neutral-900">تواصل معنا</h3>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            <li>
              واتساب الطلبات:{" "}
              <a
                className="font-medium text-black underline underline-offset-4"
                href={whatsappGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
              >
                {WHATSAPP_NUMBER}
              </a>
            </li>
            <li>
              <a className="underline underline-offset-4 hover:text-black" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                إنستجرام: @doniazakariadz
              </a>
            </li>
            <li>
              <a className="underline underline-offset-4 hover:text-black" href={FACEBOOK_GROUP_URL} target="_blank" rel="noopener noreferrer">
                جروب فيسبوك DZ store
              </a>
            </li>
            <li>
              فرع القاهرة الجديد: قريباً — تابعي إنستجرام للإعلان عن العنوان.
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-200 py-5 text-center text-xs tracking-wide text-neutral-500">
        © {new Date().getFullYear()} DZ store — Donia Zakaria · House of Fashion · جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
