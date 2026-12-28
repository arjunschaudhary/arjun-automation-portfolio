export type Project = {
  slug: string; accent: "solar" | "crm" | "hr" | "job" | "youtube" | "case-intake" | "game";
  priority: number; title: string; eyebrow: string; summary: string;
  status: string; statusTone: "live" | "built" | "progress"; featured: boolean;
  preview?: { src: string; alt: string };
  diagram?: { src: string; alt: string };
  diagramMobile?: { src: string; alt: string };
  video?: { src: string; caption: string; duration: string };
  deliveryStory?: { heading: string; copy: string }[];
  validation?: string;
  screenshots?: { src: string; alt: string; caption: string; width: number; height: number }[];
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

export const measuredOutcomes = [
  {
    value: "200+",
    label: "n8n workflows built",
    note: "Built for the organisation across lead, webinar, HR and SEO operations.",
  },
  {
    value: "60",
    label: "n8n workflows currently operational",
    note: "Production workflows running for the organisation today.",
  },
  {
    value: "2",
    label: "Contacts enriched in live validation",
    note: "Forager + HubSpot enrichment validated live, December 2026.",
  },
];

export const availability =
  "Open to paid remote AI Engineer roles and scoped freelance projects, including international remote work from India. About 5–10 hours per week for flexible part-time or project-based engagements.";


export const projects: Project[] = [
  {
    slug: "solar-epc-operations-command-center", accent: "solar", priority: 1,
    title: "Solar EPC Operations Command Center", eyebrow: "Flagship operations system",
    summary: "A public portfolio operations system connecting enquiry intake, validation, ownership, site visits, versioned proposals, approvals, delivery queues and management visibility.",
    status: "Public portfolio application · synthetic data", statusTone: "live", featured: false,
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
    slug: "crm-enrichment-engine", accent: "crm", priority: 2,
    title: "CRM Enrichment Engine", eyebrow: "Personal project · event-driven systems",
    summary: "A FastAPI prototype that validates CRM webhooks, queues enrichment, and explains why each record was updated, skipped, or held for review.",
    status: "Prototype · scoped live validation", statusTone: "live", featured: true,
    liveUrl: "/demos/crm-enrichment.html", demoLabel: "Explore the synthetic demo",
    preview: { src: "/projects/crm-enrichment-flow.svg", alt: "Workflow diagram for the CRM enrichment engine, including duplicate and needs-review paths" },
    diagram: { src: "/projects/crm-enrichment-flow.svg", alt: "CRM enrichment flow: validate receipt, queue, resolve identity, enrich missing fields, and record the outcome" },
    diagramMobile: { src: "/projects/crm-enrichment-flow-mobile.svg", alt: "Vertical CRM enrichment flow with enriched, duplicate, and needs-review outcomes" },
    validation: "In a December 2026 test with real providers, Forager resolved work emails for 2 of 5 candidates. HubSpot writes for those two were verified by read-back. The other three returned no work email. This was a small integration test, not a success-rate benchmark. The public demo uses fictional records and does not call either provider.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLite", "Webhooks", "Docker"],
    sources: ["Signed CRM creation webhooks", "Synthetic demo fixtures"],
    flow: ["Validate receipt", "Queue event", "Resolve identity", "Enrich missing fields", "Record outcome"],
    branches: [
      { label: "Enriched", steps: ["Work email found", "Fill-only write", "Contact created"] },
      { label: "Duplicate", steps: ["Already in HubSpot", "Write skipped", "Counted as prevented"] },
      { label: "Needs review", steps: ["Ambiguous identity", "Held for review", "Nothing written"] },
    ],
    overview: "The public demo is a synthetic event ledger, not a connected CRM. Start with a duplicate and inspect the audit trail to see why it made no write. Then compare that outcome with a completed run or a lookup held for review.",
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
      "Live validation on 2 December 2026: quoted role search, two work-email lookups and two HubSpot contact writes, each verified by read-back; the three remaining lookups returned not found, confirmed by both the batch result and individual re-checks (closed 3 December 2026).",
      "PostgreSQL persistence, restart and concurrent reservation tests on a disposable local database.",
      "Desktop and mobile checks for search, status filtering, audit inspection and reset.",
    ],
    result: "The prototype demonstrates that a worker can resume enrichment after a webhook is acknowledged, while keeping duplicate and uncertain events from writing to the CRM.",
    decisions: [
      "Acknowledge receipt after persistence so transient worker issues can be handled later.",
      "Use fill-only updates to preserve existing CRM data.",
      "Keep the public dashboard fixture independent from the operational event ledger.",
    ],
  },
  {
    slug: "personal-ai-job-outreach", accent: "job", priority: 3,
    title: "Personal AI Job Outreach", eyebrow: "Personal project · review queue",
    summary: "An Apps Script and Gemini workflow that finds job opportunities, explains the match, and prepares drafts for a human decision.",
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
    testing: ["Discovery and the provider connections were tested in the personal workspace.", "The public demo uses fictional jobs and simulates review locally in the browser."],
    result: "The personal discovery flow populated the control center in test mode. The public demo lets you review a sample match, edit or skip a draft, and simulate approval without sending anything.",
    decisions: ["Keep job discovery separate from sending.", "Require a human decision before any outreach."],
  },
  {
    slug: "hr-lifecycle-recruitment-operations", accent: "hr", priority: 4,
    title: "HR Lifecycle / Recruitment Operations System", eyebrow: "Role-based lifecycle application",
    summary: "Shaped by direct conversations with HR, technical leads, pod leads and candidates: five role-specific portals carry a candidate from intake to exit in a production app with protected operational screens.",
    status: "Production deployment · protected access", statusTone: "live", featured: true,
    liveUrl: "https://hr-funnel.vercel.app", demoLabel: "Live app (login required)",
    githubUrl: "https://github.com/arjunschaudhary/hr-lifecycle-hosted",
    video: { src: "/projects/hr-lifecycle-walkthrough.mp4", caption: "Narrated walkthrough of the live HR system — candidate intake to exit, recorded against the production app with demo data.", duration: "3:38" },
    stack: ["React", "Vite", "Supabase", "Vercel", "Role-based access", "Storage"],
    sources: ["Candidate form", "HR review"],
    flow: ["Candidate intake", "Lead review", "Probation", "Offer approval", "Active intern", "Leave & performance", "Exit evaluation", "Certificate / LOR"],
    overview: "This is a lifecycle system rather than a single recruitment funnel. Protected workspaces support distinct candidate, lead, pod and HR responsibilities from intake through exit.",
    problem: "Recruitment and internship operations required multiple roles to coordinate reviews, offers, signed documents, performance, leave and exit records without mixing permissions or losing stage history.",
    role: "I defined workflow stages, statuses, tables, automation and integration documentation, then collaborated on frontend implementation, integration and testing.",
    deliveryStory: [
      { heading: "Understand the handoffs", copy: "I spoke directly with HR, technical leads, pod leads, and candidates to understand what each group needed to see, do, and approve. We agreed on the initial requirements before building five role-specific portals." },
      { heading: "Adapt as requirements changed", copy: "When stakeholders requested changes during development, we revised the affected parts while preserving the steps and rules they wanted to keep." },
      { heading: "What I owned and what shipped", copy: "I defined the stages, statuses, data structure, and integration requirements. I collaborated on implementation and testing, and the team delivered the app on Vercel with operational screens behind sign-in." },
    ],
    logic: ["Route users to workspaces based on role and allowed lifecycle actions.", "Track offer approval, issue and signed-offer verification as distinct states.", "Connect active-intern records to pod, leave and performance workflows.", "Move exits through evaluation and controlled document issuance."],
    integrations: ["React", "Supabase Auth", "Postgres", "Supabase Storage", "Vercel", "Protected routes"],
    challenges: ["Coordinating lifecycle transitions across users with different responsibilities.", "Keeping public candidate entry points separate from protected operational routes.", "Handling signed-document resubmission and verification without overwriting audit history."],
    testing: ["Role-based route and permission checks.", "Offer, signed-document, leave, performance and exit path verification.", "Public deployment checked at the protected login boundary."],
    result: "The application is live behind authentication. Its public landing page exposes no candidate or employee data; access remains role controlled.",
    decisions: ["Treat each lifecycle transition as an explicit status rather than a hidden UI action.", "Keep identity, operational records and documents behind authenticated routes.", "Show the production entry point while keeping all sample credentials out of the portfolio."],
  },
  {
    slug: "youtube-automation-studio", accent: "youtube", priority: 5,
    title: "YouTube Automation Studio", eyebrow: "Personal project · video workflows",
    summary: "Two independently developed pipelines for short-form video production, quality checks and YouTube delivery—powering the PokéMotion Tales channel (Pokémon “What If…?” versus-battle Shorts) and cricket scenarios.",
    status: "Personal builds · publishing automation being validated", statusTone: "progress", featured: false,
    githubUrl: "https://github.com/a7arjun/auto-shorts-studio",
    externalLinks: [
      { label: "Cricket GitHub repository", url: "https://github.com/a7arjun/Cricket" },
      { label: "PokéMotion Tales channel", url: "https://www.youtube.com/channel/UCPNKs86kz0A8b9CH75-EY0w" },
      { label: "Cricket Ka Muqabla channel", url: "https://www.youtube.com/@cricket-y1j" },
    ],
    stack: ["Python", "FFmpeg", "GitHub Actions", "YouTube API", "Google Flow", "ChatGPT", "Claude", "AI narration", "Automated tests"],
    sources: ["Original content rules", "Public game and sports references"],
    flow: ["Select content", "Prepare assets", "Build scenes", "Render video", "Run checks", "Review output", "Prepare upload"],
    overview: "A personal portfolio project exploring repeatable short-form video production. The Pokémon pipeline powers the PokéMotion Tales channel (@pokemotiontales), a Pokémon “What If…?” versus-battle Shorts channel. The Pokémon and cricket systems use separate repositories and distinct content formats. Rendering, validation and delivery controls are documented; publishing is not represented as a fully unattended production service.",
    problem: "Creating video episodes consistently involves repeatable scripting, asset preparation, narration, rendering, review and publication. The goal was to reduce repetitive work while maintaining creative and operational control.",
    role: "I planned the content rules, developed the workflow automation, connected rendering and validation components, created test assets, and worked on YouTube upload and scheduling integration.",
    logic: ["Keep content selection and rendering separate from publication.", "Generate scenes and narration from structured inputs.", "Run validation before allowing a delivery job to proceed.", "Check prior video IDs and queue state to avoid duplicate uploads.", "Require review or an explicit publish gate rather than assuming a successful upload."],
    integrations: ["Python", "FFmpeg", "GitHub Actions", "YouTube Data API", "Google Flow", "ChatGPT", "Claude", "Speech synthesis", "Google Sheets / Drive"],
    challenges: ["Balancing consistent visual templates with diverse episodes.", "Separating prepared content from confirmed uploaded or published videos.", "Handling expiring OAuth authorization and incomplete upload outcomes without duplicates."],
    testing: ["The Pokémon repository documents local renders and automated mechanics tests.", "The cricket repository documents scheduling and deduplication tests.", "Public upload scheduling remains dependent on verified authorization and an available runner."],
    result: "Built two personal content pipelines and published sample content separately. On PokéMotion Tales the experiment runs at a real publishing cadence—54 uploads, with the top video in the last 28 days, Metagross vs Swampert, at 1.2K views. Rendering and test workflows are documented in the public repositories; always-on unattended YouTube publishing is not yet claimed as operational.",
    decisions: ["Use separate repositories and publishing ledgers for the two channels.", "Describe published samples separately from the status of automated uploading.", "Make review, safety checks and publication opt-in explicit."],
    metric: { value: "8,412", label: "total channel views", note: "PokéMotion Tales — 21 subscribers, 54 uploads, 5.3K views in the last 28 days, as of 1 Dec 2026" },
  },

  {
    slug: "case-intake-handoff-automation-system", accent: "case-intake", priority: 6,
    title: "Case Intake to Handoff Automation System", eyebrow: "Personal project · n8n workflows",
    summary: "An n8n workflow that turns unstructured incoming cases into owned, dated handoff tasks, using Google Sheets as the intake and handoff record.",
    status: "Verified with fictional data · live import test to do", statusTone: "built", featured: false,
    preview: { src: "/projects/case-intake-handoff.webp", alt: "Case Intake to Handoff flow diagram: schedule, read, check, route by readiness, save handoff, mark processed" },
    diagram: { src: "/projects/case-intake-handoff.webp", alt: "Case Intake to Handoff flow diagram: schedule, read, check, route by readiness, save handoff, mark processed" },
    githubUrl: "https://github.com/arjunschaudhary/case-intake-handoff-automation-system",
    externalLinks: [
      { label: "Fixed workflow JSON", url: "https://github.com/arjunschaudhary/case-intake-handoff-automation-system/blob/main/workflow-export/Case%20Intake%20to%20Handoff%20Automation%20System%20-%20FIXED.json" },
    ],
    stack: ["n8n", "Google Sheets"],
    sources: ["Google Sheets — Incoming_Cases", "Fictional test records"],
    flow: ["Schedule trigger", "Read new cases", "Check New status", "Validate readiness", "Route and assign", "Save handoff and mark Processed"],
    overview: "The workflow reads new rows from an intake sheet every 15 minutes, stamps today's date, and only processes rows marked New. Each case is routed by readiness, given an owner and a due date, saved as a structured handoff record, and then marked Processed so it is never processed twice.",
    problem: "Incoming cases arrived unstructured, were assigned by hand, and could be processed more than once. The team needed one traceable path from intake to handoff, with clear ownership and due dates.",
    role: "I audited the 17-node n8n export, found three bugs by simulating it against fictional data, fixed them, and verified the result before merging it to main.",
    logic: [
      "Only process rows with processing_status = New; already-Processed rows are skipped.",
      "Route by readiness: Ready assigns an owner by service type, Review Needed goes to the Ops Manager, anything else goes to the Onboarding Team as Waiting on Clarification.",
      "Set due dates by priority: Urgent +1 day, High +2 days, other +3 days.",
      "Append one handoff row per case, then flip the intake row from New to Processed by case_id.",
      "Unknown service types fall back to the Ops Manager instead of a blank owner.",
    ],
    integrations: ["n8n", "Google Sheets"],
    challenges: [
      "The Review branch created a field named =due_date, so its due date was empty.",
      "The Incomplete branch had no due-date step at all.",
      "A one-minute schedule risked overlapping runs and duplicate handoffs.",
    ],
    testing: [
      "Simulated the exported workflow against 6 fictional cases: 5 handoffs created, 1 already-Processed case correctly skipped.",
      "Verified the three fixes in the merged workflow: review due date, incomplete due date, and the Ops Manager fallback.",
      "Live import test in a real n8n instance with a test Google Sheet is still to do.",
    ],
    result: "The fixed workflow, fictional test data and a test report are merged to main. It is verified with fictional data only — not live production, and no real clients or records are involved.",
    decisions: [
      "Keep the spreadsheet as the auditable record and the workflow as the only writer.",
      "Use the processing_status flip as the idempotency guard, and slow the schedule to 15 minutes to reduce overlap risk.",
      "Verify with fictional data first; do the live import test before claiming the workflow runs in production.",
    ],
    metric: { value: "17", label: "n8n workflow nodes", note: "3 readiness branches; SLA Urgent +1 day, High +2, other +3. Verified 1 Dec 2026 with fictional data — 6 cases in, 5 handoffs out." },
    branches: [
      { label: "Ready", steps: ["Assign owner by service type", "Set due date by priority", "Save Ready handoff"] },
      { label: "Review Needed", steps: ["Assign Ops Manager", "Set review due date", "Save Review handoff"] },
      { label: "Incomplete / other", steps: ["Onboarding Team", "Waiting on Clarification", "Save Incomplete handoff — due +3 days"] },
    ],
  },
  {
    slug: "hand-legends", accent: "game", priority: 7,
    title: "Hand Legends", eyebrow: "Personal project · real-time game systems",
    summary: "An original 3D arena-fighting game with five distinctive hand-shaped fighters, physics-based combat, CPU opponents, Gauntlet and same-device two-player modes.",
    status: "Hosted browser demo · personal project", statusTone: "live", featured: false,
    liveUrl: "https://hand-legends-arjun.vegetarjun.chatgpt.site/", demoLabel: "Play Hand Legends",
    stack: ["Godot 4", "GDScript", "Blender", "WebAssembly", "WebGL", "Physics simulation"],
    sources: ["Keyboard / touch input", "Fighter state and ability rules"],
    flow: ["Read inputs", "Update fighter state", "Simulate arena", "Resolve contacts", "Render combat", "Resolve round"],
    overview: "Hand Legends turns a childhood hand-fighting game into a playable 3D arena prototype. Five hand-shaped fighters have different movement styles and attacks. Players compete to knock their opponent out of the arena or deplete their health.",
    problem: "The challenge was to preserve recognizable hand poses while making real-time movement, attacks and physics predictable and responsive, particularly on lower-powered devices.",
    role: "I defined the original game concept, fighter identities and mechanics, and iterated on the game through AI-assisted engineering and direct playtesting.",
    logic: ["Use buffered inputs and target assistance to make abilities easier to execute.", "Resolve knockback and ring-outs using real-time physics.", "Keep fighter abilities, cooldowns and counterplay distinct.", "Adapt browser rendering quality to protect responsiveness."],
    integrations: ["Godot 4", "GDScript", "Blender", "WebAssembly / WebGL"],
    challenges: ["Balancing distinct hand fighters without erasing their unique movement.", "Keeping input, physics and visual feedback aligned during close fights.", "Reducing rendering and update costs for lower-powered devices."],
    testing: ["Automated combat, collision, movement and arena regression checks across development builds.", "Keyboard and simulated mobile multi-touch input checks.", "Iterative CPU matchup and performance comparisons. The latest hosted edition awaits additional real-device verification."],
    result: "The hosted browser edition includes solo fights, Gauntlet and same-device local multiplayer, with improved rock visuals. Remote online 1v1 is still in development. Browser play requires WebGL2, and performance depends on the device.",
    decisions: ["Keep the recognizable anatomy of each hand as the game's visual identity.", "Improve controls before changing damage and balance.", "Separate visual effects from combat outcomes and offer lighter rendering for slower devices."],
    metric: { value: "5", label: "Fighters", note: "Distinct hand shapes, movement styles and character powers." },
  },
];

