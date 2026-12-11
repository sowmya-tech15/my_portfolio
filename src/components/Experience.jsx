import React, { useEffect, useRef, useState } from 'react';
import './Experience.css';
import { journey, gapLabel } from '../data/showcase';

const SITES = /(neojobz\.com|yesppm\.com|neohrmz\.com|whiterobe\.in)/g;
const linkify = (text) =>
  text.split(SITES).map((part, i) =>
    i % 2 === 1 ? <a key={i} href={`https://${part}`} target="_blank" rel="noreferrer">{part} ↗</a> : part
  );

export default function Experience() {
  const [a, setA] = useState(0);
  const ref = useRef(null);
  const touched = useRef(false);
  const n = journey.length;

  // when it scrolls into view, walk the road from Classroom to Coderoom
  useEffect(() => {
    const timers = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      for (let i = 1; i < n; i += 1) timers.push(setTimeout(() => { if (!touched.current) setA(i); }, 1100 * i));
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [n]);

  const c = journey[a];

  return (
    <section id="experience" className="jn" style={{ '--mute': '#475569' }}>
      <h2>Professional Journey</h2>
      <p>From the classroom to the coderoom. Click a stop on the road.</p>

      <div className="jn-track" ref={ref}>
        <div className="jn-line"><i style={{ width: `${(a / (n - 1)) * 100}%` }} /></div>
        {journey.map((j, i) => (
          <button key={j.role} className={`jn-node${i <= a ? ' on' : ''}${i === a ? ' cur' : ''}`} style={{ '--c': j.color, left: `${(i / (n - 1)) * 100}%` }} onClick={() => { touched.current = true; setA(i); }} aria-label={`${j.role}, ${j.when}`}>
            <small>{j.zone}</small>
            <span>{j.icon}</span>
            <em>{j.when}</em>
          </button>
        ))}
        <span className="jn-gap">{gapLabel}</span>
      </div>

      <article key={a} className="jn-card" style={{ '--c': c.color }}>
        <div className="jn-top">
          <div>
            <span className="jn-zone">{c.zone}</span>
            <h3>{c.role}</h3>
            <div className="jn-org">{c.org}</div>
          </div>
          <span className="jn-when">{c.when}</span>
        </div>
        <ul>{c.bullets.map((b) => <li key={b}><span>{linkify(b)}</span></li>)}</ul>
        <div className="jn-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </article>
    </section>
  );
}
