import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Brain,
  CalendarDays,
  Code2,
  Database,
  FileText,
  GitBranch,
  Layers3,
  LineChart,
  LockKeyhole,
  MonitorSmartphone,
  Palette,
  Rocket,
  Server,
  Sparkles,
  TestTube2,
  WandSparkles,
} from "lucide-react";

const months = [
  {
    label: "Month 1",
    dates: "May 04 - May 31",
    title: "Design Taste + Four MVPs",
    tone: "bg-[#e9f7f1] text-[#0e5a3d] border-[#b9e6d0]",
    goal: "Ship four narrow AI-assisted generator/builder demos while completing Harkirat Cohort 1.",
    weeks: ["01", "02", "03", "04"],
  },
  {
    label: "Month 2",
    dates: "Jun 01 - Jun 28",
    title: "Frontend, Architecture + Market Signal",
    tone: "bg-[#fff4df] text-[#7a4a00] border-[#f1d39a]",
    goal: "Improve onboarding, UI, exports, persistence, analytics, and decide which product has real pull.",
    weeks: ["05", "06", "07", "08"],
  },
  {
    label: "Month 3",
    dates: "Jun 29 - Jul 26",
    title: "Chatbot Automation MVP",
    tone: "bg-[#eaf0ff] text-[#203f8f] border-[#c5d3ff]",
    goal: "Build a chatbot automation product with dashboard, SDK/API, workflows, triggers, testing, and launch demo.",
    weeks: ["09", "10", "11", "12"],
  },
];

const weeks = [
  {
    week: "01",
    dates: "May 04 - May 10",
    theme: "Resume + portfolio generator",
    output: "Profile input -> resume preview -> portfolio preview/export",
    skills: ["Harkirat Cohort 1", "12 Week Year setup", "Design principles", "Typography", "Spacing", "Color", "Layout", "SaaS references"],
  },
  {
    week: "02",
    dates: "May 11 - May 17",
    theme: "Quotation + document generator",
    output: "Client/items input -> quotation, invoice, proposal templates -> preview/export",
    skills: ["Figma course", "Figma components", "Figma templates", "Figma AI", "Figma Sites", "Figma Make", "Figma CMS", "Figma plugins"],
  },
  {
    week: "03",
    dates: "May 18 - May 24",
    theme: "Shopify website builder",
    output: "Niche/products input -> store sections, product copy, theme choices",
    skills: ["shadcn", "Radix UI", "Base UI", "Chakra UI", "HeroUI", "DaisyUI", "Lucide", "Aceternity", "21st.dev", "ReactBits"],
  },
  {
    week: "04",
    dates: "May 25 - May 31",
    theme: "WordPress website/plugin builder",
    output: "Business/plugin idea -> site plan, scaffold ideas, setup instructions",
    skills: ["GSAP", "Three.js", "React Three Fiber", "WebGL", "MotionJS", "CanvasJS", "Chart.js", "SVG animation", "D3", "Babylon.js", "Spline"],
  },
  {
    week: "05",
    dates: "Jun 01 - Jun 07",
    theme: "MVP polish: UI, onboarding, exports",
    output: "Cleaner product pages, responsive flows, empty/loading/export states",
    skills: ["HTML", "CSS", "TailwindCSS", "Chrome DevTools", "JavaScript", "AJAX", "Debouncing", "Thenables", "CommonJS vs ES modules", "CORS/proxy basics"],
  },
  {
    week: "06",
    dates: "Jun 08 - Jun 14",
    theme: "MVP architecture + saved projects",
    output: "Auth-ready/persistence-ready architecture and generation history",
    skills: ["React providers", "React DevTools", "Virtual DOM", "Diffing", "Reconciliation", "Hydration", "React Query", "Redux Toolkit", "Zustand", "React Hook Form", "Tiptap"],
  },
  {
    week: "07",
    dates: "Jun 15 - Jun 21",
    theme: "Market response + analytics",
    output: "Demo notes, feedback log, event plan, sharper positioning",
    skills: ["Next.js", "Remix", "Astro", "Svelte/Vue/Angular comparison", "T3 Stack", "TanStack", "Turborepo", "Webpack", "Vite", "Turbopack", "Micro frontends"],
  },
  {
    week: "08",
    dates: "Jun 22 - Jun 28",
    theme: "Iterate and choose strongest signal",
    output: "Product signal decision using pain, clarity, complexity, willingness to pay, repeat use",
    skills: ["Node.js", "Express", "Fastify", "Hono", "libuv", "worker_threads", "child process", "cluster", "Node streams", "HTTP pipeline", "Rate limiting", "Zod"],
  },
  {
    week: "09",
    dates: "Jun 29 - Jul 05",
    theme: "Chatbot dashboard + data model",
    output: "Accounts/channels model, conversation list, bot response tracking",
    skills: ["NextAuth", "BetterAuth", "Auth0", "PassportJS", "HS256 vs RS256", "bcrypt", "JWT", "WebAuthn", "OpenFGA", "Clerk", "Stripe", "Twilio", "WhatsApp API"],
  },
  {
    week: "10",
    dates: "Jul 06 - Jul 12",
    theme: "SDK/API + integrations",
    output: "send event -> dashboard update -> automation can react",
    skills: ["React Native", "Expo", "Deep linking", "React Native DevTools", "Async Storage", "Fast Image", "Maestro", "NativeWind", "Gorhom Bottom Sheet", "Electron", "Tauri"],
  },
  {
    week: "11",
    dates: "Jul 13 - Jul 19",
    theme: "Workflows, triggers + A/B testing",
    output: "Trigger -> workflow branch -> response variant -> analytics result",
    skills: ["Cypress", "Jest", "Playwright", "E2E", "Postman", "Swagger UI", "OpenAPI", "Puppeteer", "AB testing", "ESLint", "Prettier", "GitHub CLI", "tmux", "Neovim"],
  },
  {
    week: "12",
    dates: "Jul 20 - Jul 26",
    theme: "Launch demo + Window 1 review",
    output: "Polished chatbot demo, architecture docs, next-window recommendation",
    skills: ["Full-stack integration", "Design review", "Frontend architecture", "Backend API", "Auth", "Testing", "Deployment notes", "Technical risk review"],
  },
];

