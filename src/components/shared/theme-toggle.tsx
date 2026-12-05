import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/shared/theme-provider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      {theme === "dark" ? (
        <>
          <Sun className="size-3.5" />
          Light
        </>
      ) : (
        <>
          <Moon className="size-3.5" />
          Dark
        </>
      )}
    </Button>
  );
}
