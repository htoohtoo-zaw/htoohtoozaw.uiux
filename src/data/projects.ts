export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  srcSet?: string;
  width?: "full" | "container";
};
export type Block =
  | { type: "text"; heading?: string; body: string }
  | ({ type: "image" } & Photo)
  | { type: "image-grid"; columns: 2 | 3; images: Photo[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "quote"; text: string; author?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "video"; src: string; poster?: string };

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  tags: string[];
  featured: boolean;
  cover: Photo;
  meta: {
    role: string;
    timeline: string;
    team?: string;
    tools: string[];
    platform?: string;
  };
  links?: { label: string; url: string }[];
  blocks: Block[];
}

const placeholder = (alt: string): Photo => ({
  src: "/projects/project-01/placeholder-2000.webp",
  srcSet: [600, 1200, 2000]
    .map((w) => `/projects/project-01/placeholder-${w}.webp ${w}w`)
    .join(", "),
  alt,
});

// Add one entry per project. Blocks render in order and can be omitted.
function template(number: string): Project {
  return {
    slug: `project-${number}`,
    title: `[Project ${number} title]`,
    featured: true,
    summary: `[Project ${number} — What I designed, who it helps and why it matters.]`,
    year: "[Year]",
    tags: ["[Category]", "[Role]"],
    cover: placeholder(`[Project ${number} cover]`),
    meta: {
      role: "[My role]",
      timeline: "[Duration]",
      team: "[Team]",
      tools: ["[Tools]"],
      platform: "[Platform]",
    },
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: "[Introduce the product and its audience.]\n\n[Explain the project goals and constraints.]",
      },
      {
        type: "text",
        heading: "The challenge",
        body: "[Where did users struggle and what evidence revealed the problem?]",
      },
      { type: "text", heading: "My responsibilities", body: "" },
      {
        type: "list",
        items: ["[What I owned]", "[How I worked with the team]"],
      },
      {
        type: "text",
        heading: "Process",
        body: "[Describe the research method and the insight that changed the design.]",
      },
      {
        type: "image",
        ...placeholder("[Research findings]"),
        caption: "[Key insight]",
      },
      {
        type: "text",
        body: "[Explain how testing shaped the next iteration.]",
      },
      {
        type: "image-grid",
        columns: 2,
        images: [
          placeholder("[Initial wireframe]"),
          placeholder("[Revised wireframe]"),
        ],
      },
      {
        type: "text",
        heading: "Final design",
        body: "[Explain how the final flow solves the original problem.]",
      },
      { type: "image", ...placeholder("[Final screens]"), width: "full" },
      {
        type: "text",
        heading: "Results & impact",
        body: "[How were the outcomes measured?]",
      },
      {
        type: "stats",
        items: [
          { value: "[Value]", label: "[Outcome]" },
          { value: "[Value]", label: "[Outcome]" },
        ],
      },
      {
        type: "text",
        heading: "Reflection",
        body: "[What would I do differently next time?]",
      },
    ],
  };
}
export const projects: Project[] = [
  template("01"),
  template("02"),
  template("03"),
];
