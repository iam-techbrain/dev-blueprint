import { Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { STACK_LIST } from "@/data/stacks";

export function Footer() {
  const navigate = useNavigate();

  const frontendAndFullstack = STACK_LIST.filter(
    (s) => s.badge === "Frontend" || s.badge === "Fullstack"
  );
  const backendAndMobile = STACK_LIST.filter(
    (s) => s.badge === "Backend" || s.badge === "Mobile"
  );

  const handleNavigate = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t bg-muted/20">
      <div className="mx-auto max-w-[1400px] px-4 py-10 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="space-y-3 md:col-span-6">
            <button
              type="button"
              onClick={() => handleNavigate("/react")}
              className="flex items-center gap-2.5"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                <Layers className="size-4" />
              </span>
              <span className="text-sm font-bold tracking-tight sm:text-base">
                Dev-Blueprint
              </span>
            </button>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Universal production folder structures, landing page blueprints,
              Cursor prompts, and deep architecture knowledge for modern
              developers.
            </p>
          </div>

          {/* Frontend & Fullstack */}
          <div className="space-y-3 md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Frontend &amp; Fullstack
            </div>
            <ul className="space-y-2">
              {frontendAndFullstack.map((stack) => (
                <li key={stack.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(stack.path)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {stack.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Backend & Mobile */}
          <div className="space-y-3 md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Backend &amp; Mobile
            </div>
            <ul className="space-y-2">
              {backendAndMobile.map((stack) => (
                <li key={stack.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(stack.path)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {stack.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Dev-Blueprint. All rights reserved.</p>
          <p>
            Developed by <span className="font-semibold text-foreground">The Code Brains</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