/* Homepage featured order, explicit so the homepage does not depend on
   the shared project list order or the featured flag. The Projects page
   keeps its own order (the projects array). */
export const homepageFeaturedSlugs = [
  "hr-lifecycle-recruitment-operations",
  "crm-enrichment-engine",
  "personal-ai-job-outreach",
];

export const professionalOverviewSlugs = [
  "lead-360-ai-calling-intelligence",
  "webinar-engagement-automation-platform",
  "lead-status-follow-up-automation-engine",
  "b2b-partnership-lifecycle-automation",
];

export const professionalExperience = [
  { title: "Lead and Webinar Operations", summary: "Built automations to consolidate engagement signals, coordinate webinar reminders and attendance, and support follow-up." },
  { title: "Lead 360 & Webinar Data Integration", summary: "Built workflows that brought webinar registration and attendance into a single lead history, with duplicate checks and support for ongoing follow-up." },
  { title: "CRM Follow-up Automation", summary: "Built and tested CRM follow-up workflows with controls for duplicate communication and human review." },
  { title: "Partnership Outreach Automation", summary: "Built and tested workflows to manage partnership outreach and route replies for human review." },
  { title: "Payment Recovery Automation", summary: "Developed and tested event-driven payment recovery and follow-up processes with an emphasis on reliable execution." },
  { title: "SEO Monitoring & Website Audits", summary: "Worked on automated website auditing and monitoring workflows to help teams identify technical SEO issues." },
  { title: "Social Engagement Automation", summary: "Built and tested social-media comment-to-message automation and follow-up experiences." },
  { title: "AI Calling & Appointment Coordination", summary: "Worked on AI-assisted outreach and appointment coordination integrated with existing business processes." },
];

