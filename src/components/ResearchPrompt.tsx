"use client";

import { useState, type CSSProperties } from "react";

/** The same topics are available as fully readable headings in the research section. */
export default function ResearchPrompt({ topics }: { topics: string[] }) {
  const [turn, setTurn] = useState(0);
  const topic = topics[turn % topics.length];
  const style = {
    "--letters": topic.length,
    "--columns": Math.max(...topics.map((text) => text.length)),
  } as CSSProperties;

  return (
    <p className="prompt" aria-hidden="true" style={style}>
      <span className="prompt__symbol">&gt;_</span>
      <span className="prompt__command" lang="en">whoami</span>
      <span className="prompt__separator">{"//"}</span>
      <span className="prompt__output">
        <span
          key={turn}
          className="prompt__topic"
          onAnimationEnd={(event) => {
            if (event.animationName === "type-topic") setTurn((n) => n + 1);
          }}
        >{topic}</span>
        <span className="caret" />
      </span>
    </p>
  );
}
