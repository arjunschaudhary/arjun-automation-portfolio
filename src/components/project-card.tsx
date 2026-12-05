import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Contact, FileCheck2, FileText, Inbox, MessageCircle, Play, Sun, UsersRound } from "lucide-react";
import type { Project } from "@/data/portfolio";

/* Hybrid card themes: one shared card + hover language, one accent +
   small motif per project, keyed by project.accent (colours live in
   globals.css). No brand logos or copied marks — colours and generic
   motifs only. The motif tile sits in the copy header next to the
   status line, so it shows on image cards and flow-band cards alike. */
const accentMotifs = { solar: Sun, crm: Contact, hr: FileText, job: MessageCircle, youtube: Play, "case-intake": Inbox } as const;

function HrLifecycleCover() {
  return (
    <div className="project-card-visual hr-lifecycle-cover">
      <span>Recruitment operations</span>
      <ol className="hr-cover-journey">
        <li><span aria-hidden="true"><Inbox size={21} /></span><b>Intake</b></li>
        <li><span aria-hidden="true"><UsersRound size={21} /></span><b>Internship</b></li>
        <li><span aria-hidden="true"><FileCheck2 size={21} /></span><b>Exit</b></li>
      </ol>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const Motif = accentMotifs[project.accent];
  return (
    <article className="project-card" data-accent={project.accent}>
      {project.slug === "hr-lifecycle-recruitment-operations" ? <HrLifecycleCover /> : project.preview ? (
        <Image
          className="project-preview"
          src={project.preview.src}
          alt={project.preview.alt}
          width={960}
          height={540}
          sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 380px"
        />
      ) : (
        <div className="project-card-visual">
          <span>{project.eyebrow}</span>
          <ol>
            {project.flow.map((step, index) => (
              <li key={step}><b>{String(index + 1).padStart(2, "0")}</b>{step}</li>
            ))}
          </ol>
        </div>
      )}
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
