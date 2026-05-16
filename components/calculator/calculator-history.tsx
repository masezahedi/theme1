"use client";

interface CalculatorHistoryProps {
  history: string[];
  onClearHistory: () => void;
}

export function CalculatorHistory({
  history,
  onClearHistory,
}: CalculatorHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-muted-foreground/50">
        <svg
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
        <p className="text-sm">No history yet</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          History
        </h3>
        <button
          onClick={onClearHistory}
          className="rounded-md px-2 py-1 text-xs text-destructive/80 transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          Clear
        </button>
      </div>
      <div className="flex max-h-[300px] flex-col-reverse gap-1 overflow-y-auto">
        {history.map((entry, index) => (
          <div
            key={index}
            className="rounded-lg bg-secondary/30 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:bg-secondary/50"
          >
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
}
