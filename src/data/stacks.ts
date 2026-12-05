import type { ArchitectureSection, StackId } from "@/types/architecture";

export const ARCHITECTURE_SECTIONS: Record<StackId, ArchitectureSection> = {
  react: {
    id: "react",
    path: "/react",
    label: "React",
    kind: "Library",
    title: "React (Frontend Universal Structure)",
    badge: "Frontend",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
    accentGradient:
      "from-sky-500/10 via-cyan-500/5 to-transparent dark:from-sky-500/15",
    accentDot: "bg-sky-500",
    whatIsIt:
      "React is a component-based JavaScript library by Meta used to build fast, interactive Single Page Applications (SPAs) and modern web user interfaces.",
    howItWorks: [
      {
        title: "1. Components & JSX",
        description:
          "The UI is broken into small reusable building blocks (Navbar, Button, Card), where each component encapsulates its own markup and logic.",
      },
      {
        title: "2. Virtual DOM & Reconciliation",
        description:
          "When state changes, React compares a lightweight Virtual DOM in memory and updates only the changed parts of the real DOM.",
      },
      {
        title: "3. Hooks & Unidirectional Data",
        description:
          "State and side effects are managed with hooks (useState, useEffect, custom hooks), while props flow predictably from parent to child.",
      },
    ],
    strengths: [
      "Reusable component architecture with the best shadcn/ui and Tailwind CSS ecosystem",
      "Instant Hot Module Replacement (HMR) and blazing-fast production builds with Vite",
      "Feature-sliced folder layout (features/) keeps large codebases clean and scalable",
      "Strong TypeScript support and seamless integration with any REST or GraphQL API",
    ],
    rawTree: `src/
├── pages/                # Route pages (Home, Login, Dashboard)
├── components/
│   ├── ui/               # Pure shadcn/ui components (Button, Input, Dialog)
│   └── shared/           # Common layout components (Navbar, Footer, Sidebar)
├── features/             # Core feature modules (Each feature gets its own folder)
│   ├── auth/
│   │   ├── components/   # LoginForm, SignupCard
│   │   ├── hooks/        # useAuth
│   │   └── api.ts        # Auth-related API calls
│   └── products/
├── hooks/                # Global custom hooks (useDebounce, useLocalStorage)
├── lib/                  # Third-party configs (axios.ts, utils.ts)
├── store/                # Global state (Zustand / Redux)
├── types/                # Global TypeScript interfaces
├── App.tsx               # Root router and providers
└── main.tsx              # React entry point`,
    tree: {
      name: "src/",
      type: "folder",
      children: [
        {
          name: "pages/",
          type: "folder",
          comment: "Route pages (Home, Login, Dashboard)",
        },
        {
          name: "components/",
          type: "folder",
          children: [
            {
              name: "ui/",
              type: "folder",
              comment: "Pure shadcn/ui components (Button, Input, Dialog)",
            },
            {
              name: "shared/",
              type: "folder",
              comment: "Common layout components (Navbar, Footer, Sidebar)",
            },
          ],
        },
        {
          name: "features/",
          type: "folder",
          comment: "Core feature modules (Each feature gets its own folder)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "components/",
                  type: "folder",
                  comment: "LoginForm, SignupCard",
                },
                {
                  name: "hooks/",
                  type: "folder",
                  comment: "useAuth",
                },
                {
                  name: "api.ts",
                  type: "file",
                  ext: "ts",
                  comment: "Auth-related API calls",
                },
              ],
            },
            {
              name: "products/",
              type: "folder",
            },
          ],
        },
        {
          name: "hooks/",
          type: "folder",
          comment: "Global custom hooks (useDebounce, useLocalStorage)",
        },
        {
          name: "lib/",
          type: "folder",
          comment: "Third-party configs (axios.ts, utils.ts)",
        },
        {
          name: "store/",
          type: "folder",
          comment: "Global state (Zustand / Redux)",
        },
        {
          name: "types/",
          type: "folder",
          comment: "Global TypeScript interfaces",
        },
        {
          name: "App.tsx",
          type: "file",
          ext: "ts",
          comment: "Root router and providers",
        },
        {
          name: "main.tsx",
          type: "file",
          ext: "ts",
          comment: "React entry point",
        },
      ],
    },
    landingStructure: {
      title: "React Landing Page Structure (with shadcn/ui)",
      badge: "Landing Page",
      rawTree: `src/
├── components/
│   ├── ui/                   # shadcn/ui components (Button, Card, Badge, Accordion, Sheet)
│   └── shared/
│       ├── navbar.tsx        # Logo, nav links, CTA button & mobile Sheet menu
│       └── footer.tsx        # Links, social icons & copyright
├── features/
│   └── landing/
│       ├── components/
│       │   ├── hero.tsx          # Headline, subtitle, primary/secondary CTA & visual
│       │   ├── logo-strip.tsx    # Trusted-by brands / social proof
│       │   ├── features.tsx      # 3-column bento / shadcn Card feature grid
│       │   ├── pricing.tsx       # Monthly/Yearly Tabs + Pricing Cards
│       │   ├── testimonials.tsx  # User reviews grid
│       │   ├── faq.tsx           # shadcn Accordion FAQ section
│       │   └── cta-banner.tsx    # Final conversion banner
│       └── data.ts               # All copy, features, pricing & FAQ data
└── pages/
    └── landing-page.tsx          # Assembles all sections in clean order`,
      tree: {
        name: "src/",
        type: "folder",
        children: [
          {
            name: "components/",
            type: "folder",
            children: [
              {
                name: "ui/",
                type: "folder",
                comment:
                  "shadcn/ui components (Button, Card, Badge, Accordion, Sheet)",
              },
              {
                name: "shared/",
                type: "folder",
                children: [
                  {
                    name: "navbar.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Logo, nav links, CTA button & mobile Sheet menu",
                  },
                  {
                    name: "footer.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Links, social icons & copyright",
                  },
                ],
              },
            ],
          },
          {
            name: "features/",
            type: "folder",
            children: [
              {
                name: "landing/",
                type: "folder",
                children: [
                  {
                    name: "components/",
                    type: "folder",
                    children: [
                      {
                        name: "hero.tsx",
                        type: "file",
                        ext: "ts",
                        comment:
                          "Headline, subtitle, primary/secondary CTA & visual",
                      },
                      {
                        name: "logo-strip.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "Trusted-by brands / social proof",
                      },
                      {
                        name: "features.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "3-column bento / shadcn Card feature grid",
                      },
                      {
                        name: "pricing.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "Monthly/Yearly Tabs + Pricing Cards",
                      },
                      {
                        name: "testimonials.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "User reviews grid",
                      },
                      {
                        name: "faq.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "shadcn Accordion FAQ section",
                      },
                      {
                        name: "cta-banner.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "Final conversion banner",
                      },
                    ],
                  },
                  {
                    name: "data.ts",
                    type: "file",
                    ext: "ts",
                    comment: "All copy, features, pricing & FAQ data",
                  },
                ],
              },
            ],
          },
          {
            name: "pages/",
            type: "folder",
            children: [
              {
                name: "landing-page.tsx",
                type: "file",
                ext: "ts",
                comment: "Assembles all sections in clean order",
              },
            ],
          },
        ],
      },
    },
    cursorPrompt: {
      title: "Cursor Prompt — React + shadcn/ui Landing Page",
      subtitle:
        "Copy and paste this prompt into Cursor Composer or Chat to generate a landing page using this exact structure and shadcn/ui.",
      prompt: `Build a modern, production-ready Landing Page using React (Vite), TypeScript, Tailwind CSS, and shadcn/ui.

Follow this exact folder structure:
- src/components/ui/ -> Official shadcn/ui components ONLY (Button, Card, Badge, Tabs, Accordion, Sheet, Input, Separator). Install them via \`npx shadcn@latest add\`.
- src/components/shared/ -> Navbar (sticky, responsive mobile Sheet menu, light/dark toggle) and Footer.
- src/features/landing/components/ -> Hero, LogoStrip, Features (bento Card grid), Pricing (Monthly/Yearly Tabs), Testimonials, FAQ (shadcn Accordion), and CtaBanner.
- src/features/landing/data.ts -> Keep all copy, feature items, pricing plans, and FAQs cleanly separated here.
- src/pages/landing-page.tsx -> Compose all landing sections in order.

Design rules:
1. Default theme must be clean White (light mode) with a working Dark mode toggle.
2. Use Lucide React icons and consistent shadcn/ui tokens (bg-background, text-muted-foreground, border-border).
3. Fully responsive for mobile, tablet, and desktop.
4. Keep code modular, strongly typed with TypeScript, and verify with \`npm run build\`.`,
    },
  },

  express: {
    id: "express",
    path: "/express",
    label: "Express",
    kind: "Framework",
    title: "Express.js (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    accentGradient:
      "from-emerald-500/10 via-green-500/5 to-transparent dark:from-emerald-500/15",
    accentDot: "bg-emerald-500",
    whatIsIt:
      "Express.js is the most popular fast, minimalist web framework for Node.js, ideal for building REST APIs, microservices, and scalable backend servers.",
    howItWorks: [
      {
        title: "1. Request -> Middleware Pipeline",
        description:
          "Every incoming request flows through middlewares (CORS, JSON parser, rateLimiter, authMiddleware) before reaching the target route.",
      },
      {
        title: "2. 3-Layer Flow",
        description:
          "Route -> Validation (Zod/Joi) -> Controller (req/res) -> Service (business logic & DB calls) enforces clean separation of concerns.",
      },
      {
        title: "3. Non-Blocking Event Loop",
        description:
          "Powered by Node.js asynchronous I/O, Express handles thousands of concurrent API requests without blocking threads.",
      },
    ],
    strengths: [
      "Lightweight and unopinionated — gives you full freedom to build a clean modular architecture",
      "Rich middleware ecosystem (Helmet, CORS, Rate Limiter, Morgan, Multer, JWT)",
      "Unified JS/TS stack across frontend (React/Next.js) and backend speeds up full-stack development",
      "Separating app.js and server.js makes Supertest integration testing and scaling effortless",
    ],
    rawTree: `src/
├── config/               # DB connection, env variables, Redis/Kafka config
├── modules/              # Feature-wise modules (Best for scaling)
│   ├── auth/
│   │   ├── auth.routes.js       # Defines URL endpoints only
│   │   ├── auth.controller.js   # Handles req/res only
│   │   ├── auth.service.js      # Core business logic & DB calls
│   │   └── auth.validation.js   # Zod / Joi schema validation
│   └── orders/
├── middlewares/          # authMiddleware, errorHandler, rateLimiter
├── utils/                # Helper functions (ApiResponse, ApiError, logger)
├── app.js                # Express app setup and middlewares
└── server.js             # Server startup and DB connection`,
    tree: {
      name: "src/",
      type: "folder",
      children: [
        {
          name: "config/",
          type: "folder",
          comment: "DB connection, env variables, Redis/Kafka config",
        },
        {
          name: "modules/",
          type: "folder",
          comment: "Feature-wise modules (Best for scaling)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "auth.routes.js",
                  type: "file",
                  ext: "js",
                  comment: "Defines URL endpoints only",
                },
                {
                  name: "auth.controller.js",
                  type: "file",
                  ext: "js",
                  comment: "Handles req/res only",
                },
                {
                  name: "auth.service.js",
                  type: "file",
                  ext: "js",
                  comment: "Core business logic & DB calls",
                },
                {
                  name: "auth.validation.js",
                  type: "file",
                  ext: "js",
                  comment: "Zod / Joi schema validation",
                },
              ],
            },
            {
              name: "orders/",
              type: "folder",
            },
          ],
        },
        {
          name: "middlewares/",
          type: "folder",
          comment: "authMiddleware, errorHandler, rateLimiter",
        },
        {
          name: "utils/",
          type: "folder",
          comment: "Helper functions (ApiResponse, ApiError, logger)",
        },
        {
          name: "app.js",
          type: "file",
          ext: "js",
          comment: "Express app setup and middlewares",
        },
        {
          name: "server.js",
          type: "file",
          ext: "js",
          comment: "Server startup and DB connection",
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Express.js Backend + Fullstack Ready",
      subtitle:
        "Paste this prompt into Cursor to scaffold a 3-layer Express backend ready to connect with a React/Next.js + shadcn/ui frontend.",
      prompt: `Build a production-ready Express.js REST API following a strict 3-layer modular architecture:

src/
├── config/          (db.js, env.js)
├── modules/
│   ├── auth/        (auth.routes.js, auth.controller.js, auth.service.js, auth.validation.js)
│   └── orders/      (orders.routes.js, orders.controller.js, orders.service.js, orders.validation.js)
├── middlewares/     (authMiddleware.js, validate.js, errorHandler.js, rateLimiter.js)
├── utils/           (ApiResponse.js, ApiError.js, asyncHandler.js, logger.js)
├── app.js           (Express app setup, CORS for React/Next frontend, Helmet, routes mount)
└── server.js        (DB connect + app.listen + graceful shutdown)

Strict rules:
1. Routes only define endpoints and attach validation/auth middlewares.
2. Controllers only extract req data, call service, and return ApiResponse.
3. Services contain all business logic and DB queries — never pass req/res into services.
4. Validate all incoming body/params/query using Zod schemas.
5. Return consistent JSON responses { success, statusCode, message, data } so a React/Next.js + shadcn/ui frontend can consume it cleanly.`,
    },
  },

  next: {
    id: "next",
    path: "/next",
    label: "Next.js",
    kind: "Framework",
    title: "Next.js (Frontend Universal Structure)",
    badge: "Fullstack",
    badgeClass:
      "border-zinc-500/30 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
    accentGradient:
      "from-zinc-500/10 via-slate-500/5 to-transparent dark:from-zinc-500/15",
    accentDot: "bg-zinc-900 dark:bg-zinc-100",
    whatIsIt:
      "Next.js is a production-grade full-stack React framework offering Server Components, file-based App Router, SEO-friendly SSR/SSG, and built-in API routes.",
    howItWorks: [
      {
        title: "1. File-Based App Router",
        description:
          "Each folder inside src/app/ maps to a URL route, while route groups like (auth) or (marketing) share layouts without affecting the URL.",
      },
      {
        title: "2. Server & Client Components",
        description:
          "Components render on the server by default for fast loads and strong SEO; add 'use client' only where interactivity is needed.",
      },
      {
        title: "3. Built-in Optimizations",
        description:
          "Automatic code splitting, next/image, Metadata SEO, caching, and Server Actions work out of the box with minimal setup.",
      },
    ],
    strengths: [
      "Excellent SEO and ultra-fast initial page loads — ideal for landing pages and SaaS apps",
      "First-class App Router support for shadcn/ui and Tailwind CSS",
      "Clean multi-layout separation using (marketing) and (auth) route groups",
      "Full-stack capable with Prisma/database queries and API routes in the same project",
    ],
    rawTree: `src/
├── app/                  # Routing and pages only (Next.js App Router)
│   ├── (auth)/           # Route groups (login, register)
│   ├── dashboard/
│   └── layout.tsx
├── components/
│   ├── ui/               # Pure shadcn/ui components (Button, Input, Dialog)
│   └── shared/           # Common layout components (Navbar, Footer, Sidebar)
├── features/             # Core feature modules (Each feature gets its own folder)
│   ├── auth/
│   │   ├── components/   # LoginForm, SignupCard
│   │   ├── hooks/        # useAuth
│   │   └── api.ts        # Auth-related API calls
│   └── products/
├── hooks/                # Global custom hooks (useDebounce, useLocalStorage)
├── lib/                  # Third-party configs (axios.ts, utils.ts, prisma.ts)
├── store/                # Global state (Zustand / Redux)
└── types/                # Global TypeScript interfaces`,
    tree: {
      name: "src/",
      type: "folder",
      children: [
        {
          name: "app/",
          type: "folder",
          comment: "Routing and pages only (Next.js App Router)",
          children: [
            {
              name: "(auth)/",
              type: "folder",
              comment: "Route groups (login, register)",
            },
            {
              name: "dashboard/",
              type: "folder",
            },
            {
              name: "layout.tsx",
              type: "file",
              ext: "ts",
            },
          ],
        },
        {
          name: "components/",
          type: "folder",
          children: [
            {
              name: "ui/",
              type: "folder",
              comment: "Pure shadcn/ui components (Button, Input, Dialog)",
            },
            {
              name: "shared/",
              type: "folder",
              comment: "Common layout components (Navbar, Footer, Sidebar)",
            },
          ],
        },
        {
          name: "features/",
          type: "folder",
          comment: "Core feature modules (Each feature gets its own folder)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "components/",
                  type: "folder",
                  comment: "LoginForm, SignupCard",
                },
                {
                  name: "hooks/",
                  type: "folder",
                  comment: "useAuth",
                },
                {
                  name: "api.ts",
                  type: "file",
                  ext: "ts",
                  comment: "Auth-related API calls",
                },
              ],
            },
            {
              name: "products/",
              type: "folder",
            },
          ],
        },
        {
          name: "hooks/",
          type: "folder",
          comment: "Global custom hooks (useDebounce, useLocalStorage)",
        },
        {
          name: "lib/",
          type: "folder",
          comment: "Third-party configs (axios.ts, utils.ts, prisma.ts)",
        },
        {
          name: "store/",
          type: "folder",
          comment: "Global state (Zustand / Redux)",
        },
        {
          name: "types/",
          type: "folder",
          comment: "Global TypeScript interfaces",
        },
      ],
    },
    landingStructure: {
      title: "Next.js Landing Page Structure (App Router + shadcn/ui)",
      badge: "Landing Page",
      rawTree: `src/
├── app/
│   ├── (marketing)/              # Public landing route group (keeps root URL '/')
│   │   ├── layout.tsx            # Navbar + Footer wrapper
│   │   ├── page.tsx              # Main Landing Page (Server Component, SEO ready)
│   │   └── pricing/page.tsx      # Dedicated pricing page (optional)
│   ├── (auth)/                   # Login & Register route group
│   ├── layout.tsx                # Root HTML, fonts, ThemeProvider & Metadata
│   └── globals.css               # Tailwind v4 + shadcn theme variables
├── components/
│   ├── ui/                       # shadcn/ui (Button, Card, Badge, Accordion, Sheet)
│   └── shared/                   # Navbar, Footer, ThemeToggle
└── features/
    └── landing/
        ├── components/           # Hero, Features, Pricing, Testimonials, FAQ, CTA
        └── data.ts               # Static content & metadata config`,
      tree: {
        name: "src/",
        type: "folder",
        children: [
          {
            name: "app/",
            type: "folder",
            children: [
              {
                name: "(marketing)/",
                type: "folder",
                comment: "Public landing route group (keeps root URL '/')",
                children: [
                  {
                    name: "layout.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Navbar + Footer wrapper",
                  },
                  {
                    name: "page.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Main Landing Page (Server Component, SEO ready)",
                  },
                  {
                    name: "pricing/page.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Dedicated pricing page (optional)",
                  },
                ],
              },
              {
                name: "(auth)/",
                type: "folder",
                comment: "Login & Register route group",
              },
              {
                name: "layout.tsx",
                type: "file",
                ext: "ts",
                comment: "Root HTML, fonts, ThemeProvider & Metadata",
              },
              {
                name: "globals.css",
                type: "file",
                ext: "ts",
                comment: "Tailwind v4 + shadcn theme variables",
              },
            ],
          },
          {
            name: "components/",
            type: "folder",
            children: [
              {
                name: "ui/",
                type: "folder",
                comment:
                  "shadcn/ui (Button, Card, Badge, Accordion, Sheet)",
              },
              {
                name: "shared/",
                type: "folder",
                comment: "Navbar, Footer, ThemeToggle",
              },
            ],
          },
          {
            name: "features/",
            type: "folder",
            children: [
              {
                name: "landing/",
                type: "folder",
                children: [
                  {
                    name: "components/",
                    type: "folder",
                    comment: "Hero, Features, Pricing, Testimonials, FAQ, CTA",
                  },
                  {
                    name: "data.ts",
                    type: "file",
                    ext: "ts",
                    comment: "Static content & metadata config",
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    cursorPrompt: {
      title: "Cursor Prompt — Next.js App Router + shadcn/ui Landing Page",
      subtitle:
        "Paste this into Cursor to generate an SEO-ready Next.js App Router landing page with shadcn/ui components and this exact structure.",
      prompt: `Create a high-converting SaaS Landing Page using Next.js (App Router), TypeScript, Tailwind CSS, and shadcn/ui.

Use this exact folder structure:
- src/app/(marketing)/layout.tsx -> Shared Navbar & Footer layout.
- src/app/(marketing)/page.tsx -> Server Component assembling all landing sections with proper Next.js Metadata for SEO.
- src/components/ui/ -> Official shadcn/ui components (Button, Card, Badge, Tabs, Accordion, Sheet, Separator).
- src/components/shared/ -> Sticky Navbar (mobile Sheet drawer + light/dark toggle) and Footer.
- src/features/landing/components/ -> Hero, LogoStrip, Features (bento grid), Pricing (Monthly/Yearly toggle), Testimonials, FAQ (Accordion), and CtaBanner.
- src/features/landing/data.ts -> Structured typed data for every section.

Requirements:
1. Keep Server Components by default; add "use client" ONLY on interactive components (Navbar drawer, ThemeToggle, Pricing Tabs, FAQ).
2. Default theme should be clean White (light mode) with next-themes dark mode switch.
3. Responsive across mobile/tablet/desktop and pass \`npm run build\` with zero TypeScript errors.`,
    },
  },

  fastapi: {
    id: "fastapi",
    path: "/fastapi",
    label: "FastAPI",
    kind: "Framework",
    title: "FastAPI (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-400",
    accentGradient:
      "from-teal-500/10 via-emerald-500/5 to-transparent dark:from-teal-500/15",
    accentDot: "bg-teal-500",
    whatIsIt:
      "FastAPI is a modern, async-first high-performance Python web framework featuring automatic Swagger documentation and strict Pydantic type validation, ideal for APIs and AI backends.",
    howItWorks: [
      {
        title: "1. ASGI Async Engine",
        description:
          "Built on Starlette and Uvicorn, async/await endpoints handle high concurrency without blocking worker threads.",
      },
      {
        title: "2. Pydantic Validation",
        description:
          "Standard Python type hints automatically power request validation, JSON serialization, and interactive /docs Swagger UI.",
      },
      {
        title: "3. Dependency Injection",
        description:
          "FastAPI's Depends() cleanly injects DB sessions, JWT authentication, and permissions into any endpoint.",
      },
    ],
    strengths: [
      "Automatic interactive Swagger UI (/docs) and ReDoc with zero extra configuration",
      "Native integration with Python AI/ML ecosystems (LangChain, OpenAI, PyTorch)",
      "Strict Pydantic v2 validation catches invalid payloads at the API boundary",
      "Clean modular router + service + models pattern scales effortlessly",
    ],
    rawTree: `app/
├── core/                 # Config, env variables, security (JWT, hashing)
├── db/                   # SQLAlchemy session, Base, migrations (Alembic)
├── modules/              # Feature-wise modules
│   ├── auth/
│   │   ├── router.py     # API endpoints only
│   │   ├── schemas.py    # Pydantic request/response models
│   │   ├── service.py    # Core business logic
│   │   └── models.py     # Database ORM models
│   └── orders/
├── middlewares/          # CORS, logging, rate limiter
├── utils/                # Helper functions & custom exceptions
└── main.py               # FastAPI app instance & router registration`,
    tree: {
      name: "app/",
      type: "folder",
      children: [
        {
          name: "core/",
          type: "folder",
          comment: "Config, env variables, security (JWT, hashing)",
        },
        {
          name: "db/",
          type: "folder",
          comment: "SQLAlchemy session, Base, migrations (Alembic)",
        },
        {
          name: "modules/",
          type: "folder",
          comment: "Feature-wise modules",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "router.py",
                  type: "file",
                  ext: "py",
                  comment: "API endpoints only",
                },
                {
                  name: "schemas.py",
                  type: "file",
                  ext: "py",
                  comment: "Pydantic request/response models",
                },
                {
                  name: "service.py",
                  type: "file",
                  ext: "py",
                  comment: "Core business logic",
                },
                {
                  name: "models.py",
                  type: "file",
                  ext: "py",
                  comment: "Database ORM models",
                },
              ],
            },
            {
              name: "orders/",
              type: "folder",
            },
          ],
        },
        {
          name: "middlewares/",
          type: "folder",
          comment: "CORS, logging, rate limiter",
        },
        {
          name: "utils/",
          type: "folder",
          comment: "Helper functions & custom exceptions",
        },
        {
          name: "main.py",
          type: "file",
          ext: "py",
          comment: "FastAPI app instance & router registration",
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — FastAPI Modular Backend",
      subtitle:
        "Paste into Cursor to scaffold a modular FastAPI backend with Pydantic v2 and async SQLAlchemy.",
      prompt: `Build a modular FastAPI backend using Python 3.12+, Pydantic v2, and async SQLAlchemy with this exact structure:

app/
├── core/        (config.py with pydantic-settings, security.py for JWT & password hashing)
├── db/          (session.py, base.py)
├── modules/
│   ├── auth/    (router.py, schemas.py, service.py, models.py)
│   └── orders/  (router.py, schemas.py, service.py, models.py)
├── middlewares/ (cors, request logging)
├── utils/       (exceptions.py, responses.py)
└── main.py      (FastAPI app + versioned /api/v1 routers)

Rules:
1. Keep routers thin — delegate all business logic to service.py.
2. Use FastAPI Depends() for DB sessions and JWT auth.
3. Configure CORS so a React/Next.js + shadcn/ui frontend can call all endpoints cleanly.`,
    },
  },

  laravel: {
    id: "laravel",
    path: "/laravel",
    label: "Laravel",
    kind: "Framework",
    title: "Laravel (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    accentGradient:
      "from-rose-500/10 via-red-500/5 to-transparent dark:from-rose-500/15",
    accentDot: "bg-rose-500",
    whatIsIt:
      "Laravel is a batteries-included PHP MVC framework offering Eloquent ORM, Queues, Auth, Migrations, and Artisan CLI for rapid production web development.",
    howItWorks: [
      {
        title: "1. Routing & FormRequest",
        description:
          "Requests from routes/api.php pass through Middleware and FormRequest validation before reaching the Controller.",
      },
      {
        title: "2. Service & Repository Layer",
        description:
          "Controllers stay thin while Services hold business logic and Models/Repositories handle Eloquent database queries.",
      },
      {
        title: "3. API Resources",
        description:
          "JsonResource classes transform Eloquent models into clean, consistent JSON API payloads.",
      },
    ],
    strengths: [
      "Eloquent ORM, migrations, queues, mail, and Sanctum auth come built-in",
      "Artisan CLI generates controllers, models, and requests in seconds",
      "Pairs seamlessly with Inertia.js + React + shadcn/ui for modern full-stack apps",
      "Clean MVC + Services separation makes team collaboration smooth",
    ],
    rawTree: `app/
├── Http/
│   ├── Controllers/      # Handle requests & return responses
│   ├── Middleware/       # Auth, role & rate limit middlewares
│   ├── Requests/         # FormRequest validation classes
│   └── Resources/        # API JSON response transformers
├── Models/               # Eloquent ORM models
├── Services/             # Core business logic
├── Repositories/         # Database query abstraction
config/                   # App, DB, Mail, Queue configs
database/
├── migrations/           # DB table schemas
└── seeders/              # Dummy / initial data seeders
routes/
├── api.php               # API endpoints
└── web.php               # Web routes`,
    tree: {
      name: "app/",
      type: "folder",
      children: [
        {
          name: "Http/",
          type: "folder",
          children: [
            {
              name: "Controllers/",
              type: "folder",
              comment: "Handle requests & return responses",
            },
            {
              name: "Middleware/",
              type: "folder",
              comment: "Auth, role & rate limit middlewares",
            },
            {
              name: "Requests/",
              type: "folder",
              comment: "FormRequest validation classes",
            },
            {
              name: "Resources/",
              type: "folder",
              comment: "API JSON response transformers",
            },
          ],
        },
        {
          name: "Models/",
          type: "folder",
          comment: "Eloquent ORM models",
        },
        {
          name: "Services/",
          type: "folder",
          comment: "Core business logic",
        },
        {
          name: "Repositories/",
          type: "folder",
          comment: "Database query abstraction",
        },
        {
          name: "config/",
          type: "folder",
          comment: "App, DB, Mail, Queue configs",
        },
        {
          name: "database/",
          type: "folder",
          children: [
            {
              name: "migrations/",
              type: "folder",
              comment: "DB table schemas",
            },
            {
              name: "seeders/",
              type: "folder",
              comment: "Dummy / initial data seeders",
            },
          ],
        },
        {
          name: "routes/",
          type: "folder",
          children: [
            {
              name: "api.php",
              type: "file",
              ext: "php",
              comment: "API endpoints",
            },
            {
              name: "web.php",
              type: "file",
              ext: "php",
              comment: "Web routes",
            },
          ],
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Laravel Clean Service Architecture",
      subtitle:
        "Paste into Cursor to scaffold a clean Laravel API with Sanctum auth, FormRequests, Services, and API Resources.",
      prompt: `Build a clean Laravel REST API (or Inertia + React + shadcn/ui app) following this architecture:
- app/Http/Controllers/ -> Thin controllers only
- app/Http/Requests/ -> FormRequest classes for all input validation
- app/Http/Resources/ -> Consistent JSON transformers
- app/Services/ -> All business logic
- app/Repositories/ -> Eloquent query abstraction
- app/Models/ -> Eloquent models with relationships
- routes/api.php -> Versioned /v1 API routes protected with Sanctum middleware

Keep controllers thin, avoid raw SQL where Eloquent fits, and include database migrations + seeders.`,
    },
  },

  springboot: {
    id: "springboot",
    path: "/springboot",
    label: "Spring Boot",
    kind: "Framework",
    title: "Spring Boot (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400",
    accentGradient:
      "from-green-500/10 via-emerald-500/5 to-transparent dark:from-green-500/15",
    accentDot: "bg-green-600",
    whatIsIt:
      "Spring Boot is an enterprise-grade Java backend framework providing auto-configuration, Spring Security, JPA/Hibernate, and proven microservices scalability.",
    howItWorks: [
      {
        title: "1. Controller & DTO Validation",
        description:
          "@RestController validates incoming DTOs using @Valid so raw @Entity classes are never exposed directly.",
      },
      {
        title: "2. Service & Transactions",
        description:
          "@Service holds core business logic and manages @Transactional database boundaries.",
      },
      {
        title: "3. Spring Data JPA Repository",
        description:
          "@Repository interfaces handle database CRUD operations and custom queries cleanly.",
      },
    ],
    strengths: [
      "Enterprise-grade reliability, strict typing, and Spring Security JWT/OAuth2",
      "Dependency Injection (IoC) promotes clean, highly testable layered code",
      "GlobalExceptionHandler (@RestControllerAdvice) ensures uniform error formats",
      "Battle-tested for high-load fintech, banking, and distributed microservices",
    ],
    rawTree: `src/main/
├── java/com/app/
│   ├── config/           # Security, CORS, Swagger, Bean configs
│   ├── controller/       # REST endpoints (@RestController)
│   ├── service/          # Core business logic (@Service)
│   ├── repository/       # JPA / DB layer (@Repository)
│   ├── entity/           # Database entities (@Entity)
│   ├── dto/              # Request & Response DTOs
│   ├── exception/        # GlobalExceptionHandler & custom errors
│   └── Application.java  # Spring Boot main entry point
└── resources/
    └── application.yml   # DB, server port & env configs`,
    tree: {
      name: "src/main/",
      type: "folder",
      children: [
        {
          name: "java/com/app/",
          type: "folder",
          children: [
            {
              name: "config/",
              type: "folder",
              comment: "Security, CORS, Swagger, Bean configs",
            },
            {
              name: "controller/",
              type: "folder",
              comment: "REST endpoints (@RestController)",
            },
            {
              name: "service/",
              type: "folder",
              comment: "Core business logic (@Service)",
            },
            {
              name: "repository/",
              type: "folder",
              comment: "JPA / DB layer (@Repository)",
            },
            {
              name: "entity/",
              type: "folder",
              comment: "Database entities (@Entity)",
            },
            {
              name: "dto/",
              type: "folder",
              comment: "Request & Response DTOs",
            },
            {
              name: "exception/",
              type: "folder",
              comment: "GlobalExceptionHandler & custom errors",
            },
            {
              name: "Application.java",
              type: "file",
              ext: "java",
              comment: "Spring Boot main entry point",
            },
          ],
        },
        {
          name: "resources/",
          type: "folder",
          children: [
            {
              name: "application.yml",
              type: "file",
              ext: "yaml",
              comment: "DB, server port & env configs",
            },
          ],
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Spring Boot Layered REST API",
      subtitle:
        "Paste into Cursor to generate a Java 21 Spring Boot 3 API with Spring Security JWT and clean DTO/Service layers.",
      prompt: `Create a production-ready Spring Boot 3 (Java 21) REST API using this exact package layout:
- config/ (SecurityConfig with JWT, CorsConfig for React/Next frontend, OpenApiConfig)
- controller/ (@RestController endpoints using @Valid DTOs)
- service/ (@Service business logic with @Transactional)
- repository/ (Spring Data JPA repositories)
- entity/ (JPA @Entity classes)
- dto/ (Java record request/response DTOs)
- exception/ (@RestControllerAdvice GlobalExceptionHandler + ApiError response)
- resources/application.yml (profiles, datasource, JPA settings)

Never expose JPA entities directly in controllers. Return clean standardized JSON responses.`,
    },
  },

  flutter: {
    id: "flutter",
    path: "/flutter",
    label: "Flutter",
    kind: "UI Toolkit",
    title: "Flutter (Mobile Universal Structure)",
    badge: "Mobile",
    badgeClass:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
    accentGradient:
      "from-blue-500/10 via-indigo-500/5 to-transparent dark:from-blue-500/15",
    accentDot: "bg-blue-500",
    whatIsIt:
      "Flutter is Google's cross-platform UI toolkit for building natively compiled Android, iOS, Web, and Desktop apps from a single Dart codebase at 60/120fps.",
    howItWorks: [
      {
        title: "1. Everything is a Widget",
        description:
          "Layouts, typography, padding, and animations are all composed through a declarative Widget tree.",
      },
      {
        title: "2. Feature-First Clean Architecture",
        description:
          "Each feature cleanly separates data/ (API & models), domain/ (entities), and presentation/ (UI & Riverpod/Bloc state).",
      },
      {
        title: "3. Impeller Rendering Engine",
        description:
          "Direct GPU rendering delivers smooth animations and pixel-consistent UI across both Android and iOS.",
      },
    ],
    strengths: [
      "Single Dart codebase compiles to native performance on Android and iOS",
      "Stateful Hot Reload makes UI iteration instantaneous",
      "Feature-first Clean Architecture keeps large mobile apps maintainable",
      "Rock-solid production stack with GoRouter, Dio, and Riverpod/Bloc",
    ],
    rawTree: `lib/
├── core/                 # Theme, constants, network (Dio), utils
├── routes/               # GoRouter / app navigation setup
├── shared/
│   └── widgets/          # Common widgets (AppButton, AppInput)
├── features/             # Feature modules (Clean Architecture)
│   ├── auth/
│   │   ├── data/         # Models, API datasource & repository impl
│   │   ├── domain/       # Entities & repository contracts
│   │   └── presentation/ # Screens, widgets & Bloc / Riverpod state
│   └── products/
└── main.dart             # App entry point`,
    tree: {
      name: "lib/",
      type: "folder",
      children: [
        {
          name: "core/",
          type: "folder",
          comment: "Theme, constants, network (Dio), utils",
        },
        {
          name: "routes/",
          type: "folder",
          comment: "GoRouter / app navigation setup",
        },
        {
          name: "shared/",
          type: "folder",
          children: [
            {
              name: "widgets/",
              type: "folder",
              comment: "Common widgets (AppButton, AppInput)",
            },
          ],
        },
        {
          name: "features/",
          type: "folder",
          comment: "Feature modules (Clean Architecture)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "data/",
                  type: "folder",
                  comment: "Models, API datasource & repository impl",
                },
                {
                  name: "domain/",
                  type: "folder",
                  comment: "Entities & repository contracts",
                },
                {
                  name: "presentation/",
                  type: "folder",
                  comment: "Screens, widgets & Bloc / Riverpod state",
                },
              ],
            },
            {
              name: "products/",
              type: "folder",
            },
          ],
        },
        {
          name: "main.dart",
          type: "file",
          ext: "dart",
          comment: "App entry point",
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Flutter Feature-First Clean Architecture",
      subtitle:
        "Paste into Cursor to scaffold a Flutter app with GoRouter, Dio, Riverpod, and Material 3 light/dark themes.",
      prompt: `Build a Flutter mobile app using Dart, GoRouter, Dio, and Riverpod with this exact feature-first Clean Architecture:

lib/
├── core/        (theme/app_theme.dart light & dark, network/dio_client.dart, constants/)
├── routes/      (app_router.dart using GoRouter)
├── shared/      (widgets/app_button.dart, app_input.dart)
├── features/
│   ├── auth/    (data/, domain/, presentation/screens + providers)
│   └── products/
└── main.dart

Use Material 3, default clean light theme with dark mode toggle, null-safe Dart, and strict separation between presentation UI and data layer.`,
    },
  },
};

export const STACK_LIST: ArchitectureSection[] = [
  ARCHITECTURE_SECTIONS.react,
  ARCHITECTURE_SECTIONS.express,
  ARCHITECTURE_SECTIONS.next,
  ARCHITECTURE_SECTIONS.fastapi,
  ARCHITECTURE_SECTIONS.laravel,
  ARCHITECTURE_SECTIONS.springboot,
  ARCHITECTURE_SECTIONS.flutter,
];
