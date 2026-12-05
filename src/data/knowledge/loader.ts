import type { StackId, StackKnowledge } from "@/types/architecture";

const KNOWLEDGE_LOADERS: Record<
  StackId,
  () => Promise<{ default: StackKnowledge }>
> = {
  react: () => import("./react"),
  express: () => import("./express"),
  next: () => import("./next"),
  fastapi: () => import("./fastapi"),
  laravel: () => import("./laravel"),
  springboot: () => import("./springboot"),
  flutter: () => import("./flutter"),
};

export async function loadStackKnowledge(
  stackId: StackId
): Promise<StackKnowledge> {
  const mod = await KNOWLEDGE_LOADERS[stackId]();
  return mod.default;
}
