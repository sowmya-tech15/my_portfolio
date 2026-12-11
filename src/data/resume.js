// ALL your content lives here. Edit this file to change the site.

export const profile = {
  name: 'Bala Sowmya Mummareddy',
  role: 'Full-Stack Developer',
  tagline: 'From Classroom to Coderoom',
  intro:
    'Full-stack developer who spent three years teaching and heading a computer engineering department, and now ships production apps with React, Angular, Node.js and SQL.',
  email: 'nsowmya564@gmail.com',
  phone: '+91 9392804233',
  phoneLink: 'tel:+919392804233',
  location: 'Challapalli, Andhra Pradesh, India',
  sites: ['neojobz.com', 'yesppm.com', 'neohrmz.com', 'whiterobe.in'],
};

// Hero boards: every pair is ONE idea. The Classroom board shows what I taught,
// the Coderoom board shows the same idea in something I built.
// A random pair is picked each time (never the same one twice in a row).
export const pairs = [
  {
    taught: { subject: 'Binary Search', area: 'Data Structures', text: `Binary Search
-------------
low = 0, high = n - 1
while low <= high:
   mid = (low + high) // 2
   compare, then halve
Time: O(log n)` },
    built: { file: 'employees.sql', label: 'neohrmz.com · SQL index', text: `-- neohrmz: fast lookup with an index
CREATE INDEX idx_emp_email
  ON employees (email);

SELECT id, name, dept_id
FROM employees
WHERE email = 'ravi@example.com';` },
  },
  {
    taught: { subject: 'Stack (LIFO)', area: 'Data Structures', text: `Stack = LIFO
------------
push(5)  push(8)  push(2)
pop()  ->  2
last in, first out
Undo button = a stack!` },
    built: { file: 'useUndo.js', label: 'yesppm.com · React undo', text: `// yesppm: undo with a stack
const [history, setHistory] = useState([]);

const undo = () => {
  const last = history[history.length - 1];
  setHistory(history.slice(0, -1));
  return last;
};` },
  },
  {
    taught: { subject: 'OOP: Encapsulation', area: 'OOPs', text: `4 Pillars of OOP
----------------
Encapsulation: hide data
Inheritance: reuse code
Polymorphism: many forms
Abstraction: show only
what matters` },
    built: { file: 'JobService.js', label: 'neohrmz.com · Node.js service', text: `// neohrmz: one service, hidden details
class JobService {
  constructor(db) { this._db = db; }

  async create(data) {
    return this._db.jobs.insert(data);
  }
}` },
  },
  {
    taught: { subject: 'Python lists', area: 'Python', text: `Python one-liner
----------------
squares = [x*x for x in
           range(1, 6)]
-> [1, 4, 9, 16, 25]
Readable code wins.` },
    built: { file: 'prepare.py', label: 'Stock Prediction · Python', text: `# stock prediction: clean the prices
prices = [p for p in raw_prices if p > 0]
returns = [(b - a) / a
           for a, b in zip(prices, prices[1:])]` },
  },
  {
    taught: { subject: 'CSS Box Model', area: 'Web Technologies', text: `The CSS Box Model
-----------------
content
 + padding
 + border
 + margin
= space an element takes` },
    built: { file: 'Card.jsx', label: 'yesppm.com · React UI', text: `// yesppm: card = padding + border + margin
const card = {
  padding: '24px',
  border: '1px solid #e2e8f0',
  margin: '16px 0',
  borderRadius: '16px',
};` },
  },
  {
    taught: { subject: 'Data Science pipeline', area: 'Data Science', text: `Data Science pipeline
---------------------
1. Collect data
2. Clean it
3. Explore (EDA)
4. Train a model
5. Evaluate, repeat` },
    built: { file: 'train.py', label: 'Intrusion Detection · Python', text: `# intrusion detection pipeline
df = df.dropna()
X_train, X_test, y_train, y_test = \
    train_test_split(X, y)
model = XGBClassifier().fit(X_train, y_train)
print(model.score(X_test, y_test))` },
  },
  {
    taught: { subject: 'How a model learns', area: 'AI', text: `How a model learns
------------------
features (X) + labels (y)
train  ->  predict
error  ->  adjust
repeat until it improves` },
    built: { file: 'skillGap.js', label: 'SOWRA · AI prompt', text: `// SOWRA: find the skill gap
const prompt = 'Compare this resume with the job ' +
  'description. List the missing skills.';
const reply = await askAI(prompt);` },
  },
  {
    taught: { subject: 'HTTP request cycle', area: 'Web Technologies', text: `HTTP request cycle
------------------
client -> request -> server
server -> response -> client
200 OK       401 No access
404 Not found  500 Server error` },
    built: { file: 'auth.middleware.js', label: 'neojobz.com · Token auth', text: `// neojobz: token authorization
const auth = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: 'No token' });
  }
  req.user = jwt.verify(token, process.env.JWT_SECRET);
  next();
};` },
  },
  {
    taught: { subject: 'Validate user input', area: 'Web Technologies', text: `Never trust user input
----------------------
validate  ->  then use
bad data in = bad data out
check type, length, format
reject early with 400` },
    built: { file: 'validate.js', label: 'whiterobe.in · Validation', text: `// whiterobe: payload validation
const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.message });
  }
  next();
};` },
  },
];

