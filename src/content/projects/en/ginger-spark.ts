import thumb from "../../../assets/thumbnails/ginger-spark.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "GINGER SPARK by Rindi Healthy",
  theme: "light",
  tags: ["next", "react", "typescript", "tailwind"],
  live: "https://healthy.rindishop.com.vn/",
  description:
    "E-commerce & wellness platform for cold-pressed ginger shots by GINGER SPARK — Rindi Healthy.<br/><br/>Offers full formula customization by spiciness level and ingredients, personalized name on bottle labels, 21-day health roadmap benefits, and flexible scheduled delivery across Vietnam.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "GINGER SPARK product interface",
        caption: "GINGER SPARK by Rindi Healthy online platform",
      },
    },
    {
      type: "list",
      props: {
        title: "Key Capabilities",
        items: [
          "Custom drink recipe builder: adjusts ginger spiciness, citrus notes, and natural botanicals.",
          "Personalized packaging: users can customize names and personal messages printed directly on the bottle labels.",
          "Interactive 3D bottle and ingredient coverflow carousel with full nutritional and health benefit breakdowns.",
          "Fast-loading Next.js architecture with SSR, optimized SEO meta, and smooth mobile ordering flow.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
