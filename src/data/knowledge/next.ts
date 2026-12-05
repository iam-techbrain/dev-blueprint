import type { StackKnowledge } from "@/types/architecture";

export const nextKnowledge: StackKnowledge = {
  createdBy: "Guillermo Rauch & Vercel (formerly ZEIT)",
  firstReleased: "October 2016",
  language: "TypeScript / JavaScript (React)",
  usedBy: ["Vercel", "TikTok", "Twitch", "Notion", "OpenAI", "Hulu"],
  originTitle: "Why Next.js Was Created",
  originStory:
    "By 2016, React had won frontend developers over, but shipping a production React app was still painful: teams spent days wiring Webpack, Babel, code splitting, routing, and custom Node servers for Server-Side Rendering (SSR). Without SSR, React sent an empty HTML shell that delayed first paint and hurt Google SEO. Guillermo Rauch and the Vercel team created Next.js so React developers could get SSR, file-based routing, and production optimizations with zero config.",
  problemBefore:
    "Client-only React SPAs sent an empty <div id='root'></div> page to browsers and crawlers, hurting search engine ranking and first-load speed, while custom SSR setups were brittle and complex.",
  howItSolved:
    "Next.js pre-renders React on the server (SSR, SSG, ISR, and React Server Components), maps folders in src/app/ directly to routes, and bundles image optimization, font loading, SEO metadata, and API routes together.",
  coreConcepts: [
    {
      title: "App Router & Route Groups",
      summary:
        "Folders inside src/app/ define URLs automatically. Folders wrapped in parentheses like (auth) or (marketing) organize files and share layouts without changing the URL.",
      analogy:
        "Like labeled folders in a filing cabinet where folder names are your website URLs.",
    },
    {
      title: "Server vs. Client Components",
      summary:
        "Components run on the server by default (zero client JS sent, direct DB access). Add 'use client' only on components needing clicks, state, or browser APIs.",
      analogy:
        "Like cooking a meal in the kitchen (Server) and only letting the guest sprinkle salt at the table (Client).",
    },
    {
      title: "Rendering Strategies (SSR, SSG, ISR)",
      summary:
        "Choose per route: Static Generation (SSG) at build time, Server-Side Rendering (SSR) per request, or Incremental Static Regeneration (ISR) to refresh cached pages in the background.",
      analogy:
        "Pre-printed menus (SSG), made-to-order dishes (SSR), or daily specials refreshed every hour (ISR).",
    },
    {
      title: "Server Actions & Route Handlers",
      summary:
        "Run secure server-side mutations directly from forms/buttons with Server Actions, or expose standard REST endpoints inside app/api/*/route.ts.",
      analogy:
        "A built-in direct phone line from your UI straight to your backend logic.",
    },
  ],
  realWorldExampleTitle: "Real-World Example: An E-Commerce Product Page",
  realWorldExample:
    "When a shopper clicks a Google search result for sneakers, Next.js returns complete server-rendered HTML with product photos, title, price, and OpenGraph tags in milliseconds — great for Google SEO and fast mobile screens — while interactive pieces like Size Selector and Add to Cart hydrate cleanly on the client.",
  codeExample: {
    title: "App Router Server Component Page with SEO Metadata",
    filename: "src/app/(marketing)/page.tsx",
    code: `import type { Metadata } from "next";
import { Hero } from "@/features/landing/components/hero";
import { Features } from "@/features/landing/components/features";

export const metadata: Metadata = {
  title: "Acme Cloud — Ship Faster",
  description: "Modern full-stack platform built with Next.js & shadcn/ui.",
};

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Features />
    </main>
  );
}`,
    explanation:
      "Pages stay thin Server Components that export SEO metadata and compose UI from src/features/.",
  },
  ecosystem: [
    { name: "shadcn/ui + Tailwind CSS", role: "Modern accessible UI components" },
    { name: "Prisma / Drizzle ORM", role: "Type-safe SQL database access" },
    { name: "Auth.js / Clerk", role: "Authentication & session management" },
    { name: "Zod", role: "Server Action & API payload validation" },
    { name: "Turbopack", role: "Rust-powered ultra-fast Next.js bundler" },
    { name: "Vercel / Docker", role: "One-click edge or self-hosted deployment" },
  ],
  commonMistakes: [
    {
      mistake: "Putting 'use client' at the top of layout.tsx or every page file.",
      fix: "Keep pages as Server Components and move 'use client' down to small interactive leaf components.",
    },
    {
      mistake: "Fetching your own Next.js API route from a Server Component over HTTP.",
      fix: "Call your database or service function directly inside the Server Component instead.",
    },
    {
      mistake: "Dumping all components, helpers, and business logic inside src/app/.",
      fix: "Keep src/app/ strictly for routing/layouts and organize domain code inside src/features/.",
    },
    {
      mistake: "Exposing secret keys using NEXT_PUBLIC_ prefix.",
      fix: "Only use NEXT_PUBLIC_ for safe browser values; keep secrets server-only.",
    },
  ],
  milestones: [
    { year: "2016", event: "First launched by ZEIT (Vercel) with zero-config React SSR." },
    { year: "2020", event: "Next.js 9.3–10 added SSG, ISR, and built-in Image Optimization." },
    { year: "2022", event: "Next.js 13 unveiled the App Router and Layouts RFC." },
    { year: "2023", event: "App Router, Server Components, and Server Actions stabilized in v13.4–14." },
    { year: "2024+", event: "Next.js 15 introduced React 19 support, Turbopack dev, and explicit caching." },
  ],
  whenToUse: [
    "SEO-critical SaaS landing pages, e-commerce stores, blogs, and content platforms",
    "Full-stack TypeScript web apps needing frontend + backend in a single unified repo",
    "Teams wanting routing, caching, image optimization, and metadata built-in",
  ],
  whenNotToUse: [
    "Purely offline/embedded widgets or desktop Electron shells where Vite + React is simpler",
    "Apps that only need a static client SPA talking to an external backend with zero SEO needs",
  ],
  interviewQA: [
    {
      question: "What is the main difference between React (Vite) and Next.js?",
      answer:
        "React with Vite builds a client-side SPA rendered in the browser. Next.js is a full-stack React framework adding Server Components, SSR/SSG for SEO, file-based routing, and backend routes.",
    },
    {
      question: "When should you use 'use client' in Next.js App Router?",
      answer:
        "Only when a component uses React hooks (useState, useEffect), browser APIs (window, localStorage), or event listeners (onClick, onChange).",
    },
    {
      question: "What is a Route Group like (auth) in src/app/?",
      answer:
        "Wrapping a folder name in parentheses organizes routes and lets them share a dedicated layout.tsx without adding the folder name to the public URL path.",
    },
    {
      question: "What is the difference between SSR and SSG?",
      answer:
        "SSG generates HTML once at build time for maximum speed, while SSR generates fresh HTML on the server for every incoming request when data changes per user.",
    },
  ],
};

export default nextKnowledge;
