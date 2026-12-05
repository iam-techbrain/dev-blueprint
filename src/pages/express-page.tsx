import { StackPageView } from "@/features/architecture/components/stack-page-view";
import { ARCHITECTURE_SECTIONS } from "@/data/stacks";

export function ExpressPage() {
  return <StackPageView section={ARCHITECTURE_SECTIONS.express} />;
}
