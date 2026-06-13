export const social = [
  { url: "mailto:tuanspacework@gmail.com", name: "mail" },
  { url: "https://github.com/Rindio2", name: "github" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
