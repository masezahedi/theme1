"use client";

import { cn } from "@/lib/utils";

type ButtonVariant = "number" | "operator" | "function" | "equals" | "clear";

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  variant?: ButtonVariant;
  span?: number;
  ariaLabel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  number:
    "bg-secondary hover:bg-secondary/80 text-foreground active:bg-secondary/60",
  operator:
    "bg-primary/15 hover:bg-primary/25 text-primary active:bg-primary/35 border-primary/20",
  function:
    "bg-muted hover:bg-muted/80 text-muted-foreground active:bg-muted/60",
  equals:
    "bg-primary hover:bg-primary/90 text-primary-foreground active:bg-primary/80 shadow-lg shadow-primary/25",
  clear:
    "bg-destructive/15 hover:bg-destructive/25 text-destructive active:bg-destructive/35",
};

export function CalculatorButton({
  label,
  onClick,
  variant = "number",
  span = 1,
  ariaLabel,
}: CalculatorButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel || label}
      className={cn(
        "flex items-center justify-center rounded-xl border border-border/30 font-mono text-base font-medium transition-all duration-150 ease-out select-none",
        "h-14 md:h-16",
        "hover:scale-[1.02] active:scale-[0.97]",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
        variantStyles[variant],
        span === 2 && "col-span-2"
      )}
    >
      {label}
    </button>
  );
}
