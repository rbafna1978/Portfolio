// All site copy lives here. Lines marked DRAFT are waiting for Rishit's approval.

export const Bio = {
  name: "Rishit Bafna",
  role: "Backend and ML systems",
  // DRAFT: tightened from the original intro
  intro:
    "I'm Rishit. I build backend and ML systems, and the part I care about most is the one nobody demos: what happens when things fail. I'm looking for new grad roles in backend, ML infrastructure and distributed systems.",
  facts: ["MS CS at ASU, graduating May 2027", "Open to relocation"],
  email: "bafnarishit@gmail.com",
  github: "https://github.com/rbafna1978",
  resume: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/rishit-bafna",
};

// hue is a palette token from globals.css. Only measured results go in `headline`.
export const caseStudies = [
  {
    id: "raft",
    title: "Raft key-value store",
    context: "Distributed systems",
    tags: ["Java", "Raft", "gRPC", "Protocol Buffers"],
    hue: "var(--lime)",
    headline: { value: "20 of 20", label: "leader kills recovered" },
    // each trial is drawn as one mark
    trials: { total: 20, before: 2, after: 20 },
    stats: [
      ["Median failover", "690.5 ms"],
      ["Acknowledged writes lost", "0 of 4,000"],
      ["Write latency, one client", "49 → 16 ms"],
    ],
    story: [
      // DRAFT: problem statement
      ["Problem", "A replicated store has to keep every write it has acknowledged, even when the leader dies."],
      ["What I built", "Raft on a 5-node gRPC cluster, with a CRC-checked, fsynced log, snapshots with InstallSnapshot, and linearizable ReadIndex reads. My fault-injection tests SIGKILL and partition the cluster, then check every client history for linearizability. They caught an election livelock and a lost acknowledged write."],
      ["Result", "The cluster elected a new leader in 20 of 20 leader-kill trials. Before the fixes it managed 2 of 20."],
      ["What I learned", "Throughput under heavy load dropped, because every write now fsyncs under one lock. Group commit is the next fix."],
    ],
    links: [["Code and full benchmark tables", "https://github.com/rbafna1978/distributed-kv-store"]],
  },
  {
    id: "riskstream",
    title: "RiskStream",
    context: "Fraud detection",
    tags: ["Python", "XGBoost", "FastAPI", "PostgreSQL", "Redis", "MLflow", "Docker"],
    hue: "var(--red)",
    headline: { value: "0.929", label: "PR-AUC on a held-out, time-based test split" },
    stats: [
      ["Load with p99 under 50 ms", "225 → 600 req/s"],
      ["Isolation Forest, per call", "1.61 → 0.018 ms"],
    ],
    story: [
      // DRAFT: problem statement
      ["Problem", "A fraud model can look great in testing because a feature is quietly reading labels from the future."],
      ["What I built", "22 point-in-time correct features plus an Isolation Forest score, with tests that fail if any feature reads a future label. It also has shadow deployment, CI, and drift-triggered retraining that hot-swaps the new model in."],
      ["Result", "0.929 PR-AUC. Flattening the Isolation Forest into arrays raised the load it can take in k6 tests from 225 to 600 requests/s before p99 passes 50 ms. It isn't deployed."],
      ["What I learned", "I found and fixed a label leak in three places. The leaky feature turned out to add nothing."],
    ],
    links: [["Code", "https://github.com/rbafna1978/RiskStream"]],
  },
  {
    id: "f1",
    title: "F1 race strategy RL",
    context: "Reinforcement learning, ongoing",
    tags: ["Python", "PyTorch", "PPO"],
    hue: "var(--amber)",
    headline: { value: "0.81", label: "AUC on safety car prediction" },
    stats: [
      ["Training data", "188K laps, 172 races"],
      ["Observation space", "142 dimensions"],
    ],
    story: [
      // DRAFT: problem statement
      ["Problem", "A team has to decide when to pit without knowing what the other 19 cars or the safety car will do."],
      ["What I built", "A 20-car multi-agent environment and PPO, both from scratch, on 188K laps from 172 races. Three sub-models sit alongside it, and each observation has 142 dimensions."],
      ["Result", "The safety car model reaches 0.81 AUC. That's the only result I have so far."],
      // DRAFT: stands in for "What I learned", since no lesson was provided
      ["Where it stands", "I'm still training the agent, so I have no race results to show yet."],
    ],
    links: [["Code", "https://github.com/rbafna1978/f1_strategy"]],
  },
  {
    id: "nba",
    title: "NBA game outcome prediction",
    context: "CSE 575 team project",
    tags: [],
    hue: "var(--blue)",
    headline: { value: "68%", label: "accuracy on 3,690 held-out games" },
    stats: [
      ["AUC", "0.74"],
      ["Log loss, ours vs Elo", "0.595 vs 0.623"],
    ],
    story: [
      // DRAFT: problem statement
      ["Problem", "Predict who wins an NBA game, and find out whether team chemistry helps."],
      ["What I built", "The pipeline that turns play-by-play into lineup stints, leak-free ridge RAPM (a player impact rating) rebuilt weekly with leak tests, and the team's baseline model."],
      ["Result", "The baseline got 68% accuracy and 0.74 AUC. It beat Elo on log loss, where lower is better."],
      ["What I learned", "Team-chemistry features added nothing significant once lineups were known."],
    ],
    links: [],
  },
  {
    id: "focus",
    title: "FOCUS",
    context: "CSE 572 team project",
    tags: [],
    hue: "var(--cyan)",
    headline: { value: "22% vs 41%", label: "clustered vs plain feedback, 99 held-out tasks" },
    stats: [["Holm-corrected p", "0.02"]],
    story: [
      // DRAFT: problem statement
      ["Problem", "We thought an LLM agent would do better if we clustered its failures before feeding them back."],
      ["What I built", "The LLM agent evaluation pipeline, which ran on ASU's Sol supercomputer."],
      ["Result", "Our idea lost. Clustered failure feedback scored 22% and plain failure feedback scored 41%."],
      // DRAFT
      ["What I learned", "The evaluation has to be strict enough to prove us wrong. This one was."],
    ],
    links: [],
  },
];

