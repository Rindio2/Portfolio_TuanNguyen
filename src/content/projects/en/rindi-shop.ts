import thumb from "../../../assets/thumbnails/rindi-shop-app.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Rindi Shop",
  theme: "light",
  tags: ["react", "typescript", "tailwind"],
  live: "https://rindi-shop-7szx.vercel.app/",
  description:
    "A modern collectible models and curated gifts web application built with React and TypeScript, hosted on Vercel.<br/><br/>Features a clean, vibrant catalog interface for figures, model kits, blind boxes, diecast cars, and thoughtful gifts with an instant shopping cart and responsive product discovery.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "Rindi Shop Vercel Web App",
        caption: "Rindi Shop collectible models & gifts storefront",
      },
    },
    {
      type: "list",
      props: {
        title: "Key Highlights",
        items: [
          "Dynamic product showcase with multi-category filters (model kits, figures, blind boxes, gift sets).",
          "Intuitive cart state management with real-time price updates and smooth micro-interactions.",
          "Fast single-page application built on Vite, React, and TailwindCSS.",
          "Fully responsive design tailored for smooth browsing on both mobile and desktop.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
