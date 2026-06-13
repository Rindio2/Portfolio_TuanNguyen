import uiVideo from "../../../assets/videos/pokedex.mp4";
import ui0 from "../../../assets/images/projects/pokedex/pokedex-0.webp";
import ui1 from "../../../assets/images/projects/pokedex/pokedex-1.webp";
import ui2 from "../../../assets/images/projects/pokedex/pokedex-2.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "UI Development",
  theme: "light",
  tags: ["javascript", "html", "css", "bootstrap", "node"],
  source: "https://github.com/Rindio2/Project.git",
  videoBorder: true,
  description:
    "A JavaScript web UI project focused on building responsive interfaces and strengthening frontend development fundamentals with HTML, CSS, TailwindCSS/Bootstrap, and JavaScript.<br/><br/>The project also practiced Node.js backend concepts with Express, Nodemon, MySQL2, JWT, and body-parser, plus debugging and cross-browser optimization.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: uiVideo,
        caption: "Responsive UI development",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Developed responsive web interfaces with JavaScript, HTML, CSS, TailwindCSS, and Bootstrap.",
          "Practiced efficient component handling and frontend state management concepts.",
          "Debugged and optimized pages for smooth behavior across browsers and devices.",
          "Used Git/GitHub for source code management and collaboration.",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ui0,
        alt: "Default UI state",
        caption: "Default UI state",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ui1,
        alt: "Interactive UI behavior",
        caption: "Interactive UI behavior",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ui2,
        alt: "Responsive layout",
        caption: "Responsive layout",
      },
    },
  ],
} as const satisfies ProjectContent;
