import React, { useState } from 'react';
import { qa } from '../data/resume';
import Typewriter from './Typewriter';

export default function Ask() {
  const [active, setActive] = useState(null);

  return (
    <section id="ask" className="section">
      <h2><span className="grad">Ask about Sowmya</span></h2>
      <p className="sub">Pick a question. Answers come straight from her resume.</p>
      <div className="ask">
        <div className="row">
          {qa.map(([q], i) => (
            <button key={q} className="chip" style={{ '--c': '#ff006e' }} aria-pressed={active === i} onClick={() => setActive(i)}>{q}</button>
          ))}
        </div>
        <div className="out" aria-live="polite">
          {active === null ? 'Choose a question above.' : (
            <Typewriter text={qa[active][1]} speed={14}>{(typed) => typed}</Typewriter>
          )}
        </div>
      </div>
    </section>
  );
}
