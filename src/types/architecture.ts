export type StackId =
  | "react"
  | "express"
  | "next"
  | "fastapi"
  | "laravel"
  | "springboot"
  | "flutter";

export type FileExt = "ts" | "js" | "py" | "php" | "java" | "dart" | "yaml";

export interface TreeNode {
  name: string;
  type: "folder" | "file";
  ext?: FileExt;
  comment?: string;
  children?: TreeNode[];
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface LandingStructure {
  title: string;
  badge: string;
  rawTree: string;
  tree: TreeNode;
}

export interface CursorPromptConfig {
  title: string;
  subtitle: string;
  prompt: string;
}

export interface ArchitectureSection {
  id: StackId;
  path: string;
  label: string;
  title: string;
  badge: string;
  badgeClass: string;
  accentGradient: string;
  accentDot: string;
  whatIsIt: string;
  howItWorks: HowItWorksStep[];
  strengths: string[];
  rawTree: string;
  tree: TreeNode;
  landingStructure?: LandingStructure;
  cursorPrompt: CursorPromptConfig;
}
