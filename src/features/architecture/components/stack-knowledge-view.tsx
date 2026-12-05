import * as React from "react";
import {
  AlertTriangle,
  Boxes,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  HelpCircle,
  History,
  Layers,
  Lightbulb,
  Pause,
  Play,
  Square,
  User,
  Volume2,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ArchitectureSection, StackKnowledge } from "@/types/architecture";

interface StackKnowledgeViewProps {
  section: ArchitectureSection;
  knowledge: StackKnowledge;
}

type SpeechStatus = "idle" | "playing" | "paused";

interface SpeechSegment {
  id: string;
  label: string;
  text: string;
}

const SPEEDS = [0.9, 1, 1.2] as const;

export default function StackKnowledgeView({
  section,
  knowledge,
}: StackKnowledgeViewProps) {
  const [speechStatus, setSpeechStatus] = React.useState<SpeechStatus>("idle");
  const [activeSegmentId, setActiveSegmentId] = React.useState<string | null>(
    null
  );
  const [rate, setRate] = React.useState<number>(1);
  const [codeCopied, setCodeCopied] = React.useState(false);

  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const segments = React.useMemo<SpeechSegment[]>(
    () => [
      {
        id: "facts",
        label: "Overview & Facts",
        text: `${section.label}. Created by ${knowledge.createdBy}. First released in ${knowledge.firstReleased}. ${section.whatIsIt}`,
      },
      {
        id: "origin",
        label: "Origin Story",
        text: `${knowledge.originTitle}. ${knowledge.originStory} The problem before: ${knowledge.problemBefore} How ${section.label} solved it: ${knowledge.howItSolved}`,
      },
      {
        id: "concepts",
        label: "Core Concepts",
        text: `Core concepts of ${section.label}. ${knowledge.coreConcepts
          .map((c) => `${c.title}. ${c.summary} Think of it like this: ${c.analogy}`)
          .join(" ")}`,
      },
      {
        id: "example",
        label: "Real-World Example",
        text: `${knowledge.realWorldExampleTitle}. ${knowledge.realWorldExample}`,
      },
      {
        id: "mistakes",
        label: "Common Mistakes",
        text: `Common mistakes to avoid in ${section.label}. ${knowledge.commonMistakes
          .map((m) => `Avoid: ${m.mistake} Instead: ${m.fix}`)
          .join(" ")}`,
      },
      {
        id: "timeline",
        label: "Evolution Timeline",
        text: `Evolution timeline. ${knowledge.milestones
          .map((m) => `In ${m.year}: ${m.event}`)
          .join(" ")}`,
      },
      {
        id: "when",
        label: "When to Use",
        text: `When should you use ${section.label}? ${knowledge.whenToUse.join(". ")}. When to avoid: ${knowledge.whenNotToUse.join(". ")}.`,
      },
      {
        id: "interview",
        label: "Interview Q&A",
        text: `Top interview questions for ${section.label}. ${knowledge.interviewQA
          .map((qa) => `Question: ${qa.question} Answer: ${qa.answer}`)
          .join(" ")}`,
      },
    ],
    [section, knowledge]
  );

  const stopSpeech = React.useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus("idle");
    setActiveSegmentId(null);
  }, [speechSupported]);

  React.useEffect(() => {
    stopSpeech();
    setCodeCopied(false);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [section.id, stopSpeech]);

  const speakFromIndex = React.useCallback(
    (startIndex: number, playbackRate: number) => {
      if (!speechSupported) return;
      window.speechSynthesis.cancel();

      const remaining = segments.slice(startIndex);
      if (remaining.length === 0) {
        setSpeechStatus("idle");
        setActiveSegmentId(null);
        return;
      }

      setSpeechStatus("playing");

      remaining.forEach((seg, idx) => {
        const utterance = new SpeechSynthesisUtterance(seg.text);
        utterance.lang = "en-US";
        utterance.rate = playbackRate;
        utterance.onstart = () => {
          setActiveSegmentId(seg.id);
        };
        utterance.onend = () => {
          if (idx === remaining.length - 1) {
            setSpeechStatus("idle");
            setActiveSegmentId(null);
          }
        };
        utterance.onerror = () => {
          setSpeechStatus("idle");
          setActiveSegmentId(null);
        };
        window.speechSynthesis.speak(utterance);
      });
    },
    [segments, speechSupported]
  );

  const handlePlayOrPause = () => {
    if (!speechSupported) return;

    if (speechStatus === "playing") {
      window.speechSynthesis.pause();
      setSpeechStatus("paused");
    } else if (speechStatus === "paused") {
      window.speechSynthesis.resume();
      setSpeechStatus("playing");
    } else {
      speakFromIndex(0, rate);
    }
  };

  const handleSpeedChange = (nextRate: number) => {
    setRate(nextRate);
    if (speechStatus === "playing" || speechStatus === "paused") {
      const currentIndex = Math.max(
        0,
        segments.findIndex((s) => s.id === activeSegmentId)
      );
      speakFromIndex(currentIndex, nextRate);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(knowledge.codeExample.code);
    } catch {
      const el = document.createElement("textarea");
      el.value = knowledge.codeExample.code;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 1600);
  };

  const activeSegmentLabel = segments.find(
    (s) => s.id === activeSegmentId
  )?.label;

  return (
    <div className="space-y-6">
      {/* Audio Listen Player Card */}
      <Card className="border-primary/20 bg-muted/25 py-0 shadow-xs">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Volume2 className="size-4" />
            </span>
            <div>
              <div className="text-sm font-semibold">
                Listen to {section.label} Complete Guide
              </div>
              <div className="text-xs text-muted-foreground">
                {!speechSupported
                  ? "Audio playback is not supported in this browser."
                  : speechStatus === "playing" && activeSegmentLabel
                    ? `Reading aloud: ${activeSegmentLabel}...`
                    : speechStatus === "paused"
                      ? "Paused — click Resume to continue listening."
                      : "Listen to the full story, core concepts, examples, mistakes, timeline, and interview Q&A."}
              </div>
            </div>
          </div>

          {speechSupported && (
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" onClick={handlePlayOrPause}>
                {speechStatus === "playing" ? (
                  <>
                    <Pause className="size-3.5" />
                    Pause
                  </>
                ) : speechStatus === "paused" ? (
                  <>
                    <Play className="size-3.5" />
                    Resume
                  </>
                ) : (
                  <>
                    <Play className="size-3.5" />
                    Listen
                  </>
                )}
              </Button>

              {speechStatus !== "idle" && (
                <Button variant="outline" size="sm" onClick={stopSpeech}>
                  <Square className="size-3" />
                  Stop
                </Button>
              )}

              <div className="flex items-center rounded-md border bg-background p-0.5">
                {SPEEDS.map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => handleSpeedChange(spd)}
                    className={cn(
                      "rounded px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                      rate === spd
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Facts Grid */}
      <div
        className={cn(
          "grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 rounded-xl transition-all",
          activeSegmentId === "facts" && "ring-2 ring-primary/40 p-1"
        )}
      >
        <Card className="py-4 gap-1.5 shadow-xs">
          <CardHeader className="px-4 pb-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <User className="size-3.5" />
              Created By
            </div>
          </CardHeader>
          <CardContent className="px-4">
            <p className="text-sm font-semibold leading-snug">
              {knowledge.createdBy}
            </p>
          </CardContent>
        </Card>

        <Card className="py-4 gap-1.5 shadow-xs">
          <CardHeader className="px-4 pb-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Calendar className="size-3.5" />
              First Released
            </div>
          </CardHeader>
          <CardContent className="px-4">
            <p className="text-sm font-semibold leading-snug">
              {knowledge.firstReleased}
            </p>
          </CardContent>
        </Card>

        <Card className="py-4 gap-1.5 shadow-xs">
          <CardHeader className="px-4 pb-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Code2 className="size-3.5" />
              Language
            </div>
          </CardHeader>
          <CardContent className="px-4">
            <p className="text-sm font-semibold leading-snug">
              {knowledge.language}
            </p>
          </CardContent>
        </Card>

        <Card className="py-4 gap-1.5 shadow-xs">
          <CardHeader className="px-4 pb-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Building2 className="size-3.5" />
              Used By
            </div>
          </CardHeader>
          <CardContent className="px-4">
            <p className="text-xs font-medium leading-relaxed text-foreground">
              {knowledge.usedBy.join(", ")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Origin Story + Problem vs Solution */}
      <Card
        className={cn(
          "shadow-xs transition-all",
          activeSegmentId === "origin" && "ring-2 ring-primary/40"
        )}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">{knowledge.originTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {knowledge.originStory}
          </p>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="rounded-lg border bg-muted/25 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                The Problem Before
              </div>
              <p className="text-xs leading-relaxed text-foreground sm:text-[13.5px]">
                {knowledge.problemBefore}
              </p>
            </div>

            <div className="rounded-lg border bg-muted/25 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                How {section.label} Solved It
              </div>
              <p className="text-xs leading-relaxed text-foreground sm:text-[13.5px]">
                {knowledge.howItSolved}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Core Concepts Explained Simply */}
      <Card
        className={cn(
          "shadow-xs transition-all",
          activeSegmentId === "concepts" && "ring-2 ring-primary/40"
        )}
      >
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Layers className="size-4 text-muted-foreground" />
            Core Concepts Explained Simply
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {knowledge.coreConcepts.map((concept) => (
            <div
              key={concept.title}
              className="rounded-lg border bg-muted/20 p-4 space-y-2"
            >
              <div className="text-sm font-semibold text-foreground">
                {concept.title}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                {concept.summary}
              </p>
              <div className="rounded-md bg-background/80 border px-3 py-2 text-xs text-foreground/90">
                <span className="font-semibold">Simple analogy: </span>
                {concept.analogy}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Simple Real-World Example */}
      <Card
        className={cn(
          "border-amber-500/25 bg-amber-500/[0.04] shadow-xs transition-all",
          activeSegmentId === "example" && "ring-2 ring-primary/40"
        )}
      >
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Lightbulb className="size-4 text-amber-600 dark:text-amber-400" />
            {knowledge.realWorldExampleTitle}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/90">
            {knowledge.realWorldExample}
          </p>
        </CardContent>
      </Card>

      {/* Quick Code Example */}
      <Card className="overflow-hidden py-0 gap-0 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-4 py-3">
          <div className="space-y-0.5">
            <div className="text-sm font-semibold">
              {knowledge.codeExample.title}
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              {knowledge.codeExample.filename}
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleCopyCode}>
            {codeCopied ? (
              <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="size-3.5" />
            )}
            {codeCopied ? "Copied" : "Copy Code"}
          </Button>
        </div>

        <pre className="overflow-x-auto bg-muted/20 p-4 font-mono text-[12.5px] leading-relaxed text-foreground">
          <code>{knowledge.codeExample.code}</code>
        </pre>

        <div className="border-t bg-background px-4 py-2.5 text-xs text-muted-foreground">
          {knowledge.codeExample.explanation}
        </div>
      </Card>

      {/* Ecosystem & Popular Tools */}
      <Card className="shadow-xs">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Boxes className="size-4 text-muted-foreground" />
            Popular Ecosystem &amp; Tools
          </CardTitle>
          <CardDescription>
            Libraries and tools developers commonly pair with {section.label} in
            production.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {knowledge.ecosystem.map((tool) => (
            <div
              key={tool.name}
              className="rounded-lg border bg-muted/20 px-3.5 py-2.5 space-y-0.5"
            >
              <div className="text-sm font-semibold text-foreground">
                {tool.name}
              </div>
              <div className="text-xs text-muted-foreground">{tool.role}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Common Mistakes to Avoid */}
      <Card
        className={cn(
          "shadow-xs transition-all",
          activeSegmentId === "mistakes" && "ring-2 ring-primary/40"
        )}
      >
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertTriangle className="size-4 text-amber-600 dark:text-amber-400" />
            Common Mistakes &amp; Best Practices
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {knowledge.commonMistakes.map((item) => (
            <div
              key={item.mistake}
              className="grid grid-cols-1 gap-2 rounded-lg border bg-muted/15 p-3.5 md:grid-cols-2"
            >
              <div className="flex items-start gap-2 text-xs leading-relaxed sm:text-[13px]">
                <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>
                  <strong className="font-semibold">Mistake: </strong>
                  {item.mistake}
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs leading-relaxed sm:text-[13px]">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  <strong className="font-semibold">Better way: </strong>
                  {item.fix}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Evolution Timeline */}
      <Card
        className={cn(
          "shadow-xs transition-all",
          activeSegmentId === "timeline" && "ring-2 ring-primary/40"
        )}
      >
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <History className="size-4 text-muted-foreground" />
            Evolution Timeline
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {knowledge.milestones.map((item) => (
            <div
              key={item.year}
              className="flex flex-col gap-1.5 rounded-lg border bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <Badge
                variant="outline"
                className={cn("w-fit font-mono text-xs", section.badgeClass)}
              >
                {item.year}
              </Badge>
              <p className="text-sm text-foreground">{item.event}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* When to Use vs. When Not to Use */}
      <div
        className={cn(
          "grid grid-cols-1 gap-4 md:grid-cols-2 rounded-xl transition-all",
          activeSegmentId === "when" && "ring-2 ring-primary/40 p-1"
        )}
      >
        <Card className="shadow-xs">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              When to Use {section.label}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {knowledge.whenToUse.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              When to Consider Alternatives
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {knowledge.whenNotToUse.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground sm:text-sm"
              >
                <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Interview & Viva Questions */}
      <Card
        className={cn(
          "shadow-xs transition-all",
          activeSegmentId === "interview" && "ring-2 ring-primary/40"
        )}
      >
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <HelpCircle className="size-4 text-muted-foreground" />
            Top Interview Questions &amp; Answers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {knowledge.interviewQA.map((qa, index) => (
            <div
              key={qa.question}
              className="rounded-lg border bg-muted/20 p-4 space-y-1.5"
            >
              <div className="text-sm font-semibold text-foreground">
                Q{index + 1}. {qa.question}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13.5px]">
                {qa.answer}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
