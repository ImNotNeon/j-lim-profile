// Add a project: copy one { ... } block, paste it into the list and edit it.
// mockUI picks the thumbnail drawing (see engine/previews.js).
export const PROJECTS = [
  {
    id: "nyc-taxi-olap",
    title: "NYC Taxi Data Warehouse & OLAP",
    category: "Data Engineering",
    date: "2026",
    status: "Flagship",
    summary: "Star-schema data warehouse and OLAP analytics pipeline indexing 591,483 NYC taxi trips with dramatic query latency reduction.",
    impact: "Cut average analytical aggregation latency by 83.7% through dimensional modeling, composite indexing, and pre-aggregated rollups.",
    points: [
      "Processed and cleaned 591,483 trip records into a normalized star schema (FactTrips + Date, Zone, Vendor dimensions)",
      "Benchmarked OLAP roll-up, drill-down, and slice-and-dice SQL queries before and after optimization",
      "Achieved −83.7% reduction in query latency using targeted B-tree/composite indexes and partitioning"
    ],
    tags: ["SQL", "Python", "Pandas", "OLAP", "PostgreSQL"],
    mockUI: "olap",
    stats: "591,483 rows · −83.7% latency",
    githubUrl: "https://github.com/",
    demoUrl: ""
  },
  {
    id: "food-hub",
    title: "Food Hub POS",
    category: "Web Systems",
    date: "Oct – Dec 2025",
    status: "Completed",
    summary: "Ordering and pickup queue system built for bazaar stall owners to handle pre-orders, prep queues, and live order fulfillment.",
    impact: "Eliminated paper-ticket bottlenecks during peak event rushes using a zero-cost serverless stack.",
    points: [
      "Live pre-order intake, queue prioritization, and pickup status workflow",
      "Built on Google Apps Script + Sheets API for effortless stall setup",
      "Mobile-friendly cashier interface designed for fast rush-hour tapping"
    ],
    tags: ["JavaScript", "Apps Script", "Sheets API", "HTML/CSS"],
    mockUI: "pos",
    stats: "Zero-cost serverless POS",
    githubUrl: "https://github.com/",
    demoUrl: ""
  },
  {
    id: "seating-chart",
    title: "Seating Chart",
    category: "Web Systems",
    date: "Aug 2025 – Present",
    status: "Ongoing",
    summary: "Live check-in and dynamic table assignment display engineered for smooth event-day guest coordination.",
    impact: "Instant guest lookup replaces manual printed sheets for reception teams.",
    points: [
      "Searchable guest directory synced with live check-in statuses",
      "Visual table capacity indicators for event ushers",
      "Zero external database hosting cost via Google Sheets API"
    ],
    tags: ["JavaScript", "Apps Script", "Sheets API", "HTML/CSS"],
    mockUI: "seating",
    hasLivePreview: true,
    previewKind: "seating",
    stats: "Interactive live preview inside!",
    githubUrl: "https://github.com/",
    demoUrl: "" // Optional: paste your deployed Seating Chart URL here to load an external iframe
  },
  {
    id: "wedding-rsvp",
    title: "Wedding RSVP",
    category: "Web Systems",
    date: "Jul 2025 – Present",
    status: "Ongoing",
    summary: "Guest confirmation and dietary tracking portal with real-time back-end validation and easy host deployment.",
    impact: "Prevents duplicate entries and keeps live headcounts automatically updated.",
    points: [
      "Automated invitation validation against master guest list",
      "Dietary restrictions and plus-one count summaries",
      "Clean mobile-first experience built for guests of all ages"
    ],
    tags: ["JavaScript", "Sheets API", "Apps Script", "HTML/CSS"],
    mockUI: "rsvp",
    hasLivePreview: true,
    previewKind: "rsvp",
    stats: "Interactive live preview inside!",
    githubUrl: "https://github.com/",
    demoUrl: "" // Optional: paste your deployed Wedding RSVP URL here to load an external iframe
  },
  {
    id: "pinoybot",
    title: "Pinoybot",
    category: "AI / ML",
    date: "Oct – Nov 2025",
    status: "Completed",
    summary: "Hybrid NLP text classifier that distinguishes Filipino words from English words across code-switched Taglish sentences.",
    impact: "Combined statistical ML models with curated dictionary heuristics for higher accuracy.",
    points: [
      "Token-level classification trained using Scikit-Learn",
      "Data cleaning and feature extraction via Pandas & NumPy",
      "Confusion matrices and precision/recall plots via Matplotlib & Seaborn"
    ],
    tags: ["Python", "Scikit-Learn", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    mockUI: "nlp",
    stats: "Taglish NLP classifier",
    githubUrl: "https://github.com/",
    demoUrl: ""
  },
  {
    id: "catbot",
    title: "Catbot",
    category: "AI / ML",
    date: "Nov 2025",
    status: "Completed",
    summary: "Reinforcement learning agent that learns optimal movement policies to catch virtual cats through reward feedback.",
    impact: "Demonstrates adaptive pursuit strategies emerging from iterative reward shaping.",
    points: [
      "Reward-feedback loop optimizing agent path selection",
      "Interactive real-time simulation built with Pygame",
      "Explores exploration vs. exploitation trade-offs cleanly"
    ],
    tags: ["Python", "Pygame", "NumPy"],
    mockUI: "rl",
    stats: "RL agent simulation",
    githubUrl: "https://github.com/",
    demoUrl: ""
  },
  {
    id: "sokobot",
    title: "Sokobot",
    category: "Algorithms & Games",
    date: "Sep – Oct 2025",
    status: "Completed",
    summary: "Autonomous A* search solver for classic Sokoban puzzles with deadlock pruning and optimized state heuristics.",
    impact: "Rapidly discovers optimal push sequences on multi-box warehouse puzzles.",
    points: [
      "Deadlock pruning slashes dead-end state expansions early",
      "Compact state hashing and priority queue search in Java",
      "Admissible heuristics guiding shortest-path box pushing"
    ],
    tags: ["Java"],
    mockUI: "sokoban",
    stats: "A* search + pruning",
    githubUrl: "https://github.com/",
    demoUrl: ""
  },
  {
    id: "onitama",
    title: "Onitama",
    category: "Algorithms & Games",
    date: "Jun – Jul 2024",
    status: "Completed",
    summary: "Complete abstract strategy board game built from scratch in pure C with full move validation and win-state detection.",
    impact: "Modular C state architecture enforcing rotating card mechanics with zero game engines.",
    points: [
      "Full move validation for Master capture and Temple Arch victory",
      "5-card rotation queue managed cleanly with structs & arrays in C",
      "Inspired by my love for tactical tabletop board games"
    ],
    tags: ["C"],
    mockUI: "onitama",
    stats: "Pure C board game",
    githubUrl: "https://github.com/",
    demoUrl: ""
  }
];

// Filter buttons. Add a name here if a project uses a new category.
export const CATEGORIES = ["All", "Data Engineering", "Web Systems", "AI / ML", "Algorithms & Games"];
