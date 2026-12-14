import thumb from "../../../assets/thumbnails/united-kinder.png";
import type { ProjectContent } from "../../types";

export default {
  title: "United Kinder",
  theme: "light",
  tags: ["flutter", "next", "nestjs", "postgresql", "typescript"],
  live: "https://app.rinditech.vn/",
  links: [
    { label: "User App", url: "https://app.rinditech.vn/", variant: "accent" },
    { label: "Staff Portal", url: "https://staff.rinditech.vn/", variant: "border" },
  ],
  description:
    "All-in-One Preschool Management & Parent Connect ecosystem connecting Schools, Teachers, Parents, and Students.<br/><br/>Combines a Flutter cross-platform application (app.rinditech.vn for Web, Android, and iOS) for parents and teachers with a Next.js Staff & Education CMS Portal (staff.rinditech.vn), powered by NestJS, PostgreSQL, and Prisma.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumb,
        alt: "United Kinder platform overview",
        caption: "United Kinder — Preschool Management & Parent Connect",
      },
    },
    {
      type: "list",
      props: {
        title: "Key Capabilities",
        items: [
          "Multi-school and multi-campus RBAC architecture supporting 17 specialized operational roles.",
          "Face ID and QR code safe drop-off/pickup verification and 1-tap classroom attendance.",
          "Real-time daily care journals, nutrition menus, health/medication tracking, and class-scoped secure camera access.",
          "Comprehensive Next.js Staff CMS Portal for tuition & finance, kitchen/inventory, HR, admissions, and quality control (QC).",
          "Cross-platform Flutter client paired with NestJS REST API, PostgreSQL, Redis, and private S3/MinIO media storage.",
        ],
      },
    },
  ],
} satisfies ProjectContent;
