import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { site } from "@/data/portfolio";
import styles from "./project-orbit.module.css";

const orbitTools = [
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "HubSpot", icon: "hubspot" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Python", icon: "python" },
  { name: "Docker", icon: "docker" },
  { name: "n8n", icon: "n8n" },
  { name: "Apps Script", icon: "googleappsscript" },
  { name: "Google Sheets", icon: "googlesheets" },
  { name: "Gemini", icon: "googlegemini" },
  { name: "Vercel", icon: "vercel" },
];

const orbitSpacing = 100 / orbitTools.length;

function motionStyle(position: number): CSSProperties {
  return {
    "--position": `${position}%`,
    "--phase": position / 100,
  } as CSSProperties;
}

export function ProjectOrbit() {
  return (
    <section className={styles.orbit} aria-label="Portfolio introduction">
      <div className={styles.stage}>
        <header className={styles.intro}>
          <div className={styles.mobileOrbit}>
            <p className={styles.role}>AI &amp; Automation Engineer</p>
            <h1>{site.name}</h1>
            <input id="pause-project-orbit-mobile" className={styles.pauseMobileInput} type="checkbox" autoComplete="off" />
            <label htmlFor="pause-project-orbit-mobile" className={styles.pauseMobile} title="Pause or resume orbit animation">
              <span className={styles.visuallyHidden}>Pause orbit animation</span>
              <Pause className={styles.pauseIcon} size={15} aria-hidden="true" />
              <Play className={styles.playIcon} size={15} aria-hidden="true" />
            </label>
            <div className={styles.mobileTrack} aria-hidden="true">
              {orbitTools.map(({ name, icon }, index) => {
                const position = (index + 0.5) * orbitSpacing;
                return (
                  <span key={name} className={styles.tool} style={motionStyle(position)} title={name}>
                    <Image src={`/orbit-icons/${icon}.svg`} alt="" width={28} height={28} />
                    <span>{name}</span>
                  </span>
                );
              })}
            </div>
          </div>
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
            {orbitTools.map(({ name, icon }, index) => {
              const position = (index + 0.5) * orbitSpacing;
              return (
                <span key={name} className={styles.tool} style={motionStyle(position)} title={name}>
                  <Image src={`/orbit-icons/${icon}.svg`} alt="" width={44} height={44} />
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
