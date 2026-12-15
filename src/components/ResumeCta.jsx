import React, { useRef, useState } from 'react';
import './ResumeCta.css';
import { profile } from '../data/resume';

const steps = ['Packing skills…', 'Compiling experience…', 'Adding projects…', 'Signing PDF…'];
const FILE = '/Resume.pdf'; // put your resume PDF in the public folder with this name

export default function ResumeCta() {
  const [phase, setPhase] = useState(-1); 
  const [showOptions, setShowOptions] = useState(false);// -1 idle, 0-3 building, 4 done
  const paper = useRef(null);
  const busy = phase >= 0 && phase < 4;

 const download = (file, name) => {
  const a = document.createElement('a');
  a.href = file;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
};

  const run = (type) => {
    if (busy) return;
   const finish = () => {

  setPhase(4);

  if(type === "pdf"){
    download(
      "/Resume.pdf",
      "Bala_Sowmya_Resume.pdf"
    );
  }else{
    download(
      "/resume(updated).docx",
      "Bala_Sowmya_Resume.docx"
    );
  }

  setTimeout(() => setPhase(-1), 3500);
};
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    let i = 0;
    setPhase(0);
    const id = setInterval(() => {
      i += 1;
      if (i < steps.length) setPhase(i);
      else { clearInterval(id); finish(); }
    }, 650);
  };

  const tilt = (e) => {
    const box = paper.current.getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    paper.current.style.transform = `rotateX(${(box.height / 2 - y) / 14}deg) rotateY(${(x - box.width / 2) / 14}deg)`;
  };
  const untilt = () => { paper.current.style.transform = 'rotateX(0) rotateY(0)'; };

  const label = phase === 4 ? 'Downloaded ✓' : busy ? steps[phase] : 'Download Resume';
  const progress = phase === 4 ? 100 : busy ? ((phase + 1) / 5) * 100 : 0;
  const sections = ['SKILLS', 'EXPERIENCE', 'PROJECTS'];

  return (
    <section className="rc" id="resume">
      <div className="rc-card">
        <div className="rc-l">
          <span className="rc-tag">✨ LET’S CONNECT</span>
          <h2>Let’s build something <span>amazing together</span></h2>
          <p>From the classroom to production apps. I build clean React and Angular frontends, solid Node.js backends and the databases behind them.</p>
          <div className="rc-btns">
            <a className="rc-hire" href={`mailto:${profile.email}`}>✉ Hire me</a>
<div className="resume-wrap">

  <button
    className="rc-dl"
    onClick={() => setShowOptions(!showOptions)}
  >
    <span>📥 Download Resume</span>
  </button>

  {showOptions && (
    <div className="resume-menu">

      <p className="resume-note">
        Select your preferred format
      </p>
<a
  href="#"
  onClick={(e)=>{
    e.preventDefault();
    run("pdf");
  }}
>
  📄 PDF Resume
</a>

     <a
  href="#"
  onClick={(e)=>{
    e.preventDefault();
    run("word");
  }}
>
  📝 Word Resume
</a>

    </div>
  )}

</div>
          </div>
        </div>

        <div className="rc-r">
          <div className="paper" ref={paper} onMouseMove={tilt} onMouseLeave={untilt}>
            <span className="fl a">React</span>
            <span className="fl b">Node.js</span>
            <span className="fl c">SQL</span>
            <div className="paper-top">
              <div className="av">BS</div>
              <div><div className="pn">{profile.name}</div><div className="pr">{profile.role}</div></div>
            </div>
            {sections.map((s, i) => (
              <div key={s} className={`sec${phase > i ? ' done' : ''}`}>
                <b>{s}</b>
                <div className="sk" />
                <div className="sk s" />
              </div>
            ))}
            <div className={`stamp${phase >= 3 ? ' on' : ''}`}>READY</div>
          </div>
        </div>
      </div>
    </section>
  );
}
