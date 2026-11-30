export type Project = {
  slug: string; priority: number; title: string; eyebrow: string; summary: string;
  status: string; statusTone: "live" | "built" | "progress"; featured: boolean;
  preview?: { src: string; alt: string };
  liveUrl?: string; demoLabel?: string; githubUrl?: string; stack: string[];
  sources: string[]; flow: string[]; overview: string; problem: string; role: string;
  logic: string[]; integrations: string[]; challenges: string[]; testing: string[];
  result: string; decisions: string[];
  metric?: { value: string; label: string; note: string };
  externalLinks?: { label: string; url: string }[];
  branches?: { label: string; steps: string[] }[];
};

export const site = {
  name: "Arjun Choudhary",
  title: "AI Automation & Business Systems Builder",
  description: "I design automation systems that connect APIs, AI, operational dashboards and business workflows—from lead intake and engagement to follow-up, reporting and handoff.",
  url: "https://arjun-automation-portfolio-jhld.vercel.app",
  github: "https://github.com/arjunschaudhary",
  linkedin: "https://www.linkedin.com/in/arjun-s-choudhary-789535161",
  email: "arjunschoudhary.work@gmail.com",
  location: "Delhi NCR, India",
};

export const capabilities = ["AI Automation", "n8n & Workflow Automation", "APIs & Webhooks", "Business Process Automation", "AI Agents", "Data & Operational Systems"];

export const employmentHistory = [
  {
    role: "Automation Intern",
    company: "Help Study Abroad / Migrant Minds",
    dates: "Jun 2026 – Present",
    summary: "n8n/Zoho webinar workflows, TeleCRM follow-ups, WhatsApp/Gmail/RCS campaigns and SEO monitoring.",
    highlights: [
      "Webinar reminder batch cut from 15–20 minutes to about 1–2 minutes.",
      "Built and tested multi-sender outreach, Meta Instagram and AI-calling workflows.",
    ],
  },
  {
    role: "Automation Intern",
    company: "Jarurat Care Foundation",
    dates: "May – Sep 2026",
    summary: "HR offer-letter automation and the HR lifecycle platform (React, Supabase).",
    highlights: [
      "Approval-based offer-letter workflow with record validation, PDF generation and signed-offer verification.",
      "HR lifecycle platform covering offers, probation, verification, performance and exit feedback.",
    ],
  },
];

export const otherWork =
  "Also worked across WayGood EdTech and ZobsAI, and on projects for Brookstone, Zeroth Care and 1GT. Mentored an automation intern.";

export const measuredOutcomes = [
  {
    value: "15–20 min → 1–2 min",
    label: "Webinar reminder batch runtime",
    note: "Time-sensitive reminder batch at Help Study Abroad / Migrant Minds.",
  },
  {
    value: "38,281",
    label: "URLs migrated to n8n + Supabase",
    note: "SEO monitoring inventory moved from Make / Google Sheets.",
  },
  {
    value: "200+",
    label: "n8n workflows built",
    note: "Built for the organisation across lead, webinar, HR and SEO operations.",
  },
];

export const education = [
  { title: "Senior Secondary (Class XII)", detail: "CBSE" },
  { title: "Google AI Essentials & Prompting Essentials", detail: "Coursera · 2026" },
  { title: "Foundation Course on AI Readiness", detail: "IICT · 2026" },
];

export const availability =
  "Open to paid remote full-time, part-time, freelance and scoped project work, including international remote work while based in India. About 5–10 hours per week for flexible part-time or project-based engagements. Also open to internships and junior roles.";