export const smallerThings = [
  {
    title: "tensor-lang compiler",
    desc: "A compiler for a C-like language with tensors. It generates LLVM IR, and grad() is an AST transform. Fusion gave a 3.04x speedup and tiling gave 1.53x. It has 43 tests.",
    links: [["Code", "https://github.com/rbafna1978/c-compiler"]],
  },
  {
    title: "easymon",
    desc: "A terminal system monitor for macOS that explains the numbers in plain English.",
    links: [["Code", "https://github.com/rbafna1978/easymon"]],
  },
  {
    title: "AI Interview Coach",
    desc: "Interview practice in the browser, with live transcription and scoring.",
    links: [
      ["Live", "https://interview-helper-three.vercel.app"],
      ["Code", "https://github.com/rbafna1978/Interview_Helper"],
    ],
  },
  {
    title: "GitHub Dependency Visualizer",
    desc: "Draws a repo's dependencies as an interactive graph and flags vulnerabilities and circular dependencies.",
    links: [["Code", "https://github.com/rbafna1978/github-dependency-visualizer"]],
  },
];

export const about = [
  "I moved from Mumbai to Tempe on my own at 17 to study CS at ASU. I finished my BS in 2025, cum laude, and I'm now in the MS.",
  "I've worked event staff at ASU's music school venues, Katzin Concert Hall and Organ Hall, through school.",
  // DRAFT: motive
  "The F1 project exists because I read Imperial and Mercedes' RL race-strategy paper, thought it left a lot on the table, and built a bigger version.",
  // DRAFT: motive
  "I like mechanical watches because they keep time with no battery and fail predictably. That's roughly how I want my systems to behave.",
];

export const now = [
  "Training the F1 agent",
  "Adding group commit to the Raft key-value store",
  "Applying for 2027 new grad roles",
];

export const offTheClock =
  "I'm watching The Mentalist at the moment. I'm a Marvel fanatic, I follow the NBA, F1, cricket and soccer, and I'm a self-appointed film critic and sports analyst.";

export const experiences = [
  {
    role: "Software Engineering Intern",
    company: "J. Miller Custom Cues",
    date: "Aug 2025 to Dec 2025",
    points: [
      "I shipped a production 3D product configurator in Three.js and React. It cut customer design revision cycles by 35%.",
      "I built a PostgreSQL REST API with Stripe that processed 100+ orders, with transactional cart management and response times under 200 ms.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Winssoft Technologies India Pvt. Ltd.",
    date: "May 2025 to July 2025",
    points: [
      "I added composite indexes and materialized views, which took the analytics dashboard from 8 seconds to load to under 2.",
      "I refactored a payment microservice that handles 5K+ transactions a day. It now has idempotency guarantees, so concurrent requests can't charge someone twice.",
    ],
  },
];

export const skills = [
  ["Languages", "Java, Python, TypeScript, JavaScript, C++, SQL"],
  ["Backend and data", "FastAPI, Node.js, Express, gRPC, PostgreSQL, Redis, MongoDB, Docker, Git"],
  ["ML", "PyTorch, XGBoost, MLflow"],
  ["Frontend", "React, Next.js, Three.js, Tailwind CSS"],
];

export const education = [
  {
    degree: "MS in Computer Science",
    school: "Arizona State University",
    date: "Jan 2026 to May 2027",
    gpa: "3.72",
    note: "In progress",
  },
  {
    degree: "BS in Computer Science",
    school: "Arizona State University",
    date: "Aug 2021 to Dec 2025",
    gpa: "3.42",
    note: "Cum laude, Dean's List",
  },
];
