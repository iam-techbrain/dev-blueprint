import type { StackKnowledge } from "@/types/architecture";

export const flutterKnowledge: StackKnowledge = {
  createdBy: "Google (Eric Seidel & Team)",
  firstReleased: "2015 (Sky) • December 2018 (v1.0)",
  language: "Dart",
  usedBy: ["Google Pay", "Alibaba", "BMW", "eBay Motors", "Nubank", "Toyota"],
  originTitle: "Why Flutter Was Created",
  originStory:
    "For years, building mobile apps meant maintaining two completely separate codebases — Kotlin/Java for Android and Swift/Objective-C for iOS — doubling engineering cost and causing features to drift out of sync. Early cross-platform tools either wrapped slow HTML web views or depended on a JavaScript bridge to native components, leading to laggy scrolling and inconsistent layouts. Google built Flutter to compile a single Dart codebase straight to native ARM machine code and draw every pixel directly on the GPU.",
  problemBefore:
    "Separate Android and iOS teams doubled cost and slowed releases, while bridge-based or web-view hybrid apps struggled with dropped frames and platform-specific UI glitches.",
  howItSolved:
    "Flutter compiles ahead-of-time (AOT) to native machine code and paints its own widgets via its GPU rendering engine (Skia / Impeller) with no JS bridge — achieving smooth 60/120fps animations and identical UI everywhere.",
  coreConcepts: [
    {
      title: "Everything is a Widget",
      summary:
        "Text, buttons, padding, layout rows, themes, and animations are all composable widgets combined into a declarative widget tree.",
      analogy:
        "Like nesting Russian dolls where each wrapper adds layout, styling, or behavior.",
    },
    {
      title: "StatelessWidget vs. StatefulWidget",
      summary:
        "StatelessWidget renders immutable UI from constructor props, while StatefulWidget holds mutable State (or pairs with Riverpod/Bloc) to rebuild UI when data changes.",
      analogy:
        "A printed poster (Stateless) versus a digital scoreboard that updates live (Stateful).",
    },
    {
      title: "Hot Reload & AOT Compilation",
      summary:
        "During development, Dart's JIT compiler injects code edits in under a second without losing app state; in production, AOT compiles straight to fast native ARM binaries.",
      analogy:
        "Instant clay sculpting while designing, then firing into solid ceramic for production.",
    },
    {
      title: "Feature-First Clean Architecture",
      summary:
        "Organizing lib/features/<name>/ into data/ (API & models), domain/ (entities), and presentation/ (screens & Riverpod/Bloc) keeps large mobile apps cleanly testable.",
      analogy:
        "Keeping engine parts, wiring, and dashboard controls in separate compartments.",
    },
  ],
  realWorldExampleTitle: "Real-World Example: A Cross-Platform Payments App",
  realWorldExample:
    "Google Pay rebuilt its mobile app in Flutter so one shared Dart codebase powers QR scanning, smooth payment confirmation animations, and transaction feeds identically across both Android and iOS — eliminating duplicate platform work while maintaining native responsiveness.",
  codeExample: {
    title: "Clean Reusable Flutter Widget",
    filename: "lib/shared/widgets/app_button.dart",
    code: `import 'package:flutter/material.dart';

class AppButton extends StatelessWidget {
  final String label;
  final VoidCallback onPressed;

  const AppButton({
    super.key,
    required this.label,
    required this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      onPressed: onPressed,
      child: Text(label),
    );
  }
}`,
    explanation:
      "const constructors allow Flutter to skip rebuilding unchanged widgets, keeping frames smooth at 60/120fps.",
  },
  ecosystem: [
    { name: "Riverpod / Flutter Bloc", role: "Predictable, testable state management" },
    { name: "GoRouter", role: "Official declarative & deep-link routing" },
    { name: "Dio", role: "HTTP client with interceptors & token refresh" },
    { name: "Freezed", role: "Immutable models & JSON serialization codegen" },
    { name: "Hive / Drift (SQLite)", role: "Fast offline local storage & databases" },
    { name: "Firebase / Supabase", role: "Auth, push notifications & realtime sync" },
  ],
  commonMistakes: [
    {
      mistake: "Calling APIs or heavy logic directly inside the build() method.",
      fix: "Move API calls into Riverpod providers, Blocs, or initState() — build() must stay pure and fast.",
    },
    {
      mistake: "Forgetting const on static widgets, causing unnecessary widget tree rebuilds.",
      fix: "Add const wherever possible so Flutter caches and reuses static widget instances.",
    },
    {
      mistake: "Building massive 1,000-line screen widgets without extracting smaller widgets.",
      fix: "Extract small StatelessWidgets so only tiny subtrees rebuild when state updates.",
    },
    {
      mistake: "Neglecting to dispose TextEditingController or AnimationController.",
      fix: "Always call controller.dispose() inside dispose() to prevent memory leaks.",
    },
  ],
  milestones: [
    { year: "2015", event: "First unveiled at Dart Developer Summit under the codename 'Sky'." },
    { year: "2018", event: "Flutter 1.0 stable launched by Google for Android and iOS." },
    { year: "2021", event: "Flutter 2 added sound null safety and Web/Desktop support." },
    { year: "2023", event: "Material 3 became default and Impeller preview launched on iOS." },
    { year: "2024+", event: "Impeller became default across iOS and modern Android for jank-free rendering." },
  ],
  whenToUse: [
    "Shipping Android and iOS mobile apps simultaneously from one team and one codebase",
    "Apps needing custom branded UI, smooth animations, and pixel-consistent design",
    "Startups and enterprises wanting native speed with ultra-fast Hot Reload iteration",
  ],
  whenNotToUse: [
    "SEO-heavy public websites or content blogs (prefer Next.js over Flutter Web)",
    "Tiny native OS-extension apps (like watch faces or ultra-small widgets) where binary size is critical",
  ],
  interviewQA: [
    {
      question: "How does Flutter achieve native performance without a JavaScript bridge?",
      answer:
        "Dart compiles Ahead-of-Time (AOT) into native ARM machine code and renders widgets directly onto the GPU via its Impeller/Skia engine, avoiding the serialization bottleneck of a JS bridge.",
    },
    {
      question: "What is the difference between Hot Reload and Hot Restart?",
      answer:
        "Hot Reload injects updated code into the running Dart VM in milliseconds while preserving current app state. Hot Restart restarts the app from scratch and resets all state.",
    },
    {
      question: "Why does Flutter have three trees: Widget, Element, and RenderObject?",
      answer:
        "Widgets are lightweight immutable blueprints, Elements manage lifecycle and link blueprints to state, and RenderObjects handle actual layout sizing and GPU painting efficiently.",
    },
    {
      question: "Why should you use const widgets in Flutter?",
      answer:
        "Marking widgets as const lets Dart canonicalize them at compile time so Flutter skips recreating and diffing unchanged subtrees during rebuilds.",
    },
  ],
};

export default flutterKnowledge;
