import React, { useEffect, useState } from 'react';
import './Projects.css';
import { projects } from '../data/showcase';

export default function Projects() {
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);

  // cycle through the projects every 7s until the visitor picks one
  useEffect(() => {
    if (!auto) return undefined;
    const t = setTimeout(() => setA((i) => (i + 1) % projects.length), 7000);
    return () => clearTimeout(t);
  }, [a, auto]);

  const p = projects[a];

  return (
    <section id="projects" className="pj">
      <div className="pj-head">
        <h2>Featured Projects</h2>
        <p>Things I built, from AI products to machine learning research.</p>
      </div>
      <div className="pj-grid">
        <div className="pj-list">
          {projects.map((q, i) => (
            <button key={q.title} className={`pj-item${i === a ? ' on' : ''}${auto ? '' : ' still'}`} style={{ '--c': q.color }} onClick={() => { setAuto(false); setA(i); }}>
              <span className="pj-ic">{q.icon}</span>
              <span><b>{q.title}</b><small>{q.label}</small></span>
              <i className="pj-prog" />
            </button>
          ))}
        </div>
        <div className="pj-stage" style={{ '--c': p.color }}>
          <div className="pj-bar"><span /><span /><span /><em>{p.title}</em></div>
          <div key={`art-${a}`} className="pj-art" dangerouslySetInnerHTML={{ __html: p.art }} />
          <div key={`body-${a}`} className="pj-body">
            <span className="pj-lb">{p.label}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <div className="pj-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
