// Shopify Storefront API client (headless).
// Falls back to local content when env vars are absent, so the site renders
// fully without a configured store. Wire up the env vars to go live.

import {
  featuredProduct,
  collections as localCollections,
  type Product,
  type Collection,
} from "./content";

const DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const API_VERSION = process.env.SHOPIFY_API_VERSION ?? "2024-10";

export const isShopifyConfigured = Boolean(DOMAIN && TOKEN);

async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!isShopifyConfigured) {
    throw new Error("Shopify is not configured");
  }
  const res = await fetch(`https://${DOMAIN}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": TOKEN as string,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Shopify request failed: ${res.status}`);
  const json = (await res.json()) as { data: T; errors?: unknown };
  if (json.errors) throw new Error(`Shopify errors: ${JSON.stringify(json.errors)}`);
  return json.data;
}

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    priceRange { minVariantPrice { amount currencyCode } }
    images(first: 2) { edges { node { url altText } } }
  }
`;

type SfProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  images: { edges: { node: { url: string; altText: string | null } }[] };
};

function mapProduct(p: SfProduct): Product {
  const imgs = p.images.edges.map((e) => e.node.url);
  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    description: p.description,
    price: p.priceRange.minVariantPrice,
    images: { silver: imgs[0] ?? "", gold: imgs[1] },
  };
}

export async function getFeaturedProduct(): Promise<Product> {
  if (!isShopifyConfigured) return featuredProduct;
  try {
    const data = await storefront<{ products: { edges: { node: SfProduct }[] } }>(
      `${PRODUCT_FRAGMENT}
       query Featured { products(first: 1, sortKey: BEST_SELLING) { edges { node { ...ProductFields } } } }`,
    );
    const node = data.products.edges[0]?.node;
    return node ? mapProduct(node) : featuredProduct;
  } catch {
    return featuredProduct;
  }
}

export async function getCollections(): Promise<Collection[]> {
  if (!isShopifyConfigured) return localCollections;
  try {
    const data = await storefront<{
      collections: { edges: { node: { handle: string; title: string; description: string; image: { url: string } | null } }[] };
    }>(
      `query Collections { collections(first: 4) { edges { node { handle title description image { url } } } } }`,
    );
    const mapped = data.collections.edges.map((e, i) => ({
      handle: e.node.handle,
      title: e.node.title,
      tagline: e.node.description,
      image: e.node.image?.url ?? localCollections[i]?.image ?? "",
    }));
    return mapped.length ? mapped : localCollections;
  } catch {
    return localCollections;
  }
}
