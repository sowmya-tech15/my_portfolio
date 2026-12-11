import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

const groups = [
  { id: 'front', label: 'Frontend', color: '#0ea5e9', x: 22, y: 14, used: 'Used at neojobz.com, yesppm.com', skills: ['React', 'Angular', 'HTML', 'CSS', 'JavaScript'] },
  { id: 'back', label: 'Backend & Databases', color: '#ff007f', x: 70, y: 32, used: 'Used at neohrmz.com, whiterobe.in', skills: ['Node.js', 'Express.js', 'REST APIs', 'API Design', 'Server-Side Validation', 'SQL', 'PL/SQL', 'MongoDB'] },
  { id: 'lang', label: 'Languages & CS Basics', color: '#0ea5e9', x: 30, y: 50, used: 'Taught for three years', skills: ['Java', 'Python', 'C', 'C++', 'Data Structures', 'OOP'] },
  { id: 'ai', label: 'AI & Delivery', color: '#ff007f', x: 72, y: 68, used: 'Used in SOWRA and live deployments', skills: ['Prompt Engineering', 'AI Integration (API keys)', 'Git', 'GitHub', 'Postman', 'Cloudflare', 'Vercel'] },
  { id: 'lead', label: 'Leadership', color: '#0ea5e9', x: 30, y: 86, used: 'Head of Department, 2021 – 2023', skills: ['Leadership', 'Team Collaboration', 'Communication', 'Technical Mentoring'] },
];

