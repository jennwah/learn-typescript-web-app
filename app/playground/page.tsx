"use client";

import { useState, useCallback } from "react";
import Editor from "react-simple-code-editor";
import { Highlight, themes } from "prism-react-renderer";

const DEFAULT_CODE = `// TypeScript Playground
// Write any TypeScript code here to experiment!

interface User {
  name: string;
  age: number;
  email?: string;
}

function greet(user: User): string {
  return \`Hello, \${user.name}! You are \${user.age} years old.\`;
}

const user: User = {
  name: "TypeScript Learner",
  age: 25,
};

console.log(greet(user));
`;

export default function PlaygroundPage() {
  const [code, setCode] = useState(DEFAULT_CODE);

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

  const handleReset = () => setCode(DEFAULT_CODE);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Playground</h1>
          <p className="text-zinc-500 mt-1">
            Experiment with TypeScript freely
          </p>
        </div>
        <button
          onClick={handleReset}
          className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 code-editor">
        <div className="bg-zinc-800 px-4 py-2 text-xs text-zinc-400 flex items-center justify-between">
          <span>TypeScript</span>
          <span>{code.split("\n").length} lines</span>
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
            minHeight: 400,
            color: "#d6deeb",
          }}
        />
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-lg p-4 text-sm text-zinc-500">
        {"💡"} This is a syntax-highlighted editor for experimenting with
        TypeScript. Use it to practice concepts from the lessons!
      </div>
    </div>
  );
}
