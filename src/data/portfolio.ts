/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH
 *  Every string, metric, project and link on the site lives in this file.
 *  - Add a project: copy an object in `projects`, change fields, done.
 *  - Hide a project: set `visible: false` (kept here so you can re-enable it).
 *  - Update a benchmark: edit `metric` (rendered in monospace on the card).
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────────────────────── Types ───────────────────────────── */

export type Track = "ai" | "systems";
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
}

/* ───────────────────────────── Profile ───────────────────────────── */

export const profile = {
  name: "Kailash Choudhari",
  handle: "kailash.dev",
  role: "Software Engineer — Systems, Backend & AI",
  status: "Open to SDE & AI Roles",
  email: "soukailash46@gmail.com",
  resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume.pdf`,
  /** Used for canonical URLs + OpenGraph. Override with NEXT_PUBLIC_SITE_URL. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kailash-choudhari.vercel.app",
  location: "Nagpur, India",
  headline: "Building Low-Latency C++ Systems & Production Agentic AI.",
  subheadline:
    "B.Tech (EEE) + Minor in CSE at VNIT Nagpur. I engineer high-throughput storage kernels, lock-free concurrency primitives, and hybrid GraphRAG/agentic backends.",
  seoDescription:
    "Kailash Choudhari — Software engineer building low-latency C++20 systems (lock-free queues, LSM storage, trading engines) and production agentic AI backends (GraphRAG, FastAPI, Neo4j, Qdrant). Codeforces Specialist.",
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
  { id: "architecture", label: "Architecture" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
] as const;

/* ───────────────────────────── Hero metrics ───────────────────────────── */

export const heroMetrics = [
  {
    value: "800+",
    label: "Algorithmic problems solved",
    detail: "Codeforces Specialist · LeetCode · CodeChef",
  },
  {
    value: "AIR 1,648",
    suffix: "/ 82,000+",
    label: "Amazon ML Challenge 2025",
    detail: "National ranking, team ML competition",
  },
  {
    value: "Top Finalist",
    label: "NatWest Code for Purpose",
    detail: "5,000+ teams · National AI Competition (70,000+)",
  },
  {
    value: "C++20 / Python",
    label: "Kernels → multi-tenant AI backends",
    detail: "Lock-free queues to GraphRAG services",
  },
] as const;

/* ───────────────────────────── Projects ───────────────────────────── */

const GH = "https://github.com/KAILASH-SOU";

export const projects: Project[] = [
  /* ═════════════ Track A — AI & Agentic Systems ═════════════ */
  {
    id: "graphrag",
    title: "Enterprise GraphRAG Engine",
    track: "ai",
    problem:
      "Vector-only RAG fails on multi-hop questions across documents and leaks context between tenants.",
    metric: "Vector + Graph + Community RRF | Tenant-Isolated",
    stack: ["Python", "FastAPI", "Neo4j", "Qdrant", "PostgreSQL"],
    github: `${GH}/Enterprise-GraphRAG-Engine`,
    visible: true,
    design: {
      problem:
        "Enterprise Q&A needs answers that chain facts across disconnected documents (multi-hop), at bounded LLM cost, with hard isolation between tenants sharing the same infrastructure.",
      constraints: [
        "Strict tenant_id isolation across 4 datastores: PostgreSQL, Qdrant, Neo4j, Redis",
        "Ingestion must not block the API — large PDFs are parsed, chunked and embedded asynchronously",
        "LLM spend bounded via dedup, caching and token-budget context trimming",
        "RBAC (admin / editor / viewer) + JWT auth + audit logs",
      ],
      flow: [
        { stage: "Ingest", nodes: ["FastAPI", "SHA-256 Dedup", "Celery Workers"], edge: "chunks + entities" },
        { stage: "Index", nodes: ["Qdrant (dense)", "Neo4j (entities)", "Community Summaries"], edge: "tenant-scoped query" },
        { stage: "Retrieve", nodes: ["Vector Top-k", "1–2 Hop Traversal", "RRF Fusion"], edge: "token-budgeted context" },
        { stage: "Answer", nodes: ["Redis Query Cache", "LLM", "Citations + Graph Paths"] },
      ],
      tradeoffs: [
        {
          decision: "Reciprocal Rank Fusion over a learned re-ranker",
          why: "RRF merges vector, graph and community rankings without score calibration or an extra model hop — deterministic, cheap, and robust when one retriever returns nothing.",
        },
        {
          decision: "Corpus-versioned Redis query cache",
          why: "Cache keys include the tenant's corpus version, so hits cost 0 LLM tokens while any new ingest invalidates stale answers automatically — no TTL guesswork.",
        },
        {
          decision: "Community clustering in Python, not Neo4j GDS",
          why: "Keeps the stack on Neo4j Community Edition (no GDS licence) — label propagation runs in workers at a modest CPU cost for a much simpler deployment.",
        },
      ],
    },
  },
  {
    id: "refactor-agent",
    title: "Autonomous Code Refactoring Agent",
    track: "ai",
    problem:
      "LLM refactors treat code as free text, producing syntax hallucinations and silent regressions.",
    metric: "AST-Validated Edits | Sandboxed Self-Healing Rollback",
    stack: ["Python", "AST", "FastAPI", "Redis", "WebSockets"],
    github: `${GH}/Autonomous-Refactoring-Agent`,
    visible: true,
    design: {
      problem:
        "Ingest a repository, plan and apply LLM-generated refactors, and guarantee nothing broken reaches a pull request — while streaming every step to the reviewer in real time.",
      constraints: [
        "Long-running LLM + execution work must never block the web tier",
        "Every proposed edit is parsed and executed before it can be approved",
        "Failed transformations must roll back deterministically",
        "Human-in-the-loop approval before any GitHub PR is opened",
      ],
      flow: [
        { stage: "Request", nodes: ["Client", "FastAPI + WS Manager"], edge: "enqueue task" },
        { stage: "Queue", nodes: ["Redis (Celery broker)"], edge: "consume" },
        { stage: "Worker", nodes: ["AST NodeVisitor", "LLM Planner", "Subprocess Sandbox"], edge: "logs + diffs" },
        { stage: "Stream", nodes: ["Redis Pub/Sub", "WebSocket Push", "Approve → GitHub PR"] },
      ],
      tradeoffs: [
        {
          decision: "Native AST parsing over regex / pure-LLM analysis",
          why: "Guarantees syntactic validity and gives a real tree to inspect before spending LLM tokens; cost is Python-only coverage (Tree-sitter is the multi-language path).",
        },
        {
          decision: "Celery + Redis over FastAPI BackgroundTasks",
          why: "Process isolation, crash restarts and horizontal worker scaling — accepted the operational cost of running a broker and supervising workers.",
        },
        {
          decision: "Deterministic rollback over multi-turn LLM self-repair",
          why: "Prevents runaway loops and escalating API spend; a failed edit is abandoned safely rather than iteratively patched with unbounded retries.",
        },
      ],
    },
  },
  {
    id: "incident-command",
    title: "Incident Command System (Local-First RCA)",
    track: "ai",
    problem:
      "On-call engineers sift logs, metrics and git history by hand during outages — and can't send telemetry to cloud LLMs.",
    metric: "~65% Faster Triage | Zero Data Egress",
    stack: ["Python", "Ollama", "Hybrid RAG", "FastAPI", "ChromaDB"],
    github: `${GH}/Incident-Command-System`,
    visible: true,
    design: {
      problem:
        "Automate incident triage: ingest telemetry, run specialised diagnostic agents in parallel, retrieve similar past post-mortems, and stream a structured RCA — without sensitive data leaving the network.",
      constraints: [
        "Telemetry, PII and credentials must stay on-prem (local LLM by default)",
        "Exact tokens (error codes, function names) must be retrievable, not just semantics",
        "Investigation progress must stream live to responders",
        "Ingestion throughput decoupled from inference latency",
      ],
      flow: [
        { stage: "Ingest", nodes: ["POST /ingest/log", "Async Buffer"], edge: "incident trigger" },
        { stage: "Orchestrate", nodes: ["Lead Agent", "Log · Metrics · Diff Agents"], edge: "asyncio.gather" },
        { stage: "Retrieve", nodes: ["BM25 Okapi", "ChromaDB Embeddings", "RRF (k=60)"], edge: "dense context" },
        { stage: "Deliver", nodes: ["Ollama (Llama 3)", "RCA Report", "SSE Stream"] },
      ],
      tradeoffs: [
        {
          decision: "Hybrid BM25 + vector with RRF over pure vector search",
          why: "Incidents hinge on exact strings like ERR_CONN_TIMEOUT_504 that dense embeddings blur; a small extra memory footprint buys far higher precision.",
        },
        {
          decision: "Server-Sent Events over WebSockets",
          why: "Telemetry flow is strictly server→client; SSE runs over plain HTTP, auto-reconnects natively and passes cleanly through Nginx / ALB proxies.",
        },
        {
          decision: "Concurrent sub-agents via asyncio.gather",
          why: "Turnaround becomes max(T_logs, T_metrics, T_diff) instead of the sum — ~65% lower diagnostic latency with each agent independently testable.",
        },
      ],
    },
  },
  {
    id: "safespend",
    title: "NatWest SafeSpend — Agentic Finance Analytics",
    track: "ai",
    problem:
      "Banking apps show a balance, not whether a student can actually afford the next purchase before payday.",
    metric: "1,000-Path Monte Carlo | LangGraph Agent",
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "React"],
    github: `${GH}/CodeForPurpose`,
    demo: { label: "Live Demo", href: "https://code-for-purpose-gamma.vercel.app" },
    visible: true,
    design: {
      problem:
        "Turn raw transactions into a forward-looking 'Safe to Spend' ceiling and an overdraft probability, then explain it in plain language — built for the NatWest Code for Purpose hackathon.",
      constraints: [
        "Risk forecast must reflect real spending variance, not a static average",
        "LLM coaching must be grounded in computed analytics, not free-form advice",
        "Deployed on free-tier infra (Vercel + Render + Neon serverless Postgres)",
      ],
      flow: [
        { stage: "Data", nodes: ["Transactions", "Recurring Bills", "Neon Postgres"], edge: "features" },
        { stage: "Analytics", nodes: ["Safe-to-Spend", "7-day SMA", "Monte Carlo (1,000 paths)"], edge: "metrics" },
        { stage: "Agent", nodes: ["LangGraph", "Peer Benchmark (Top 10%)"], edge: "grounded prompt" },
        { stage: "Client", nodes: ["React 19 Dashboard", "AI Chat", "What-If Simulator"] },
      ],
      tradeoffs: [
        {
          decision: "Monte Carlo simulation over a closed-form forecast",
          why: "Spending is bursty and non-normal; sampling 1,000 pathways yields an honest overdraft probability that adapts to each user's variance.",
        },
        {
          decision: "LangGraph agent fed with computed metrics",
          why: "The LLM narrates numbers produced deterministically by the analytics layer, so coaching stays grounded instead of hallucinating figures.",
        },
        {
          decision: "Serverless Postgres (Neon) + Render",
          why: "Zero-ops and zero-cost for a hackathon timeline; the accepted trade-off is cold starts of 30–60s on the free tier.",
        },
      ],
    },
  },
  /* Repo is currently empty on GitHub — re-enable once code is pushed. */
  {
    id: "nyaya-rag",
    title: "Nyaya-RAG Engine",
    track: "ai",
    problem:
      "Legal research over 74 years of Supreme Court of India judgments (1950–2024) needs precise, citable retrieval.",
    metric: "1950–2024 Corpus | Reproducible DVC Pipeline",
    stack: ["Python", "FastAPI", "DVC", "Vector Search", "Streamlit"],
    github: `${GH}/Nyaya-RAG-Engine`,
    visible: false,
    design: {
      problem:
        "Ingest, index and retrieve Supreme Court of India judgments for context-aware legal answers with citations.",
      constraints: [
        "Corpus spans 1950–2024 with inconsistent formatting",
        "Pipeline must be reproducible end to end",
        "Answers must cite source judgments",
      ],
      flow: [
        { stage: "Ingest", nodes: ["Judgment PDFs", "DVC Stages"], edge: "clean text" },
        { stage: "Index", nodes: ["Chunker", "Embeddings", "Vector Index"], edge: "top-k" },
        { stage: "Serve", nodes: ["FastAPI", "LLM", "Streamlit"] },
      ],
      tradeoffs: [
        { decision: "DVC for data versioning", why: "Reproducible, cacheable pipeline stages over a large corpus." },
        { decision: "Chunk-level citations", why: "Every answer is traceable to a judgment." },
        { decision: "Streamlit front-end", why: "Fast iteration for a research tool." },
      ],
    },
  },

  /* ═════════════ Track B — C++ & High-Performance Systems ═════════════ */
  {
    id: "trading-engine",
    title: "Low-Latency Trading Engine",
    track: "systems",
    problem:
      "Match limit orders with price-time priority at sub-microsecond latency without allocator or lock stalls on the hot path.",
    metric: "1.8M orders/s | 486 ns avg · 1.4 µs P99",
    stack: ["C++20", "Lock-Free SPSC", "Memory Pool", "TCP", "CMake"],
    github: `${GH}/High-Performance-Low-Latency-Trading-Engine`,
    visible: true,
    design: {
      problem:
        "Simulate the core of an electronic exchange — gateway, matching engine, limit order book and market data — with a hot path that never blocks on a mutex or calls malloc.",
      constraints: [
        "Price-time priority (FIFO within a price level) must be strictly preserved",
        "No heap allocation or mutex acquisition on the order path",
        "Binary wire format for client ↔ gateway messages",
        "Latency measured per order (avg + P99), not just throughput",
      ],
      flow: [
        { stage: "Gateway", nodes: ["TCP Client", "Exchange Gateway", "Binary Decode"], edge: "SPSC queue" },
        { stage: "Match", nodes: ["Matching Engine", "Order Book (Bid / Ask)"], edge: "fills" },
        { stage: "Publish", nodes: ["Execution Report", "Market Data", "Latency Histogram"] },
      ],
      tradeoffs: [
        {
          decision: "Lock-free SPSC queues between pipeline stages",
          why: "Each stage owns one thread, so single-producer/single-consumer rings give wait-free hand-off with only acquire/release ordering — no CAS retries, no contention.",
        },
        {
          decision: "Pre-allocated memory pool for orders",
          why: "Removes malloc/free from the hot path and its unpredictable tail latency; capacity is fixed up front, which is acceptable for a bounded book.",
        },
        {
          decision: "Custom binary serialization over text protocols",
          why: "Fixed-layout messages decode with no parsing or allocation; FIX support is deferred to a gateway adapter rather than the core.",
        },
      ],
    },
  },
  {
    id: "litetensor",
    title: "LiteTensor — C++17 Graph Compiler",
    track: "systems",
    problem:
      "Neural-net inference is memory-bandwidth bound: naive runtimes allocate a fresh buffer for every intermediate tensor.",
    metric: ">58% Scratchpad Memory Reduction | 0 Runtime Allocations",
    stack: ["C++17", "IR / DAG", "Operator Fusion", "Liveness Analysis", "CMake"],
    github: `${GH}/GraphCompiler`,
    visible: true,
    design: {
      problem:
        "Compile a neural-network graph into an execution plan that fuses operators, folds constants, and plans all intermediate memory statically into one aligned scratchpad.",
      constraints: [
        "Zero dynamic heap allocation during inference",
        "64-byte aligned buffers for SIMD and cache-line friendliness",
        "Portable across x86-64, ARM64 and RISC-V with no BLAS dependency",
        "Fusion must never alter graph outputs (single-consumer checks)",
      ],
      flow: [
        { stage: "Frontend", nodes: ["JSON / C++ API", "IR DAG", "Kahn Topo-Sort"], edge: "typed graph" },
        { stage: "Passes", nodes: ["Constant Folding", "MatMul+Bias+ReLU Fusion", "DCE"], edge: "optimised DAG" },
        { stage: "Plan", nodes: ["Liveness Intervals", "Linear-Scan Packing"], edge: "offsets" },
        { stage: "Runtime", nodes: ["Aligned Scratchpad", "Tensor Views", "i-k-j Kernels"] },
      ],
      tradeoffs: [
        {
          decision: "Linear-scan offset packing over a general allocator",
          why: "Tensors with disjoint [birth, death] intervals share memory; greedy packing is O(n log n) and gets >58% savings without an optimal (NP-hard) packing solver.",
        },
        {
          decision: "Pattern-based operator fusion with safety checks",
          why: "Fusing MatMul→Add→ReLU removes two round-trips to DRAM; it only fires when intermediates have exactly one consumer and aren't graph outputs.",
        },
        {
          decision: "Hand-written i-k-j kernels over OpenBLAS / MKL",
          why: "Contiguous inner-loop streaming gives good cache locality with zero external dependencies — trading peak FLOPs for portability and a tiny binary.",
        },
      ],
    },
  },
  {
    id: "aeroqueue",
    title: "AeroQueue — Lock-Free MPSC Ring Buffer",
    track: "systems",
    problem:
      "Mutex-guarded queues serialize producers, forcing context switches and cache-line bouncing under contention.",
    metric: "Lock-Free CAS | 64B Cache-Line Padded Slots",
    stack: ["C++17", "std::atomic", "alignas(64)", "pybind11", "Make"],
    github: `${GH}/Lock-Free-MPSC-Ring-Buffer`,
    visible: true,
    design: {
      problem:
        "Hand data from many producer threads (e.g. a Python server) to a single consumer (e.g. a C++ storage engine) without ever sleeping a thread on an OS lock.",
      constraints: [
        "Producers never block — they reserve slots via CAS and spin briefly in user space",
        "No false sharing between producers writing adjacent slots",
        "Fixed, pre-allocated capacity (power of two) — no runtime allocation",
        "Callable from Python without serialization overhead",
      ],
      flow: [
        { stage: "Produce", nodes: ["Producer 1", "Producer 2", "Producer N"], edge: "CAS reserve slot" },
        { stage: "Ring", nodes: ["Padded Slots (64B)", "Sequence Numbers", "Power-of-2 Mask"], edge: "acquire / release" },
        { stage: "Consume", nodes: ["Single Consumer", "Storage Engine"] },
      ],
      tradeoffs: [
        {
          decision: "acquire/release ordering instead of seq_cst",
          why: "Provides exactly the happens-before edges needed for slot hand-off while avoiding full fences on every operation.",
        },
        {
          decision: "Pad every slot and head/tail to 64 bytes",
          why: "Trades memory for isolation: two producers never share an L1 line, eliminating false-sharing invalidations.",
        },
        {
          decision: "Single consumer (MPSC) instead of MPMC",
          why: "The dequeue side needs no CAS at all, keeping consume latency minimal; MPMC is a separate variant when needed.",
        },
      ],
    },
  },
  {
    id: "mini-lsm",
    title: "Mini-LSM Storage Engine",
    track: "systems",
    problem:
      "B-tree style in-place updates turn writes into random disk I/O; write-heavy workloads need sequential, crash-safe writes.",
    metric: "Crash-Safe WAL Replay | Background Compaction",
    stack: ["C++17", "LSM-Tree", "WAL", "SSTables", "Make"],
    github: `${GH}/mini-lsm-engine`,
    visible: true,
    design: {
      problem:
        "Build a single-node, disk-backed key–value engine on the Log-Structured Merge Tree architecture used by RocksDB and LevelDB.",
      constraints: [
        "Every acknowledged write must survive a crash",
        "Writes are sequential appends; reads must stay fast as data grows",
        "Zero external dependencies — pure C++17",
        "Thread-safe MemTable operations",
      ],
      flow: [
        { stage: "Write", nodes: ["Put / Delete", "WAL Append (fsync)"], edge: "apply" },
        { stage: "Memory", nodes: ["Sorted MemTable", "Freeze @ Threshold"], edge: "flush" },
        { stage: "Disk", nodes: ["Immutable SSTables", "Background Compaction"], edge: "merge + dedupe" },
        { stage: "Recover", nodes: ["WAL Replay on Boot"] },
      ],
      tradeoffs: [
        {
          decision: "WAL before MemTable apply",
          why: "Durability comes from one sequential append; on restart the log is replayed to rebuild in-memory state.",
        },
        {
          decision: "Immutable SSTables",
          why: "Files are never modified in place, simplifying concurrency and crash safety at the cost of write amplification during compaction.",
        },
        {
          decision: "Background compaction",
          why: "Merging older tables reclaims space and bounds read amplification without stalling the foreground write path.",
        },
      ],
    },
  },
  /* Repo is currently empty on GitHub — re-enable once code is pushed. */
  {
    id: "vector-db",
    title: "High-Performance Vector Database Kernel",
    track: "systems",
    problem: "ANN search over millions of embeddings must stay in single-digit milliseconds on commodity CPUs.",
    metric: "AVX2 SIMD + OpenMP | Native Python Binding",
    stack: ["C++20", "HNSW", "AVX2 SIMD", "OpenMP", "pybind11"],
    github: `${GH}/High-Performance-Vector-Database-Kernel`,
    visible: false,
    design: {
      problem: "Custom C++20 ANN engine implementing HNSW with SIMD-accelerated distance kernels.",
      constraints: ["Sub-linear search", "SIMD distance kernels", "Python bindings"],
      flow: [
        { stage: "Build", nodes: ["Vectors", "HNSW Graph"], edge: "layers" },
        { stage: "Search", nodes: ["Greedy Descent", "AVX2 Distance"], edge: "top-k" },
        { stage: "Bind", nodes: ["pybind11 API"] },
      ],
      tradeoffs: [
        { decision: "HNSW over IVF", why: "[INSERT_BENCHMARK]" },
        { decision: "AVX2 intrinsics", why: "[INSERT_BENCHMARK]" },
        { decision: "OpenMP batch queries", why: "[INSERT_BENCHMARK]" },
      ],
    },
  },
  /* Repo is currently empty on GitHub — re-enable once code is pushed. */
  {
    id: "distributed-kv",
    title: "Distributed In-Memory Key-Value Store",
    track: "systems",
    problem: "Replicated KV storage must stay consistent and available through node failures.",
    metric: "Raft Consensus | Non-Blocking epoll I/O",
    stack: ["C++20", "epoll", "Raft", "TCP", "WAL"],
    github: `${GH}/Distributed-In-Memory-Key-Value-Store`,
    visible: false,
    design: {
      problem: "Fault-tolerant KV store with epoll networking, custom TCP protocol, Raft and WAL durability.",
      constraints: ["Linearizable writes", "Non-blocking I/O", "Crash recovery"],
      flow: [
        { stage: "Net", nodes: ["epoll Loop", "Wire Protocol"], edge: "commands" },
        { stage: "Consensus", nodes: ["Raft Leader", "Followers"], edge: "commit" },
        { stage: "State", nodes: ["KV Map", "WAL"] },
      ],
      tradeoffs: [
        { decision: "Raft over Paxos", why: "[INSERT_BENCHMARK]" },
        { decision: "epoll edge-triggered", why: "[INSERT_BENCHMARK]" },
        { decision: "WAL + snapshots", why: "[INSERT_BENCHMARK]" },
      ],
    },
  },
];

/* ───────────────────────────── More builds ───────────────────────────── */

export const moreBuilds: MiniBuild[] = [
  {
    title: "Custom Memory Allocator",
    description:
      "Pool, Arena and Slab allocators with an STL-compliant adapter and C++20 bitmap tracking; Google Test + Benchmark.",
    metric: "6.55 ns pool alloc vs 24.3 ns new/delete",
    stack: ["C++20", "Google Benchmark", "CMake"],
    github: `${GH}/Custom-Memory-Allocator`,
  },
  {
    title: "Custom C++ STL Implementation",
    description:
      "vector, unique_ptr, unordered_map and string from first principles — placement new, Rule of Five, load-factor rehashing.",
    metric: "10M push_back: 86 ms vs 204 ms (unoptimized)",
    stack: ["C++17", "Move Semantics", "CMake"],
    github: `${GH}/My_STL`,
  },
  {
    title: "PyFastBloom — Thread-Safe Bloom Filter",
    description:
      "Native C++ Bloom filter for Python with Kirsch–Mitzenmacher double hashing and shared_mutex reader/writer locking.",
    metric: "GIL-free concurrent reads",
    stack: ["C++", "pybind11", "shared_mutex"],
    github: `${GH}/PyFastBloom_Thread-Safe-Cpp-Filter`,
  },
  {
    title: "Atlas — C++ API Gateway & Auth Service",
    description:
      "Framework-free gateway on raw POSIX sockets: manual HTTP parsing, bearer-token auth and per-IP token-bucket rate limiting.",
    metric: "Token Bucket · 401 / 429 semantics",
    stack: ["C++", "POSIX Sockets", "HTTP/1.1"],
    github: `${GH}/Atlas-A-High-Performance-API-Gateway-Auth-Service`,
  },
];

/* ───────────────────────────── Competitive programming ───────────────────────────── */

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
    badge: "800+ problems across platforms",
    href: socials.leetcode,
  },
  {
    platform: "CodeChef",
    handle: "kailash_03",
    badge: "Contest profile",
    href: socials.codechef,
  },
] as const;

export const competitions = [
  {
    title: "Amazon ML Challenge 2025",
    result: "AIR 1,648",
    scale: "82,000+ participants",
  },
  {
    title: "NatWest Code for Purpose",
    result: "Round 2",
    scale: "5,000+ teams",
  },
  {
    title: "AXIS VNIT — “Who is the Boss”",
    result: "1st Place",
    scale: "Mathematical challenge",
  },
] as const;

/* ───────────────────────────── Tech matrix ───────────────────────────── */

export const techMatrix = [
  {
    category: "Languages",
    items: ["C++ (17/20)", "Python", "C", "SQL", "JavaScript / TypeScript"],
  },
  {
    category: "Systems & Concurrency",
    items: [
      "POSIX / epoll",
      "Lock-Free Atomics",
      "AVX2 SIMD",
      "CMake",
      "pybind11",
      "Google Test / Benchmark",
      "Docker",
    ],
  },
  {
    category: "AI & Data Infrastructure",
    items: [
      "GraphRAG",
      "Agentic Workflows",
      "LangChain",
      "TensorFlow / Keras",
      "Scikit-learn",
      "Ollama",
      "DVC",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "FastAPI",
      "REST / WebSockets",
      "PostgreSQL",
      "Neo4j",
      "Qdrant",
      "Redis",
      "MongoDB",
      "GitHub Actions",
    ],
  },
] as const;

/* ───────────────────────────── Education ───────────────────────────── */

export const education = {
  school: "VNIT Nagpur",
  schoolFull: "Visvesvaraya National Institute of Technology",
  degree: "B.Tech in Electrical & Electronics Engineering + Minor in CSE",
  period: "2023 – 2027",
  cgpa: "8.2",
  coursework: ["Operating Systems", "DBMS", "Computer Networks", "DSA", "OOP", "ML / DL"],
} as const;

export const footer = {
  cta: "Looking for an engineer who can write AVX2 C++ kernels in the morning and ship FastAPI agentic backends by evening?",
  ctaTail: "Let's talk.",
} as const;
