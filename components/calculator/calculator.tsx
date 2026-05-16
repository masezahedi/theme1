"use client";

import { useState, useCallback, useEffect } from "react";
import { evaluate } from "mathjs";
import { CalculatorDisplay } from "@/components/calculator/calculator-display";
import { CalculatorButton } from "@/components/calculator/calculator-button";
import { CalculatorHistory } from "@/components/calculator/calculator-history";
import { ModeToggle, type CalculatorMode } from "@/components/calculator/mode-toggle";

export function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [history, setHistory] = useState<string[]>([]);
  const [mode, setMode] = useState<CalculatorMode>("standard");
  const [showHistory, setShowHistory] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [angleMode, setAngleMode] = useState<"deg" | "rad">("deg");

  const calculateResult = useCallback(
    (expr: string): string => {
      try {
        if (!expr.trim()) return "0";
        let processedExpr = expr;

        if (angleMode === "deg") {
          processedExpr = processedExpr
            .replace(/sin\(/g, "sin(pi/180*")
            .replace(/cos\(/g, "cos(pi/180*")
            .replace(/tan\(/g, "tan(pi/180*");
        }

        const evalResult = evaluate(processedExpr);
        const num = Number(evalResult);

        if (isNaN(num)) return "Error";
        if (!isFinite(num)) return "Infinity";

        if (Number.isInteger(num)) return num.toString();
        const formatted = num.toPrecision(12);
        return parseFloat(formatted).toString();
      } catch {
        return "Error";
      }
    },
    [angleMode]
  );

  const handleNumber = useCallback(
    (num: string) => {
      if (hasResult) {
        setExpression(num);
        setResult(num);
        setHasResult(false);
      } else {
        const newExpr = expression + num;
        setExpression(newExpr);
        const preview = calculateResult(newExpr);
        if (preview !== "Error") setResult(preview);
      }
    },
    [expression, hasResult, calculateResult]
  );

  const handleOperator = useCallback(
    (op: string) => {
      setHasResult(false);
      const newExpr = expression + " " + op + " ";
      setExpression(newExpr);
    },
    [expression]
  );

  const handleFunction = useCallback(
    (func: string) => {
      if (hasResult) {
        const newExpr = func + "(" + result + ")";
        setExpression(newExpr);
        const preview = calculateResult(newExpr);
        if (preview !== "Error") setResult(preview);
        setHasResult(false);
      } else {
        const newExpr = expression + func + "(";
        setExpression(newExpr);
      }
    },
    [expression, hasResult, result, calculateResult]
  );

  const handleEquals = useCallback(() => {
    if (!expression) return;
    const res = calculateResult(expression);
    if (res !== "Error") {
      setHistory((prev) => [...prev, `${expression} = ${res}`]);
    }
    setResult(res);
    setHasResult(true);
  }, [expression, calculateResult]);

  const handleClear = useCallback(() => {
    setExpression("");
    setResult("0");
    setHasResult(false);
  }, []);

  const handleBackspace = useCallback(() => {
    if (hasResult) {
      handleClear();
      return;
    }
    const trimmed = expression.trimEnd();
    const newExpr = trimmed.slice(0, -1).trimEnd();
    setExpression(newExpr);
    if (newExpr) {
      const preview = calculateResult(newExpr);
      if (preview !== "Error") setResult(preview);
    } else {
      setResult("0");
    }
  }, [expression, hasResult, handleClear, calculateResult]);

  const handleDecimal = useCallback(() => {
    if (hasResult) {
      setExpression("0.");
      setResult("0.");
      setHasResult(false);
      return;
    }
    const parts = expression.split(/[+\-*/]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes(".")) {
      const newExpr = expression + ".";
      setExpression(newExpr);
    }
  }, [expression, hasResult]);

  const handleParenthesis = useCallback(() => {
    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;

    if (hasResult) {
      setExpression("(");
      setResult("0");
      setHasResult(false);
    } else if (openCount > closeCount) {
      const newExpr = expression + ")";
      setExpression(newExpr);
      const preview = calculateResult(newExpr);
      if (preview !== "Error") setResult(preview);
    } else {
      setExpression(expression + "(");
    }
  }, [expression, hasResult, calculateResult]);

  const handlePercent = useCallback(() => {
    if (expression) {
      const newExpr = "(" + expression + ") / 100";
      const res = calculateResult(newExpr);
      setExpression(newExpr);
      setResult(res);
      setHasResult(true);
    }
  }, [expression, calculateResult]);

  const handlePlusMinus = useCallback(() => {
    if (result && result !== "0" && result !== "Error") {
      const negated = result.startsWith("-") ? result.slice(1) : "-" + result;
      setExpression(negated);
      setResult(negated);
      setHasResult(true);
    }
  }, [result]);

  const handleSquare = useCallback(() => {
    if (expression || hasResult) {
      const base = hasResult ? result : expression;
      const newExpr = "(" + base + ")^2";
      setExpression(newExpr);
      const res = calculateResult(newExpr);
      setResult(res);
      setHasResult(true);
    }
  }, [expression, result, hasResult, calculateResult]);

  const handlePower = useCallback(() => {
    setHasResult(false);
    setExpression(expression + "^");
  }, [expression]);

  const handleFactorial = useCallback(() => {
    if (expression || hasResult) {
      const base = hasResult ? result : expression;
      const newExpr = "(" + base + ")!";
      setExpression(newExpr);
      const res = calculateResult(newExpr);
      setResult(res);
      setHasResult(true);
    }
  }, [expression, result, hasResult, calculateResult]);

  const handleConstant = useCallback(
    (constant: string) => {
      if (hasResult) {
        setExpression(constant);
        setResult(calculateResult(constant));
        setHasResult(false);
      } else {
        const newExpr = expression + constant;
        setExpression(newExpr);
        const preview = calculateResult(newExpr);
        if (preview !== "Error") setResult(preview);
      }
    },
    [expression, hasResult, calculateResult]
  );

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        handleNumber(e.key);
      } else if (e.key === ".") {
        e.preventDefault();
        handleDecimal();
      } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
        e.preventDefault();
        handleOperator(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        handleEquals();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleClear();
      } else if (e.key === "(" || e.key === ")") {
        e.preventDefault();
        handleParenthesis();
      } else if (e.key === "%") {
        e.preventDefault();
        handlePercent();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    handleNumber,
    handleDecimal,
    handleOperator,
    handleEquals,
    handleBackspace,
    handleClear,
    handleParenthesis,
    handlePercent,
  ]);

  const scientificButtons = (
    <div className="grid grid-cols-5 gap-2">
      <CalculatorButton
        label={angleMode === "deg" ? "DEG" : "RAD"}
        onClick={() => setAngleMode((m) => (m === "deg" ? "rad" : "deg"))}
        variant="function"
        ariaLabel="Toggle angle mode"
      />
      <CalculatorButton label="sin" onClick={() => handleFunction("sin")} variant="function" />
      <CalculatorButton label="cos" onClick={() => handleFunction("cos")} variant="function" />
      <CalculatorButton label="tan" onClick={() => handleFunction("tan")} variant="function" />
      <CalculatorButton label="log" onClick={() => handleFunction("log10")} variant="function" />

      <CalculatorButton label="ln" onClick={() => handleFunction("log")} variant="function" />
      <CalculatorButton label="sqrt" onClick={() => handleFunction("sqrt")} variant="function" ariaLabel="Square root" />
      <CalculatorButton label="x^2" onClick={handleSquare} variant="function" ariaLabel="Square" />
      <CalculatorButton label="x^y" onClick={handlePower} variant="function" ariaLabel="Power" />
      <CalculatorButton label="n!" onClick={handleFactorial} variant="function" ariaLabel="Factorial" />

      <CalculatorButton label="pi" onClick={() => handleConstant("pi")} variant="function" ariaLabel="Pi" />
      <CalculatorButton label="e" onClick={() => handleConstant("e")} variant="function" ariaLabel="Euler number" />
      <CalculatorButton label="abs" onClick={() => handleFunction("abs")} variant="function" ariaLabel="Absolute" />
      <CalculatorButton label="exp" onClick={() => handleFunction("exp")} variant="function" ariaLabel="Exponential" />
      <CalculatorButton label="( )" onClick={handleParenthesis} variant="function" ariaLabel="Parenthesis" />
    </div>
  );

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008h-.008v-.008ZM15.75 13.5h.008v.008h-.008V13.5Z" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">Calculator</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Toggle history"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mode Toggle */}
      <ModeToggle mode={mode} onModeChange={setMode} />

      {/* Display */}
      <CalculatorDisplay expression={expression} result={result} history={history} />

      {/* History Panel */}
      {showHistory && (
        <div className="rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm">
          <CalculatorHistory
            history={history}
            onClearHistory={() => setHistory([])}
          />
        </div>
      )}

      {/* Scientific Buttons */}
      {mode === "scientific" && (
        <div className="rounded-xl border border-border/30 bg-card/30 p-2 backdrop-blur-sm">
          {scientificButtons}
        </div>
      )}

      {/* Standard Buttons */}
      <div className="grid grid-cols-4 gap-2">
        <CalculatorButton label="C" onClick={handleClear} variant="clear" ariaLabel="Clear" />
        <CalculatorButton label="+/-" onClick={handlePlusMinus} variant="function" ariaLabel="Toggle sign" />
        <CalculatorButton label="%" onClick={handlePercent} variant="function" />
        <CalculatorButton label="/" onClick={() => handleOperator("/")} variant="operator" ariaLabel="Divide" />

        <CalculatorButton label="7" onClick={() => handleNumber("7")} />
        <CalculatorButton label="8" onClick={() => handleNumber("8")} />
        <CalculatorButton label="9" onClick={() => handleNumber("9")} />
        <CalculatorButton label="*" onClick={() => handleOperator("*")} variant="operator" ariaLabel="Multiply" />

        <CalculatorButton label="4" onClick={() => handleNumber("4")} />
        <CalculatorButton label="5" onClick={() => handleNumber("5")} />
        <CalculatorButton label="6" onClick={() => handleNumber("6")} />
        <CalculatorButton label="-" onClick={() => handleOperator("-")} variant="operator" ariaLabel="Subtract" />

        <CalculatorButton label="1" onClick={() => handleNumber("1")} />
        <CalculatorButton label="2" onClick={() => handleNumber("2")} />
        <CalculatorButton label="3" onClick={() => handleNumber("3")} />
        <CalculatorButton label="+" onClick={() => handleOperator("+")} variant="operator" ariaLabel="Add" />

        <CalculatorButton label="0" onClick={() => handleNumber("0")} span={2} />
        <CalculatorButton label="." onClick={handleDecimal} />
        <CalculatorButton label="=" onClick={handleEquals} variant="equals" />
      </div>

      {/* Backspace */}
      <button
        onClick={handleBackspace}
        className="flex items-center justify-center gap-2 rounded-xl bg-secondary/30 py-2.5 text-sm text-muted-foreground transition-all hover:bg-secondary/50 hover:text-foreground active:scale-[0.98]"
        aria-label="Backspace"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z" />
        </svg>
        Backspace
      </button>
    </div>
  );
}
