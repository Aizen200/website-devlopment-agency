export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  tags: string[];
  description: string;
  image: string;
  client: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  overview: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  tags: string[];
  description: string;
  price: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  headline: string;
  quote: string;
  author: string;
  role: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
}

export const AGENCY_INFO = {
  name: "AXIS STUDIO",
  roleLeft: "WEB ENGINEERING",
  roleRight: "DIGITAL STUDIO",
  year: "2026",
  email: "HELLO@AXISSTUDIO.DEV",
  phone: "+1 (415) 890-4210",
  location: "SAN FRANCISCO / REMOTE",
};

export const NAV_LINKS = [
  { label: "PROJECTS", href: "/projects" },
  { label: "ABOUT", href: "/about" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
];

export const SOCIAL_LINKS = [
  { label: "GITHUB", href: "https://github.com/" },
  { label: "TWITTER", href: "https://x.com/" },
  { label: "LINKEDIN", href: "https://linkedin.com/" },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nova-commerce",
    title: "NOVA COMMERCE",
    year: "2025",
    tags: ["NEXT.JS ARCHITECTURE", "HEADLESS SHOPIFY", "MOTION SYSTEMS"],
    description:
      "Sub-second headless storefront engineered for high-volume global drops.",
    image: "/images/project-1.jpg",
    client: "Nova Apparel Global",
    metrics: [
      { label: "LIGHTHOUSE PERFORMANCE", value: "99 / 100" },
      { label: "CHECKOUT CONVERSION", value: "+42%" },
      { label: "GLOBAL TTFB", value: "68ms" },
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Shopify Storefront API"],
    overview:
      "Rebuilt Nova Commerce from a sluggish monolithic theme into an edge-cached Next.js storefront with optimistic cart state, fluid page transitions, and zero cumulative layout shift under peak drop traffic.",
  },
  {
    slug: "kinetic-cloud",
    title: "KINETIC CLOUD",
    year: "2025",
    tags: ["SAAS MARKETING", "TAILWIND & TS", "INTERACTIVE DEMOS"],
    description:
      "Developer-first cloud platform with interactive architecture sandboxes.",
    image: "/images/project-2.jpg",
    client: "Kinetic Infrastructure Inc.",
    metrics: [
      { label: "DEMO REQUESTS", value: "+118%" },
      { label: "PAGE LOAD (LCP)", value: "0.7s" },
      { label: "ACCESSIBILITY", value: "WCAG AA" },
    ],
    stack: ["Next.js", "React 19", "MDX Docs", "Lenis", "Framer Motion"],
    overview:
      "Designed and engineered a unified marketing site and interactive documentation hub for Kinetic Cloud, translating dense distributed-systems concepts into tactile visual walkthroughs.",
  },
  {
    slug: "verdant-ai",
    title: "VERDANT AI",
    year: "2026",
    tags: ["FULL-STACK WEB", "DESIGN SYSTEM", "EDGE STREAMING"],
    description:
      "Editorial AI product launch site with live streaming prompt benchmarks.",
    image: "/images/project-3.jpg",
    client: "Verdant Research Labs",
    metrics: [
      { label: "WAITLIST SIGNUPS", value: "48,000+" },
      { label: "STREAM LATENCY", value: "120ms" },
      { label: "BUNDLE REDUCTION", value: "-54%" },
    ],
    stack: ["Next.js App Router", "Edge Functions", "Tailwind v4", "TypeScript"],
    overview:
      "Built Verdant AI's flagship launch web experience featuring real-time streaming output previews, a custom token-driven component library, and seamless editorial storytelling.",
  },
  {
    slug: "monolith-pay",
    title: "MONOLITH PAY",
    year: "2026",
    tags: ["ENTERPRISE WEB", "ACCESSIBILITY", "CUSTOM CMS"],
    description:
      "High-contrast fintech web platform built for clarity, trust, and speed.",
    image: "/images/project-4.jpg",
    client: "Monolith Financial Technologies",
    metrics: [
      { label: "ENTERPRISE LEADS", value: "3.1x" },
      { label: "CORE WEB VITALS", value: "100% PASS" },
      { label: "LOCALES SUPPORTED", value: "14" },
    ],
    stack: ["Next.js", "Sanity CMS", "TypeScript", "GSAP / Motion", "i18n Routing"],
    overview:
      "Replaced fragmented regional sites with one hardened, multi-locale Next.js platform backed by a modular CMS schema—empowering marketing teams to ship compliant pages in minutes.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "MARKETING WEBSITES",
    tags: [
      "NEXT.JS & REACT",
      "TAILWIND SYSTEMS",
      "SCROLL ANIMATION",
      "HEADLESS CMS",
      "TECHNICAL SEO",
      "CORE WEB VITALS",
    ],
    description:
      "Engineered to give ambitious brands a fast, unmistakable web presence that converts visitors without bloat.",
    price: "$4,500",
    image: "/images/service-1.jpg",
  },
  {
    number: "02",
    title: "WEB APPLICATIONS",
    tags: [
      "FULL-STACK NEXT.JS",
      "SAAS DASHBOARDS",
      "AUTH & BILLING",
      "API ARCHITECTURE",
      "DATABASE DESIGN",
      "REAL-TIME UI",
    ],
    description:
      "Production-grade TypeScript applications built for reliability, clean state management, and sub-second responsiveness.",
    price: "$8,000",
    image: "/images/service-2.jpg",
  },
  {
    number: "03",
    title: "ECOMMERCE BUILDS",
    tags: [
      "HEADLESS SHOPIFY",
      "CUSTOM CHECKOUT",
      "INTERACTIVE PDP",
      "EDGE CACHING",
      "CONVERSION UX",
    ],
    description:
      "Headless storefronts tuned for instant product transitions, high-traffic drops, and measurable checkout lift.",
    price: "$6,500",
    image: "/images/service-3.jpg",
  },
  {
    number: "04",
    title: "DESIGN SYSTEMS",
    tags: [
      "COMPONENT LIBRARIES",
      "FIGMA TO CODE",
      "MOTION TOKENS",
      "ACCESSIBILITY AA",
      "DOCUMENTATION",
    ],
    description:
      "Scalable token architecture and reusable UI primitives so your engineering team ships consistently.",
    price: "$3,500",
    image: "/images/service-4.jpg",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "ARCHITECTURE",
    description:
      "We map your technical stack, CMS schema, performance budgets, and routing before writing a single line of UI.",
  },
  {
    number: "02",
    title: "PROTOTYPING",
    description:
      "We validate typography, responsive grids, and scroll physics directly in the browser so motion feels intentional.",
  },
  {
    number: "03",
    title: "ENGINEERING",
    description:
      "We build modular Next.js and TypeScript components with clean semantic HTML, strict accessibility, and zero bloat.",
  },
  {
    number: "04",
    title: "DEPLOYMENT",
    description:
      "We ship to the edge with automated CI checks, Core Web Vitals tuning, analytics instrumentation, and team handoff.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    headline: "THE CODE NEVER FEELS OVERENGINEERED",
    quote:
      "Axis Studio brings a rare mix of engineering rigor, visual taste, and calm execution. Every transition feels deliberate, Lighthouse scores hit 99 out of the box, and collaboration was effortless.",
    author: "NOAH MARCH",
    role: "CO FOUNDER & CEO AT NU HOPE",
    image: "/images/testimonial-portrait.jpg",
  },
  {
    headline: "SHIPPED IN FOUR WEEKS WITHOUT COMPROMISE",
    quote:
      "Our headless rebuild cut load times in half and lifted demo signups immediately. They think like product engineers and creative directors at the exact same time.",
    author: "ELENA ROSTOVA",
    role: "VP OF PRODUCT AT KINETIC CLOUD",
    image: "/images/testimonial-portrait.jpg",
  },
  {
    headline: "A DESIGN SYSTEM OUR TEAM LOVES USING",
    quote:
      "Instead of a fragile agency handoff, they delivered a documented Tailwind and TypeScript component library that our internal developers extended on day one.",
    author: "MARCUS VANCE",
    role: "HEAD OF ENGINEERING AT MONOLITH",
    image: "/images/testimonial-portrait.jpg",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "engineering-60fps-scroll-systems-nextjs",
    date: "NOV 2026",
    category: "MOTION ENGINEERING",
    title: "ENGINEERING 60FPS SCROLL SYSTEMS IN NEXT.JS WITHOUT LAYOUT THRASH",
    excerpt:
      "How combining Lenis smooth scrolling with GPU-composited Framer Motion transforms delivers editorial weight without sacrificing Core Web Vitals.",
    readTime: "6 MIN READ",
  },
  {
    slug: "brutalist-typography-tokens-tailwind-v4",
    date: "OCT 2026",
    category: "DESIGN SYSTEMS",
    title: "SCALING BRUTALIST DISPLAY TYPOGRAPHY WITH CSS TOKENS & TAILWIND V4",
    excerpt:
      "Why condensed grotesques paired with negative tracking and crisp 0px radii create unmistakable hierarchy across desktop and mobile viewports.",
    readTime: "5 MIN READ",
  },
  {
    slug: "headless-ecommerce-sub-second-lcp",
    date: "SEP 2026",
    category: "PERFORMANCE",
    title: "SUB-SECOND HEADLESS STOREFRONTS: CACHING PATTERNS THAT CONVERT",
    excerpt:
      "Architectural lessons from migrating high-traffic apparel drops onto Next.js App Router with streaming server boundaries.",
    readTime: "7 MIN READ",
  },
];
