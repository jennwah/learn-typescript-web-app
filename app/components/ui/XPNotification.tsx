"use client";

import { useEffect } from "react";
import { useProgress } from "../../hooks/useProgress";

export default function XPNotification() {
  const { xpEvents, clearXPEvent } = useProgress();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2">
      {xpEvents.map((event) => (
        <XPBubble
          key={event.id}
          amount={event.amount}
          onDone={() => clearXPEvent(event.id)}
        />
      ))}
    </div>
  );
}

function XPBubble({ amount, onDone }: { amount: number; onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1200);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="animate-float-up text-lg font-bold text-blue-500 pointer-events-none">
      +{amount} XP
    </div>
  );
}
