"use client";

interface CalculatorDisplayProps {
  expression: string;
  result: string;
  history: string[];
}

export function CalculatorDisplay({
  expression,
  result,
  history,
}: CalculatorDisplayProps) {
  return (
    <div className="flex flex-col items-end gap-2 rounded-xl bg-secondary/50 p-5 backdrop-blur-sm border border-border/50 min-h-[140px] justify-end overflow-hidden">
      {history.length > 0 && (
        <div className="w-full overflow-hidden">
          <p className="truncate text-right font-mono text-xs text-muted-foreground/60">
            {history[history.length - 1]}
          </p>
        </div>
      )}
      <div className="w-full overflow-x-auto scrollbar-hide">
        <p className="whitespace-nowrap text-right font-mono text-sm text-muted-foreground min-h-[1.25rem]">
          {expression || "\u00A0"}
        </p>
      </div>
      <div className="w-full overflow-x-auto scrollbar-hide">
        <p className="whitespace-nowrap text-right font-mono text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          {result || "0"}
        </p>
      </div>
    </div>
  );
}
