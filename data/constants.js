// All site copy lives here. Lines marked DRAFT are waiting for Rishit's approval.

export const Bio = {
  name: "Rishit Bafna",
  // DRAFT: trimmed to two sentences
  intro:
    "I'm Rishit. I build backend and ML systems, and the part I care about most is the one nobody demos: what happens when things fail.",
  // follows "MS CS at ASU, graduating May 2027,"
  wants: "looking for new grad roles in backend, ML infrastructure and distributed systems. Open to relocation.",
  email: "bafnarishit@gmail.com",
  github: "https://github.com/rbafna1978",
  resume: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/rishit-bafna",
};

// Text in `backticks` gets the highlighter. Keep it to the one to three numbers that matter most.
// `correction` is [label, old claim, measured claim]. Both old claims were on the previous resume and site.
export const caseStudies = [
  {
    id: "raft",
    title: "Raft key-value store",
    kind: "Distributed systems",
    result: "`20 of 20` leader kills recovered, up from\u00a02",
    correction: ["", "zero data loss", "0 of 4,000 lost, measured"],
    // DRAFT: problem statement
    problem: "A replicated store has to keep every write it has acknowledged, even when the leader dies.",
    trials: { total: 20, before: 2, after: 20 },
    tools: "Java, Raft, gRPC, Protocol Buffers",
    story: [
      ["What I built", "Raft on a 5-node gRPC cluster, with a CRC-checked, fsynced log, snapshots with InstallSnapshot, and linearizable ReadIndex reads. My fault-injection tests SIGKILL and partition the cluster, then check every client history for linearizability. They caught an election livelock and a lost acknowledged write."],
      ["Result", "The cluster elected a new leader in `20 of 20` leader-kill trials. Before the fixes it managed 2 of 20. Median failover was `690.5 ms`, and it lost 0 of 4,000 acknowledged writes. Single-client write latency went from `49 ms to 16 ms`."],
      ["What I learned", "Throughput under heavy load dropped, because every write now fsyncs under one lock. Group commit is the next fix."],
    ],
    link: ["Code and full benchmark tables", "https://github.com/rbafna1978/distributed-kv-store"],
  },
  {
    id: "riskstream",
    title: "RiskStream",
    kind: "Fraud detection",
    result: "`225 to 600` requests/s, and 0.929 PR-AUC held-out",
    correction: ["PR-AUC", "0.94", "0.929, held-out"],
    note: "225 to 600. good second half",
    // DRAFT: problem statement
    problem: "A fraud model can look great in testing because a feature is quietly reading labels from the future.",
    tools: "Python, XGBoost, FastAPI, PostgreSQL, Redis, MLflow, Docker",
    story: [
      ["What I built", "22 point-in-time correct features plus an Isolation Forest score, with tests that fail if any feature reads a future label. It also has shadow deployment, CI, and drift-triggered retraining that hot-swaps the new model in."],
      ["Result", "`0.929` PR-AUC on a held-out, time-based test split. In k6 load tests, the highest rate that kept p99 under 50 ms went from `225 to 600` requests/s after I flattened the Isolation Forest into arrays (1.61 ms to 0.018 ms per call). It isn't deployed."],
      ["What I learned", "I found and fixed a label leak in three places. The leaky feature turned out to add nothing."],
    ],
    link: ["Code", "https://github.com/rbafna1978/RiskStream"],
  },
  {
    id: "f1",
    title: "F1 race strategy RL",
    kind: "Reinforcement learning, ongoing",
    result: "`0.81` AUC on safety cars. Still training the agent.",
    note: "still in play",
    // DRAFT: problem statement
    problem: "A team has to decide when to pit without knowing what the other 19 cars or the safety car will do.",
    tools: "Python, PyTorch, PPO",
    story: [
      ["What I built", "A 20-car multi-agent environment and PPO, both from scratch, on 188K laps from 172 races. Three sub-models sit alongside it, and each observation has 142 dimensions."],
      ["Result", "The safety car model reaches `0.81` AUC."],
      // DRAFT: stands in for "What I learned", since no lesson was provided
      ["Where it stands", "I'm still training the agent, so I have no race results to show yet."],
    ],
    link: ["Code", "https://github.com/rbafna1978/f1_strategy"],
  },
  {
    id: "nba",
    title: "NBA game outcome prediction",
    kind: "CSE 575 team project",
    result: "`68%` right on 3,690 held-out games",
    note: "beat Elo 0.595 to 0.623. low score wins",
    // DRAFT: problem statement
    problem: "Predict who wins an NBA game, and find out whether team chemistry helps.",
    tools: "Python, pandas, SciPy, scikit-learn, pytest", // from resume.pdf
    story: [
      ["What I built", "The pipeline that turns play-by-play into lineup stints, leak-free ridge RAPM (a player impact rating) rebuilt weekly with leak tests, and the team's baseline model."],
      ["Result", "The baseline got `68%` accuracy and 0.74 AUC on 3,690 held-out games. It beat Elo on log loss, `0.595 vs 0.623`, where lower is better."],
      ["What I learned", "Team-chemistry features added nothing significant once lineups were known."],
    ],
  },
  {
    id: "focus",
    title: "FOCUS",
    kind: "CSE 572 team project, LLM agents",
    result: "Solved `22% vs 41%` of 99 held-out tasks",
    note: "22 - 41, our idea lost",
    // DRAFT: problem statement
    problem: "We thought an LLM agent would do better if we clustered its failures before feeding them back.",
    story: [
      ["What I built", "The LLM agent evaluation pipeline, which ran on ASU's Sol supercomputer."],
      ["Result", "Our idea lost. Clustered and plain failure feedback solved `22% vs 41%` of 99 held-out tasks (Holm p = 0.02)."],
      // DRAFT
      ["What I learned", "The evaluation has to be strict enough to prove us wrong. This one was."],
    ],
  },
];

