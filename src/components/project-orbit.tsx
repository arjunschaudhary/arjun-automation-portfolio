import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, ContactRound, Pause, Play, Sun } from "lucide-react";
import { projects, site } from "@/data/portfolio";
import styles from "./project-orbit.module.css";

const orbitCards = [
  {
    slug: "crm-enrichment-engine",
    position: "west",
    label: "CRM Enrichment Engine",
    action: "Trace a contact",
    icon: ContactRound,
    tools: ["FastAPI", "PostgreSQL", "HubSpot"],
  },
  {
    slug: "solar-epc-operations-command-center",
    position: "east",
    label: "Solar EPC",
    action: "Explore a solar project",
    icon: Sun,
    tools: ["Next.js", "n8n", "Google Sheets"],
  },
  {
    slug: "personal-ai-job-outreach",
    position: "south",
    label: "Personal AI Job Outreach",
    action: "Review a job match",
    icon: BriefcaseBusiness,
    tools: ["Apps Script", "Gemini", "SerpAPI"],
  },
] as const;

const orbitTools = [
  { name: "React", icon: "react", color: "#8bdcf5" },
  { name: "Next.js", icon: "nextdotjs", color: "#dfe9e5" },
  { name: "HubSpot", icon: "hubspot", color: "#ffab91" },
  { name: "FastAPI", icon: "fastapi", color: "#7de5cc" },
  { name: "PostgreSQL", icon: "postgresql", color: "#9dc7f5" },
  { name: "Python", icon: "python", color: "#ebce83" },
  { name: "Docker", icon: "docker", color: "#8ecdee" },
  { name: "n8n", icon: "n8n", color: "#f3a6b1" },
  { name: "Apps Script", icon: "googleappsscript", color: "#a9e7b5" },
  { name: "Google Sheets", icon: "googlesheets", color: "#90ddb4" },
  { name: "Gemini", icon: "googlegemini", color: "#aebdff" },
  { name: "Vercel", icon: "vercel", color: "#dfe9e5" },
];

const orbitSpacing = 100 / orbitTools.length;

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
          <div className={styles.links}>
            <Link className={styles.indexLink} href="/projects">
              View all projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a className={styles.stackLink} href="#tools-and-integrations">View stack</a>
          </div>
        </header>
        <div className={styles.motion}>
          <input id="pause-project-orbit" className={styles.pauseInput} type="checkbox" autoComplete="off" />
          <label htmlFor="pause-project-orbit" className={styles.pause} title="Pause or resume orbit animation">
            <span className={styles.visuallyHidden}>Pause orbit animation</span>
            <Pause className={styles.pauseIcon} size={15} aria-hidden="true" />
            <Play className={styles.playIcon} size={15} aria-hidden="true" />
          </label>
          <div className={styles.track} aria-hidden="true">
            {orbitTools.map(({ name, icon, color }, index) => {
              const position = (index + 0.25) * orbitSpacing;
              return (
                <span key={name}>
                  <span className={styles.dot} style={motionStyle(position + orbitSpacing / 2)} />
                  <span className={styles.tool} style={motionStyle(position, color)}>
                    <Image src={`/orbit-icons/${icon}.svg`} alt="" width={27} height={27} />
                    <span>{name}</span>
                  </span>
                </span>
              );
            })}
          </div>
        </div>
        {orbitCards.map(({ slug, position, label, action, icon: Icon, tools }) => {
          const project = projects.find((item) => item.slug === slug);
          if (!project?.preview || !project.liveUrl) return null;

          return (
            <a key={slug} className={`${styles.card} ${styles[position]}`} href={project.liveUrl}>
              <div className={styles.frame}>
                <Image src={project.preview.src} alt="" width={960} height={540}
                  sizes="300px" />
              </div>
              <span className={styles.launchIcon} aria-hidden="true"><Icon size={20} /></span>
              <div className={styles.caption}>
                <span className={styles.label}>{label}</span>
                <span className={styles.action}>{action}</span>
                <span className={styles.cardStack}>{tools.join(" · ")}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={20} /></span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
