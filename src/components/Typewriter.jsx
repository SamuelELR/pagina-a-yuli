import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "../hooks";

export function Typewriter({ text, speed = 22, onDone, className = "", as: Tag = "p" }) {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(reduced ? text.length : 0);
  const done = count >= text.length;

  useEffect(() => {
    setCount(reduced ? text.length : 0);
  }, [text, reduced]);

  useEffect(() => {
    if (done) {
      onDone?.();
      return;
    }
    const id = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(id);
  }, [count, done, speed, onDone]);

  const shown = text.slice(0, count);

  return (
    <Tag className={className} onClick={() => setCount(text.length)}>
      {shown}
      {!done && <span className="caret" aria-hidden="true" />}
    </Tag>
  );
}

export function VerseReveal({ verses, delay = 700, className = "", onDone }) {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(reduced ? verses.length : 0);

  useEffect(() => {
    setShown(reduced ? verses.length : 0);
  }, [verses, reduced]);

  useEffect(() => {
    if (shown >= verses.length) {
      onDone?.();
      return;
    }
    const id = setTimeout(() => setShown((s) => s + 1), delay);
    return () => clearTimeout(id);
  }, [shown, verses.length, delay, onDone]);

  const items = useMemo(() => verses.slice(0, shown), [verses, shown]);

  return (
    <div className={className} onClick={() => setShown(verses.length)}>
      {items.map((line, i) => (
        <p key={`${i}-${line}`} className="verse-line" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
          {line}
        </p>
      ))}
    </div>
  );
}