export default function Skills() {
  const [active, setActive] = useState(1);
  const [wide, setWide] = useState(window.innerWidth > 900);
  const [line, setLine] = useState(null);
  const wrap = useRef(null);
  const nodes = useRef([]);
  const pills = useRef([]);

  useEffect(() => {
    const on = () => setWide(window.innerWidth > 900);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  // measure the real node and pill positions so the laser always lands exactly on the pill
  useLayoutEffect(() => {
    if (!wide) return undefined;
    const calc = () => {
      if (!wrap.current || !nodes.current[active] || !pills.current[active]) return;
      const w = wrap.current.getBoundingClientRect();
      const a = nodes.current[active].getBoundingClientRect();
      const b = pills.current[active].getBoundingClientRect();
      setLine({ x1: a.left + a.width / 2 - w.left, y1: a.top + a.height / 2 - w.top, x2: b.left - w.left, y2: b.top + b.height / 2 - w.top });
    };
    calc();
    const t = setTimeout(calc, 350);
    window.addEventListener('resize', calc);
    return () => { clearTimeout(t); window.removeEventListener('resize', calc); };
  }, [active, wide]);

  const g = groups[active];

  const S = {
    section: { maxWidth: '1140px', margin: '40px auto', padding: '60px 24px', color: '#334155' },
    title: { fontSize: '42px', fontWeight: 900, letterSpacing: '-1.5px', display: 'inline-block', background: 'linear-gradient(to right, #0ea5e9, #ff007f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
    radar: { flex: '1.1', height: '480px', background: 'rgba(255,255,255,0.4)', border: '1px solid #e2e8f0', borderRadius: '24px', position: 'relative' },
    node: (x, y, c, on) => ({ position: 'absolute', left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)', width: on ? 24 : 16, height: on ? 24 : 16, borderRadius: '50%', background: '#fff', border: `4px solid ${c}`, boxShadow: on ? `0 0 20px ${c}` : `0 0 6px ${c}40`, cursor: 'pointer', zIndex: 10, transition: 'all .25s cubic-bezier(.175,.885,.32,1.275)' }),
    tag: (x, y, c, on) => ({ position: 'absolute', left: `${x}%`, top: `calc(${y}% - 38px)`, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 11, fontFamily: 'monospace', fontWeight: 'bold', color: on ? '#fff' : '#64748b', background: on ? c : '#fff', padding: '4px 10px', borderRadius: 6, border: `1px solid ${on ? c : '#e2e8f0'}`, pointerEvents: 'none', transition: 'all .2s' }),
    label: (x, y, c, on) => ({ position: 'absolute', left: `${x}%`, top: `calc(${y}% + 20px)`, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 11, fontWeight: 700, color: on ? c : '#64748b', pointerEvents: 'none', transition: 'color .2s' }),
    panel: { flex: '1.4', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '28px', display: 'flex', flexDirection: 'column', gap: 12 },
    pill: (on, c) => ({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '13px 22px', background: on ? '#f8fafc' : '#fff', border: on ? `2px solid ${c}` : '1px solid #f1f5f9', borderRadius: 30, color: on ? '#111827' : '#4b5563', boxShadow: on ? '0 8px 24px rgba(0,0,0,.04)' : 'none', transform: on ? 'scale(1.02) translateX(4px)' : 'none', transition: 'all .25s', cursor: 'pointer' }),
    badge: (c, on) => ({ fontSize: 12, fontWeight: 800, fontFamily: 'monospace', whiteSpace: 'nowrap', color: on ? '#fff' : c, background: on ? c : `${c}12`, border: `1px solid ${c}30`, padding: '5px 12px', borderRadius: 20 }),
  };

  return (
    <section id="skills" style={S.section}>
      <style>{'@keyframes skIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'}</style>
      <div style={{ textAlign: 'center', marginBottom: 50 }}>
        <h2 style={S.title}>Technical Capabilities</h2>
        <p style={{ color: '#64748b', fontWeight: 500, fontSize: 15 }}>Where engineering expertise meets academic leadership. Hover a node.</p>
      </div>

      <div ref={wrap} style={{ position: 'relative', display: 'flex', flexDirection: wide ? 'row' : 'column', gap: 40, alignItems: 'stretch' }}>
        {wide && (
          <div style={S.radar}>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              {groups.slice(0, -1).map((n, i) => (
                <line key={n.id} x1={`${n.x}%`} y1={`${n.y}%`} x2={`${groups[i + 1].x}%`} y2={`${groups[i + 1].y}%`} stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
              ))}
            </svg>
            {groups.map((n, i) => (
              <div key={n.id}>
                <div style={S.tag(n.x, n.y, n.color, active === i)}>{n.skills.length} skills</div>
                <div ref={(el) => { nodes.current[i] = el; }} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} style={S.node(n.x, n.y, n.color, active === i)}>
                  {active === i && <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: `2px solid ${n.color}`, opacity: 0.6, animation: 'ping 1.8s cubic-bezier(0,0,.2,1) infinite', pointerEvents: 'none' }} />}
                </div>
                <div style={S.label(n.x, n.y, n.color, active === i)}>{n.label}</div>
              </div>
            ))}
          </div>
        )}

        <div style={S.panel}>
          <div style={{ background: 'linear-gradient(135deg,#0ea5e9,#ff007f)', borderRadius: 14, padding: 20, color: '#fff', boxShadow: '0 8px 20px rgba(255,0,127,.2)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <span style={{ fontSize: 22 }}>⚡</span>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 'bold', margin: 0 }}>My tech stack</h3>
                <p style={{ fontSize: 12, margin: 0, opacity: 0.92 }}>Pick a group to see what is inside</p>
              </div>
            </div>
          </div>

          {groups.map((n, i) => (
            <div key={n.id} ref={(el) => { pills.current[i] = el; }} style={S.pill(active === i, n.color)} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{n.label}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{n.used}</div>
              </div>
              <div style={S.badge(n.color, active === i)}>{n.skills.length} skills</div>
            </div>
          ))}

          <div key={g.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6, padding: 16, borderRadius: 16, background: `${g.color}0d`, border: `1px dashed ${g.color}55`, animation: 'skIn .35s ease' }}>
            {g.skills.map((s) => (
              <span key={s} style={{ padding: '7px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700, color: g.color, background: '#fff', border: `1px solid ${g.color}40` }}>{s}</span>
            ))}
          </div>
        </div>

        {wide && line && (
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 5 }}>
            <line x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke={g.color} strokeWidth="2" opacity="0.5" strokeDasharray="5 3" />
          </svg>
        )}
      </div>
    </section>
  );
}
