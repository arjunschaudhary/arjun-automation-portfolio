import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      {project.preview ? (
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
        <span className={`status status-${project.statusTone}`}>{project.status}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Link className="project-cta" href={`/projects/${project.slug}`} aria-label={`View case study for ${project.title}`}>
          View case study <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
