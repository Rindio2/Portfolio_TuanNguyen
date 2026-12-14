import thumb from "../../../assets/thumbnails/snacks-shopify.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "CRUNCHY HOUSE (Shopify)",
  theme: "light",
  tags: ["shopify", "tailwind", "javascript", "html"],
  live: "https://rinditech.vn/demos/snacks-shopify.html",
  description:
    "Direct-to-consumer Gourmet Snacks & Vietnamese Specialty Treats Shopify storefront showcase for CRUNCHY HOUSE, designed for fast browsing, pack-size selection, and bundle upsells.<br/><br/>Tailored for high-conversion D2C food commerce with instant cart feedback and combo promotions.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "CRUNCHY HOUSE Gourmet Snack Store Shopify storefront",
        caption: "CRUNCHY HOUSE — Gourmet Snack Store (Shopify)",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights & Features",
        items: [
          "Snack catalog filtering across jerky, rice paper snacks, and roasted nuts with weight/pack variants.",
          "One-click combo upsell ('Combo 3 Món Quốc Dân') and promo code ANVAT15 announcement banner.",
          "Interactive cart drawer with live subtotal updates and free-shipping threshold.",
          "Vibrant D2C storefront UI built with TailwindCSS and vanilla JavaScript.",
        ],
      },
    },
  ],
} satisfies ProjectContent;
