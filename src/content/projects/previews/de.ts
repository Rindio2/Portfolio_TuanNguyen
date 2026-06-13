import thumbnailPokedex from "../../../assets/thumbnails/pokedex.webp";
import thumbnailStreakon from "../../../assets/thumbnails/streakon.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Sales Website",
    slug: "sales-website",
    thumbnail: thumbnailStreakon,
    description: "TypeScript fashion sales website",
  },
  {
    title: "UI Development",
    slug: "ui-development",
    thumbnail: thumbnailPokedex,
    description: "JavaScript responsive UI project",
  },
] as const satisfies ProjectPreview[];
