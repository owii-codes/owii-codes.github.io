import { useEffect, useState } from "react";

// Lightweight replacement for the typewriter-effect package.
export default function Typewriter({ words, typeMs = 70, deleteMs = 35, holdMs = 1600 }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const word = words[i % words.length];

    if (reduce) {
      setText(word);
      const t = setTimeout(() => setI((n) => n + 1), holdMs + 1200);
      return () => clearTimeout(t);
    }

    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = holdMs;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => n + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typeMs, deleteMs, holdMs]);

  return (
    <span className="typewriter" aria-live="off">
      {text}
      <span className="typewriter__caret" aria-hidden />
    </span>
  );
}
