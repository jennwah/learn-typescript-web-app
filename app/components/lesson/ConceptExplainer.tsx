"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import Button from "../ui/Button";

export interface ExplainerStep {
  code: string;
  highlight?: number[];
  explanation: string;
}

interface ConceptExplainerProps {
  steps: ExplainerStep[];
}

export default function ConceptExplainer({ steps }: ConceptExplainerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
          Concept Walkthrough
        </h3>
        <span className="text-sm text-zinc-400">
          Step {currentStep + 1} / {steps.length}
        </span>
      </div>

      <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
        <Highlight theme={themes.nightOwl} code={step.code} language="typescript">
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className="p-4 overflow-x-auto text-sm"
              style={{ ...style, margin: 0 }}
            >
              {tokens.map((line, i) => (
                <div
                  key={i}
                  {...getLineProps({ line })}
                  className={`${
                    step.highlight?.includes(i + 1)
                      ? "bg-blue-500/20 -mx-4 px-4 border-l-2 border-blue-500"
                      : ""
                  }`}
                >
                  <span className="inline-block w-8 text-right mr-4 text-zinc-500 select-none text-xs">
                    {i + 1}
                  </span>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-sm text-blue-800 dark:text-blue-200">
        {step.explanation}
      </div>

      <div className="flex justify-between">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setCurrentStep((s) => s - 1)}
          disabled={currentStep === 0}
        >
          Previous
        </Button>
        <Button
          size="sm"
          onClick={() => setCurrentStep((s) => s + 1)}
          disabled={currentStep === steps.length - 1}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