const skillClusters = [
  {
    icon: Palette,
    title: "Design, UI Systems + Motion",
    why: "This is the first month’s taste engine: every MVP needs clearer hierarchy, trust, and visual polish.",
    topics: ["Design principles", "Typography", "Spacing", "Color", "Layout", "Figma components/variants", "Design systems", "shadcn/Radix/Base UI", "Lucide icons", "GSAP", "Three.js", "R3F", "WebGL", "D3", "Spline"],
    artifact: "Starter design system, component gallery, animated/3D section",
    color: "border-[#48b883] bg-[#f3fbf7]",
  },
  {
    icon: WandSparkles,
    title: "AI-Assisted Builder Products",
    why: "Window 1 turns learning into products: resume, document, Shopify, WordPress, then chatbot automation.",
    topics: ["Input schema design", "Template generation", "Preview/export UX", "Generated copy", "Storefront sections", "Plugin scaffold ideas", "Demo paths", "Product positioning"],
    artifact: "Four linkable MVP demos plus one chatbot automation MVP",
    color: "border-[#f0b45b] bg-[#fffaf0]",
  },
  {
    icon: Code2,
    title: "Frontend + React Architecture",
    why: "Month 2 needs stronger app structure so the MVPs stop feeling like isolated experiments.",
    topics: ["HTML/CSS", "TailwindCSS", "Responsive states", "JavaScript runtime basics", "React providers", "Virtual DOM", "Reconciliation", "Hydration", "React Query", "Redux Toolkit", "Zustand", "React Hook Form", "Next.js", "Vite", "Turborepo"],
    artifact: "Shared product shell, cleaner forms, saved generation UI",
    color: "border-[#6a8df7] bg-[#f4f7ff]",
  },
  {
    icon: Server,
    title: "Backend, HTTP + APIs",
    why: "Saved projects, exports, analytics, and chatbot events all need real backend thinking.",
    topics: ["Node.js", "Express/Fastify/Hono", "HTTP headers/pipeline", "Axios", "CORS", "Proxy flow", "Middleware", "File uploads", "Presigned URLs", "Rate limiting", "Logging", "Sanitization", "Zod", "node-cron", "Stateful vs stateless"],
    artifact: "API map and saved-project architecture for the MVP suite",
    color: "border-[#5fbfc4] bg-[#effafb]",
  },
  {
    icon: Database,
    title: "Data Models + Product Analytics",
    why: "Your vault repeatedly points to data models as the bridge between pretty demos and useful products.",
    topics: ["Users", "Projects", "Templates", "Generations", "Exports", "Accounts", "Channels", "Conversations", "Messages", "Events", "Bot responses", "Campaigns", "Page view/generate/export/signup events"],
    artifact: "Schemas for generators and chatbot automation",
    color: "border-[#8bb65c] bg-[#f7fbf0]",
  },
  {
    icon: LockKeyhole,
    title: "Auth, Security, Payments + Messaging",
    why: "Month 3’s chatbot product needs identity, access, billing, and customer communication primitives.",
    topics: ["NextAuth", "BetterAuth", "Auth0", "PassportJS", "JWT", "HS256 vs RS256", "bcrypt", "WebAuthn", "OpenFGA", "Clerk", "Stripe", "Polar", "Razorpay", "Cloudinary", "React Email", "Resend", "Nodemailer", "Twilio", "WhatsApp API"],
    artifact: "Auth/payment/integration decision notes for chatbot MVP",
    color: "border-[#e97878] bg-[#fff4f4]",
  },
  {
    icon: MonitorSmartphone,
    title: "Mobile + Desktop Surface Area",
    why: "Not the deepest track in Window 1, but Week 10 asks you to know enough to reason about integrations.",
    topics: ["React Native", "Expo", "Deep linking", "Async Storage", "Fast Image", "Maestro mobile testing", "NativeWind", "Gorhom bottom sheet", "Mobile screenshots", "Electron", "Tauri", "Metro bundler"],
    artifact: "Integration feasibility map for mobile/desktop channels",
    color: "border-[#b886f2] bg-[#faf6ff]",
  },
  {
    icon: TestTube2,
    title: "Testing, Tooling + Dev Workflow",
    why: "Week 11 turns the chatbot MVP into something you can trust, demo, and iterate without chaos.",
    topics: ["Cypress", "Jest", "Playwright", "E2E", "Postman", "Swagger UI", "OpenAPI", "Puppeteer", "pytest", "ESLint", "Prettier", "Husky", "Git", "GitHub CLI", "CodeRabbit", "tmux", "Neovim"],
    artifact: "Workflow checklist, API tests, UI test path, demo script",
    color: "border-[#9b9b9b] bg-[#f7f7f7]",
  },
];

