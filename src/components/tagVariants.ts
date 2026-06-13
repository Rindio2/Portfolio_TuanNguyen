export type TagVariant =
  | "three"
  | "websockets"
  | "react"
  | "typescript"
  | "tailwind"
  | "bootstrap"
  | "express"
  | "mysql"
  | "jwt"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  typescript: "TypeScript",
  tailwind: "TailwindCSS",
  bootstrap: "Bootstrap",
  express: "Express",
  mysql: "MySQL2",
  jwt: "JWT",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
} as const satisfies Record<TagVariant, string>;
