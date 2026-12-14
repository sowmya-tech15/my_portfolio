import React, { useEffect, useRef, useState } from 'react';
import './Education.css';

// Ascending order: SSC -> Intermediate -> B.Tech -> M.Tech
const chapters = [
  { ch: 1, title: '10th Class (SSC)', sub: 'Where it all started', years: '2014', inst: 'St. Mother Teresa E.M School', grade: '9.7', unit: 'CGPA', pct: 97, note: 'Secondary school certificate', color: '#0ea5e9' },
  { ch: 2, title: 'Intermediate (MPC)', sub: 'Maths, Physics, Chemistry', years: '2014 – 2016', inst: 'Vijaya Kranthi Jr. College', grade: '98', unit: 'percent', pct: 98, note: 'A strong base in maths and science', color: '#ff007f' },
  { ch: 3, title: 'B.Tech (CSE)', sub: 'Computer Science Engineering', years: '2016 – 2020', inst: 'Sri Sunflower College of Engineering', grade: '90', unit: 'percent', pct: 90, note: 'Core computer science and programming', color: '#0ea5e9' },
  { ch: 4, title: 'M.Tech (CST)', sub: 'Computer Science & Technology', years: '2024 – 2026', inst: 'C.R. Reddy College of Engineering', grade: '9.2', unit: 'CGPA', pct: 92, note: 'Advanced study in computing and AI', color: '#ff007f' },
];

const achievements = [
  ['🏅', 'Meritorious Certificate: Python Workshop'],
  ['🧠', 'Be10X AI Workshop Certification'],
  ['🤝', 'Volunteer: Andhra Pradesh General Elections 2019'],
];

const Face = ({ cls, color, children }) => (
  <div className={`face ${cls}`} style={color ? { '--c': color } : undefined}>{children}</div>
);

function Ring({ c, on }) {
  return (
    <div className={`ring${on ? ' on' : ''}`} style={{ '--c': c.color, '--off': (327 * (1 - c.pct / 100)).toFixed(1) }}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="trk" cx="60" cy="60" r="52" />
        <circle className="val" cx="60" cy="60" r="52" />
      </svg>
      <div className="ring-in"><span className="gn">{c.grade}</span><span className="gu">{c.unit}</span></div>
    </div>
  );
}

const Cover = ({ back }) => (
  <Face cls={`${back ? 'back' : 'front'} cover`}>
    {back ? (
      <>
        <div className="cv-cap">🎓</div>
        <div className="cv-ttl" style={{ fontSize: 26 }}>Thank you</div>
        <div className="cv-sub">Bala Sowmya Mummareddy</div>
      </>
    ) : (
      <>
        <div className="cv-cap">🎓</div>
        <div className="cv-ttl">Education</div>
        <div className="cv-sub">Building knowledge, achieving dreams</div>
        <div className="cv-hint">Click to open</div>
      </>
    )}
  </Face>
);

const LeftPage = ({ c }) => (
  <Face cls="back" color={c.color}>
    <span className="wm">{c.ch}</span>
    <span className="chap">Chapter {c.ch}</span>
    <h3 className="ttl">{c.title}</h3>
    <span className="yrs">{c.years}</span>
    <p className="sub">{c.sub}</p>
    <span className="pg">{c.ch * 2}</span>
  </Face>
);

const RightPage = ({ c, on }) => (
  <Face cls="front" color={c.color}>
    <span className="ribbon" />
    <h3 className="inst">{c.inst}</h3>
    <Ring c={c} on={on} />
    <p className="nt">{c.note}</p>
    <span className="pg">{c.ch * 2 + 1}</span>
  </Face>
);

const AchLeft = () => (
  <Face cls="back" color="#ff007f">
    <span className="wm">★</span>
    <span className="chap">Chapter 5</span>
    <h3 className="ttl">Beyond the classroom</h3>
    <p className="sub">Certificates and service</p>
  </Face>
);

const AchRight = () => (
  <Face cls="front" color="#0ea5e9">
    <span className="ribbon" />
    <ul className="ach">{achievements.map(([i, t]) => <li key={t}><span>{i}</span>{t}</li>)}</ul>
  </Face>
);

function Book() {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  const leaves = [
    { f: <Cover />, b: <LeftPage c={chapters[0]} /> },
    ...chapters.map((c, i) => ({
      f: <RightPage c={c} on={n === i + 1} />,
      b: i < chapters.length - 1 ? <LeftPage c={chapters[i + 1]} /> : <AchLeft />,
    })),
    { f: <AchRight />, b: <Cover back /> },
  ];
  const T = leaves.length;

  // open to chapter 1 automatically when the book scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setTimeout(() => setN((v) => (v === 0 ? 1 : v)), 700); }
    }, { threshold: 0.55 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const go = (v) => setN(Math.max(0, Math.min(T, v)));
  const onKey = (e) => { if (e.key === 'ArrowRight') go(n + 1); if (e.key === 'ArrowLeft') go(n - 1); };
  const shift = n === 0 ? -0.5 : n === T ? 0.5 : 0;

  return (
    <>
      <div className="bk-wrap" ref={ref} tabIndex={0} onKeyDown={onKey} aria-label="Education book. Use the left and right arrow keys to turn pages.">
        <div className="bk" style={{ transform: `translateX(calc(var(--pw) * ${shift}))` }}>
          <div className={`base l${n > 0 ? ' on' : ''}`} />
          <div className={`base r${n < T ? ' on' : ''}`} />
          {leaves.map((l, i) => (
            <div key={i} className={`leaf${i < n ? ' on' : ''}`} style={{ zIndex: i < n ? i : T - i }} onClick={() => go(i < n ? i : i + 1)}>
              {l.f}{l.b}
            </div>
          ))}
        </div>
      </div>

      <div className="bk-ctl">
        <button className="nav-btn" onClick={() => go(n - 1)} disabled={n === 0} aria-label="Previous page">←</button>
        <div className="dots">
          {Array.from({ length: T + 1 }).map((_, k) => (
            <button key={k} className={`d${n === k ? ' on' : ''}`} onClick={() => go(k)} aria-label={`Go to page ${k + 1}`} />
          ))}
        </div>
        <button className="nav-btn" onClick={() => go(n + 1)} disabled={n === T} aria-label="Next page">→</button>
      </div>
      {/* <p className="hint">Click the pages or use the arrows to turn them</p> */}
    </>
  );
}

// // phones: simple stacked cards
// function Stack() {
//   return (
//     <div className="stk">
//       {chapters.map((c) => (
//         <div className="stk-card" key={c.ch} style={{ '--c': c.color }}>
//           <Ring c={c} on />
//           <div>
//             <div className="chap">Chapter {c.ch} · {c.years}</div>
//             <div className="ttl" style={{ fontSize: 19 }}>{c.title}</div>
//             <div className="sub">{c.inst}</div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

export default function Education() {
  // const [wide, setWide] = useState(window.innerWidth >= 780);
  // useEffect(() => {
  //   const on = () => setWide(window.innerWidth >= 780);
  //   window.addEventListener('resize', on);
  //   return () => window.removeEventListener('resize', on);
  // }, []);

  return (
    <section id="education" className="edu">
      <div className="edu-head">
        <h2>Education Details</h2>
        <p>Building knowledge, achieving dreams</p>
      </div>
      <Book />
    </section>
  );
}
