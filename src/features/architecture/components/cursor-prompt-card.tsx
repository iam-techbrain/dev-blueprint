import * as React from "react";
import { Check, Copy, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CursorPromptConfig } from "@/types/architecture";

interface CursorPromptCardProps {
  config: CursorPromptConfig;
  resetKey: string;
}

export function CursorPromptCard({ config, resetKey }: CursorPromptCardProps) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setCopied(false);
  }, [resetKey]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(config.prompt);
    } catch {
      const el = document.createElement("textarea");
      el.value = config.prompt;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="cursor-prompt" className="scroll-mt-20">
      <Card className="overflow-hidden border-primary/20 shadow-xs">
        <CardHeader className="flex flex-col gap-3 border-b bg-muted/35 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Sparkles className="size-3" />
                Cursor AI Prompt
              </Badge>
            </div>
            <CardTitle className="text-base">{config.title}</CardTitle>
            <CardDescription>{config.subtitle}</CardDescription>
          </div>

          <Button size="sm" onClick={handleCopy} className="shrink-0">
            {copied ? (
              <Check className="size-3.5" />
            ) : (
              <Copy className="size-3.5" />
            )}
            {copied ? "Prompt Copied!" : "Copy Prompt"}
          </Button>
        </CardHeader>

        <CardContent className="p-0">
          <pre className="whitespace-pre-wrap break-words bg-muted/20 p-4 font-mono text-[12.5px] leading-relaxed text-foreground sm:p-5">
            <code>{config.prompt}</code>
          </pre>
        </CardContent>
      </Card>
    </section>
  );
}
