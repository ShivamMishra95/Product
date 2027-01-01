export type ProjectStatus = "Shipped" | "Prototype" | "In Build" | "Planned";

export interface FeaturedProjectMeta {
  index: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  status: ProjectStatus;
  ownership: "Self-Initiated" | "Work Case Study";
  githubUrl: string | null;
  demoUrl: string | null;
  highlights: string[];
}

export interface MoreProjectItem {
  title: string;
  category: string;
  status: ProjectStatus;
  description: string;
  href: string | null;
  internal?: boolean;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  icon: "sparkles" | "compass" | "layers";
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  context: string;
  summary: string;
  highlights: string[];
  isDraftPlaceholder?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note: string;
  icon: "graduation" | "award" | "code";
  isDraftPlaceholder?: boolean;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export const siteConfig = {
  name: "Shivam Mishra",
  monogram: "SM",
  eyebrow: "AI Product Manager  ·  Technical Product Manager  ·  Product Manager",
  roleHeadline: "AI Product Manager",
  roleSubheadline: "Technical PM & Product Execution",
  valueProposition:
    "9+ years across software engineering, release quality, and AI data platforms—informally operating as Technical PM for Centific's LLM training-data platform while building interactive AI product demos with real specs, evals, and decision tools.",
  metaDescription:
    "Shivam Mishra — AI Product Manager, Technical Product Manager, and Product Manager portfolio featuring interactive live demos, product analytics dashboards, PRDs, and 9+ years of AI/platform delivery.",
  availabilityNote:
    "Based in Bengaluru, India. Open to AI Product Manager, Technical Product Manager, and Product Manager roles.",
  location: "Bengaluru, India",
  links: {
    /** Add your GitHub profile URL once you push these repos. */
    github: "",
    linkedin: "https://www.linkedin.com/in/shivammishra-2a689b34/",
    email: "mishra.shivaminfo@gmail.com",
    /** Drop your PDF at public/resume.pdf and set this to "/resume.pdf". */
    resumePath: "",
  },
};

export const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const proofStrip = [
  { label: "Experience", value: "9+ Years · AI & Platforms" },
  { label: "Release Governance", value: "89 Critical Issues Stopped" },
  { label: "Automation Impact", value: "6–7 hrs → ~45 min (~560 checks)" },
  { label: "Live Portfolio Demos", value: "4 Interactive Prototypes" },
];

export const expertiseItems: ExpertiseItem[] = [
  {
    title: "AI Product & Data Platforms",
    description:
      "Hands-on with LLM training-data workflows, AI annotation pipelines, structured feedback extraction, human-in-the-loop review gates, and eval rubrics.",
    icon: "sparkles",
  },
  {
    title: "Technical Product Management",
    description:
      "Turning ambiguous operational problems into PRDs, API/architecture decisions (18s → <5s submit API), data models, and low-code internal platforms.",
    icon: "layers",
  },
  {
    title: "Product Delivery & Analytics",
    description:
      "Bi-weekly release go/no-go ownership, weighted prioritisation scorecards, Mixpanel funnel analysis (+30% engagement at apna), and cross-functional Scrum execution.",
    icon: "compass",
  },
];

export const featuredProjects: FeaturedProjectMeta[] = [
  {
    index: "01",
    slug: "evallens-ai",
    title: "EvalLens AI",
    tagline: "AI Data & Feedback Discovery Engine",
    summary:
      "Interactive AI discovery dashboard inspired by LLM annotation and user-feedback triage: theme clustering, severity heatmaps, confidence trends, root-cause drill-downs, and recommended bets on a synthetic dataset.",
    category: "AI Product · Analytics",
    status: "Prototype",
    ownership: "Self-Initiated",
    githubUrl: null,
    demoUrl: "/demos/evallens-ai",
    highlights: [
      "Filterable KPI strip & 4 live charts",
      "Source-linked pain-point explorer",
      "Synthetic data disclaimer & eval metrics",
    ],
  },
  {
    index: "02",
    slug: "speccopilot-assistant",
    title: "SpecCopilot",
    tagline: "AI Feedback-to-PRD & Eval Studio",
    summary:
      "Structured feedback analysis workflow that extracts themes, problem statements, user stories, acceptance criteria, and missing-evidence flags—with human-in-the-loop Approve/Reject gates, eval rubric scoring, and Markdown/CSV export.",
    category: "AI PM · HITL Workflow",
    status: "Prototype",
    ownership: "Self-Initiated",
    githubUrl: null,
    demoUrl: "/demos/speccopilot",
    highlights: [
      "Deterministic client-side extractor (no keys exposed)",
      "Mandatory human approval before export",
      "Prompt version diff & quality rubric chart",
    ],
  },
  {
    index: "03",
    slug: "flowpilot-ai",
    title: "FlowPilot AI",
    tagline: "AI Workflow & Quality Gate Workspace",
    summary:
      "Models an operational triage pipeline (intake → AI classification → human gate → action) with simulated failure injection, deterministic retry, step latency trace, and run-history reliability charts—informed by real annotation rework workflows.",
    category: "AI Ops · Reliability",
    status: "Prototype",
    ownership: "Self-Initiated",
    githubUrl: null,
    demoUrl: "/demos/flowpilot-ai",
    highlights: [
      "Run workflow with live step trace",
      "Inject failure & test retry recovery",
      "Approval gate preventing silent errors",
    ],
  },
  {
    index: "04",
    slug: "launchdesk-delivery",
    title: "LaunchDesk",
    tagline: "Release Go/No-Go & Prioritisation Centre",
    summary:
      "Interactive TPM command centre featuring a live weighted prioritisation scorecard (drag weights to re-rank initiatives + impact/effort chart), bi-weekly release Go/No-Go checklist, RAID log, and one-click weekly executive status report generator.",
    category: "Technical PM · Delivery",
    status: "Prototype",
    ownership: "Self-Initiated",
    githubUrl: null,
    demoUrl: "/demos/launchdesk",
    highlights: [
      "Weighted backlog scorecard & scatter chart",
      "Interactive Go/No-Go release gate",
      "RAID log + copyable Markdown status report",
    ],
  },
];

export const moreProjects: MoreProjectItem[] = [
  {
    title: "Annotation Billing-Leak RCA",
    category: "Real Work Case Study",
    status: "Shipped",
    description:
      "Traced duplicate annotator payouts to reworked tasks re-entering the open queue; fixed the rework flow.",
    href: "/work/centific-platform-impact",
    internal: true,
  },
  {
    title: "Submit API Latency: 18s → <5s",
    category: "Technical PM Decision",
    status: "Shipped",
    description:
      "Root-caused payload bloat and moved blobs to URL references to restore sub-5s submit times.",
    href: "/work/centific-platform-impact",
    internal: true,
  },
  {
    title: "Healthcare Image Annotation Unblock",
    category: "Architecture Trade-off",
    status: "Shipped",
    description:
      "Chose a separate annotation web view over heavy in-page HTML conversion to unblock delivery.",
    href: "/work/centific-platform-impact",
    internal: true,
  },
  {
    title: "Low-Code YAML Quality Platform",
    category: "Internal Product",
    status: "Shipped",
    description:
      "Enabled non-coders to author ~560 CI checks, cutting regression from 6–7 hrs to ~45 min.",
    href: "/work/centific-platform-impact",
    internal: true,
  },
  {
    title: "apna Mixpanel Drop-off (+30% Engagement)",
    category: "Product Analytics",
    status: "Shipped",
    description:
      "Analysed funnel drop-offs for a 10M+ user jobs app and partnered with PM on changes.",
    href: "/work/centific-platform-impact",
    internal: true,
  },
  {
    title: "Claude-Assisted Weekly Jira Reports",
    category: "AI Workflow",
    status: "Shipped",
    description:
      "Cut weekly quality & stakeholder reporting prep from 2 hours down to 20 minutes.",
    href: "/work/centific-platform-impact",
    internal: true,
  },
];

export const processSteps = [
  { step: "01", title: "Discover", detail: "Dig into logs, tickets, and Mixpanel data before jumping to solutions." },
  { step: "02", title: "Define", detail: "Turn vague stakeholder asks into crisp PRDs, stories, and acceptance criteria." },
  { step: "03", title: "Prioritise", detail: "Rank bets transparently with weighted scorecards and clear non-goals." },
  { step: "04", title: "Build", detail: "Align engineering on API contracts, edge cases, and pragmatic MVP scope." },
  { step: "05", title: "Gate & Ship", detail: "Run Go/No-Go governance, CI checks, and AI evals ahead of release." },
  { step: "06", title: "Measure", detail: "Monitor Elasticsearch/Datadog dashboards, run RCAs, and iterate." },
];

export const aboutParagraphs = [
  "I'm Shivam Mishra, a Bengaluru-based builder transitioning formally into Product Management after 9+ years across software engineering, test automation, release governance, and AI data platforms. For the past two years at Centific, I've informally acted as Technical Product Manager alongside the AI Product Manager—owning three internal products end to end and co-delivering two reporting platforms for our LLM training-data business.",
  "My strength sits right where AI Product Management, Technical Product Management, and core execution meet: diagnosing expensive operational bugs (like duplicate annotator payouts and an 18-second submit API), designing low-code platforms non-coders adopt, writing PRDs that engineers appreciate, and using Generative AI tools like Claude to compress discovery and reporting cycles.",
  "This portfolio combines real shipped impact from my career with four interactive, self-initiated product prototypes built specifically to demonstrate AI discovery, human-in-the-loop LLM workflows, operational reliability, and TPM prioritisation. Every prototype runs on clearly labelled synthetic data so you can inspect the product thinking directly.",
];

export const experienceItems: ExperienceItem[] = [
  {
    role: "AI Quality Lead & Acting Technical Product Manager",
    company: "Centific",
    period: "Mar 2025 – Present",
    location: "Bengaluru, India",
    context: "AI Annotation & Analytics Platform · GenAI & LLM Training Data",
    summary:
      "Informally acting as Technical Product Manager alongside the AI Product Manager while leading quality governance (7-person QA team / 6-person engineering & QA delivery stream) across bi-weekly releases and 20+ sprints.",
    highlights: [
      "Own three internal products end to end and co-delivered two reporting platforms (analytics layer, Q1 2026; Apache Superset platform, May 2026) owning user stories, sprint delivery, and launch readiness.",
      "Own bi-weekly release Go/No-Go governance, stopping 89 critical issues before production since Feb 2025.",
      "Designed a weighted prioritisation scorecard used by product and delivery to rank the backlog, making prioritisation 30% more data-driven.",
      "Scaled the low-code YAML automation platform into a self-serve tool for non-coders (~560 checks per release; regression cut from 6–7 hours to ~45 minutes).",
      "Traced duplicate annotator payouts to reworked tasks re-entering the open queue and updated the rework flow with engineering, closing the billing leak.",
      "Root-caused annotation submit API latency rising from 3–5s to 18s; moved payloads to blob storage with URL references to restore sub-5s performance.",
      "Unblocked a healthcare client's heavy-metadata image annotation programme by choosing a separate annotation web view over in-page HTML conversion.",
      "Run weekly syncs with delivery and quality managers as internal customers (requirements → PRDs, stories, acceptance criteria) and cut weekly Jira report drafting from 2 hours to 20 minutes using Claude.",
    ],
  },
  {
    role: "Senior Quality Engineer",
    company: "Centific",
    period: "Jun 2023 – Mar 2025",
    location: "Bengaluru, India",
    context: "AI Annotation Platform · Python, Playwright & Jenkins",
    summary:
      "Served as primary quality contact for programme managers and clients across up to 5 parallel AI data projects.",
    highlights: [
      "Built the YAML-driven low-code automation framework in Python, pytest, and Playwright integrated into Jenkins CI (~560 automated checks; 6–7 hrs → ~45 min regression).",
      "Authored test strategies and release criteria across bi-weekly releases, catching 59 critical defects before production.",
      "Owned quality plans, timelines, and resource allocation across concurrent LLM training-data programmes.",
    ],
  },
  {
    role: "SDET II",
    company: "apna",
    period: "Apr 2022 – Mar 2023",
    location: "Bengaluru, India",
    context: "apna Jobs App (10M+ users) · Python & Robot Framework",
    summary:
      "Coordinated product, engineering, and QA across Agile and Kanban releases for a 10M+ user consumer app.",
    highlights: [
      "Analysed Mixpanel data to identify user drop-off points and partnered with product on changes that lifted engagement by 30%.",
      "Collaborated with product stakeholders on user requirements and PRD updates, aligning scope with engineering capacity.",
      "Extended Python and Robot Framework suites with reusable utilities and cleared blockers ahead of releases.",
    ],
  },
  {
    role: "SDET II",
    company: "Zendrive",
    period: "Dec 2021 – Mar 2022",
    location: "Bengaluru, India",
    context: "Backend Platform · Python, pytest & AWS",
    summary:
      "Partnered with product and engineering on long-term backend automation strategy, PostgreSQL validation, and critical Jenkins CI/CD fixes.",
    highlights: [
      "Automated backend testing with Python, pytest, and PostgreSQL and resolved blocking Jenkins CI/CD pipeline issues.",
    ],
  },
  {
    role: "Software Test Engineer",
    company: "Directi",
    period: "Jan 2018 – Dec 2021",
    location: "Bengaluru, India",
    context: "Web Services · Java, REST Assured & Postman",
    summary:
      "Built foundational API, database, and release-planning rigor working directly alongside product teams.",
    highlights: [
      "Shaped the test automation roadmap with product teams and planned resources for epic and user-story releases.",
      "Executed REST service testing (Postman, REST Assured), backend/database validation, QA audits, and release risk mitigation.",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "United College of Engineering and Research, Allahabad",
    period: "2012 – 2016",
    note: "Core foundation in software engineering, databases, algorithms, and systems.",
    icon: "graduation",
  },
  {
    degree: "Team Innovation & Excellence Award",
    institution: "Centific",
    period: "Recognition",
    note: "Awarded for platform quality innovation and cross-functional impact on AI annotation workflows.",
    icon: "award",
  },
  {
    degree: "Continuous Learning & Certifications",
    institution: "Strategic Leadership · Java & Testing",
    period: "Ongoing",
    note: "Combining formal engineering and leadership training with hands-on AI product builds.",
    icon: "code",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Data Products",
    description: "Practical LLM product workflows grounded in data quality and evals.",
    items: [
      "AI Annotation Platforms",
      "LLM Training Data",
      "Claude / GenAI Workflows",
      "Human-in-the-Loop UX",
      "Structured Output Design",
      "Eval Rubrics",
      "Reporting Platforms (Superset)",
    ],
  },
  {
    title: "Product Management",
    description: "Moving from ambiguous internal or user pain to sharp specs.",
    items: [
      "Product Discovery",
      "PRDs & User Stories",
      "Acceptance Criteria",
      "Product Roadmapping",
      "Prioritisation Scorecards",
      "Success Metrics & KPIs",
      "Stakeholder Management",
    ],
  },
  {
    title: "Technical & Analytics",
    description: "Deep enough to root-cause latency, schema, and funnel issues.",
    items: [
      "REST APIs & Data Validation",
      "Python / pytest / Playwright",
      "Mixpanel Funnel Analysis",
      "Elasticsearch / Kibana",
      "Datadog & Grafana",
      "PostgreSQL",
      "AWS (exposure) · CI/CD",
    ],
  },
  {
    title: "Program & Delivery",
    description: "Disciplined execution across engineering, QA, and leadership.",
    items: [
      "Release Go/No-Go Governance",
      "Scrum & Kanban",
      "Sprint & Release Planning",
      "RAID Logs & Risk Mitigation",
      "Dependency Tracking",
      "Jira Quality Reporting",
      "Team Leadership & Mentoring",
    ],
  },
];
