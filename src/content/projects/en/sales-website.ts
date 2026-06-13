import sales0 from "../../../assets/images/projects/streakon/streakon-0.webp";
import sales1 from "../../../assets/images/projects/streakon/streakon-1.webp";
import sales2 from "../../../assets/images/projects/streakon/streakon-2.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Sales Website",
  theme: "dark",
  tags: ["typescript", "node", "express", "mysql", "jwt"],
  source: "https://github.com/Rindio2/Rindio2-Project_web_fashion.git",
  description:
    "A fashion sales website built as a TypeScript web project with instructor support. The backend stack uses Express, Nodemon, MySQL2, JWT, and body-parser to handle routes, data processing, authentication, and request payloads.<br/><br/>The project helped practice full web development workflows, source control with Git/GitHub, and backend integration for a real sales application.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: sales0,
        alt: "Sales website interface",
        caption: "Sales website interface",
      },
    },
    {
      type: "list",
      props: {
        title: "Responsibilities",
        items: [
          "Built responsive web screens for product browsing and sales flows.",
          "Integrated backend services through Express routes and request body parsing.",
          "Used MySQL2 for data access and JWT for authentication flows.",
          "Managed source code and changes with Git/GitHub.",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sales1,
        alt: "Responsive sales flow",
        caption: "Responsive sales flow",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sales2,
        alt: "Application state and data flow",
        caption: "Application state and data flow",
      },
    },
  ],
} as const satisfies ProjectContent;
