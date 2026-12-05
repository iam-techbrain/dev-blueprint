import * as React from "react";
import { Layers, Menu } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { Footer } from "@/components/shared/footer";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { STACK_LIST } from "@/data/stacks";
import { cn } from "@/lib/utils";

const SIDEBAR_GROUPS = ["Frontend", "Fullstack", "Backend", "Mobile"] as const;

export function ArchitectureDocsShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const renderSidebarButtons = (closeOnClick = false) => (
    <div className="space-y-5">
      {SIDEBAR_GROUPS.map((group) => {
        const items = STACK_LIST.filter((stack) => stack.badge === group);
        if (items.length === 0) return null;

        return (
          <div key={group} className="space-y-1.5">
            <div className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {group}
            </div>
            <nav className="flex flex-col gap-1" aria-label={group}>
              {items.map((stack) => {
                const isActive =
                  location.pathname === stack.path ||
                  location.pathname.startsWith(`${stack.path}/`);
                return (
                  <Button
                    key={stack.id}
                    variant={isActive ? "secondary" : "ghost"}
                    onClick={() => {
                      navigate(stack.path);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                      if (closeOnClick) setMobileOpen(false);
                    }}
                    className={cn(
                      "w-full justify-between px-2.5 font-medium",
                      isActive && "font-semibold shadow-xs"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          stack.accentDot
                        )}
                      />
                      {stack.label}
                    </span>
                    <span className="text-[10px] font-normal text-muted-foreground">
                      {stack.kind}
                    </span>
                  </Button>
                );
              })}
            </nav>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Website Top Header */}
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[1400px] items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2.5">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <SheetHeader className="border-b px-4 py-3.5">
                  <SheetTitle className="flex items-center gap-2 text-sm font-semibold">
                    <Layers className="size-4" />
                    DevBlueprint
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="flex-1 p-3">
                  {renderSidebarButtons(true)}
                </ScrollArea>
              </SheetContent>
            </Sheet>

            <button
              type="button"
              onClick={() => navigate("/react")}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                <Layers className="size-4" />
              </span>
              <span className="text-sm font-bold tracking-tight sm:text-base">
                Dev-Blueprint
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Sidebar + Page Content */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-1">
        <aside className="sticky top-15 hidden h-[calc(100vh-3.75rem)] w-60 shrink-0 border-r bg-muted/20 md:block">
          <ScrollArea className="h-full p-3.5">
            {renderSidebarButtons()}
          </ScrollArea>
        </aside>

        <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-4xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Website Footer */}
      <Footer />
    </div>
  );
}
