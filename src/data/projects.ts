export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  portrait?: boolean;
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
  previewSides?: [Photo, Photo];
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
function screen(file: string, caption: string, alt: string): Photo {
  return {
    src: `/projects/quickmart/${file}.webp`,
    portrait: true,
    caption,
    alt,
  };
}

const discounts = screen(
  "discount-items",
  "Discount items",
  "Two-column product grid with original prices, discounts and stock counts",
);
const cart = screen(
  "my-cart",
  "Shopping cart",
  "Cart with quantity controls, points and the checkout total in MMK",
);

const quickMart: Project = {
  slug: "quickmart",
  title: "QuickMart",
  featured: true,
  summary:
    "A convenience store app for browsing deals, managing a cart and tracking loyalty points.",
  tags: ["Mobile app", "E-commerce"],
  year: "[Year]",
  meta: {
    role: "UI/UX Designer",
    timeline: "[Timeline]",
    tools: ["[Tools]"],
    platform: "Mobile",
  },
  previewSides: [discounts, cart],
  cover: screen(
    "home",
    "Home",
    "QuickMart home with product search, category shortcuts and discounted items",
  ),
  blocks: [
    {
      type: "text",
      heading: "From promotions to cart",
      body: "The store feed pairs Burmese announcements with product offers. Shoppers can compare sale prices and remaining stock, then adjust quantities and apply points in the cart.",
    },
    {
      type: "image-grid",
      columns: 3,
      images: [
        screen(
          "newfeed",
          "Store feed",
          "QuickMart promotion with Burmese text, product photos and comments",
        ),
        discounts,
        cart,
      ],
    },
    {
      type: "text",
      heading: "Membership and rewards",
      body: "The membership card shows progress toward the next tier. The points history separates earned, redeemed and expired points.",
    },
    {
      type: "image-grid",
      columns: 3,
      images: [
        screen(
          "point",
          "Membership",
          "Silver membership card with purchase totals, points and tier progress",
        ),
        screen(
          "point-history",
          "Point history",
          "Filtered list of purchases and welcome points with dates",
        ),
        screen(
          "account",
          "Account",
          "Account settings with order history, wish list and language preferences",
        ),
      ],
    },
    {
      type: "text",
      heading: "Sign-in and verification",
      body: "The sign-in form offers a registration link for new customers. Email verification uses six separate fields and a resend timer.",
    },
    {
      type: "image-grid",
      columns: 2,
      images: [
        screen("sign-in", "Sign in", "QuickMart email and password form"),
        screen(
          "verification",
          "Email verification",
          "Six fields for entering the code sent by email",
        ),
      ],
    },
    {
      type: "text",
      heading: "Password recovery",
      body: "The sign-in screen links to password recovery. Shoppers enter an email address and then a six-digit code, with a countdown showing when they can request another.",
    },
    {
      type: "image-grid",
      columns: 2,
      images: [
        screen(
          "forgot-password",
          "Forgot password",
          "Email field for requesting a password recovery code",
        ),
        screen(
          "password-reset-verification",
          "Password reset verification",
          "Six verification code fields with a resend timer",
        ),
      ],
    },
  ],
};
export const projects: Project[] = [quickMart, template("02"), template("03")];
