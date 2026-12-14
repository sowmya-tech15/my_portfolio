import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile, pairs } from '../data/resume';
import Typewriter from './Typewriter';

// tiny syntax highlighter for the editor panel (JS, SQL, Python)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const KEYWORDS = 'const|let|await|async|return|if|else|def|import|from|class|new|for|in|SELECT|FROM|JOIN|LEFT|ON|WHERE|GROUP|BY|COUNT|AS|CREATE|INDEX';
const TOKENS = new RegExp(`(\\/\\/.*|#.*|--.*)|('[^']*'|"[^"]*")|\\b(${KEYWORDS})\\b|\\b([A-Za-z_$][\\w$]*)(?=\\()`, 'g');
const highlight = (s) =>
  esc(s).replace(TOKENS, (m, cm, str, kw, fn) =>
    cm ? `<i class="cm">${m}</i>` : str ? `<i class="str">${m}</i>` : kw ? `<i class="kw">${m}</i>` : `<i class="fn">${m}</i>`
  );

// random index that is never the same as the previous one
const randomOther = (prev) => {
  if (pairs.length < 2) return 0;
  let r = Math.floor(Math.random() * pairs.length);
  while (r === prev) r = Math.floor(Math.random() * pairs.length);
  return r;
};

export default function Hero() {
  const [mode, setMode] = useState('chalk');
  const [manual, setManual] = useState(false);
  const [pairI, setPairI] = useState(() => Math.floor(Math.random() * pairs.length));

  // Classroom -> Coderoom keeps the SAME pair (same idea).
  // Going back to Classroom (or shuffling) picks a NEW random pair.
  const show = (next, shuffle = false) => {
    if (next === 'chalk' || shuffle) setPairI((i) => randomOther(i));
    setMode(next);
  };

  // auto flip every 9s until the visitor uses the switch
  useEffect(() => {
    if (manual) return undefined;
    const id = setTimeout(() => show(mode === 'chalk' ? 'code' : 'chalk'), 9000);
    return () => clearTimeout(id);
  }, [manual, mode, pairI]); // eslint-disable-line react-hooks/exhaustive-deps

  // clicking the tab you are already on shows another random pair
  const pick = (m) => { setManual(true); show(m, m === mode); };

  const { taught, built } = pairs[pairI];

  return (
    <section className="hero">
      <div>
        {/* <p className="term">sowra scan --candidate sowmya</p> */}
        <h1><span className="grad">{profile.name}</span></h1>
        <p className="tagline">{profile.tagline}</p>
        <p className="lead">{profile.intro}</p>
        <div className="btns">
          <a className="btn" href="#projects">See my work</a>
          <a className="btn ghost" href="#contact">Let’s connect</a>
        </div>
      </div>

      <div className="stage">
        <div className="switch" role="group" aria-label="Switch between classroom and coderoom">
          <button aria-pressed={mode === 'chalk'} onClick={() => pick('chalk')}>Classroom</button>
          <button aria-pressed={mode === 'code'} onClick={() => pick('code')}>Coderoom</button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${pairI}`}
            initial={{ rotateY: -80, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 80, opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            {mode === 'chalk' ? (
              <div className="board chalk">
                <Typewriter text={taught.text} speed={28}>
                  {(typed, done) => <pre>{typed}{!done && '▍'}</pre>}
                </Typewriter>
              </div>
            ) : (
              <div className="board editor">
                <div className="dots"><span /><span /><span /><em>{built.file}</em></div>
                <Typewriter text={built.text} speed={18}>
                  {(typed, done) => (
                    <pre dangerouslySetInnerHTML={{ __html: highlight(typed) + (done ? '' : '▍') }} />
                  )}
                </Typewriter>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <p className="cap">
          <b className={mode === 'chalk' ? 'on' : ''}>Taught: {taught.subject}</b>
          {'  →  '}
          <b className={mode === 'code' ? 'on' : ''}>Built: {built.label}</b>
        </p>
      </div>
    </section>
  );
}
