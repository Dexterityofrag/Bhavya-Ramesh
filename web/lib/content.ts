// Local content — source of truth mirrors assets/design-tokens.json.
// Used directly, and as the fallback when the Shopify Storefront API is not configured.

export type Money = { amount: string; currencyCode: string };

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: Money;
  images: { silver: string; gold?: string };
};

export type Collection = {
  handle: string;
  title: string;
  tagline: string;
  image: string;
};

export type Testimonial = { name: string; quote: string; image: string };

export const featuredProduct: Product = {
  id: "local/chameli-sunglasses",
  handle: "chameli-sunglasses",
  title: "Chameli Sunglasses",
  description:
    "The Chameli Sunglasses are known to have a glaring effect on people's judgment.",
  price: { amount: "15420.00", currencyCode: "INR" },
  images: {
    silver: "/assets/img/chameli-silver-cutout.png",
    gold: "/assets/img/chameli-gold-cutout.png",
  },
};

export const collections: Collection[] = [
  {
    handle: "jalebi",
    title: "Jalebi",
    tagline: "Inspired by iconic curves. Designed to turn indulgence into expression.",
    image: "/assets/img/collection-jalebi.png",
  },
  {
    handle: "sunglasses",
    title: "Sunglasses",
    tagline: "Sharp frames. Sharper presence. See differently. Be seen instantly.",
    image: "/assets/img/collection-sunglasses.png",
  },
  {
    handle: "ancient-aliens",
    title: "Ancient Aliens",
    tagline: "Otherworldly forms. Earth-bound impact. Made for beings who don't belong.",
    image: "/assets/img/collection-ancient-aliens.jpg",
  },
  {
    handle: "naraka",
    title: "Naraka",
    tagline:
      "A moment of crisis turned into a lifetime. In Yamaloka I now reside, in Naraka I have arrived.",
    image: "/assets/img/collection-naraka.png",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Aanya S",
    quote:
      "Didn't think I was a jewellery person until this. Now it's the first thing I reach for before stepping out…",
    image: "/assets/img/community-1-aanya.png",
  },
  {
    name: "Ritvik Kumar",
    quote:
      "Wore this once and suddenly every outfit started making more sense. It just hits different…",
    image: "/assets/img/community-2-ritvik.png",
  },
  {
    name: "Meher Dhall",
    quote:
      "Love how it feels rooted but still so unexpected. It's not traditional, but it still feels like home…",
    image: "/assets/img/community-3-meher.png",
  },
  {
    name: "Ishaan R",
    quote:
      "People keep asking where it's from — and honestly, I like gatekeeping it a little…",
    image: "/assets/img/community-4-ishaan.png",
  },
];

export const navPrimary = [
  "Jewellery",
  "The Archive",
  "Gifts",
  "The BR Community",
  "Our Atelier",
  "BR Journal",
];

export const jewelleryMega = [
  "Necklaces",
  "Ancient Aliens",
  "Jalebi",
  "Earrings",
  "Chameli Bars",
  "HARMONY",
  "POISON",
  "Bhavya x Rosh — Nail Rings",
];

export function formatPrice(money: Money): string {
  const n = Number(money.amount);
  if (money.currencyCode === "INR") {
    return `Rs. ${n.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
  }
  return `${money.currencyCode} ${n.toFixed(2)}`;
}
