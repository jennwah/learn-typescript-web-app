"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import Button from "../ui/Button";

export interface TypeChallengeData {
  id: string;
  description: string;
  codeTemplate: string;
  blanks: { placeholder: string; answer: string; hint?: string }[];
}

interface TypeChallengeProps {
  challenge: TypeChallengeData;
  onComplete: (id: string) => void;
}

export default function TypeChallenge({
  challenge,
  onComplete,
}: TypeChallengeProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(
    Object.fromEntries(challenge.blanks.map((b) => [b.placeholder, ""]))
  );
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [completed, setCompleted] = useState(false);

  const getFilledCode = () => {
    let code = challenge.codeTemplate;
    for (const blank of challenge.blanks) {
      code = code.replace(
        blank.placeholder,
        answers[blank.placeholder] || blank.placeholder
      );
    }
    return code;
  };

  const handleCheck = () => {
    for (const blank of challenge.blanks) {
      const userAnswer = answers[blank.placeholder].trim();
      if (userAnswer.toLowerCase() !== blank.answer.toLowerCase()) {
        setFeedback({
          type: "error",
          message: `The blank "${blank.placeholder}" is not correct. ${blank.hint || "Try again!"}`,
        });
        return;
      }
    }
    setFeedback({ type: "success", message: "All types correct! Well done!" });
    if (!completed) {
      setCompleted(true);
      onComplete(challenge.id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
          Type Challenge
        </h3>
        {completed && (
          <span className="text-sm text-emerald-500 font-medium">
            {"✅"} Completed
          </span>
        )}
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {challenge.description}
      </p>

      <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
        <Highlight
          theme={themes.nightOwl}
          code={getFilledCode()}
          language="typescript"
        >
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className="p-4 text-sm overflow-x-auto"
              style={{ ...style, margin: 0 }}
            >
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

      <div className="space-y-3">
        {challenge.blanks.map((blank) => (
          <div key={blank.placeholder} className="flex items-center gap-3">
            <code className="text-sm bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded font-mono min-w-[120px]">
              {blank.placeholder}
            </code>
            <span className="text-zinc-400">=</span>
            <input
              type="text"
              value={answers[blank.placeholder]}
              onChange={(e) =>
                setAnswers((a) => ({
                  ...a,
                  [blank.placeholder]: e.target.value,
                }))
              }
              className="flex-1 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-1.5 text-sm bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              placeholder="Type your answer..."
            />
          </div>
        ))}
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

      <Button onClick={handleCheck}>Check Types</Button>
    </div>
  );
}
