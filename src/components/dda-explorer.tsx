"use client";

import { useState } from "react";

const lanes = [
  {
    word: "Do",
    tone: "text-do",
    line: "The action, named and small enough to start today.",
    body: "Do is the concrete move. Not the identity you want. The next rep, the next call, the next page.",
  },
  {
    word: "Decide",
    tone: "text-decide",
    line: "A choice with a standard, not a wish.",
    body: "Decide cuts the list down. One priority holds. The rest waits.",
  },
  {
    word: "Account",
    tone: "text-account",
    line: "A review against the decision you already made.",
    body: "Account is a person or a practice asking whether the action happened. It is not a public score.",
  },
];

export function DdaExplorer() {
  const [active, setActive] = useState(0);
  const current = lanes[active];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="grid gap-2 lg:col-span-4" role="tablist" aria-label="DDA framework">
        {lanes.map((lane, index) => (
          <button
            key={lane.word}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
            className={`border px-4 py-4 text-left transition-all duration-300 ${index === active ? "translate-x-1 border-ink bg-panel" : "border-line text-muted hover:border-muted"}`}
          >
            <span className={`display block text-4xl ${lane.tone}`}>{lane.word}</span>
            <span className="mt-1 block text-sm">{lane.line}</span>
          </button>
        ))}
      </div>
      <article key={current.word} className="step-in border border-line bg-panel p-8 lg:col-span-8" role="tabpanel">
        <p className={`display text-7xl ${current.tone}`}>{current.word}</p>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{current.body}</p>
      </article>
    </div>
  );
}
