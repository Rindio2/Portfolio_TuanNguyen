import thumb from "../../../assets/thumbnails/rindi-shop-vn.webp";
import type { ProjectContent } from "../../types";

export default {
  title: "Mô hình & Quà tặng chọn lọc | Rindi Shop",
  theme: "light",
  tags: ["react", "node", "typescript", "tailwind"],
  live: "https://rindishop.com.vn/",
  description:
    "Official e-commerce website for Rindi Shop in Vietnam, specializing in assembly models, authentic figures, blind boxes, diecast vehicles, and curated gift boxes.<br/><br/>Offers an end-to-end shopping experience featuring complimentary gift wrapping, protective shock-proof packaging, order tracking, and personalized gifting advice.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "Rindi Shop Official Store",
        caption: "Rindi Shop Official E-commerce Platform",
      },
    },
    {
      type: "list",
      props: {
        title: "Platform Capabilities",
        items: [
          "Complete online store catalog with high-resolution imagery and product spec sheets.",
          "Custom gift-packaging workflow with note customization and shock-proof shipping guarantee.",
          "SEO optimization with structured JSON-LD schemas, OpenGraph tags, and sitemap automation.",
          "Integrated administration and customer order inquiry flows.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
