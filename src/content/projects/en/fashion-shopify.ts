import thumb from "../../../assets/thumbnails/fashion-shopify.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "VELOURA STUDIO (Shopify)",
  theme: "light",
  tags: ["shopify", "tailwind", "javascript", "html"],
  live: "https://rinditech.vn/demos/fashion-shopify.html",
  description:
    "Minimalist Fashion Boutique Shopify storefront showcase for VELOURA STUDIO featuring an Autumn/Winter editorial lookbook, tailored essentials, and modern apparel discovery.<br/><br/>Crafted with clean monochrome luxury aesthetics and smooth interactive shopping workflows.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "VELOURA STUDIO Fashion Boutique Shopify storefront",
        caption: "VELOURA STUDIO — Fashion Boutique (Shopify)",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights & Features",
        items: [
          "Editorial lookbook and category filtering for outerwear, shirts & knits, and bottoms.",
          "Interactive color swatch picker, size selector, size guide modal, and wishlist tracking.",
          "Slide-over shopping bag drawer with quantity controls and promo code NEWSEASON20.",
          "Clean monochrome luxury styling with smooth scroll-reveal transitions.",
        ],
      },
    },
  ],
} satisfies ProjectContent;
