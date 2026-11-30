export type Category =
  | "فساتين"
  | "أطقم وسوت"
  | "بليزر وجاكيتات"
  | "كارديجان"
  | "بناطيل وجينز";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  collection: string;
  colors: string[];
  sizes: string[];
  description: string;
  badge?: string;
  isNew?: boolean;
  /** CSS gradient for the photo placeholder until real photos are added */
  gradient: string;
  monogram: string;
  /**
   * File stem of the verified real photo in public/products/
   * (e.g. "pink-maxi-dress"). Absent when no matching real photo
   * exists yet — the placeholder stays, clearly marked.
   */
  image?: string;
  /** Instagram post the photo comes from (see docs/photo-sources.md). */
  postUrl?: string;
}

export const CATEGORIES: Category[] = [
  "فساتين",
  "أطقم وسوت",
  "بليزر وجاكيتات",
  "كارديجان",
  "بناطيل وجينز",
];

export const SIZES = ["M", "L", "XL", "2XL"];

export const PRODUCTS: Product[] = [
  {
    slug: "maxi-dress-pink",
    name: "فستان ماكسي وردي",
    category: "فساتين",
    collection: "Winter 2027",
    colors: ["وردي", "شوكولاتة"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "فستان ماكسي طويل بأكمام طويلة، خامة مريحة وقصّة محتشمة أنيقة. ظهر في كولكشن Dz الجديد بلون وردي، مع نفس الموديل بلون الشوكولاتة على المانيكان.",
    badge: "جديد",
    isNew: true,
    gradient: "linear-gradient(160deg,#f6c9d4 0%,#eeb7c6 45%,#d9a0ae 100%)",
    monogram: "فستان",
    image: "pink-maxi-dress",
    postUrl: "https://www.instagram.com/reel/DVmXYeqjWV1/",
  },
  {
    slug: "maxi-dress-chocolate",
    name: "فستان ماكسي شوكولاتة",
    category: "فساتين",
    collection: "Winter 2027",
    colors: ["شوكولاتة", "وردي"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "نفس موديل الفستان الماكسي بلون الشوكولاتة الدافي — مناسب للشتا وللخروجات اليومية، ومتاح بمقاسات M حتى 2XL.",
    isNew: true,
    gradient: "linear-gradient(160deg,#8a5a3b 0%,#6b4226 55%,#4a2c17 100%)",
    monogram: "فستان",
    // Same frame as the pink dress: Donia wears pink, holds chocolate on a hanger.
    image: "pink-maxi-dress",
    postUrl: "https://www.instagram.com/reel/DVmXYeqjWV1/",
  },
  {
    slug: "set-black-white-trim",
    name: "طقم أسود بلمسة بيضاء",
    category: "أطقم وسوت",
    collection: "Dz Store",
    colors: ["أسود", "أبيض"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "طقم توب وبنطلون أسود مع لمسة بيضاء على الأطراف — من الأطقم اللي اتعرضت على الشماعة في فيديو «New set Dz store»، ومتاح بألوان تانية من نفس الموديل.",
    gradient: "linear-gradient(160deg,#3a3a3a 0%,#141414 60%,#000000 100%)",
    monogram: "طقم",
  },
  {
    slug: "set-beige-black-trim",
    name: "طقم بيج بلمسة سوداء",
    category: "أطقم وسوت",
    collection: "Dz Store",
    colors: ["بيج", "أسود"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "طقم بيج هادي مع لمسة سوداء — قطعتين متناسقتين، عملي وأنيق في نفس الوقت، ومن أكثر الأطقم اللي اتسأل عليها في التعليقات.",
    gradient: "linear-gradient(160deg,#e6d5b8 0%,#cbb28a 55%,#a98f66 100%)",
    monogram: "طقم",
    image: "sets-reel",
    postUrl: "https://www.instagram.com/reel/DDHegCcipmN/",
  },
  {
    slug: "set-grey-black-trim",
    name: "طقم رمادي بلمسة سوداء",
    category: "أطقم وسوت",
    collection: "Dz Store",
    colors: ["رمادي فاتح", "أسود"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "طقم رمادي فاتح بلمسة سوداء — لون محايد يليق على كل حاجة، بقصّة مريحة ومقاسات M حتى 2XL.",
    gradient: "linear-gradient(160deg,#d8d8d8 0%,#b0b0b0 55%,#8a8a8a 100%)",
    monogram: "طقم",
  },
  {
    slug: "set-brown-white-trim",
    name: "طقم بني بلمسة بيضاء",
    category: "أطقم وسوت",
    collection: "Dz Store",
    colors: ["بني", "أبيض"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "طقم بني دافي مع لمسة بيضاء — من ألوان الشتا المميزة في Dz، ومتاح بنفس القصّة بأربع ألوان.",
    gradient: "linear-gradient(160deg,#a9805a 0%,#7d5a38 55%,#5a3d22 100%)",
    monogram: "طقم",
    image: "sets-dec2025",
    postUrl: "https://www.instagram.com/reel/DSz7nEwCKk-/",
  },
  {
    slug: "jacket-red-zip",
    name: "جاكيت أحمر بسحّاب",
    category: "بليزر وجاكيتات",
    collection: "Winter 2027",
    colors: ["أحمر", "أسود"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "جاكيت أحمر بسحّاب من كولكشن Winter 2027 — قطعة جريئة تفتح أي إطلالة، اتعرضت مع جينز واسع فاتح وهيلز أسود.",
    badge: "Winter 2027",
    isNew: true,
    gradient: "linear-gradient(160deg,#d42b2b 0%,#a31212 55%,#6d0a0a 100%)",
    monogram: "جاكيت",
    image: "carousel-oct06",
    postUrl: "https://www.instagram.com/p/DeKKj1KCISi/",
  },
  {
    slug: "bomber-brown-suede",
    name: "بومبر سويدي بني",
    category: "بليزر وجاكيتات",
    collection: "Winter 2027",
    colors: ["بني", "بيج"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "بومبر جلد سويدي بني فوق توب مخطط — من أبرز قطع Winter 2027، خامة شتوية دافية وشكل شيك.",
    badge: "Winter 2027",
    isNew: true,
    gradient: "linear-gradient(160deg,#b08a5e 0%,#8a6844 55%,#5f4527 100%)",
    monogram: "جاكيت",
  },
  {
    slug: "jacket-black-leather",
    name: "جاكيت جلد أسود بخطوط بيضاء",
    category: "بليزر وجاكيتات",
    collection: "Winter 2027",
    colors: ["أسود", "أبيض"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "جاكيت جلد أسود بخطوط بيضاء — قطعة أساسية في دولاب الشتا، اتعرضت في جولة كولكشن Winter 2027 داخل المحل.",
    gradient: "linear-gradient(160deg,#2e2e2e 0%,#111111 60%,#000000 100%)",
    monogram: "جاكيت",
    image: "carousel-oct17",
    postUrl: "https://www.instagram.com/p/DemcBSFiGD1/",
  },
  {
    slug: "blazer-cream-peplum",
    name: "بليزر بيبلوم كريمي",
    category: "بليزر وجاكيتات",
    collection: "Dz Store",
    colors: ["كريمي", "أسود"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "بليزر بيبلوم كريمي بقصّة أنثوية راقية — من القطع اللي دنيا لبستها بنفسها في صور عيد ميلادها، مع جينز واسع فاتح وهيلز أسود.",
    gradient: "linear-gradient(160deg,#f4ead8 0%,#e3d3b3 55%,#c9b18a 100%)",
    monogram: "بليزر",
  },
  {
    slug: "cardigan-pink-ribbed",
    name: "كارديجان وردي مضلّع",
    category: "كارديجان",
    collection: "Dz Store",
    colors: ["وردي", "رمادي"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "كارديجان وردي مضلّع فوق تيشرت أبيض — من كولكشن Dz، مع جينز واسع وحذاء أبيض. متاح بنفس الموديل بلون رمادي.",
    gradient: "linear-gradient(160deg,#f2a7bb 0%,#e07f9d 55%,#b85c78 100%)",
    monogram: "كارديجان",
    image: "pink-cardigan-collection",
    postUrl: "https://www.instagram.com/p/DFprtVYtu49/",
  },
  {
    slug: "jeans-wide-leg-light",
    name: "جينز واسع فاتح",
    category: "بناطيل وجينز",
    collection: "Dz Store",
    colors: ["أزرق فاتح", "أزرق غامق"],
    sizes: ["M", "L", "XL", "2XL"],
    description:
      "بنطلون جينز واسع بغسلة فاتحة — القطعة اللي بتتكرر في أغلب إطلالات دنيا، يليق مع البليزر والجاكيتات والكارديجان.",
    gradient: "linear-gradient(160deg,#a8c4de 0%,#7ba0c4 55%,#4f7396 100%)",
    monogram: "جينز",
    // Same frame as the pink cardigan: the light-wash wide-leg jeans are
    // worn with it, full-body, clearly visible.
    image: "pink-cardigan-collection",
    postUrl: "https://www.instagram.com/p/DFprtVYtu49/",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, count = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
