"use client";

import { useState, useCallback } from "react";
import Editor from "react-simple-code-editor";
import { Highlight, themes } from "prism-react-renderer";
import Button from "../ui/Button";

export interface Exercise {
  id: string;
  instructions: string;
  startingCode: string;
  validation: { pattern: string; flags?: string; message: string }[];
  hint?: string;
  solution?: string;
}

interface CodePlaygroundProps {
  exercise: Exercise;
  onComplete: (exerciseId: string) => void;
}

export default function CodePlayground({
  exercise,
  onComplete,
}: CodePlaygroundProps) {
  const [code, setCode] = useState(exercise.startingCode);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [completed, setCompleted] = useState(false);

  const highlightCode = useCallback(
    (codeStr: string) => (
      <Highlight theme={themes.nightOwl} code={codeStr} language="typescript">
        {({ tokens, getLineProps, getTokenProps }) => (
          <>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </>
        )}
      </Highlight>
    ),
    []
  );

  const validateCode = () => {
    for (const rule of exercise.validation) {
      const regex = new RegExp(rule.pattern, rule.flags || "");
      if (!regex.test(code)) {
        setFeedback({ type: "error", message: rule.message });
        return;
      }
    }
    setFeedback({ type: "success", message: "Correct! Great job!" });
    if (!completed) {
      setCompleted(true);
      onComplete(exercise.id);
    }
  };

  const resetCode = () => {
    setCode(exercise.startingCode);
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
          Code Challenge
        </h3>
        {completed && (
          <span className="text-sm text-emerald-500 font-medium">
            {"✅"} Completed
          </span>
        )}
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-lg p-4 text-sm">
        {exercise.instructions}
      </div>

      <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 code-editor">
        <div className="bg-zinc-800 px-4 py-2 text-xs text-zinc-400 flex justify-between items-center">
          <span>TypeScript</span>
          <button
            onClick={resetCode}
            className="hover:text-zinc-200 transition-colors"
          >
            Reset
          </button>
        </div>
        <Editor
          value={code}
          onValueChange={setCode}
          highlight={highlightCode}
          padding={16}
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: 14,
            backgroundColor: "#011627",
            minHeight: 120,
            color: "#d6deeb",
          }}
        />
      </div>

      {feedback && (
        <div
          className={`rounded-lg p-3 text-sm ${
            feedback.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400"
              : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 animate-shake"
          }`}
        >
          {feedback.type === "success" ? "🎉" : "❌"} {feedback.message}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button onClick={validateCode}>Check Answer</Button>
        {exercise.hint && (
          <Button variant="ghost" onClick={() => setShowHint(!showHint)}>
            {showHint ? "Hide Hint" : "Show Hint"}
          </Button>
        )}
        {exercise.solution && (
          <Button variant="ghost" onClick={() => setShowSolution(!showSolution)}>
            {showSolution ? "Hide Solution" : "Show Solution"}
          </Button>
        )}
      </div>

      {showHint && exercise.hint && (
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 text-sm text-amber-700 dark:text-amber-400">
          {"💡"} {exercise.hint}
        </div>
      )}

      {showSolution && exercise.solution && (
        <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
          <div className="bg-zinc-800 px-4 py-2 text-xs text-zinc-400">
            Solution
          </div>
          <Highlight
            theme={themes.nightOwl}
            code={exercise.solution}
            language="typescript"
          >
            {({ style, tokens, getLineProps, getTokenProps }) => (
              <pre className="p-4 text-sm overflow-x-auto" style={{ ...style, margin: 0 }}>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
      )}
    </div>
  );
}
