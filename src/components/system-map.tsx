"use client";

import { useEffect, useRef } from "react";
import { Activity, Database, Filter, GitBranch, ListChecks, ShieldCheck } from "lucide-react";
import styles from "./system-map.module.css";

const stages = [
  { title: "Capture input", note: "Forms, APIs, CRM and webhooks", icon: Database, tone: "clay" },
  { title: "Clean the data", note: "Validate, standardise and dedupe", icon: Filter, tone: "gold" },
  { title: "Route by rules", note: "Apply eligibility, priorities and exceptions", icon: GitBranch, tone: "blue" },
  { title: "Review if needed", note: "Use AI for context; people approve sensitive actions", icon: ShieldCheck, tone: "plum" },
  { title: "Act and log", note: "Send the follow-up, update the CRM, or hand off", icon: ListChecks, tone: "green" },
] as const;

export function SystemMap() {
  const flowRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      flow.dataset.play = "true";
      observer.disconnect();
    }, { threshold: 0.55 });
    observer.observe(flow);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} aria-labelledby="workflow-approach-title">
      <div className="shell">
        <div className={styles.panel}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>My approach</p>
            <h2 id="workflow-approach-title">How I build workflows</h2>
            <p className={styles.intro}>From messy inputs to a reliable next action, with people in the loop where judgment matters.</p>
          </header>
          <div className={styles.pipeline}>
            <ol ref={flowRef} className={styles.flow}>
              {stages.map(({ title, note, icon: Icon, tone }, index) => (
                <li className={styles.step} key={title} data-tone={tone}>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <Icon className={styles.icon} size={21} aria-hidden="true" />
                  <div className={styles.description}><h3>{title}</h3><p>{note}</p></div>
                </li>
              ))}
            </ol>
            <div className={styles.monitor}><Activity size={16} aria-hidden="true" /><p><strong>Across the workflow:</strong> errors, retries, and outcomes are tracked.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