export const smallerThings = [
  {
    title: "tensor-lang compiler",
    desc: "A compiler for a C-like language with tensors. It generates LLVM IR, and grad() is an AST transform. Fusion gave a `3.04x` speedup and tiling gave 1.53x. It has 43 tests.",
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

export const about = {
  // Drop a portrait in public/ and set this to { src: "/me.jpg", alt: "..." }. The polaroid stays hidden until then.
  photo: /** @type {{ src: string, alt: string } | null} */ (null),
  move: ["Mumbai to Tempe at 17", "I moved on my own to study CS at ASU. I finished my BS in 2025, cum laude, and I'm now in the MS."],
  // DRAFT: motive
  watches: ["Mechanical watches", "They keep time with no battery and fail predictably. That's roughly how I want my systems to behave."],
  // DRAFT: motive
  f1: ["F1", "I read Imperial and Mercedes' RL race-strategy paper, thought it `left a lot on the table`, and built a bigger version."],
  critic: ["Self-appointed film critic and sports analyst", "I'm watching The Mentalist at the moment. I'm a Marvel fanatic, and I follow the NBA, F1, cricket and soccer."],
  venues: "I've worked event staff at ASU's music school venues, Katzin Concert Hall and Organ Hall, through school.",
};

export const now = [
  "Training the F1 agent",
  "Adding group commit to the Raft key-value store",
  "Applying for 2027 new grad roles",
];

export const experiences = [
  {
    role: "Software Engineering Intern",
    company: "J. Miller Custom Cues",
    date: "Aug 2025 to Dec 2025",
    points: [
      "I shipped a production 3D product configurator in Three.js and React. It cut customer design revision cycles by `35%`.",
      "I built a PostgreSQL REST API with Stripe that processed 100+ orders, with transactional cart management and response times under `200 ms`.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Winssoft Technologies India Pvt. Ltd.",
    date: "May 2025 to July 2025",
    points: [
      "I added composite indexes and materialized views, which took the analytics dashboard from `8 seconds to load to under 2`.",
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