const productMilestones = [
  "Resume/portfolio generator",
  "Quotation/document generator",
  "Shopify builder",
  "WordPress site/plugin builder",
  "Improved MVP suite",
  "Market signal decision",
  "Chatbot automation dashboard",
  "Chatbot SDK/API demo",
  "Workflow and A/B test demo",
  "Window 1 launch review",
];

const decisionCriteria = [
  "Which product did users understand fastest?",
  "Which produced willingness to try or pay?",
  "Which compounds AI, full-stack engineering, automation, dashboards, and product design?",
  "Which should become the Window 2 scaling focus?",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ec] text-[#181713]">
      <section className="border-b border-[#ded6c5] bg-[#fbf8f1]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-8 sm:px-8 lg:px-10">
          <nav className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#6e6759]">
            <div className="flex items-center gap-2 font-medium text-[#181713]">
              <Sparkles className="h-4 w-4 text-[#c4782c]" />
              Window 1 Learning Map
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              2026-05-04 to 2026-07-26
            </div>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#dbc9a3] bg-[#fff7e6] px-3 py-1 text-sm font-medium text-[#7a4a00]">
                <Rocket className="h-4 w-4" />
                Product-led skill roadmap
              </div>
              <div className="space-y-4">
                <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-[#15130f] sm:text-6xl">
                  What to learn in the first 3-month window
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-[#5f5a4f]">
                  Extracted from the Obsidian vault: the next three months are
                  not random study. They are a sequence of shipped MVPs, stronger
                  frontend/backend foundations, market validation, and a larger
                  chatbot automation product.
                </p>
              </div>
            </div>

            <div className="grid gap-3 rounded-md border border-[#ded6c5] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#6e6759]">Window load</span>
                <span className="text-sm font-semibold">12 weeks / 8 skill clusters</span>
              </div>
              <div className="grid grid-cols-12 gap-1">
                {weeks.map((week) => (
                  <div
                    key={week.week}
                    className="h-12 rounded-sm border border-[#d8cfbd] bg-[#181713] text-center text-xs font-semibold leading-[3rem] text-white"
                    title={`Week ${week.week}: ${week.theme}`}
                  >
                    {week.week}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-[#6e6759]">
                {productMilestones.slice(0, 6).map((item) => (
                  <span key={item} className="rounded-full bg-[#f1eadb] px-2 py-1">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-5 py-8 sm:px-8 lg:grid-cols-3 lg:px-10">
        {months.map((month) => (
          <article key={month.label} className={`rounded-md border p-5 ${month.tone}`}>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide">{month.label}</p>
                <h2 className="mt-1 text-2xl font-semibold">{month.title}</h2>
              </div>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold">
                {month.dates}
              </span>
            </div>
            <p className="leading-7">{month.goal}</p>
            <div className="mt-5 flex gap-2">
              {month.weeks.map((week) => (
                <span key={week} className="grid h-10 w-10 place-items-center rounded-sm bg-white/75 text-sm font-bold">
                  {week}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 lg:px-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#8a5b23]">Skill map</p>
            <h2 className="text-3xl font-semibold">The exact learning lanes</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#6e6759]">
            Each lane is tied to an artifact. That is the key: learn the topic,
            then immediately leave behind a demo, note, checklist, schema, or
            decision.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillClusters.map((cluster) => {
            const Icon = cluster.icon;
            return (
              <article key={cluster.title} className={`rounded-md border bg-white p-5 shadow-sm ${cluster.color}`}>
                <div className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[#d8cfbd] bg-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold">{cluster.title}</h3>
                    <p className="mt-2 leading-7 text-[#5f5a4f]">{cluster.why}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cluster.topics.map((topic) => (
                    <span key={topic} className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-sm text-[#302d27]">
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-start gap-2 rounded-md bg-white/70 p-3 text-sm font-medium text-[#302d27]">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1f7d51]" />
                  {cluster.artifact}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[#ded6c5] bg-[#fbf8f1]">
        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center gap-3">
            <Layers3 className="h-6 w-6 text-[#c4782c]" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#8a5b23]">Week by week</p>
              <h2 className="text-3xl font-semibold">Learn only what the current product needs</h2>
            </div>
          </div>

          <div className="grid gap-3">
            {weeks.map((week, index) => (
              <article key={week.week} className="grid gap-4 rounded-md border border-[#ded6c5] bg-white p-4 shadow-sm lg:grid-cols-[110px_1fr_1.2fr] lg:items-start">
                <div className="flex items-center gap-3 lg:block">
                  <div className="grid h-14 w-14 place-items-center rounded-md bg-[#181713] text-xl font-bold text-white">
                    {week.week}
                  </div>
                  <p className="mt-0 text-sm font-medium text-[#6e6759] lg:mt-3">{week.dates}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{week.theme}</h3>
                  <div className="mt-3 flex items-start gap-2 text-[#5f5a4f]">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#c4782c]" />
                    <p className="leading-7">{week.output}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {week.skills.map((skill) => (
                    <span
                      key={`${week.week}-${skill}`}
                      className={`rounded-sm px-2.5 py-1 text-sm ${
                        index < 4
                          ? "bg-[#e9f7f1] text-[#0e5a3d]"
                          : index < 8
                            ? "bg-[#fff4df] text-[#7a4a00]"
                            : "bg-[#eaf0ff] text-[#203f8f]"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <article className="rounded-md border border-[#ded6c5] bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <Blocks className="h-6 w-6 text-[#c4782c]" />
            <h2 className="text-2xl font-semibold">Product Milestones</h2>
          </div>
          <div className="grid gap-3">
            {productMilestones.map((milestone, index) => (
              <div key={milestone} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-[#181713] text-xs font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="leading-6">{milestone}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-md border border-[#ded6c5] bg-[#181713] p-5 text-white shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <LineChart className="h-6 w-6 text-[#f0b45b]" />
            <h2 className="text-2xl font-semibold">Decision Lens For The End Of July</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {decisionCriteria.map((criterion) => (
              <div key={criterion} className="rounded-md border border-white/15 bg-white/8 p-4 leading-7 text-[#f5efe1]">
                {criterion}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-md bg-[#f0b45b] p-4 font-semibold text-[#181713]">
            The winning product is the one that creates the strongest proof while compounding design, full-stack, AI, automation, dashboard, and product skills.
          </div>
        </article>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { icon: Brain, label: "Study rhythm", value: "30 min/day" },
            { icon: Rocket, label: "Build rhythm", value: "45 min/day" },
            { icon: FileText, label: "Reflection", value: "10 min/day" },
            { icon: GitBranch, label: "Weekly artifact", value: "1 shipped" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-md border border-[#ded6c5] bg-white p-4 shadow-sm">
                <Icon className="h-5 w-5 text-[#c4782c]" />
                <p className="mt-4 text-sm text-[#6e6759]">{item.label}</p>
                <p className="mt-1 text-2xl font-semibold">{item.value}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
