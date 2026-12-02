import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, ContactRound, Pause, Play, Sun } from "lucide-react";
import { projects, site } from "@/data/portfolio";
import styles from "./project-orbit.module.css";

/* Four-tier hero orbit (see project-orbit.module.css). Tier A
   (viewport >= 1750px): the 3 project cards travel a rounded-rectangle
   "stadium" path around the name, and the 12 tool chips travel an
   inner ellipse; both rings share one 48s duration and direction, so
   they keep their spacing. Card phases are 0 / 33.3 / 66.7% of the
   stadium path: Solar sits east, Job Outreach sits along the bottom,
   CRM sits along the top at rest. Tier B (1280-1749px): the same
   two-ring orbit scaled to a 1232x960 stage (flatter inner ellipse,
   smaller stadium, smaller cards). Tier C (741-1279px, incl. phone
   desktop-mode ~980px): a compact logo-only tool orbit around the
   centred name with the cards in their static west/east/south
   positions — the tools must be visible and moving here, that is the
   whole point. Tier D (<= 740px): the same compact orbit with bare
   logos (drop-shadow only) and names underneath; the 3 project cards
   do NOT orbit on mobile — they stay stacked in a column below the
   hero. Desktop chips are LOGO-ONLY (no names — names differ in length
   and make the chips uneven): one uniform white tile per tool, soft
   shadow, the logo in its full-strength brand colour, and the name on
   hover via title. The icon files in public/orbit-icons use the true
   brand hexes (Simple Icons defaults), NOT the pale tints the old
   design used — the pale fills are what made the logos vanish into
   the cream palette. */
const orbitCards = [
  {
    slug: "crm-enrichment-engine",
    position: "west",
    phase: 200 / 3,
    label: "CRM Enrichment Engine",
    action: "Trace a contact",
    icon: ContactRound,
    tools: ["FastAPI", "PostgreSQL", "HubSpot"],
  },
  {
    slug: "solar-epc-operations-command-center",
    position: "east",
    phase: 0,
    label: "Solar EPC",
    action: "Explore a solar project",
    icon: Sun,
    tools: ["Next.js", "n8n", "Google Sheets"],
  },
  {
    slug: "personal-ai-job-outreach",
    position: "south",
    phase: 100 / 3,
    label: "Personal AI Job Outreach",
    action: "Review a job match",
    icon: BriefcaseBusiness,
    tools: ["Apps Script", "Gemini", "SerpAPI"],
  },
] as const;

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
    <section className={styles.orbit} aria-label="Project Orbit">
      <div className={styles.stage}>
        <div className={styles.paths} aria-hidden="true" />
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
            {orbitTools.map(({ name, icon }, index) => {
              /* Half a spacing offset from the cards (cards sit at 0 /
                 33.3 / 66.7%), so no chip ever lines up with a card. */
              const position = (index + 0.5) * orbitSpacing;
              return (
                <span key={name} className={styles.tool} style={motionStyle(position)} title={name}>
                  <Image src={`/orbit-icons/${icon}.svg`} alt="" width={44} height={44} />
                </span>
              );
            })}
          </div>
          <div className={styles.cardTrack}>
            {orbitCards.map(({ slug, position, phase, label, action, icon: Icon, tools }) => {
              const project = projects.find((item) => item.slug === slug);
              if (!project?.preview || !project.liveUrl) return null;

              return (
                <a key={slug} className={`${styles.card} ${styles[position]}`} href={project.liveUrl} style={motionStyle(phase)}>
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
        </div>
      </div>
    </section>
  );
}
