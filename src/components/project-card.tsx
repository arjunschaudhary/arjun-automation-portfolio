import Link from "next/link";
import {
  ArrowRight, CalendarCheck, ClipboardCheck, Contact, Database, FileCheck2, FileText,
  Gamepad2, GitBranch, Inbox, ListChecks, MapPin, MessageCircle, Play, Search, Sun, Swords, Trophy,
  UsersRound, Video, WandSparkles, type LucideIcon,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

const accentMotifs = { solar: Sun, crm: Contact, hr: FileText, job: MessageCircle, youtube: Play, "case-intake": Inbox, game: Gamepad2 } as const;

const covers = {
  solar: { title: "Solar operations", steps: [["Enquiry", Inbox], ["Site visit", MapPin], ["Proposal", FileCheck2]] },
  crm: { title: "CRM enrichment", steps: [["Capture", Contact], ["Enrich", WandSparkles], ["Sync", Database]] },
  hr: { title: "Recruitment operations", steps: [["Intake", Inbox], ["Internship", UsersRound], ["Exit", FileCheck2]] },
  job: { title: "AI job outreach", steps: [["Discover", Search], ["Assess fit", ListChecks], ["Draft", FileText]] },
  youtube: { title: "Video production", steps: [["Plan", ListChecks], ["Render", Video], ["Review", ClipboardCheck]] },
  "case-intake": { title: "Case routing", steps: [["Intake", Inbox], ["Route", GitBranch], ["Handoff", CalendarCheck]] },
  game: { title: "3D arena combat", steps: [["Choose", Gamepad2], ["Fight", Swords], ["Win", Trophy]] },
} satisfies Record<Project["accent"], { title: string; steps: [string, LucideIcon][] }>;

function ProjectCover({ accent }: { accent: Project["accent"] }) {
  const { title, steps } = covers[accent];
  return (
    <div className="project-card-visual project-cover">
      <span>{title}</span>
      <ol className="project-cover-journey">
        {steps.map(([label, Icon]) => (
          <li key={label}><span aria-hidden="true"><Icon size={21} /></span><b>{label}</b></li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const Motif = accentMotifs[project.accent];
  return (
    <article className="project-card" data-accent={project.accent}>
      <ProjectCover accent={project.accent} />
      <div className="project-card-copy">
        <div className="project-card-head">
          <span className="project-motif" aria-hidden="true"><Motif size={15} /></span>
          <span className={`status status-${project.statusTone}`}>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Link className="project-cta" href={`/projects/${project.slug}`} aria-label={`View case study for ${project.title}`}>
          View case study <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