export const projects: Project[] = [
  {
    slug: "solar-epc-operations-command-center", priority: 1,
    title: "Solar EPC Operations Command Center", eyebrow: "Flagship operations system",
    summary: "A public portfolio operations system connecting enquiry intake, validation, ownership, site visits, versioned proposals, approvals, delivery queues and management visibility.",
    status: "Public portfolio application · synthetic data", statusTone: "live", featured: true,
    liveUrl: "https://solar-v2-private.vercel.app", demoLabel: "Open live Solar app",
    preview: { src: "/projects/solar-operations.webp", alt: "Solar command center with synthetic operational records" },
    stack: ["Next.js", "n8n", "Google Sheets", "Apps Script", "Gmail", "Calendar", "Drive", "Docs"],
    sources: ["Form intake", "Public demo workspace"],
    flow: ["Validate & dedupe", "Lead intelligence", "Assign owner", "Follow up", "Site visit", "Version proposal", "Human approval", "Deliver & track"],
    overview: "The command center turns a multi-stage Solar EPC process into one traceable operating flow. The public application is an isolated portfolio workspace using fictional records; practice changes do not affect Google Sheets or client communications. The embedded case-study demo remains available as a guided preview.",
    problem: "Enquiries, follow-ups, site activity, proposal revisions and handoffs can fragment across forms, sheets, documents and inboxes. The system needed a shared operational state without allowing automation to bypass important approvals.",
    role: "I designed the V2 system architecture, built the protected interface and Apps Script bridge, connected the Google Workspace and n8n layers, and tested the end-to-end operating paths.",
    logic: ["Reject incomplete or duplicate enquiries before downstream work begins.", "Create explicit ownership and next-action records for every active lead.", "Keep proposal versions traceable and require approval before delivery.", "Use idempotency and delivery keys to prevent duplicate actions.", "Route uncertain sends to review instead of retrying blindly."],
    integrations: ["n8n", "Google Sheets", "Apps Script", "Gmail", "Google Calendar", "Google Drive", "Google Docs / PDF", "Vercel"],
    challenges: ["Maintaining consistent state across a web interface, spreadsheet records and asynchronous workers.", "Separating test and live behavior so verification could not accidentally contact a real recipient.", "Making retries safe when an external provider response was incomplete or uncertain."],
    testing: ["32 automated checks across routing, data validation and core UI behavior.", "End-to-end tests for Gmail, Calendar, Drive, Docs/PDF and the Apps Script bridge.", "Responsive checks across desktop and mobile layouts."],
    result: "The public portfolio application is live with fictional data, and the core Google Workspace delivery paths have been validated in protected testing. The public workspace excludes production credentials, client records and internal configuration.",
    decisions: ["Keep the spreadsheet as an auditable operational record while the web layer improves usability.", "Model delivery as a queue with Pending, Claimed, Sending, Sent, Needs review and Cancelled states.", "Preserve human approval at the proposal release point."],
    metric: { value: "32", label: "automated checks", note: "Verified in the project documentation." },
  },
  {
    slug: "crm-enrichment-engine", priority: 2,
    title: "CRM Enrichment Engine", eyebrow: "Personal project · event-driven systems",
    summary: "A FastAPI prototype that validates CRM webhooks, processes enrichment in the background, resolves identities, and records outcomes in an audit trail.",
    status: "Interactive synthetic demo", statusTone: "live", featured: true,
    liveUrl: "/demos/crm-enrichment.html", demoLabel: "Explore the synthetic demo",
    preview: { src: "/projects/crm-monitor.webp", alt: "CRM dashboard showing synthetic event outcomes and an audit timeline" },
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLite", "Webhooks", "Docker"],
    sources: ["Signed CRM creation webhooks", "Synthetic demo fixtures"],
    flow: ["Validate receipt", "Queue event", "Resolve identity", "Enrich missing fields", "Record outcome"],
    overview: "I built an event-driven backend for company and contact enrichment, with a durable event ledger and an isolated public dashboard. The dashboard lets you search and filter synthetic events, then inspect the audit trail for a completed run, a pending lookup, or a stopped update.",
    problem: "CRM webhooks can arrive more than once, and an enrichment lookup can finish after the original request. The system needs to track work across retries and avoid overwriting trusted CRM values.",
    role: "I built the FastAPI endpoints, provider adapters, background worker, persistence and monitoring demo. I also tested duplicate delivery, worker handoff and provider failure paths.",
    logic: [
      "Validate the webhook signature and persist the receipt before acknowledging it.",
      "Deduplicate repeated notices and resume eligible email lookups from saved job IDs.",
      "Compare company and contact identities before using a result. Send ambiguous matches to review.",
      "Fill missing fields and keep existing CRM values in place.",
      "Record processing outcomes and protect access to stored events.",
    ],
    integrations: ["HubSpot webhook and CRM adapters", "Forager enrichment adapter", "PostgreSQL and SQLite", "Docker and Render"],
    challenges: [
      "Tracking asynchronous lookups across worker restarts.",
      "Distinguishing duplicate webhook delivery from distinct CRM records.",
      "Stopping ambiguous identity matches and uncertain provider requests safely.",
    ],
    testing: [
      "Automated mock and HTTP adapter checks for signed receipts, identity matching and duplicate handling.",
      "PostgreSQL persistence, restart and concurrent reservation tests on a disposable local database.",
      "Desktop and mobile checks for search, status filtering, audit inspection and reset.",
    ],
    result: "The portfolio demo illustrates enrichment outcomes and review paths using eight synthetic events. The backend runs in mock mode for the demonstration.",
    decisions: [
      "Acknowledge receipt after persistence so transient worker issues can be handled later.",
      "Use fill-only updates to preserve existing CRM data.",
      "Keep the public dashboard fixture independent from the operational event ledger.",
    ],
  },
  {
    slug: "personal-ai-job-outreach", priority: 3,
    title: "Personal AI Job Outreach", eyebrow: "Personal project · review queue",
    summary: "An Apps Script workflow that discovers and ranks job opportunities and prepares application drafts for human review.",
    status: "Personal prototype · synthetic demo", statusTone: "built", featured: true,
    liveUrl: "/demos/job-outreach", demoLabel: "Try the review queue",
    preview: { src: "/projects/job-outreach.webp", alt: "Synthetic review queue with fictional jobs and an application draft" },
    stack: ["Google Apps Script", "Google Sheets", "SerpAPI", "Gemini"],
    sources: ["Job search results", "Personal search preferences"],
    flow: ["Discover roles", "Assess fit", "Review matches", "Prepare drafts", "Approve manually"],
    overview: "I built a personal job-search control center in Google Sheets. Apps Script discovers roles and records them for review, while Gemini helps assess fit and prepare draft application copy.",
    problem: "Finding relevant roles and tracking what to do next can take more time than reviewing the strongest opportunities.",
    role: "I configured the discovery and ranking steps, connected the results to the tracking sheet, and tested the flow in my personal workspace.",
    logic: ["Collect opportunities into one review queue.", "Show a reason with each match score.", "Prepare application text for human review.", "Keep sending disabled during testing."],
    integrations: ["Google Apps Script", "Google Sheets", "SerpAPI", "Gemini"],
    challenges: ["Make the fit score easy to review.", "Keep discovery separate from application approval."],
    testing: ["Discovery and the provider connections were tested in the personal workspace.", "The public demo uses fictional jobs and simulates approval in browser memory."],
    result: "The personal discovery flow populated the control center in test mode. The public demo lets you review a sample match and approve a sample draft.",
    decisions: ["Keep job discovery separate from sending.", "Require a human decision before any outreach."],
  },
  {
    slug: "hr-lifecycle-recruitment-operations", priority: 4,
    title: "HR Lifecycle / Recruitment Operations System", eyebrow: "Role-based lifecycle application",
    summary: "A production HR operations application spanning candidate intake, reviews, offers, active-intern operations, leave, performance and exit documentation.",
    status: "Production deployment · protected access", statusTone: "live", featured: false,
    stack: ["React", "Vite", "Supabase", "Vercel", "Role-based access", "Storage"],
    sources: ["Candidate form", "HR review"],
    flow: ["Candidate intake", "Lead review", "Probation", "Offer approval", "Active intern", "Leave & performance", "Exit evaluation", "Certificate / LOR"],
    overview: "This is a lifecycle system rather than a single recruitment funnel. Protected workspaces support distinct candidate, lead, pod and HR responsibilities from intake through exit.",
    problem: "Recruitment and internship operations required multiple roles to coordinate reviews, offers, signed documents, performance, leave and exit records without mixing permissions or losing stage history.",
    role: "I defined workflow stages, statuses, tables, automation and integration documentation, then collaborated on frontend implementation, integration and testing.",
    logic: ["Route users to workspaces based on role and allowed lifecycle actions.", "Track offer approval, issue and signed-offer verification as distinct states.", "Connect active-intern records to pod, leave and performance workflows.", "Move exits through evaluation and controlled document issuance."],
    integrations: ["React", "Supabase Auth", "Postgres", "Supabase Storage", "Vercel", "Protected routes"],
    challenges: ["Coordinating lifecycle transitions across users with different responsibilities.", "Keeping public candidate entry points separate from protected operational routes.", "Handling signed-document resubmission and verification without overwriting audit history."],
    testing: ["Role-based route and permission checks.", "Offer, signed-document, leave, performance and exit path verification.", "Public deployment checked at the protected login boundary."],
    result: "The application is live behind authentication. Its public landing page exposes no candidate or employee data; access remains role controlled.",
    decisions: ["Treat each lifecycle transition as an explicit status rather than a hidden UI action.", "Keep identity, operational records and documents behind authenticated routes.", "Show the production entry point while keeping all sample credentials out of the portfolio."],
  },
  {
    slug: "youtube-automation-studio", priority: 5,
    title: "YouTube Automation Studio", eyebrow: "Personal project · video workflows",
    summary: "Two independently developed pipelines for short-form video production, quality checks and YouTube delivery—covering Pokémon battle analysis and cricket scenarios.",
    status: "Personal builds · publishing automation being validated", statusTone: "progress", featured: false,
    githubUrl: "https://github.com/a7arjun/auto-shorts-studio",
    externalLinks: [
      { label: "Cricket GitHub repository", url: "https://github.com/a7arjun/Cricket" },
      { label: "PokéMotion Tales channel", url: "https://www.youtube.com/channel/UCPNKs86kz0A8b9CH75-EY0w" },
      { label: "Cricket Ka Muqabla channel", url: "https://www.youtube.com/@cricket-y1j" },
    ],
    stack: ["Python", "FFmpeg", "GitHub Actions", "YouTube API", "AI narration", "Automated tests"],
    sources: ["Original content rules", "Public game and sports references"],
    flow: ["Select content", "Prepare assets", "Build scenes", "Render video", "Run checks", "Review output", "Prepare upload"],
    overview: "A personal portfolio project exploring repeatable short-form video production. The Pokémon and cricket systems use separate repositories and distinct content formats. Rendering, validation and delivery controls are documented; publishing is not represented as a fully unattended production service.",
    problem: "Creating video episodes consistently involves repeatable scripting, asset preparation, narration, rendering, review and publication. The goal was to reduce repetitive work while maintaining creative and operational control.",
    role: "I planned the content rules, developed the workflow automation, connected rendering and validation components, created test assets, and worked on YouTube upload and scheduling integration.",
    logic: ["Keep content selection and rendering separate from publication.", "Generate scenes and narration from structured inputs.", "Run validation before allowing a delivery job to proceed.", "Check prior video IDs and queue state to avoid duplicate uploads.", "Require review or an explicit publish gate rather than assuming a successful upload."],
    integrations: ["Python", "FFmpeg", "GitHub Actions", "YouTube Data API", "Speech synthesis", "Google Sheets / Drive"],
    challenges: ["Balancing consistent visual templates with diverse episodes.", "Separating prepared content from confirmed uploaded or published videos.", "Handling expiring OAuth authorization and incomplete upload outcomes without duplicates."],
    testing: ["The Pokémon repository documents local renders and automated mechanics tests.", "The cricket repository documents scheduling and deduplication tests.", "Public upload scheduling remains dependent on verified authorization and an available runner."],
    result: "Built two personal content pipelines and published sample content separately. Rendering and test workflows are documented in the public repositories; always-on unattended YouTube publishing is not yet claimed as operational.",
    decisions: ["Use separate repositories and publishing ledgers for the two channels.", "Describe published samples separately from the status of automated uploading.", "Make review, safety checks and publication opt-in explicit."],
  },
];

