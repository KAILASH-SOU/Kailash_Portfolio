/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH
 *  Every string, metric, project, experience, achievement and link lives here.
 *  - Add a project: copy an object in `projects`, change fields, done.
 *  - Hide a project: set `visible: false`.
 *  - Update open-source PR links: edit `openSource` below.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────────────────────── Types ───────────────────────────── */

export type Track = "backend" | "ai" | "systems";
export type ProjectFilter = "all" | Track;

export interface Link {
  label: string;
  href: string;
}

export interface FlowStage {
  /** Short stage label, rendered in mono caps (e.g. "INGEST"). */
  stage: string;
  /** Components that live in this stage, rendered as nodes. */
  nodes: string[];
  /** Optional edge label describing what flows to the next stage. */
  edge?: string;
}

export interface TradeOff {
  /** The decision, e.g. "Celery + Redis over in-process BackgroundTasks". */
  decision: string;
  /** Why — the reasoning a staff engineer would ask about. */
  why: string;
}

export interface SystemDesign {
  problem: string;
  constraints: string[];
  flow: FlowStage[];
  tradeoffs: [TradeOff, TradeOff, TradeOff];
}

export interface Project {
  id: string;
  title: string;
  track: Track;
  /** One-line, concrete engineering problem statement. */
  problem: string;
  /** Monospace key-metric pill. Use " | " to split into segments. */
  metric: string;
  /** Max 5 — extra items are truncated by the UI. */
  stack: string[];
  github?: string;
  demo?: Link;
  design: SystemDesign;
  /** Set false to hide from the grid without deleting the data. */
  visible: boolean;
}

export interface MiniBuild {
  title: string;
  description: string;
  metric?: string;
  stack: string[];
  github: string;
  demo?: string;
}

export interface OpenSourceEntry {
  project: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Upstream repo or project link (swap for your direct PR/MR query link anytime). */
  href: string;
  linkLabel: string;
}

export interface LeadershipEntry {
  organization: string;
  role: string;
  period: string;
  summary: string;
}

/* ───────────────────────────── Profile ───────────────────────────── */

