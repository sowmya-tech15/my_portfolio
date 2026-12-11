// Data for the Projects showcase and the Career road. Edit text here.

export const projects = [
  {
    title: 'SOWRA: Skill DNA Resume Analyzer', icon: '🧬', color: '#ff007f',
    label: 'Personal project · AI web app',
    text: "An AI-powered 'Skill DNA' parser that analyzes resume strengths, identifies career gaps and checks job description alignment instantly in the browser. Its Practice Center lets candidates practice coding and behavioral questions and generates structured learning roadmaps.",
    tags: ['React', 'AI integration', 'Prompt engineering'],
    art: `<div class="a-card"><div class="a-hd">SKILL DNA · RESUME vs JOB</div>
<div class="a-bar"><b>React</b><u><i style="--w:92%"></i></u></div><div class="a-bar"><b>Node.js</b><u><i style="--w:86%"></i></u></div>
<div class="a-bar"><b>SQL</b><u><i style="--w:80%"></i></u></div><div class="a-bar"><b>AI APIs</b><u><i style="--w:68%"></i></u></div>
<span class="a-gap">Gap found: add a Docker project</span></div>`,
  },
  {
    title: 'Snap Quiz Maker', icon: '⚡', color: '#0ea5e9',
    label: 'Personal project · Full-stack app',
    text: 'A fast interactive quiz builder that lets users create and deploy custom assessments instantly, with responsive state handling, modular components and Vercel cloud deployment.',
    tags: ['React', 'State management', 'Vercel'],
    art: `<div class="a-card"><div class="a-hd">QUESTION 3 OF 10</div><div class="a-q">Which hook stores component state?</div>
<div class="a-o">useRef</div><div class="a-o ok">useState</div><div class="a-o">useMemo</div></div>`,
  },
  {
    title: 'Hybrid XGBoost Intrusion Detection Portal', icon: '🛡️', color: '#ff007f',
    label: 'PG project · Machine learning',
    text: 'An ML-based network intrusion detection system with an interactive interface to track security alerts and network traffic.',
    tags: ['Python', 'XGBoost', 'Machine learning', 'Network security'],
    art: `<div class="a-card"><div class="a-hd">NETWORK TRAFFIC</div><svg class="a-svg" viewBox="0 0 300 120"><path class="a-line" d="M0 80 L40 70 L80 86 L120 62 L160 76 L200 28 L240 72 L300 56"/><circle class="a-ping" cx="200" cy="28" r="5"/></svg><div class="a-alert">⚠ Suspicious traffic flagged</div></div>`,
  },
  {
    title: 'Stock Price Prediction Dashboard', icon: '📈', color: '#0ea5e9',
    label: 'UG project · Machine learning',
    text: 'A machine learning model for stock price prediction with a clean web dashboard to view data preprocessing and trend metrics.',
    tags: ['Python', 'Machine learning', 'Dashboard'],
    art: `<div class="a-card"><div class="a-hd">PRICE TREND AND FORECAST</div><svg class="a-svg" viewBox="0 0 300 120"><path class="a-line" d="M0 95 L40 80 L80 88 L120 62 L160 68 L200 44"/><path class="a-fc" d="M200 44 L240 34 L300 16"/></svg></div>`,
  },
];

export const journey = [
  { zone: 'Classroom', icon: '🎓', color: '#0ea5e9', when: '2021 – 2023',
    role: 'Lecturer & Head of Department (CSE)', org: 'Diviseema Polytechnic, Avanigadda',
    bullets: ['Taught Data Structures, OOPs, Java, Python, Web Technologies, Data Science and AI.',
      'Directed CSE department operations, coordinated faculty schedules and supervised final-year software projects from design to release.'],
    tags: ['Data Structures', 'OOPs', 'Java', 'Python', 'Data Science', 'AI'] },
  { zone: 'Classroom', icon: '🎓', color: '#0ea5e9', when: '2023 – 2024',
    role: 'Lecturer, Computer Science', org: 'SVL Kranthi Degree College, Avanigadda',
    bullets: ['Delivered computer science courses focused on practical coding, algorithms and web development.'],
    tags: ['Algorithms', 'Web development', 'Practical coding'] },
  { zone: 'Coderoom', icon: '💻', color: '#ff007f', when: '2026 – Present',
    role: 'Full-Stack Developer', org: 'JoJo Techland',
    bullets: [
      'neojobz.com & yesppm.com: built responsive, accessible project management and recruitment frontends with React and Angular, with secure token-based authorization using Node.js controllers.',
      'neohrmz.com & whiterobe.in: built server-side microservices, route handlers and multi-tier payload validation with Express.js.',
      'Designed optimized relational tables and complex queries across SQL, PL/SQL and MongoDB to reduce data access latency.'],
    tags: ['React', 'Angular', 'Node.js', 'Express.js', 'SQL', 'PL/SQL', 'MongoDB'] },
];

export const gapLabel = 'M.Tech · 2024 – 2026';
