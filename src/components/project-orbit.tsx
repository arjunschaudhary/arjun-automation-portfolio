import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { projects, site } from "@/data/portfolio";
import styles from "./project-orbit.module.css";

const orbitCards = [
  { slug: "crm-enrichment-engine", position: "west", label: "CRM Enrichment Engine", action: "Trace a contact" },
  { slug: "solar-epc-operations-command-center", position: "east", label: "Solar EPC", action: "Explore a solar project" },
  { slug: "personal-ai-job-outreach", position: "south", label: "Personal AI Job Outreach", action: "Review a job match" },
] as const;

const orbitTools = [
  { name: "React", icon: "react", color: "#8bdcf5", position: 82 },
  { name: "HubSpot", icon: "hubspot", color: "#ffab91", position: 15 },
  { name: "Apps Script", icon: "googleappsscript", color: "#a9e7b5", position: 38 },
];

const orbitDots = [21, 27, 33, 49, 60, 71, 90, 98, 7];

function motionStyle(position: number, color?: string): CSSProperties {
  return {
    "--position": `${position}%`,
    "--phase": position / 100,
    "--tool-color": color,
  } as CSSProperties;
}

export function ProjectOrbit() {
  return (
    <section className={styles.orbit} aria-label="Project Orbit">
      <div className={styles.stage}>
        <div className={styles.paths} aria-hidden="true" />
        <header className={styles.intro}>
          <p className={styles.role}>AI &amp; Automation Engineer</p>
          <h1>{site.name}</h1>
          <p className={styles.invitation}>Pick a project to try its demo.</p>
          <Link className={styles.indexLink} href="/projects">
            View all projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>
        <div className={styles.motion}>
          <input id="pause-project-orbit" className={styles.pauseInput} type="checkbox" autoComplete="off" />
          <label htmlFor="pause-project-orbit" className={styles.pause} title="Pause or resume orbit animation">
            <span className={styles.visuallyHidden}>Pause orbit animation</span>
            <Pause className={styles.pauseIcon} size={15} aria-hidden="true" />
            <Play className={styles.playIcon} size={15} aria-hidden="true" />
          </label>
          <div className={styles.track} aria-hidden="true">
            {orbitDots.map((position) => (
              <span key={position} className={styles.dot} style={motionStyle(position)} />
            ))}
            {orbitTools.map(({ name, icon, color, position }) => (
              <span key={name} className={styles.tool} style={motionStyle(position, color)} title={name}>
                <Image src={`/orbit-icons/${icon}.svg`} alt="" width={17} height={17} loading="eager" />
                <span>{name}</span>
              </span>
            ))}
          </div>
        </div>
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
