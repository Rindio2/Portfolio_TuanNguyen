import thumb from "../../../assets/thumbnails/luyen-thi-bedu.png";
import type { ProjectContent } from "../../types";

export default {
  title: "Luyện Thi Bedu",
  theme: "light",
  tags: ["next", "react", "typescript", "tailwind"],
  live: "https://www.luyenthibedu.com.vn/",
  description:
    "Comprehensive online educational and exam preparation platform for Vietnamese high school math and university entrance exams (TSA, HSA, and THPT).<br/><br/>Features real-time timed test rooms, a rich self-study document library, structured learning pathways, and interactive student performance analytics.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "Luyện Thi Bedu platform interface",
        caption: "Luyện Thi Bedu online testing and learning portal",
      },
    },
    {
      type: "list",
      props: {
        title: "Key Features",
        items: [
          "Online timed mock exam rooms mimicking real exam conditions for TSA, HSA, and THPT.",
          "Curated question bank with detailed explanations, progressive difficulty, and categorized math topics.",
          "Self-study document repository and course management system for students and educators.",
          "Modern responsive Next.js frontend with high performance and accessibility.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