export const stats = [
  { to: 4, label: 'live products shipped' },
  { to: 3, label: 'ML and AI projects' },
  { to: 3, label: 'years teaching and leading' },
  { to: 9.2, label: 'M.Tech CGPA' },
];

export const skills = [
  { key: 'frontend', color: '#3a86ff', items: ['React', 'Angular', 'HTML', 'CSS', 'JavaScript'] },
  { key: 'backend', color: '#ff006e', items: ['Node.js', 'Express.js', 'REST APIs', 'API Design', 'Server-Side Validation'] },
  { key: 'database', color: '#8338ec', items: ['SQL', 'PL/SQL', 'MongoDB', 'Relational Design', 'Complex Joins'] },
  { key: 'languages', color: '#0096c7', items: ['Java', 'Python', 'JavaScript', 'C', 'C++'] },
  { key: 'ai', color: '#d6249f', items: ['Prompt Engineering', 'AI Integration (API keys)'] },
  { key: 'tools', color: '#2a9d8f', items: ['Git', 'GitHub', 'Postman', 'Data Structures', 'OOP', 'Cloudflare', 'Vercel'] },
  { key: 'people', color: '#e07a1f', items: ['Leadership', 'Team Collaboration', 'Communication', 'Technical Mentoring'] },
];

export const qa = [
  ['What does she build?', 'Full-stack web apps. At JoJo Techland she built neojobz.com, yesppm.com, neohrmz.com and whiterobe.in, from React and Angular frontends to Express.js services and SQL, PL/SQL and MongoDB data layers.'],
  ['Why teaching to coding?', 'She taught computer science from 2021 to 2024 and headed the Computer Engineering department at Diviseema Polytechnic. Now she applies that depth to real products and still mentors people.'],
  ['Which stack?', 'Frontend: React, Angular, HTML, CSS, JavaScript.\nBackend: Node.js, Express.js, REST APIs.\nData: SQL, PL/SQL, MongoDB.\nAlso Java, Python, C, C++, Git, Postman, Cloudflare, Vercel.'],
  ['What is SOWRA?', 'Her personal AI project: a Skill DNA resume analyzer that finds strengths and career gaps, scores job description fit in the browser, and has a Practice Center with generated learning roadmaps.'],
  ['Education?', 'M.Tech in Computer Science & Technology (9.2 CGPA), B.Tech in CSE (90%), Intermediate MPC (98%), SSC (9.7 CGPA). Also a Python Workshop merit certificate and the Be10X AI Workshop certification.'],
  ['How to reach her?', 'Email nsowmya564@gmail.com or call +91 9392804233. Based in Challapalli, Andhra Pradesh.'],
];
