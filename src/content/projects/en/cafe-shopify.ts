import thumb from "../../../assets/thumbnails/cafe-shopify.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "AURA ROASTERY (Shopify)",
  theme: "light",
  tags: ["shopify", "tailwind", "javascript", "html"],
  live: "https://rinditech.vn/demos/cafe-shopify.html",
  description:
    "Specialty Coffee & Bakery Shopify storefront showcase for AURA ROASTERY, designed with warm editorial typography and conversion-focused D2C coffee commerce workflows.<br/><br/>Built to highlight single-origin roasted beans, in-store cafe menus, cold brew selections, and recurring coffee bean subscriptions.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "AURA ROASTERY Specialty Coffee Shopify storefront",
        caption: "AURA ROASTERY — Specialty Coffee Store (Shopify)",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights & Features",
        items: [
          "Category tabs and real-time search across roasted beans, in-store cafe drinks, and cold brew.",
          "Roast/weight variant selection with an instant add-to-cart drawer and promo code CAFE15.",
          "Monthly coffee bean subscription signup and interactive table reservation modal.",
          "Responsive editorial storefront UI built with TailwindCSS and JavaScript.",
        ],
      },
    },
  ],
} satisfies ProjectContent;
