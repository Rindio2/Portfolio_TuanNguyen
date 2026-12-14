import thumb from "../../../assets/thumbnails/nep-nha-homestay.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Nếp Nhà Homestay",
  theme: "light",
  tags: ["next", "react", "typescript", "express", "mongodb"],
  description:
    "Curated boutique homestay booking web application celebrating storied retreats across Sa Pa, Đà Lạt, and Hội An — 'Trốn khỏi phố. Chạm vào bình yên.'<br/><br/>Combines an immersive scroll-driven Next.js & React frontend with Vietnamese editorial typography and a Node.js, Express.js, and MongoDB booking API.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "Nếp Nhà Homestay booking interface",
        caption: "Nếp Nhà — Homestay tuyển chọn tại Việt Nam",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights & Features",
        items: [
          "Scroll-driven horizontal parallax showcase with live progress tracking across curated retreats (Nhà Mây in Sa Pa, Nhà Rừng in Đà Lạt, Nhà Gió in Hội An).",
          "Destination search panel (location, check-in/check-out dates, guest count) and interactive stay booking modal.",
          "Fullstack Express.js & MongoDB (Mongoose) REST API with date-range validation, booking persistence, and health endpoints.",
          "Vietnamese-friendly editorial typography (Be Vietnam Pro & Lora), responsive layout, and OpenGraph SEO metadata built on Next.js and TypeScript.",
        ],
      },
    },
  ],
} satisfies ProjectContent;