export const profile = {
  name: "Kailash",
  handle: "kailash.dev",
  role: "Software Engineer — Backend, AI & Systems",
  status: "Open to SDE · Backend · AI · Systems",
  email: "soukailash46@gmail.com",
  resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume.pdf`,
  /** Used for canonical URLs + OpenGraph. Override with NEXT_PUBLIC_SITE_URL. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kailash-portfolio.vercel.app",
  location: "Nagpur, India",
  headline: "Building Scalable Backends, Production AI & Low-Latency Systems.",
  subheadline:
    "B.Tech (EEE) + CSE Minor (8.50 CGPA) at VNIT Nagpur (NIT Nagpur — Institute of National Importance). I engineer full-stack & event-driven backends, multi-tenant GraphRAG/agentic workflows, and sub-microsecond C++20 kernels.",
  seoDescription:
    "Kailash — Software engineer equally strong in backend engineering (Node.js, FastAPI, PostgreSQL, AWS), production AI (GraphRAG, multi-agent systems), and low-latency C++20 systems (lock-free queues, graph compilers, LSM storage). Codeforces Specialist with 1,000+ DSA problems solved.",
} as const;

export const socials = {
  github: "https://github.com/KAILASH-SOU",
  linkedin: "https://www.linkedin.com/in/kailash-choudhary-55b0b1280/",
  leetcode: "https://leetcode.com/u/Kailash_Choudhari/",
  codeforces: "https://codeforces.com/profile/Kailash_Choudhari",
  codechef: "https://www.codechef.com/users/kailash_03",
} as const;

export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "architecture", label: "Architecture" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
] as const;

/* ───────────────────────────── Hero metrics ───────────────────────────── */

export const heroMetrics = [
  {
    value: "1,000+",
    label: "DSA problems solved",
    detail: "Codeforces Specialist (1453) · LeetCode · CodeChef",
  },
  {
    value: "Top 3",
    suffix: "CSE Minor",
    label: "VNIT Nagpur (NIT Nagpur)",
    detail: "8.50 Minor CGPA · Institute of National Importance · Top 5 DSA",
  },
  {
    value: "Rank 361",
    suffix: "/ 14,000+",
    label: "Global contest rankings",
    detail: "CC Starters 190 · CF Rd 1110 (#963) · LC 475 (#1,351)",
  },
  {
    value: "Backend · AI · C++",
    label: "Full-spectrum engineering",
    detail: "Node/FastAPI → GraphRAG → Lock-Free C++20",
  },
] as const;

/* ───────────────────────────── Projects ─────────────────────────────
 * Ordered intentionally:
 *   1–2: Flagship Software Dev / Backend builds (Secret Santa, RailGuard)
 *   3–4: Production AI & Agentic Backends (GraphRAG, Refactoring Agent)
 *   5–8: Low-Level C++ Systems with Architectures (Trading, LiteTensor, AeroQueue, Mini-LSM)
 * ─────────────────────────────────────────────────────────────────── */

const GH = "https://github.com/KAILASH-SOU";

export const projects: Project[] = [
  /* ═════════════ Track 1 — Software & Backend ═════════════ */
  {
    id: "secret-santa",
    title: "Secret Santa, Sorted",
    track: "backend",
    problem:
      "Exclusion rules silently make gift draws impossible, hosts can peek at pairings, and late dropouts force chaotic redraws.",
    metric: "33 Automated Tests | Blind-Host SHA-256 Proofs · BFS Repair",
    stack: ["React", "TypeScript", "Node.js / Express", "PostgreSQL", "JWT"],
    github: `${GH}/Secret_Santa-V2`,
    demo: { label: "Live Demo", href: "https://secret-santa-v2-chi.vercel.app" },
    visible: true,
    design: {
      problem:
        "Build a privacy-first gift exchange platform where exclusion constraints are verified mathematically, organizers play blindly without seeing raw pairings, and late dropouts are repaired with minimal disruption.",
      constraints: [
        "Zero raw assignment-list API routes — even the event host plays blindly",
        "Must detect impossible exclusion graphs and explain the exact bottleneck in plain English",
        "Dropout repair must minimize participant reassignments while issuing neutral alerts",
        "ACID persistence on PostgreSQL with scrypt password hashing, JWT auth and Zod validation",
      ],
      flow: [
        { stage: "Client", nodes: ["React 18 + Vite", "Public /lab Draw Lab", "Anonymous Q&A"], edge: "JWT REST API" },
        { stage: "API", nodes: ["Express + TypeScript", "Zod + Helmet", "Blind-Host Guards"], edge: "graph constraints" },
        { stage: "Engine", nodes: ["Hopcroft–Karp Matching", "Hall Violator Search", "BFS Dropout Repair"], edge: "commitment hash" },
        { stage: "Store", nodes: ["PostgreSQL (ACID)", "SHA-256 Fairness Proof", "33 Vitest + API Tests"] },
      ],
      tradeoffs: [
        {
          decision: "Hopcroft–Karp + Hall-condition violator search over random retry loops",
          why: "Random shuffling hangs or gives opaque errors on infeasible exclusion graphs; exact bipartite matching guarantees a valid draw whenever one exists and pinpoints the exact conflicting subset when none does.",
        },
        {
          decision: "Zero raw-assignment routes + SHA-256 commitment hashes",
          why: "Enforces blind-host privacy structurally at the API boundary rather than relying on UI hiding, while letting participants verify draw integrity post-event.",
        },
        {
          decision: "Shortest-path BFS repair (MINIMAL / BALANCED) over full redraw",
          why: "Repairs a post-draw dropout by touching only the minimal augmenting cycle and emits neutral update alerts so no one learns who dropped out.",
        },
      ],
    },
  },
  {
    id: "railguard",
    title: "RailGuard — Probabilistic Connection Monitor",
    track: "backend",
    problem:
      "Fixed delay thresholds flood travellers with false alarms on patchy rail feeds, while waiting until missed leaves zero time to act.",
    metric: "6.4× Fewer Missed Alerts | 28.9pp Fewer False Alarms (4k-Trip Eval)",
    stack: ["Python", "AWS Lambda", "EventBridge", "DynamoDB", "FastAPI"],
    github: `${GH}/railGuard`,
    demo: { label: "Render / FastAPI V2", href: `${GH}/railGuardV2` },
    visible: true,
    design: {
      problem:
        "Track multi-leg train journeys under patchy, delayed telemetry; estimate missed-connection probability as uncertainty grows; and alert passengers with catchable alternatives without alert flapping.",
      constraints: [
        "Feed updates arrive irregularly — uncertainty must grow with feed staleness and remaining stops",
        "Zero external math dependencies inside the hot risk-evaluation path",
        "Atomic alert deduplication so stream retries never spam travellers",
        "Benchmarked across 4,000 synthetic patchy-feed trips + portable to FastAPI/PostgreSQL (V2)",
      ],
      flow: [
        { stage: "Ingest", nodes: ["EventBridge (1-min)", "Feed Ingest Lambda", "Conditional Put"], edge: "DynamoDB Stream" },
        { stage: "Model", nodes: ["Slack S = D₂ − (A₁ + T)", "Zero-Dep Φ(−μ/σ)", "Stale-Data Sweep"], edge: "P(miss)" },
        { stage: "Policy", nodes: ["Bayes Threshold (≥33.3%)", "Schmitt Hysteresis", "Urgency Window"], edge: "RiskChanged event" },
        { stage: "Dispatch", nodes: ["EventBridge Bus", "TransactWrite Dedupe", "SNS / Resend Alerts"] },
      ],
      tradeoffs: [
        {
          decision: "Gaussian slack uncertainty + Schmitt-trigger hysteresis over fixed delay rules",
          why: "Cut missed alerts 6.4× (5.8% → 0.9%), reduced false alarms by 28.9pp (76.2% → 47.3%), and cut flapping by 53% across the 4,000-trip benchmark.",
        },
        {
          decision: "DynamoDB TransactWriteItems sentinel dedupe on alert dispatch",
          why: "EventBridge and DynamoDB Streams guarantee at-least-once delivery; transactional sentinel rows give idempotent notifications without an external lock service.",
        },
        {
          decision: "Port-and-adapter core shared between AWS SAM (v1) and FastAPI + Postgres (v2)",
          why: "Keeping the risk engine pure Python lets the same tested policy run serverless on Lambda/DynamoDB or containerized on Render/PostgreSQL.",
        },
      ],
    },
  },

  /* ═════════════ Track 2 — AI & Agentic Systems ═════════════ */
  {
    id: "graphrag",
    title: "Enterprise GraphRAG Engine",
    track: "ai",
    problem:
      "Vector-only RAG misses multi-hop relationships across files, burns LLM tokens on repeats, and lacks strict tenant isolation.",
    metric: "0 LLM Cost on Cache Hits | 38 Automated Tests · Tenant-Isolated",
    stack: ["Python", "FastAPI", "Neo4j", "Qdrant", "PostgreSQL"],
    github: `${GH}/Enterprise-GraphRAG-Engine`,
    visible: true,
    design: {
      problem:
        "Enterprise Q&A needs answers that chain facts across disconnected documents (multi-hop), at bounded LLM cost, with hard isolation between organizations sharing the same infrastructure.",
      constraints: [
        "Strict tenant_id isolation across 4 datastores: PostgreSQL, Qdrant, Neo4j, Redis",
        "Non-blocking Celery/Redis ingestion for multi-file PDF parsing, chunking and graph extraction",
        "LLM spend bounded via SHA-256 upload dedup, corpus-versioned query caching and token-budget trimming",
        "Encrypted login (scrypt), JWT RBAC (admin / editor / viewer), rate limits, audit logs and 38 tests",
      ],
      flow: [
        { stage: "Ingest", nodes: ["FastAPI", "SHA-256 Dedup", "Celery Workers"], edge: "chunks + entities" },
        { stage: "Index", nodes: ["Qdrant (dense)", "Neo4j (entities)", "Community Summaries"], edge: "tenant-scoped query" },
        { stage: "Retrieve", nodes: ["Vector Top-k", "1–2 Hop Traversal", "RRF Fusion"], edge: "token-budgeted context" },
        { stage: "Answer", nodes: ["Redis Query Cache", "LLM + Cost Tracker", "Citations + Graph Paths"] },
      ],
      tradeoffs: [
        {
          decision: "Reciprocal Rank Fusion over a learned re-ranker",
          why: "Merges vector, graph and community rankings without score calibration or an extra model hop — deterministic, cheap, and resilient when one retriever returns empty.",
        },
        {
          decision: "Corpus-versioned Redis query cache",
          why: "Cache keys embed the tenant's corpus version, giving zero LLM token cost on repeated queries while automatically invalidating stale answers on new uploads.",
        },
        {
          decision: "Python label-propagation clustering over Neo4j GDS",
          why: "Keeps the stack on Neo4j Community Edition (no enterprise GDS licence), trading modest worker CPU for a dramatically simpler Docker deployment.",
        },
      ],
    },
  },
  {
    id: "refactor-agent",
    title: "Autonomous Code Refactoring Agent",
    track: "ai",
    problem:
      "LLM refactors treat source code as unconstrained text, introducing syntax hallucinations and silent regressions.",
    metric: "AST-Validated Edits | Timeout Sandbox + Self-Healing Rollback",
    stack: ["Python", "FastAPI", "Celery / Redis", "WebSockets", "AST"],
    github: `${GH}/Autonomous-Refactoring-Agent`,
    visible: true,
    design: {
      problem:
        "Ingest repositories asynchronously, validate syntactic structure via AST, test transformed code inside a timeout-enforced sandbox with automatic rollback, and stream live diffs for one-click GitHub PR approval.",
      constraints: [
        "Long-running LLM analysis and execution must never block the FastAPI web tier",
        "Every proposed edit is verified by ast.NodeVisitor and executed before human approval",
        "Failed or timed-out transformations must roll back deterministically to the original source",
        "Non-blocking review dashboard with PyGithub branch, commit and PR automation",
      ],
      flow: [
        { stage: "Request", nodes: ["Streamlit WS Client", "FastAPI + WS Manager"], edge: "enqueue job" },
        { stage: "Queue", nodes: ["Redis Celery Broker", "Redis Pub/Sub Bus"], edge: "dispatch" },
        { stage: "Worker", nodes: ["ast.NodeVisitor", "LLM Planner", "Timeout Sandbox"], edge: "pass / rollback" },
        { stage: "Review", nodes: ["Live Unified Diffs", "Human Approve", "PyGithub PR"] },
      ],
      tradeoffs: [
        {
          decision: "Native AST parsing over regex / pure-LLM parsing",
          why: "Guarantees syntactic correctness and structural symbol extraction before invoking downstream LLM transforms; Tree-sitter is the clear path for multi-language expansion.",
        },
        {
          decision: "Celery + Redis Pub/Sub over FastAPI BackgroundTasks",
          why: "Provides process isolation, horizontal worker scaling and real-time push telemetry over WebSockets without blocking client connections.",
        },
        {
          decision: "Deterministic rollback over unbounded multi-turn LLM repair",
          why: "Prevents infinite retry loops and runaway API bills; any failing sandbox run cleanly restores the original source and reports the failure live.",
        },
      ],
    },
  },

  /* ═════════════ Track 3 — C++ & Low-Level Systems ═════════════ */
  {
    id: "trading-engine",
    title: "Low-Latency Trading Engine",
    track: "systems",
    problem:
      "Match limit orders with strict price-time priority at sub-microsecond latency without allocator or mutex stalls on the hot path.",
    metric: "1.8M orders/s | 486 ns avg · 1.4 µs P99",
    stack: ["C++20", "Lock-Free SPSC", "Memory Pool", "TCP", "CMake"],
    github: `${GH}/High-Performance-Low-Latency-Trading-Engine`,
    visible: true,
    design: {
      problem:
        "Simulate the core of an electronic exchange — TCP gateway, binary wire framing, matching engine, price-time priority limit order book and market data publisher — with zero heap allocations or mutex locks on the hot path.",
      constraints: [
        "Strict FIFO price-time priority within every bid/ask price level",
        "Zero malloc/free or OS mutex contention on the order matching path",
        "Fixed-layout binary serialization for client ↔ gateway TCP frames",
        "Measured end-to-end across 1,000,000 orders (throughput, avg and P99 latency)",
      ],
      flow: [
        { stage: "Gateway", nodes: ["TCP Client", "Exchange Gateway", "Binary Decode"], edge: "SPSC ring" },
        { stage: "Match", nodes: ["Matching Engine", "Limit Order Book (Bid/Ask)", "Memory Pool"], edge: "fills" },
        { stage: "Publish", nodes: ["Execution Report", "Market Data Feed", "Latency Histogram"] },
      ],
      tradeoffs: [
        {
          decision: "Lock-free SPSC queues between pipeline stages",
          why: "Each stage is pinned to one thread, giving wait-free handoff with acquire/release ordering — zero CAS contention and no kernel futex wakeups.",
        },
        {
          decision: "Pre-allocated order memory pool over std::allocator",
          why: "Eliminates allocator lock contention and unpredictable tail latency spikes; fixed capacity up front is well-suited to a bounded order book.",
        },
        {
          decision: "Binary wire protocol over text FIX on the core path",
          why: "Fixed-offset decoding avoids string parsing and heap allocations; FIX translation belongs at an edge gateway adapter.",
        },
      ],
    },
  },
  {
    id: "litetensor",
    title: "LiteTensor — C++17 Graph Compiler",
    track: "systems",
    problem:
      "Neural-net inference is memory-bandwidth bound when runtimes allocate a fresh heap buffer for every intermediate tensor.",
    metric: ">58% Scratchpad Memory Reduction | 0 Runtime Allocations",
    stack: ["C++17", "IR / DAG", "Operator Fusion", "Liveness Analysis", "CMake"],
    github: `${GH}/GraphCompiler`,
    visible: true,
    design: {
      problem:
        "Compile a neural-network DAG into a static execution plan that folds constants, fuses MatMul+Bias+ReLU kernels, and packs disjoint intermediate tensors into one 64-byte aligned scratchpad.",
      constraints: [
        "Zero dynamic heap allocations during inference execution",
        "64-byte aligned scratchpad offsets for SIMD and cache-line efficiency",
        "100% portable across x86-64, ARM64 and RISC-V with zero external BLAS dependencies",
        "Fusion pass verifies single-consumer and non-output safety constraints",
      ],
      flow: [
        { stage: "Frontend", nodes: ["JSON / C++ API", "IR DAG", "Kahn Topo-Sort"], edge: "typed graph" },
        { stage: "Passes", nodes: ["Constant Folding", "MatMul+Bias+ReLU Fusion", "Dead Code Elim"], edge: "optimised DAG" },
        { stage: "Plan", nodes: ["Liveness [birth, death]", "Linear-Scan Packing"], edge: "64B offsets" },
        { stage: "Runtime", nodes: ["Aligned Scratchpad", "Non-Owning Views", "i-k-j Kernels"] },
      ],
      tradeoffs: [
        {
          decision: "Linear-scan liveness offset packing over an optimal ILP solver",
          why: "Runs in O(n log n) compile time and achieves >58% scratchpad memory savings by overlapping tensors with disjoint lifetimes.",
        },
        {
          decision: "Guarded pattern fusion (MatMul → Add → ReLU)",
          why: "Eliminates two full intermediate DRAM round-trips while preserving exact semantics via single-consumer and external-output guards.",
        },
        {
          decision: "Cache-conscious i-k-j streaming loops over OpenBLAS / MKL",
          why: "Contiguous inner-loop traversal yields strong spatial locality with zero external dependencies and a tiny portable binary.",
        },
      ],
    },
  },
  {
    id: "aeroqueue",
    title: "AeroQueue — Lock-Free MPSC Ring Buffer",
    track: "systems",
    problem:
      "Mutex-guarded queues serialize concurrent producers, triggering OS context switches and L1 cache-line bouncing under load.",
    metric: "Lock-Free CAS | 64B Cache-Line Padded Slots",
    stack: ["C++17", "std::atomic", "alignas(64)", "pybind11", "Make"],
    github: `${GH}/Lock-Free-MPSC-Ring-Buffer`,
    visible: true,
    design: {
      problem:
        "Stream high-frequency data from many producer threads (including Python services via pybind11) into a single C++ consumer without ever sleeping a thread on an OS mutex.",
      constraints: [
        "Producers reserve slots via atomic CAS and spin briefly in user space — zero blocking",
        "Zero false sharing between producers writing adjacent ring slots",
        "Pre-allocated power-of-two ring capacity for fast bitmask indexing and zero runtime malloc",
        "Native Python extension with zero serialization overhead",
      ],
      flow: [
        { stage: "Produce", nodes: ["Producer 1", "Producer 2", "Producer N"], edge: "CAS reserve" },
        { stage: "Ring", nodes: ["64B Padded Slots", "Atomic Sequence IDs", "Bitmask Indexing"], edge: "acquire / release" },
        { stage: "Consume", nodes: ["Single Consumer", "C++ Storage / Engine"] },
      ],
      tradeoffs: [
        {
          decision: "memory_order_acquire / release over memory_order_seq_cst",
          why: "Establishes the exact happens-before edges required for slot visibility while avoiding expensive full hardware fences on every enqueue/dequeue.",
        },
        {
          decision: "64-byte alignment on head, tail and every ring slot",
          why: "Trades modest RAM footprint to ensure two producers never share an L1 cache line, preventing cache-coherency invalidation storms.",
        },
        {
          decision: "Single-consumer (MPSC) specialization over general MPMC",
          why: "Removes CAS from the consumer path altogether, minimizing dequeue latency for single-writer storage or matching-engine consumers.",
        },
      ],
    },
  },
  {
    id: "mini-lsm",
    title: "Mini-LSM Storage Engine",
    track: "systems",
    problem:
      "In-place B-tree updates turn write-heavy workloads into random disk I/O; storage kernels need sequential, crash-safe writes.",
    metric: "Crash-Safe WAL Replay | Background SSTable Compaction",
    stack: ["C++17", "LSM-Tree", "WAL", "SSTables", "Make"],
    github: `${GH}/mini-lsm-engine`,
    visible: true,
    design: {
      problem:
        "Implement a single-node, disk-backed key–value storage engine from scratch on the Log-Structured Merge Tree architecture used in RocksDB and LevelDB.",
      constraints: [
        "Every acknowledged write must survive sudden process crashes via WAL replay",
        "All disk writes are sequential appends; read amplification bounded via compaction",
        "Zero external dependencies — pure standard C++17",
        "Thread-safe MemTable reads and writes",
      ],
      flow: [
        { stage: "Write", nodes: ["Put / Delete", "Sequential WAL Append"], edge: "apply" },
        { stage: "Memory", nodes: ["Sorted MemTable", "Freeze @ Threshold"], edge: "flush" },
        { stage: "Disk", nodes: ["Immutable SSTables", "Background Compaction"], edge: "merge + dedupe" },
        { stage: "Recover", nodes: ["WAL Replay on Boot"] },
      ],
      tradeoffs: [
        {
          decision: "Write-Ahead Log append before MemTable mutation",
          why: "Guarantees crash durability with a single sequential disk write; on startup, replaying the log deterministically restores unflushed state.",
        },
        {
          decision: "Immutable SSTable snapshots",
          why: "Never mutating on-disk files simplifies concurrent reads and crash consistency, accepting bounded write amplification during compaction.",
        },
        {
          decision: "Asynchronous background compaction",
          why: "Deduplicates overwritten keys and reclaims disk space without blocking foreground writes.",
        },
      ],
    },
  },
];

/* ───────────────────────────── More builds ───────────────────────────── */

export const moreBuilds: MiniBuild[] = [
  {
    title: "Incident Command System (SentinelCore)",
    description:
      "Local-first multi-agent RCA platform combining Ollama, BM25 + ChromaDB RRF, parallel asyncio sub-agents and live SSE streaming.",
    metric: "~65% faster triage · Zero data egress",
    stack: ["Python", "Ollama", "FastAPI", "ChromaDB"],
    github: `${GH}/Incident-Command-System`,
  },
  {
    title: "Custom Memory Allocator",
    description:
      "Pool, Arena and Slab allocators from first principles with an STL-compliant adapter, C++20 bitmap tracker and Google Benchmark suite.",
    metric: "6.55 ns pool alloc vs 24.3 ns new/delete",
    stack: ["C++20", "Google Benchmark", "CMake"],
    github: `${GH}/Custom-Memory-Allocator`,
  },
  {
    title: "Custom C++ STL Implementation",
    description:
      "vector, unique_ptr, unordered_map and string built from raw memory — placement new, Rule of Five and dynamic load-factor rehashing.",
    metric: "10M push_back: 86 ms vs 204 ms (unoptimized)",
    stack: ["C++17", "Move Semantics", "CMake"],
    github: `${GH}/My_STL`,
  },
  {
    title: "PyFastBloom — Thread-Safe Bloom Filter",
    description:
      "Native C++ Bloom filter extension for Python with Kirsch–Mitzenmacher double hashing and std::shared_mutex reader/writer locks.",
    metric: "GIL-free concurrent reads",
    stack: ["C++", "pybind11", "shared_mutex"],
    github: `${GH}/PyFastBloom_Thread-Safe-Cpp-Filter`,
  },
  {
    title: "Atlas — C++ API Gateway & Auth Service",
    description:
      "Framework-free gateway on raw POSIX sockets: manual HTTP/1.1 parsing, bearer-token authentication and per-IP token-bucket rate limiting.",
    metric: "Token Bucket · 401 / 429 semantics",
    stack: ["C++", "POSIX Sockets", "HTTP/1.1"],
    github: `${GH}/Atlas-A-High-Performance-API-Gateway-Auth-Service`,
  },
  {
    title: "NatWest SafeSpend — Agentic Finance Analytics",
    description:
      "Safe-to-Spend engine with 1,000-path Monte Carlo overdraft simulation, top-10% peer benchmarking and LangGraph coaching.",
    metric: "1,000-path Monte Carlo · Live Demo",
    stack: ["FastAPI", "LangGraph", "React", "PostgreSQL"],
    github: `${GH}/CodeForPurpose`,
    demo: "https://code-for-purpose-gamma.vercel.app",
  },
];

/* ───────────────────────────── Experience & Open Source ───────────────────────────── */

export const openSource: OpenSourceEntry[] = [
  {
    project: "OpenVINO Toolkit",
    org: "openvinotoolkit / openvino",
    role: "Open Source Contributor",
    period: "2025 – Present",
    summary:
      "Contributing to Intel's open-source C++/Python deep learning compiler and inference optimization toolkit.",
    highlights: [
      "Working across C++ graph IR, inference runtime behavior, and unit/regression test coverage.",
      "Navigating large-scale CMake/C++ codebases, reproducing upstream issues, and submitting clean patches.",
    ],
    tags: ["C++", "Graph Compiler", "Inference Runtime", "CMake"],
    href: "https://github.com/openvinotoolkit/openvino",
    linkLabel: "Upstream Repo",
  },
  {
    project: "Debian",
    org: "Debian Project",
    role: "Open Source Contributor",
    period: "2025 – Present",
    summary:
      "Contributing to the Debian Linux ecosystem across packaging quality, systems tooling, and issue triage.",
    highlights: [
      "Auditing package builds, reproducibility details, and upstream/downstream compatibility fixes.",
      "Collaborating in community review workflows with strict Linux systems and policy standards.",
    ],
    tags: ["Linux", "Packaging", "Systems Tooling", "Reproducible Builds"],
    href: "https://www.debian.org",
    linkLabel: "Debian Project",
  },
];

export const leadership: LeadershipEntry[] = [
  {
    organization: "ACM VNIT",
    role: "Project Member",
    period: "Jan 2025 – Present",
    summary: "Mentored juniors in competitive programming, data structures, and algorithmic problem-solving.",
  },
  {
    organization: "EEE Dept., VNIT Nagpur (NIT Nagpur)",
    role: "Batch Representative",
    period: "Jan 2024 – Apr 2024",
    summary: "Coordinated faculty–student communication, curriculum feedback, and academic issues for the batch.",
  },
];

/* ───────────────────────────── Competitive programming & achievements ───────────────────────────── */

export const cpProfiles = [
  {
    platform: "Codeforces",
    handle: "Kailash_Choudhari",
    badge: "Specialist · 1453",
    href: socials.codeforces,
  },
  {
    platform: "LeetCode",
    handle: "Kailash_Choudhari",
    badge: "1,000+ DSA across platforms",
    href: socials.leetcode,
  },
  {
    platform: "CodeChef",
    handle: "kailash_03",
    badge: "Rank 361 · Starters 190",
    href: socials.codechef,
  },
] as const;

export const contestRankings = [
  {
    event: "CodeChef Starters 190",
    rank: "Rank 361",
    pool: "14,000+ participants",
  },
  {
    event: "Codeforces Round 1110",
    rank: "Rank 963",
    pool: "14,000+ participants",
  },
  {
    event: "LeetCode Contest 475",
    rank: "Rank 1,351",
    pool: "28,000+ participants",
  },
] as const;

export const achievements = [
  {
    result: "Top 5 & Top 3",
    title: "Academic Excellence · VNIT Nagpur (NIT Nagpur)",
    detail: "Top 5 in B.Tech 2027 batch DSA evaluation · Top 3 rank in CSE Minor (8.50 CGPA)",
  },
  {
    result: "Top 52",
    title: "Airtel SYNC Network Track",
    detail: "National case study challenge among 3,000+ participants",
  },
  {
    result: "Round 1 Qualified",
    title: "NatWest Code for Purpose",
    detail: "National hiring challenge among 5,000+ participants",
  },
  {
    result: "1st Place",
    title: "AXIS VNIT — “Who is the Boss”",
    detail: "Winner of mathematical aptitude challenge by AXIS Club, VNIT Nagpur (NIT Nagpur)",
  },
] as const;

/* ───────────────────────────── Tech matrix ───────────────────────────── */

export const techMatrix = [
  {
    category: "Languages & Frontend",
    items: ["C++ (17/20)", "C", "Python", "TypeScript / JavaScript", "SQL", "React", "Vite", "Streamlit"],
  },
  {
    category: "Backend, APIs & Cloud",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "RESTful APIs",
      "JWT Auth",
      "WebSockets",
      "Celery",
      "Redis Pub/Sub",
      "AWS Lambda / EventBridge",
      "Docker",
      "Vercel / Render",
    ],
  },
  {
    category: "AI, LLMs & Databases",
    items: [
      "Agentic & Multi-Agent AI",
      "GraphRAG",
      "RAG",
      "LangChain",
      "LangGraph",
      "Ollama",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Neo4j",
      "Qdrant",
    ],
  },
  {
    category: "Systems & Core CS",
    items: [
      "Lock-Free Atomics",
      "Memory Pools",
      "Graph Compilers",
      "LSM-Trees",
      "POSIX / TCP",
      "CMake",
      "pybind11",
      "Google Test",
      "DSA",
      "OOP",
      "OS · DBMS · Networks",
    ],
  },
] as const;

/* ───────────────────────────── Education ───────────────────────────── */

export const education = {
  school: "VNIT Nagpur (NIT Nagpur)",
  schoolFull: "Visvesvaraya National Institute of Technology, Nagpur",
  status: "Institute of National Importance",
  degree: "B.Tech in Electrical & Electronics Engineering + Minor in Computer Science & Engineering",
  period: "2023 – 2027",
  minorCgpa: "8.50",
  majorCgpa: "8.15",
  coursework: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  highSchool: {
    board: "Rajasthan Board of Secondary Education, Ajmer",
    scores: "Class XII: 95%  ·  Class X: 97.67%",
  },
} as const;

export const footer = {
  cta: "Looking for a software engineer equally comfortable shipping full-stack APIs, production GraphRAG agents, and sub-microsecond C++ systems?",
  ctaTail: "Let's talk.",
} as const;
