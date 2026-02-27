"use client";

import { useState, useCallback } from "react";
import Editor from "react-simple-code-editor";
import { Highlight, themes } from "prism-react-renderer";
import Button from "../ui/Button";
import ConfettiEffect from "../ui/ConfettiEffect";

export interface BossChallengeData {
  moduleId: string;
  title: string;
  description: string;
  steps: {
    instructions: string;
    startingCode: string;
    validation: { pattern: string; flags?: string; message: string }[];
  }[];
}

interface BossChallengeProps {
  challenge: BossChallengeData;
  onComplete: (moduleId: string) => void;
}

export default function BossChallenge({
  challenge,
  onComplete,
}: BossChallengeProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [codes, setCodes] = useState(challenge.steps.map((s) => s.startingCode));
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [completed, setCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const step = challenge.steps[currentStep];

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

  const validateStep = () => {
    const code = codes[currentStep];
    for (const rule of step.validation) {
      const regex = new RegExp(rule.pattern, rule.flags || "");
      if (!regex.test(code)) {
        setFeedback({ type: "error", message: rule.message });
        return;
      }
    }

    if (currentStep < challenge.steps.length - 1) {
      setFeedback({ type: "success", message: "Step complete! Moving to next step..." });
      setTimeout(() => {
        setCurrentStep((s) => s + 1);
        setFeedback(null);
      }, 1000);
    } else {
      setFeedback({ type: "success", message: "Boss challenge defeated! You're amazing!" });
      if (!completed) {
        setCompleted(true);
        setShowConfetti(true);
        onComplete(challenge.moduleId);
      }
    }
  };

  return (
    <div className="space-y-4">
      <ConfettiEffect active={showConfetti} />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{"👾"}</span>
          <h3 className="text-lg font-bold">Boss Challenge: {challenge.title}</h3>
        </div>
        {completed && (
          <span className="text-sm text-emerald-500 font-medium">
            {"✅"} Defeated!
          </span>
        )}
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {challenge.description}
      </p>

      <div className="flex gap-1">
        {challenge.steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              i < currentStep
                ? "bg-emerald-500"
                : i === currentStep
                ? "bg-blue-500"
                : "bg-zinc-200 dark:bg-zinc-700"
            }`}
          />
        ))}
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-lg p-4 text-sm">
        <span className="font-medium">Step {currentStep + 1}:</span>{" "}
        {step.instructions}
      </div>

      <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 code-editor">
        <div className="bg-zinc-800 px-4 py-2 text-xs text-zinc-400">
          TypeScript - Boss Challenge
        </div>
        <Editor
          value={codes[currentStep]}
          onValueChange={(val) =>
            setCodes((c) => c.map((v, i) => (i === currentStep ? val : v)))
          }
          highlight={highlightCode}
          padding={16}
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: 14,
            backgroundColor: "#011627",
            minHeight: 150,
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

      <Button onClick={validateStep}>
        {currentStep < challenge.steps.length - 1
          ? "Complete Step"
          : "Defeat Boss!"}
      </Button>
    </div>
  );
}