export type Exploration = {
  title: string;
  text: string;
  tags: string[];
  icon: "network" | "database" | "workflow" | "shield";
  spotlight?: boolean;
};

export const exploring: Exploration[] = [
  {
    title: "Agentic AI & MCP",
    text: "Exploring intelligent agents that coordinate tasks, interact with external tools, maintain context and operate with human oversight.",
    tags: ["LangGraph", "LangChain", "MCP", "Tool Calling", "Multi-Agent Systems"],
    icon: "network",
  },
  {
    title: "RAG & AI Memory",
    text: "Exploring context-aware AI systems that retrieve, validate and reason over structured and unstructured knowledge.",
    tags: ["RAG", "Vector Databases", "Embeddings", "pgvector", "Hybrid Search"],
    icon: "database",
  },
  {
    title: "AI Automation Architect",
    text: "Exploring an AI-powered system that translates natural-language business requirements into workflow architectures, integration specifications, database structures and testable automation plans.",
    tags: ["LLMs", "Structured Outputs", "Workflow Generation", "API Orchestration", "Automated Testing"],
    icon: "workflow",
    spotlight: true,
  },
  {
    title: "Reliable & Private AI",
    text: "Exploring self-hosted language models, cost-efficient inference, AI evaluation, guardrails and production-grade reliability.",
    tags: ["Ollama", "Hugging Face", "Docker", "LLM Evaluation", "Observability"],
    icon: "shield",
  },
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
