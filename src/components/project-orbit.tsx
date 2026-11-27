import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, site } from "@/data/portfolio";
import styles from "./project-orbit.module.css";

const orbitCards = [
  { slug: "crm-enrichment-engine", position: "west", label: "CRM Enrichment Engine", action: "Trace a contact" },
  { slug: "solar-epc-operations-command-center", position: "east", label: "Solar EPC", action: "Explore a solar project" },
  { slug: "personal-ai-job-outreach", position: "south", label: "Personal AI Job Outreach", action: "Review a job match" },
] as const;

export function ProjectOrbit() {
  return (
    <section className={styles.orbit} aria-label="Project Orbit">
      <div className={styles.stage}>
        <div className={styles.paths} aria-hidden="true">
          <span className={styles.outerTrack} />
          <span className={styles.innerTrack} />
        </div>
        <header className={styles.intro}>
          <p className={styles.role}>AI &amp; Automation Engineer</p>
          <h1>{site.name}</h1>
          <p className={styles.invitation}>Pick a project to try its demo.</p>
          <Link className={styles.indexLink} href="/projects">
            View all projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>
        {orbitCards.map(({ slug, position, label, action }) => {
          const project = projects.find((item) => item.slug === slug);
          if (!project?.preview || !project.liveUrl) return null;

          return (
            <a key={slug} className={`${styles.card} ${styles[position]}`} href={project.liveUrl}>
              <div className={styles.frame}>
                <Image src={project.preview.src} alt="" width={960} height={540}
                  sizes="(max-width: 740px) 96px, 260px" loading="eager" />
              </div>
              <div className={styles.caption}>
                <span className={styles.label}>{label}</span>
                <span className={styles.action}>{action}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={17} /></span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
