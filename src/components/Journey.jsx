import React, { useState } from 'react';
import { commits } from '../data/resume';

const filters = [['all', 'git log'], ['work', 'work'], ['teach', 'teaching'], ['edu', 'education']];

export default function Journey() {
  const [f, setF] = useState('all');
  const shown = commits.filter((c) => f === 'all' || c.type === f);

  return (
    <section id="journey" className="section">
      <h2><span className="grad">Career, as a git log</span></h2>
      <p className="sub">Every role and degree is a commit. Filter the history.</p>
      <div className="row">
        {filters.map(([k, n]) => (
          <button key={k} className="chip" style={{ '--c': '#8338ec' }} aria-pressed={f === k} onClick={() => setF(k)}>{n}</button>
        ))}
      </div>
      <div className="log">
        {shown.map((c) => (
          <div className="commit" key={c.hash} style={{ '--k': c.color }}>
            <div className="dot" />
            <div>
              <span className="hash">commit {c.hash}</span>
              {c.head && <span className="head">HEAD → main</span>}
              <h3>{c.msg}</h3>
              <small>{c.org} · {c.when}</small>
              {c.lines.length > 0 && <ul>{c.lines.map((l) => <li key={l}>{l}</li>)}</ul>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
