import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { stats } from '../data/resume';

function CountUp({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.2, onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);

  return <b ref={ref} className="grad">{Number.isInteger(to) ? Math.round(v) : v.toFixed(1)}</b>;
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Highlights">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <CountUp to={s.to} />
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  );
}
