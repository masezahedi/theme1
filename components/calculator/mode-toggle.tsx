"use client";

import { cn } from "@/lib/utils";

export type CalculatorMode = "standard" | "scientific";

interface ModeToggleProps {
  mode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}

export function ModeToggle({ mode, onModeChange }: ModeToggleProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-secondary/50 p-1">
      <button
        onClick={() => onModeChange("standard")}
        className={cn(
          "rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200",
          mode === "standard"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Standard
      </button>
      <button
        onClick={() => onModeChange("scientific")}
        className={cn(
          "rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200",
          mode === "scientific"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Scientific
      </button>
    </div>
  );
}
