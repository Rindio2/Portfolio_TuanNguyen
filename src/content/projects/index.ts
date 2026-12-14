import type { Locale } from "../../i18n/types";

export const projectIds = [
  "united-kinder",
  "web-intro-product",
  "ginger-spark",
  "luyen-thi-bedu",
  "rindi-shop",
  "rindi-shop-vn",
  "nep-nha-homestay",
  "cafe-shopify",
  "fashion-shopify",
  "snacks-shopify",
] as const;

function simplifyModules(glob: Record<string, any>) {
  const result: Record<string, any> = {};
  for (const [path, mod] of Object.entries(glob)) {
    const match = path.match(/\/([a-z0-9_-]+)\.ts$/i);
    if (match) result[match[1] as string] = mod;
  }
  return result;
}

export const projectModules = {
  de: simplifyModules(import.meta.glob("./de/*.ts", { eager: true })),
  en: simplifyModules(import.meta.glob("./en/*.ts", { eager: true })),
} as const satisfies Record<Locale, Record<string, any>>;
