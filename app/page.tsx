"use client";

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Blocks,
  Bot,
  Code2,
  Layers3,
  MonitorSmartphone,
  Palette,
  Server,
  Sparkles,
  TestTube2,
  WandSparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

const categories = [
  {
    id: "overview",
    title: "Overview",
    eyebrow: "Learning catalog",
    icon: Layers3,
    color: "border-[#d8cfbd] bg-white",
    summary:
      "A clean index of everything to learn, grouped by category and learning area.",
    sections: [
      {
        title: "Main learning lanes",
        items: [
          "Design, UI systems, Figma, visual taste, motion, and 3D awareness",
          "AI-assisted product builders and generator MVP patterns",
          "Frontend foundations, React architecture, Next.js, and modern build tools",
          "Backend APIs, HTTP fundamentals, Node.js, validation, files, and jobs",
          "Data models, saved projects, analytics events, and product signal tracking",
          "Chatbot automation, auth, messaging, payments, workflows, and A/B testing",
          "Mobile, desktop, channel integrations, testing, and developer workflow",
        ],
      },
      {
        title: "Product artifacts to build from these skills",
        items: [
          "Resume and portfolio generator",
          "Quotation, proposal, invoice, and document generator",
          "Shopify-style website builder",
          "WordPress website and plugin scaffold builder",
          "Improved shared MVP suite with onboarding, exports, and saved projects",
          "Chatbot automation dashboard, SDK/API, workflows, and launch demo",
        ],
      },
      {
        title: "How to use the pages",
        items: [
          "Open one category at a time",
          "Learn the listed topics only deeply enough to support the current build",
          "Turn each category into one visible artifact: demo, note, checklist, schema, or test path",
          "Use the page counter below as pagination through the learning map",
        ],
      },
    ],
  },
  {
    id: "design",
    title: "Design, UI Systems + Motion",
    eyebrow: "Visual craft",
    icon: Palette,
    color: "border-[#48b883] bg-[#f3fbf7]",
    summary:
      "Build taste, layout judgment, Figma fluency, component-system thinking, and motion awareness.",
    sections: [
      {
        title: "Design foundations",
        items: [
          "Design principles",
          "Visual hierarchy",
          "Typography",
          "Spacing",
          "Color systems",
          "Layout",
          "Responsive composition",
          "SaaS landing page patterns",
          "SaaS interface patterns",
          "Bento grids",
          "CTA sections",
          "Glassmorphism and blur UI",
          "CSS masking",
        ],
      },
      {
        title: "Figma and design systems",
        items: [
          "Figma course",
          "Figma components",
          "Figma variants",
          "Figma templates",
          "Figma AI generation",
          "Figma Sites",
          "Figma Make",
          "Figma CMS",
          "Figma plugins",
          "AI-generated design systems",
          "Starter component library",
        ],
      },
      {
        title: "UI libraries and inspiration",
        items: [
          "shadcn/ui",
          "Radix UI",
          "Base UI",
          "Chakra UI",
          "HeroUI",
          "DaisyUI",
          "Lucide",
          "Aceternity UI",
          "21st.dev",
          "TweakCN",
          "ReactBits",
          "UI Goodies",
          "typescale.com",
          "saaslandingpage.com",
          "saasinterface.com",
          "Dribbble",
          "Pinterest",
          "Linear",
          "Framer",
          "Landingfolio",
        ],
      },
      {
        title: "Motion, charts, canvas, and 3D",
        items: [
          "GSAP",
          "Three.js",
          "React Three Fiber",
          "WebGL",
          "AnimeJS",
          "MotionJS",
          "CanvasJS",
          "Chart.js",
          "SVG animations",
          "D3",
          "Babylon.js",
          "Canvas UI styling",
          "Spline",
          "Dora AI",
          "Meshy",
          "Hyper3D",
          "Patterncraft",
          "Playground Design",
        ],
      },
    ],
  },
  {
    id: "builders",
    title: "AI-Assisted Builder Products",
    eyebrow: "Product MVPs",
    icon: WandSparkles,
    color: "border-[#f0b45b] bg-[#fffaf0]",
    summary:
      "Learn the product patterns needed to ship useful generator and builder demos.",
    sections: [
      {
        title: "Generator fundamentals",
        items: [
          "Input schema design",
          "Profile input flows",
          "Client and item input flows",
          "Niche and product input flows",
          "Business and plugin idea input flows",
          "Template generation",
          "Generated copy",
          "Generated layout sections",
          "Preview states",
          "Export states",
          "Copy actions",
          "Demo paths",
        ],
      },
      {
        title: "Resume and portfolio generator",
        items: [
          "Profile fields",
          "Skills fields",
          "Experience fields",
          "Project fields",
          "Resume template preview",
          "Portfolio template preview",
          "One-click generation promise",
          "Student, freelancer, job-switcher, and agency use cases",
        ],
      },
      {
        title: "Quotation and document generator",
        items: [
          "Quotation templates",
          "Invoice templates",
          "Proposal templates",
          "Reusable business documents",
          "Client data",
          "Line items",
          "Pricing",
          "Notes",
          "Template quality checklist",
        ],
      },
      {
        title: "Website and plugin builders",
        items: [
          "Shopify-style storefront sections",
          "Product copy generation",
          "Theme choices",
          "Homepage sections",
          "Product sections",
          "Collection sections",
          "Setup notes",
          "WordPress page structure",
          "WordPress plugin scaffold ideas",
          "Install steps",
          "Implementation guide generation",
        ],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend, JavaScript + React",
    eyebrow: "Product UI engineering",
    icon: Code2,
    color: "border-[#6a8df7] bg-[#f4f7ff]",
    summary:
      "Strengthen the browser, React, and tooling skills that make the MVPs feel real.",
    sections: [
      {
        title: "Frontend foundations",
        items: [
          "HTML",
          "CSS",
          "TailwindCSS",
          "Chrome DevTools",
          "JavaScript",
          "AJAX",
          "Event listeners",
          "Anonymous functions",
          "Debouncing",
          "Thenables",
          "CommonJS vs ES modules",
          "@types in Node.js",
          "Cookie parser",
          "Morgan",
          "CORS",
          "dotenv",
          "dotenv-safe",
          "adm-zip",
        ],
      },
      {
        title: "TailwindCSS deep dive",
        items: [
          "cn utility pattern",
          "clsx",
          "tailwind-merge",
          "Responsive breakpoints",
          "Custom breakpoints",
          "Positioning utilities",
          "Arbitrary values",
          "Input states",
          "Focus rings",
          "Disabled states",
          "Invalid states",
          "Transitions",
          "Group hover",
          "Masking",
          "Text gradients",
          "Dark mode",
          "Theme tokens",
        ],
      },
      {
        title: "React architecture",
        items: [
          "React providers",
          "React DevTools",
          "Virtual DOM",
          "Diffing",
          "Bulk updates",
          "Reconciliation",
          "ReactDOMServer",
          "Hydration",
          "React Query",
          "Redux",
          "Redux Toolkit",
          "RTK Query",
          "Zustand",
          "RecoilJS",
          "React Router",
          "React Scan",
          "React Doctor",
          "React Hook Form",
          "Formik",
          "Tiptap",
          "Monaco editor/react",
          "react-cmdk",
          "React video editor",
          "Web Vitals React",
        ],
      },
      {
        title: "Frameworks and build tools",
        items: [
          "Next.js",
          "Next.js for microservices",
          "Remix",
          "Astro",
          "Svelte vs Vue vs Angular",
          "T3 Stack",
          "TanStack",
          "Turborepo",
          "Webpack",
          "Vite",
          "Turbopack",
          "Webpack vs Babel",
          "ESBuild",
          "SWC",
          "Rollup",
          "Gatsby",
          "Micro frontends",
        ],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs + Data",
    eyebrow: "System foundations",
    icon: Server,
    color: "border-[#5fbfc4] bg-[#effafb]",
    summary:
      "Learn the server, API, validation, persistence, and analytics pieces that support real products.",
    sections: [
      {
        title: "Node.js and backend runtime",
        items: [
          "Node.js",
          "npm",
          "Bun",
          "pnpm",
          "Yarn",
          "Deno",
          "libuv",
          "Thread pool",
          "worker_threads",
          "Worker threads",
          "Child process",
          "spawn",
          "Cluster module",
          "Node streams",
          "Node wrapper function",
        ],
      },
      {
        title: "API frameworks and server patterns",
        items: [
          "Express.js",
          "Fastify",
          "Hono",
          "NestJS",
          "Middleware",
          "Express method lookup in middleware",
          "express-fileupload",
          "Multer",
          "Presigned URLs",
          "Public static files",
          "HTTP pipeline",
          "HTTP request headers",
          "Stateful vs stateless",
          "Rate limiting",
          "Logging",
          "Sanitization",
          "Zod",
          "Axios",
          "Commander.js",
          "node-cron",
        ],
      },
      {
        title: "HTTP and debugging",
        items: [
          "HTTP server from scratch",
          "Axios wrappers",
          "Fetch vs Axios",
          "Interceptors",
          "Timeouts",
          "Cancellation",
          "Retries",
          "Error shapes",
          "CORS policy",
          "Preflight requests",
          "Allowed origins",
          "Credentials",
          "Proxy",
          "Vite proxy config",
          "Browser to backend request flow",
        ],
      },
      {
        title: "Data and analytics models",
        items: [
          "Users",
          "Projects",
          "Templates",
          "Generations",
          "Exports",
          "Accounts",
          "Channels",
          "Conversations",
          "Messages",
          "Events",
          "Bot responses",
          "Campaigns",
          "Page views",
          "Generation attempts",
          "Exports",
          "Demo requests",
          "Waitlist signups",
          "Feedback replies",
        ],
      },
    ],
  },
  {
    id: "chatbot-auth",
    title: "Chatbot Automation, Auth + Payments",
    eyebrow: "Automation product",
    icon: Bot,
    color: "border-[#e97878] bg-[#fff4f4]",
    summary:
      "Build the larger chatbot product direction with conversations, events, auth, messaging, and business workflows.",
    sections: [
      {
        title: "Chatbot automation core",
        items: [
          "Conversation dashboard",
          "Account model",
          "Channel model",
          "Conversation list",
          "Message model",
          "Event model",
          "Bot response model",
          "Campaign model",
          "Message sent state",
          "Delivered state",
          "Seen state",
          "Unseen state",
          "Replied state",
          "Converted state",
          "Escalated state",
          "Failed state",
        ],
      },
      {
        title: "SDK, API, workflows, and experiments",
        items: [
          "SDK/API concept",
          "Event ingestion",
          "Message tracking",
          "Chatbot response tracking",
          "Social media channel connection",
          "Workflow builder",
          "Trigger rules",
          "Seen trigger",
          "Not-seen trigger",
          "Reply trigger",
          "Keyword trigger",
          "Time delay trigger",
          "Tag trigger",
          "Conversion trigger",
          "Failed response trigger",
          "Workflow branches",
          "A/B testing",
          "Message variants",
          "Conversion metrics",
        ],
      },
      {
        title: "Auth and authorization",
        items: [
          "NextAuth",
          "BetterAuth",
          "Auth0",
          "PassportJS",
          "HS256 vs RS256",
          "bcrypt",
          "JWT",
          "WebAuthn",
          "SimpleWebAuthn",
          "Token vs session authentication",
          "OpenFGA",
          "Clerk",
          "All authentication types",
          "Digital fingerprint",
          "Firewalls",
          "Phishing awareness",
        ],
      },
      {
        title: "Payments and communication",
        items: [
          "Stripe",
          "Polar",
          "Razorpay",
          "Dodo Payment",
          "Cloudinary",
          "React Email",
          "Resend",
          "Nodemailer",
          "Twilio",
          "WhatsApp API",
        ],
      },
    ],
  },
  {
    id: "integrations",
    title: "Mobile, Desktop + Integrations",
    eyebrow: "Product surfaces",
    icon: MonitorSmartphone,
    color: "border-[#b886f2] bg-[#faf6ff]",
    summary:
      "Learn enough about mobile, desktop, and channel surfaces to reason about future chatbot integrations.",
    sections: [
      {
        title: "React Native and mobile",
        items: [
          "React Native",
          "Expo",
          "React Native deep linking",
          "React Native DevTools",
          "@react-native-async-storage/async-storage",
          "React Native Fast Image",
          "Maestro mobile testing",
          "Expo StatusBar",
          "NativeWind",
          "Reacticx",
          "LynxJS",
          "Gorhom bottom sheet",
          "Mobile screenshots",
          "The App Launchpad",
        ],
      },
      {
        title: "Desktop and bundling",
        items: [
          "ElectronJS",
          "TauriJS",
          "Metro bundler",
          "Chrome extension with Plasmo",
          "Web Components",
          "Monaco editor/react",
          "Code editor UI patterns",
        ],
      },
      {
        title: "Future platform awareness",
        items: [
          "WebRTC",
          "mediasoup",
          "Video transcoding",
          "FFmpeg JS",
          "OCR",
          "Web scraping",
          "Language Server Protocol",
          "WebAssembly",
          "CMS: Sanity, Strapi, Python CMS, Astro CMS",
          "WordPress",
          "WooCommerce",
          "Odoo",
        ],
      },
    ],
  },
  {
    id: "testing-workflow",
    title: "Testing, Tooling + Dev Workflow",
    eyebrow: "Reliability and speed",
    icon: TestTube2,
    color: "border-[#9b9b9b] bg-[#f7f7f7]",
    summary:
      "Use tests, API tools, linting, Git, terminal workflow, and review habits to keep the products stable.",
    sections: [
      {
        title: "Testing and API tools",
        items: [
          "Cypress",
          "Jest",
          "Playwright",
          "E2E testing",
          "Postman",
          "Swagger UI",
          "OpenAPI",
          "Puppeteer",
          "pytest",
          "Stoplight",
          "Web unit testing",
          "A/B testing",
        ],
      },
      {
        title: "Code quality and scripts",
        items: [
          "ESLint",
          "Prettier",
          "Husky",
          "Makefile",
          "Justfile",
          "npm scripts",
          "Taskfile",
          "brew",
          "SSH keys",
          "Grep vs Mgrep",
          "React DevTools global install",
        ],
      },
      {
        title: "GitHub and review workflow",
        items: [
          "Git basics",
          "git commit -a behavior",
          "GitHub CLI",
          "Issues",
          "Pull requests",
          "CodeRabbit",
          ".gitattributes",
          "Meaningful commit messages",
          "Repo workflow checklist",
        ],
      },
      {
        title: "Terminal and editor workflow",
        items: [
          "tmux",
          "tmux cheatsheet",
          "Vim",
          "Neovim",
          "ohmyz",
          "iTerm2",
          "Hyper",
          "uv",
          "Command cheatsheets",
        ],
      },
    ],
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = categories[activeIndex];
  const Icon = active.icon;

  const topicCount = useMemo(
    () => active.sections.reduce((total, section) => total + section.items.length, 0),
    [active]
  );

  const goPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? categories.length - 1 : current - 1
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      current === categories.length - 1 ? 0 : current + 1
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f4ec] text-[#181713]">
      <section className="border-b border-[#ded6c5] bg-[#fbf8f1]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10">
          <nav className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#6e6759]">
            <div className="flex items-center gap-2 font-medium text-[#181713]">
              <Sparkles className="h-4 w-4 text-[#c4782c]" />
              Learning Category Map
            </div>
            <div className="rounded-full border border-[#dbc9a3] bg-[#fff7e6] px-3 py-1 font-medium text-[#7a4a00]">
              {categories.length} pages of topics
            </div>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#dbc9a3] bg-[#fff7e6] px-3 py-1 text-sm font-medium text-[#7a4a00]">
                <Blocks className="h-4 w-4" />
                Categorized learning roadmap
              </div>
              <div className="space-y-4">
                <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-[#15130f] sm:text-6xl">
                  Topics and subtopics to learn
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-[#5f5a4f]">
                  A visual catalog of the skills from the vault, organized into
                  focused pages. Use the pagination to move category by category.
                </p>
              </div>
            </div>

            <div className="rounded-md border border-[#ded6c5] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={goPrevious}
                  className="grid h-10 w-10 place-items-center rounded-sm border border-[#d8cfbd] transition hover:bg-[#f1eadb]"
                  aria-label="Previous category"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="text-center">
                  <p className="text-sm text-[#6e6759]">Page</p>
                  <p className="text-2xl font-semibold">
                    {activeIndex + 1} / {categories.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goNext}
                  className="grid h-10 w-10 place-items-center rounded-sm border border-[#d8cfbd] transition hover:bg-[#f1eadb]"
                  aria-label="Next category"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-8 gap-1">
                {categories.map((category, index) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-8 rounded-sm text-xs font-semibold transition ${
                      index === activeIndex
                        ? "bg-[#181713] text-white"
                        : "bg-[#f1eadb] text-[#6e6759] hover:bg-[#e4dac8]"
                    }`}
                    aria-label={`Open ${category.title}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
          <aside className="h-fit rounded-md border border-[#ded6c5] bg-white p-3 shadow-sm lg:sticky lg:top-5">
            <p className="px-2 pb-3 text-sm font-semibold uppercase tracking-wide text-[#8a5b23]">
              Categories
            </p>
            <div className="grid gap-2">
              {categories.map((category, index) => {
                const CategoryIcon = category.icon;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`flex items-center gap-3 rounded-sm border p-3 text-left transition ${
                      index === activeIndex
                        ? "border-[#181713] bg-[#181713] text-white"
                        : "border-[#e6decf] bg-[#fbf8f1] text-[#302d27] hover:border-[#c9bda7]"
                    }`}
                  >
                    <CategoryIcon className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-medium">{category.title}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="space-y-5">
            <article className={`rounded-md border p-5 shadow-sm ${active.color}`}>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-[#d8cfbd] bg-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#8a5b23]">
                      {active.eyebrow}
                    </p>
                    <h2 className="mt-1 text-3xl font-semibold">{active.title}</h2>
                    <p className="mt-3 max-w-3xl leading-7 text-[#5f5a4f]">
                      {active.summary}
                    </p>
                  </div>
                </div>
                <div className="rounded-sm border border-black/10 bg-white/75 px-3 py-2 text-sm font-semibold">
                  {topicCount} topics
                </div>
              </div>
            </article>

            <div className="grid gap-4">
              {active.sections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-md border border-[#ded6c5] bg-white p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-[#1f7d51]" />
                    <h3 className="text-xl font-semibold">{section.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 bg-[#fbf8f1] px-3 py-1.5 text-sm text-[#302d27]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-md border border-[#ded6c5] bg-[#181713] p-4 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={goPrevious}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
              <div className="text-center text-sm text-[#f5efe1]">
                {activeIndex + 1} of {categories.length}: {active.title}
              </div>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#f0b45b] px-4 py-2 text-sm font-semibold text-[#181713] transition hover:bg-[#e5a543]"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