export const professionalOverviewSlugs = [
  "lead-360-ai-calling-intelligence",
  "webinar-engagement-automation-platform",
  "lead-status-follow-up-automation-engine",
  "b2b-partnership-lifecycle-automation",
];

export const professionalExperience = [
  { title: "Lead and Webinar Operations", summary: "Built automations to consolidate engagement signals, coordinate webinar reminders and attendance, and support follow-up." },
  { title: "CRM Follow-up Automation", summary: "Built and tested CRM follow-up workflows with controls for duplicate communication and human review." },
  { title: "Partnership Outreach Automation", summary: "Built and tested workflows to manage partnership outreach and route replies for human review." },
  { title: "Payment Recovery Automation", summary: "Developed and tested event-driven payment recovery and follow-up processes with an emphasis on reliable execution." },
  { title: "SEO Monitoring & Website Audits", summary: "Worked on automated website auditing and monitoring workflows to help teams identify technical SEO issues." },
  { title: "Social Engagement Automation", summary: "Built and tested social-media comment-to-message automation and follow-up experiences." },
  { title: "AI Calling & Appointment Coordination", summary: "Worked on AI-assisted outreach and appointment coordination integrated with existing business processes." },
];

export const exploring = [
  { title: "Freshdesk Communication Consolidation", text: "A shared communication history across WhatsApp, email, webinar forms and feedback for Sales and Delivery views." },
  { title: "Knowledge Source Aggregation & AI Retrieval", text: "Source inventory, automated ingestion and a centralized knowledge layer for future grounded AI retrieval." },
  { title: "AI Blog Production System", text: "Research, SEO architecture, source grounding, internal linking, content generation, images and quality checks—still in development." },
];

export const integrationGroups = [
  { label: "Automation", items: ["n8n", "Apps Script", "Webhooks", "Schedulers"] },
  { label: "AI", items: ["OpenAI", "Gemini", "AI calling assistants"] },
  { label: "Data & operations", items: ["Google Sheets", "PostgreSQL", "HubSpot", "AppSheet", "Zoho", "Supabase"] },
  { label: "Communication", items: ["Gmail", "WhatsApp APIs", "WebinarJam", "Freshdesk exploration"] },
  { label: "Workspace & documents", items: ["Google Docs", "Drive", "Calendar", "Odoo Sign"] },
  { label: "Applications", items: ["React", "Next.js", "TypeScript", "Vercel"] },
  { label: "Backend & APIs", items: ["Python", "FastAPI", "Docker", "SerpAPI"] },
];
