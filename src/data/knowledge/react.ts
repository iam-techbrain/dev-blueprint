import type { StackKnowledge } from "@/types/architecture";

export const reactKnowledge: StackKnowledge = {
  createdBy: "Jordan Walke at Facebook (Meta)",
  firstReleased: "2011 (Internal) • May 2013 (Open Source)",
  language: "JavaScript / TypeScript",
  usedBy: [
    "Meta (Facebook & Instagram)",
    "Netflix",
    "Airbnb",
    "Shopify",
    "Discord",
    "Notion",
  ],
  originTitle: "Why Facebook Created React",
  originStory:
    "In 2011, Facebook's News Feed and Ads Manager were scaling to hundreds of millions of users with live chat, unread counters, likes, and instant notifications all updating on the same screen. Traditional MVC frameworks relied on two-way data binding, so a single data change often triggered a chain reaction of unpredictable DOM updates and hard-to-trace UI bugs. Jordan Walke built an early prototype called FaxJS (later renamed React) to make UI rendering predictable: UI should simply be a pure function of state.",
  problemBefore:
    "With jQuery and two-way MVC binding, developers manually mutated DOM nodes across many files. When one part of the page changed, other widgets went out of sync (like the famous Facebook unread message badge bug) and heavy DOM updates made screens sluggish.",
  howItSolved:
    "React introduced isolated Components, one-way data flow (top-down props), and the Virtual DOM (reconciliation). Whenever state updates, React calculates the minimal diff in memory and updates only the exact changed DOM nodes.",
  coreConcepts: [
    {
      title: "Components & JSX",
      summary:
        "Every part of a webpage — a button, navbar, card, or entire page — is written as an independent JavaScript function returning JSX markup.",
      analogy:
        "Like LEGO bricks: build small bricks once, then snap them together to construct any complex interface.",
    },
    {
      title: "State vs. Props",
      summary:
        "Props are read-only inputs passed from a parent component to a child, while State is private data owned by a component that triggers a re-render when updated.",
      analogy:
        "Props are like arguments passed to a function; State is like a component's personal whiteboard.",
    },
    {
      title: "Virtual DOM & Reconciliation",
      summary:
        "Instead of touching the slow browser DOM on every change, React builds a lightweight JavaScript object tree, compares it with the previous version, and patches only the differences.",
      analogy:
        "Like editing a draft on paper first and changing only one typo on the printed poster instead of reprinting the entire wall.",
    },
    {
      title: "Hooks (useState, useEffect, useMemo)",
      summary:
        "Hooks let functional components hold state, run side effects (like API calls), share reusable logic via custom hooks, and optimize performance without class boilerplate.",
      analogy:
        "Like power outlets you plug into a plain function component to give it memory, timers, or network abilities.",
    },
  ],
  realWorldExampleTitle: "Real-World Example: Liking a Post on a Social Feed",
  realWorldExample:
    "Imagine scrolling a social feed with 50 posts, an open chat box, and a notification bell. When you click Like on Post #12, React does not reload the webpage or re-render the other 49 posts. Only the Like button and counter inside Post #12 update in milliseconds, while your scroll position and active chat input stay completely untouched.",
  codeExample: {
    title: "Interactive Like Counter Component",
    filename: "src/features/posts/components/like-button.tsx",
    code: `import { useState } from "react";

export function LikeButton({ initialCount }: { initialCount: number }) {
  const [likes, setLikes] = useState(initialCount);
  const [liked, setLiked] = useState(false);

  function handleToggle() {
    setLiked((prev) => !prev);
    setLikes((count) => (liked ? count - 1 : count + 1));
  }

  return (
    <button onClick={handleToggle}>
      {liked ? "Liked" : "Like"} ({likes})
    </button>
  );
}`,
    explanation:
      "Only this small button re-renders when clicked — the rest of the page stays untouched.",
  },
  ecosystem: [
    { name: "Vite", role: "Ultra-fast dev server & bundler" },
    { name: "React Router", role: "Client-side multi-page routing" },
    { name: "TanStack Query", role: "Server-state fetching & caching" },
    { name: "Zustand / Redux Toolkit", role: "Global client state management" },
    { name: "Tailwind CSS + shadcn/ui", role: "Accessible modern UI components" },
    { name: "Vitest & Testing Library", role: "Unit and component testing" },
  ],
  commonMistakes: [
    {
      mistake: "Mutating state arrays or objects directly (items.push(x)).",
      fix: "Always create a new copy (setItems([...items, x])) so React detects the change.",
    },
    {
      mistake: "Overusing useEffect for values that can be computed during render.",
      fix: "Compute derived values directly in the render body (const total = price * qty).",
    },
    {
      mistake: "Using array index as the React list key when items can be reordered or deleted.",
      fix: "Always pass a stable unique ID (key={item.id}) to prevent subtle UI state bugs.",
    },
    {
      mistake: "Putting all API calls, UI, and state into one 800-line component.",
      fix: "Split by feature inside src/features/ with small components and custom hooks.",
    },
  ],
  milestones: [
    { year: "2011", event: "First deployed internally on Facebook's News Feed as FaxJS." },
    { year: "2013", event: "Open-sourced by Meta at JSConf US; JSX initially sparked debate." },
    { year: "2017", event: "React Fiber (v16) rewrote the core engine for smoother rendering." },
    { year: "2019", event: "React Hooks (v16.8) replaced bulky class components." },
    { year: "2024+", event: "React 19 added Actions, use(), Server Components, and React Compiler." },
  ],
  whenToUse: [
    "Interactive dashboards, SaaS web apps, admin panels, and rich SPAs",
    "Apps where sections of the screen update frequently without full page reloads",
    "Teams building scalable design systems with TypeScript, Tailwind CSS, and shadcn/ui",
  ],
  whenNotToUse: [
    "Simple static brochure sites where plain HTML/CSS is enough",
    "SEO-heavy marketing/e-commerce sites without SSR (prefer Next.js instead)",
  ],
  interviewQA: [
    {
      question: "Why is React called a library and not a framework?",
      answer:
        "React focuses strictly on building the UI view layer. Unlike full frameworks, it does not force a built-in router, HTTP client, or global state manager — you choose tools like React Router, TanStack Query, or Zustand as needed.",
    },
    {
      question: "What is the Virtual DOM and why is it fast?",
      answer:
        "The Virtual DOM is an in-memory JavaScript representation of the real DOM. React diffs the new tree against the previous one and batches only the minimal required DOM mutations, avoiding expensive full-page reflows.",
    },
    {
      question: "What is the difference between State and Props?",
      answer:
        "Props are external, read-only inputs passed from parent to child. State is internal, mutable data owned by a component that causes a re-render whenever updated via setState/useState.",
    },
    {
      question: "Why do React lists require a unique key prop?",
      answer:
        "Keys help React identify which items were added, changed, or removed during reconciliation so it reuses existing DOM nodes accurately instead of recreating them.",
    },
  ],
};

export default reactKnowledge;
