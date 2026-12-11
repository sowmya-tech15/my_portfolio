import { useEffect, useState } from 'react';

// Render-prop typewriter: <Typewriter text="...">{(typed, done) => ...}</Typewriter>
export default function Typewriter({ text, speed = 22, children }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(text.length);
      return undefined;
    }
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) { clearInterval(id); return v; }
        return v + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return children(text.slice(0, n), n >= text.length);
}
