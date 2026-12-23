export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  portrait?: boolean;
  srcSet?: string;
  width?: "full" | "container";
};
export type Block =
  | {
      type: "style-guide";
      heading: string;
      typeLabel: string;
      colorLabel: string;
      fonts: { name: string; lang: string; sample: string }[];
      palette: { name: string; colors: string[] }[];
    }
  | { type: "text"; heading?: string; body: string }
  | ({ type: "image" } & Photo)
  | { type: "image-grid"; columns: 2 | 3; images: Photo[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "quote"; text: string; author?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "video"; src: string; poster?: string }
  | {
      type: "play-store";
      url: string;
      eyebrow?: string;
      title?: string;
      description?: string;
      cta?: string;
    };

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  tags: string[];
  featured: boolean;
  cover: Photo;
  preview?: [Photo, Photo, Photo];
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

const quickMartHome = screen(
  "home",
  "Home",
  "QuickMart home with product search, category shortcuts and discounted items",
);

const quickMart: Project = {
  slug: "quickmart",
  title: "QuickMart",
  featured: true,
  summary:
    "A convenience store app for browsing deals, managing a cart and tracking loyalty points.",
  tags: ["Mobile app", "E-commerce"],
  year: "",
  meta: {
    role: "UI/UX Designer",
    timeline: "",
    tools: [],
    platform: "Mobile",
  },
  preview: [discounts, quickMartHome, cart],
  cover: quickMartHome,
  blocks: [
    {
      type: "play-store",
      url: "https://play.google.com/store/apps/details?id=com.hapeye.quickmart&pcampaignid=web_share",
      eyebrow: "Available on Android",
      title: "Google Play",
      description: "QuickMart is live — view or install the app on Google Play.",
      cta: "Open app",
    },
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

function slide(file: string, alt: string): Block {
  return { type: "image", src: `/projects/susee/${file}.webp`, alt };
}

const suSee: Project = {
  slug: "susee",
  title: "SuSee",
  featured: true,
  summary:
    "A mobile library for saving posts, videos and articles from different apps and finding them again by topic.",
  year: "",
  tags: ["Mobile app", "Productivity"],
  preview: [
    {
      src: "/projects/susee/onboarding1.webp",
      portrait: true,
      alt: "SuSee onboarding with a magnifying glass over saved documents",
    },
    {
      src: "/projects/susee/home.webp",
      portrait: true,
      alt: "SuSee home with recent saves and topic collections",
    },
    {
      src: "/projects/susee/explore.webp",
      portrait: true,
      alt: "Explore with search and shortcuts to four platforms",
    },
  ],
  cover: {
    src: "/projects/susee/cover.webp",
    alt: "SuSee onboarding, saved posts and search on three phones against a yellow background",
  },
  meta: {
    role: "UI/UX Designer",
    timeline: "May 1 – May 20",
    tools: ["Figma", "Jira"],
    platform: "Mobile",
  },
  blocks: [
    slide(
      "overview",
      "Project overview in Burmese with the saved content screen, designer role, tools and schedule",
    ),
    {
      type: "text",
      heading: "Where did I save that tutorial?",
      body: "A student remembers a design tip but can’t recall whether it came from an Instagram reel, a Facebook post or a Medium article. Finding it again means checking several apps.\n\nSuSee brings those references together for students, researchers and content creators. The goal is to let people start with the subject they remember.",
    },
    slide(
      "goals",
      "Problem, goals and intended users for a cross-platform content library",
    ),
    {
      type: "text",
      heading: "Design process",
      body: "The project followed the Double Diamond model.",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Discover how people save useful material across platforms.",
        "Define the difficulty of finding a saved item when its source is forgotten.",
        "Develop ways to browse by topic and recognize items visually.",
        "Deliver mobile screens for onboarding, browsing collections and exploring sources.",
      ],
    },
    slide(
      "process",
      "Double Diamond diagram showing discovery, definition, development and delivery",
    ),
    {
      type: "text",
      heading: "Empathy mapping",
      body: "The interviews informed an empathy map and a persona, Min Thu, a 20-year-old IT student in Yangon. He collects references while studying and wants to find them again without retracing his steps.",
    },
    {
      type: "list",
      items: [
        "Says he wants to keep related articles, posts and tutorials together.",
        "Thinks about where a reference was saved and how to share a collection with his team.",
        "Takes screenshots, bookmarks posts and copies links into Notion.",
        "Feels frustrated when a useful reference gets buried among unrelated saves.",
      ],
    },
    slide(
      "persona",
      "Burmese empathy map and profile of Min Thu, an IT student in Yangon",
    ),
    {
      type: "text",
      heading: "Competitor analysis",
      body: "The comparison examined how three tools handled saving, organizing and revisiting content at the time of the research.",
    },
    {
      type: "list",
      items: [
        "Pocket supported tags and offline reading. The review identified gaps in visual organization and saving directly from Instagram or Facebook.",
        "Raindrop.io organized links into collections across devices. Native content such as reels was harder to capture.",
        "Instagram Saved made it easy to save posts inside Instagram. Its folders kept those posts separate from references on other platforms.",
      ],
    },
    slide(
      "competitors",
      "Comparison of Pocket, Raindrop.io and Instagram Saved by features and limitations",
    ),
    {
      type: "text",
      heading: "One library, two ways to browse",
      body: "The home screen pairs recent saves with topic collections. Thumbnails and source labels help people recognize a post, while collections such as UI/UX bring related material together.\n\nFor someone who remembers the source, the discovery screen offers search and shortcuts to Facebook, LinkedIn, YouTube and Medium.",
    },
    slide(
      "architecture",
      "Information architecture connecting the home screen to collections, favorites and profile",
    ),
    slide("flow", "User flow showing decisions and paths through the app"),
    {
      type: "text",
      heading: "Paper wireframes",
      body: "The first paper sketches explored six mobile layouts. Home pairs recent saves with collection cards, while Explore puts search above a grid of sources. A small dialog lets people add a link without leaving the current screen.\n\nThe other sketches map out collection editing, filtering favorites and onboarding.",
    },
    slide(
      "wireframe",
      "Two photographs of pencil sketches for SuSee’s home, search, link entry, collections, favorites and onboarding screens",
    ),
    {
      type: "text",
      heading: "Style guide",
      body: "SuSee pairs Noto Sans Myanmar with Poppins for Burmese and English text.",
    },
    slide(
      "style-guide",
      "SuSee type samples and color scales from pale yellow to #FCE600 and light gray to #7E7B7B",
    ),
    {
      type: "style-guide",
      heading: "View font samples and color codes",
      typeLabel: "Typefaces",
      colorLabel: "Color palette",
      fonts: [
        { name: "Noto Sans Myanmar", lang: "my", sample: "မင်္ဂလာပါ" },
        { name: "Poppins", lang: "en", sample: "Hello" },
      ],
      palette: [
        {
          name: "Primary",
          colors: ["#FFFFA8", "#FFFB90", "#FFF25D", "#FFEE3E", "#FCE600"],
        },
        {
          name: "Neutral",
          colors: ["#F3F3F3", "#E8E7E7", "#DCDBDB", "#C6C3C3", "#7E7B7B"],
        },
      ],
    },
    {
      type: "text",
      heading: "Visual identity and final screens",
      body: "The Burmese wordmark appears in black and yellow variations. The mobile interface uses yellow to mark the active tab and draw attention to primary actions.",
    },
    slide(
      "logos",
      "Four black and yellow variations of the Burmese SuSee wordmark",
    ),
    slide(
      "screens",
      "High-fidelity SuSee mobile screens from onboarding to collections and profile",
    ),
    slide(
      "prototype",
      "Prototype canvas showing the connections between mobile screens",
    ),
  ],
};

function hopeScreen(file: string, caption: string, alt: string): Photo {
  return {
    src: `/assets/aistudio/${file}.png`,
    portrait: true,
    caption,
    alt,
  };
}

const hopeHome = hopeScreen(
  "Home___iPhone_16_Pro_Max_8e264a6f",
  "Home",
  "HOPE Gateway home screen with promo carousel, category tabs, search bar, and new arrival cards",
);
const hopeCategory = hopeScreen(
  "Category___iPhone_16_Pro_Max_3dea11f8",
  "Categories",
  "Category grid featuring Beauty Product, Living Product, Real Estate, and Machinery's",
);
const hopeDetails = hopeScreen(
  "Product_Details___iPhone_16_Pro_Max_1a7e5f0d",
  "Product details",
  "Product details screen with image carousel, in-stock badge, MMK price, quantity selector, and Add to Cart button",
);

const hopeGateway: Project = {
  slug: "hope-gateway",
  title: "HOPE Gateway",
  featured: true,
  summary:
    "A multi-category e-commerce app for browsing Beauty, Living, Real Estate, and Machinery products, tracking promotions, redeeming points, and managing orders.",
  tags: ["Mobile app", "E-commerce"],
  year: "",
  meta: {
    role: "UI/UX Designer",
    timeline: "",
    tools: ["Figma"],
    platform: "Mobile",
  },
  preview: [hopeCategory, hopeHome, hopeDetails],
  cover: hopeHome,
  blocks: [
    {
      type: "play-store",
      url: "https://play.google.com/store/apps/details?id=com.hope.gateway&pcampaignid=web_share",
      eyebrow: "Available on Android",
      title: "Google Play",
      description:
        "HOPE Gateway is live — view or install the app on Google Play.",
      cta: "Open app",
    },
    {
      type: "text",
      heading: "Discovery and shopping",
      body: "The storefront organizes Beauty, Living, Real Estate, and Machinery products into clear category cards, filterable new arrivals, and expandable brand subcategories.",
    },
    {
      type: "image-grid",
      columns: 3,
      images: [
        hopeScreen(
          "New_Arrivals___iPhone_16_Pro_Max_112dba93",
          "New arrivals",
          "Two-column new arrivals grid with category tabs, search, wishlist hearts, and MMK prices",
        ),
        hopeCategory,
        hopeScreen(
          "Beauty_subcategories___iPhone_16_Pro_Max_2e2e7a4e",
          "Beauty subcategories",
          "Kanebo beauty subcategories with Skin Care and Cosmetics tabs and expandable dropdown menus",
        ),
      ],
    },
    {
      type: "text",
      heading: "Search and brand browsing",
      body: "Keyword search handles both matched product grids and a friendly empty state when no items match. Living Product groups furniture collections by brand.",
    },
    {
      type: "image-grid",
      columns: 3,
      images: [
        hopeScreen(
          "Search_results___iPhone_16_Pro_Max_0fbe7785",
          "Search results",
          "Search results for Sofa showing two matching products in a two-column grid",
        ),
        hopeScreen(
          "Search_empty_state___iPhone_16_Pro_Max_1fbcf191",
          "Search empty state",
          "Empty search state with an empty-box illustration and message for unmatched queries",
        ),
        hopeScreen(
          "Living_Product___iPhone_16_Pro_Max_b94e5618",
          "Living brands",
          "Two-by-two Living Product brand grid featuring Lotus, NATUZZI, ELLE DECOR, and La-Z-boy",
        ),
      ],
    },
    {
      type: "text",
      heading: "Store feed and notifications",
      body: "The newsfeed pairs Burmese promotional announcements with product photography and comments, while the notification center gathers seasonal sale alerts with read and clear actions.",
    },
    {
      type: "image-grid",
      columns: 2,
      images: [
        hopeScreen(
          "News_feed___iPhone_16_Pro_Max_2d33263f",
          "Newsfeed",
          "Store newsfeed with Burmese promotional announcements, a four-photo product grid, and comments",
        ),
        hopeScreen(
          "Notification___iPhone_16_Pro_Max_1f22b284",
          "Notifications",
          "Notification center listing seasonal promotions with mark all as read and clear all controls",
        ),
      ],
    },
    {
      type: "text",
      heading: "Product details, cart and orders",
      body: "Product pages highlight remaining stock and MMK pricing. The cart supports quantity updates and loyalty point redemption, while order history records KBZ Pay payment slips and delivery details.",
    },
    {
      type: "image-grid",
      columns: 3,
      images: [
        hopeDetails,
        hopeScreen(
          "Cart___iPhone_16_Pro_Max_b27daeef",
          "Shopping cart",
          "Cart displaying item quantity controls, earned points, use points checkbox, and grand total in MMK",
        ),
        hopeScreen(
          "Order_History___iPhone_16_Pro_Max_9766995e",
          "Order history",
          "Completed order detail view with order ID, KBZ Pay payment slip preview, delivery info, and total",
        ),
      ],
    },
    {
      type: "text",
      heading: "Wireframes",
      body: "Low-fidelity wireframes established the brand grid layout, product detail hierarchy, cart point calculations, and order summary structure before applying the final visual style.",
    },
    {
      type: "image-grid",
      columns: 2,
      images: [
        hopeScreen(
          "Living_Product___Wireframe_7b6f44d6",
          "Living brands wireframe",
          "Low-fidelity wireframe of the two-by-two Living Product brand grid",
        ),
        hopeScreen(
          "Product_Details___Wireframe_c003b729",
          "Product details wireframe",
          "Low-fidelity wireframe for the product carousel, stock badge, description, and Add to Cart bar",
        ),
        hopeScreen(
          "Cart___Wireframe_e49b4d8b",
          "Cart wireframe",
          "Low-fidelity wireframe showing cart item controls, earned points, point usage checkbox, and grand total",
        ),
        hopeScreen(
          "Order_History___Wireframe_439c3f11",
          "Order history wireframe",
          "Low-fidelity wireframe of the completed order breakdown, payment slip link, and customer details",
        ),
      ],
    },
  ],
};

export const projects: Project[] = [quickMart, suSee, hopeGateway];
