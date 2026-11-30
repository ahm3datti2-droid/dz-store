export const WHATSAPP_NUMBER = "01273210328";
export const WHATSAPP_INTL = "201273210328";

export const INSTAGRAM_URL = "https://www.instagram.com/doniazakariadz";
export const FACEBOOK_GROUP_URL =
  "https://www.facebook.com/share/g/1CT6TXqVcX/";
export const SITE_URL = "https://www.doniazakariadz.store";

/** Prefilled WhatsApp order message — no prices, price is asked on WhatsApp. */
export function whatsappOrderUrl(
  productName: string,
  opts?: { size?: string; color?: string }
): string {
  const lines = [
    "أهلاً DZ store،",
    `عايزة أطلب: ${productName}`,
  ];
  if (opts?.color) lines.push(`اللون: ${opts.color}`);
  if (opts?.size) lines.push(`المقاس: ${opts.size}`);
  lines.push("ممكن السعر وتأكيد التوفر؟");
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function whatsappGeneralUrl(message?: string): string {
  const text = message ?? "أهلاً DZ store، عايزة أسأل عن الكولكشن.";
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;
}
