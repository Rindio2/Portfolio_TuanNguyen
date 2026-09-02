import thumb from "../../../assets/thumbnails/web-intro-product.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "web-intro-product",
  theme: "dark",
  tags: ["three", "react", "typescript", "tailwind"],
  live: "https://web-intro-product.vercel.app",
  source: "https://vercel.com/tuanspacework-6569s-projects/web-intro-product",
  description:
    "Interactive 3D product showcase landing page for iPhone 17 built with React, Three.js, GLTF loader, and TailwindCSS, deployed smoothly on Vercel.<br/><br/>Features real-time 3D model interaction with 360-degree rotation, titanium metallic lighting reflections, and interactive hardware specs badges.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "web-intro-product 3D interface",
        caption: "iPhone 17 3D product showcase interface",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights & Features",
        items: [
          "Real-time 3D model rendering and smooth 360-degree interactive rotation powered by Three.js.",
          "High-performance WebGL lighting, titanium surface shaders, and responsive UI overlays.",
          "Seamless deployment and continuous integration on Vercel platform.",
          "Engineered with TypeScript and modern React component architecture.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
