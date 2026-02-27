"use client";

import { useState } from "react";
import Button from "../ui/Button";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizProps {
  questions: QuizQuestion[];
  quizId: string;
  onComplete: (quizId: string, correctCount: number) => void;
}

export default function Quiz({ questions, quizId, onComplete }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQ];
  const isCorrect = selected === question?.correctIndex;

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setAnswered(true);
    if (isCorrect) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
      onComplete(quizId, correctCount);
    }
  };

  if (finished) {
    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
          Quiz Complete!
        </h3>
        <div className="text-center py-8 space-y-4">
          <div className="text-5xl">
            {correctCount === questions.length ? "🎉" : correctCount > questions.length / 2 ? "👏" : "📚"}
          </div>
          <p className="text-xl font-bold">
            {correctCount} / {questions.length} Correct
          </p>
          <p className="text-zinc-500">
            {correctCount === questions.length
              ? "Perfect score! You nailed it!"
              : correctCount > questions.length / 2
              ? "Good job! Keep practicing!"
              : "Keep studying, you'll get there!"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
          Quiz
        </h3>
        <span className="text-sm text-zinc-400">
          Question {currentQ + 1} / {questions.length}
        </span>
      </div>

      <div className="flex gap-1">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full ${
              i < currentQ
                ? "bg-blue-500"
                : i === currentQ
                ? "bg-blue-300"
                : "bg-zinc-200 dark:bg-zinc-700"
            }`}
          />
        ))}
      </div>

      <p className="text-base font-medium">{question.question}</p>

      <div className="space-y-2">
        {question.options.map((option, i) => {
          let optClass =
            "border border-zinc-200 dark:border-zinc-700 rounded-lg p-3 text-sm cursor-pointer transition-all";
          if (answered) {
            if (i === question.correctIndex) {
              optClass +=
                " bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500 text-emerald-700 dark:text-emerald-400";
            } else if (i === selected) {
              optClass +=
                " bg-red-50 dark:bg-red-900/20 border-red-500 text-red-700 dark:text-red-400";
            }
          } else if (i === selected) {
            optClass +=
              " bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-400";
          } else {
            optClass +=
              " hover:bg-zinc-50 dark:hover:bg-zinc-800";
          }

          return (
            <div key={i} className={optClass} onClick={() => handleSelect(i)}>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-medium mr-2">
                {String.fromCharCode(65 + i)}
              </span>
              {option}
            </div>
          );
        })}
      </div>

      {answered && (
        <div
          className={`rounded-lg p-3 text-sm ${
            isCorrect
              ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400"
              : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400"
          }`}
        >
          {isCorrect ? "✅ Correct! " : "❌ Incorrect. "}
          {question.explanation}
        </div>
      )}

      <div className="flex justify-end gap-2">
        {!answered ? (
          <Button onClick={handleSubmit} disabled={selected === null}>
            Submit Answer
          </Button>
        ) : (
          <Button onClick={handleNext}>
            {currentQ < questions.length - 1 ? "Next Question" : "Finish Quiz"}
          </Button>
        )}
      </div>
    </div>
  );
}
