import {
  CheckCircle2,
  FolderTree,
  LayoutTemplate,
  Sparkles,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CursorPromptCard } from "@/features/architecture/components/cursor-prompt-card";
import { TreeCard } from "@/features/architecture/components/tree-card";
import { cn } from "@/lib/utils";
import type { ArchitectureSection } from "@/types/architecture";

interface StackPageViewProps {
  section: ArchitectureSection;
}

export function StackPageView({ section }: StackPageViewProps) {
  return (
    <div className="space-y-7 pb-10">
      {/* Hero Overview Card */}
      <Card
        className={cn(
          "overflow-hidden border bg-gradient-to-br shadow-xs",
          section.accentGradient
        )}
      >
        <CardContent className="p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={section.badgeClass}>
              {section.badge}
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              {section.path}
            </Badge>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {section.title}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {section.whatIsIt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              render={<a href="#folder-structure" />}
            >
              <FolderTree className="size-3.5" />
              Folder Structure
            </Button>

            {section.landingStructure && (
              <Button
                variant="outline"
                size="sm"
                render={<a href="#landing-structure" />}
              >
                <LayoutTemplate className="size-3.5" />
                Landing Page Structure
              </Button>
            )}

            <Button size="sm" render={<a href="#cursor-prompt" />}>
              <Sparkles className="size-3.5" />
              Cursor Prompt
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Workflow className="size-4 text-muted-foreground" />
          <h2>How {section.label} Works</h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {section.howItWorks.map((step) => (
            <Card key={step.title} className="py-4 gap-2 shadow-xs">
              <CardHeader className="px-4 pb-0">
                <CardTitle className="text-sm font-semibold">
                  {step.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4">
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Strengths */}
      <Card className="py-4 gap-3 shadow-xs">
        <CardHeader className="px-5 pb-0">
          <CardTitle className="text-sm font-semibold">
            Key Strengths of {section.label}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2.5 px-5 sm:grid-cols-2">
          {section.strengths.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2.5 rounded-lg border bg-muted/25 px-3 py-2.5 text-xs leading-relaxed text-foreground sm:text-[13px]"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{point}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Universal Folder Structure */}
      <TreeCard
        id="folder-structure"
        title={section.title}
        badge="Universal Structure"
        badgeClass={section.badgeClass}
        tree={section.tree}
        rawTree={section.rawTree}
        resetKey={`${section.id}-main`}
      />

      {/* Landing Page Structure (React & Next.js) */}
      {section.landingStructure && (
        <TreeCard
          id="landing-structure"
          title={section.landingStructure.title}
          badge={section.landingStructure.badge}
          badgeClass={section.badgeClass}
          tree={section.landingStructure.tree}
          rawTree={section.landingStructure.rawTree}
          resetKey={`${section.id}-landing`}
        />
      )}

      {/* Copyable Cursor Prompt */}
      <CursorPromptCard
        config={section.cursorPrompt}
        resetKey={section.id}
      />
    </div>
  );
}
