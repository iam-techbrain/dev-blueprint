import { StackPageView } from "@/features/architecture/components/stack-page-view";
import { ARCHITECTURE_SECTIONS } from "@/features/architecture/data";

export function NextPage() {
  return <StackPageView section={ARCHITECTURE_SECTIONS.next} />;
}
