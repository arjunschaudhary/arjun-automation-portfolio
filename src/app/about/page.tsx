import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Briefcase, Clock, CopyCheck, Database, GitBranch, GraduationCap, Mail, MapPin, Network, Route, ScanSearch, ShieldCheck, UserCheck } from "lucide-react";
import { availability, education, employmentHistory, measuredOutcomes, otherWork, site } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "About Arjun Choudhary, AI Automation & Business Systems Builder.",
};

const principles = [
  { title: "Validate early", text: "Clean inputs before downstream automation.", icon: BadgeCheck },
  { title: "Prevent duplicates", text: "Use deduplication, idempotency and suppression.", icon: CopyCheck },
  { title: "Keep human approval", text: "High-impact decisions remain human-controlled.", icon: UserCheck },
  { title: "Test failure paths", text: "Design retries, edge cases and handoffs deliberately.", icon: Route },
];

const workSteps = [
  { number: "01", title: "Map the process", text: "Inputs, owners, handoffs and failure points.", icon: ScanSearch },
  { number: "02", title: "Structure the data", text: "Clean fields and one reliable source of truth.", icon: Database },
  { number: "03", title: "Encode the logic", text: "Rules, eligibility, branching and stop conditions.", icon: GitBranch },
  { number: "04", title: "Connect the system", text: "APIs, AI, dashboards and human approval.", icon: Network },
  { number: "05", title: "Test the journey", text: "Retries, duplicates, edge cases and visible status.", icon: ShieldCheck },
];

export default function AboutPage() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">About</span>
          <h1>I translate operational problems into systems people can use and trust.</h1>
          <p>My work sits between workflow design, APIs, AI, data structure, dashboards and the human decisions that should remain human.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <section className="employer-basics" aria-labelledby="background">
            <div className="section-heading">
              <div><span className="eyebrow">Background</span><h2 id="background">The short version for hiring.</h2></div>
              <p>Dates, employers, education and measured results — the things a first screen needs.</p>
            </div>
            <dl className="basics-facts">
              <div><dt><MapPin size={14} /> Location</dt><dd>{site.location}</dd></div>
              <div><dt><Briefcase size={14} /> Experience</dt><dd>About 6 months in professional automation roles, since June 2026</dd></div>
              <div><dt><Clock size={14} /> Availability</dt><dd>Open to remote full-time, part-time, freelance and junior roles</dd></div>
              <div><dt><Mail size={14} /> Contact</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            </dl>
            <h3>Employment</h3>
            <ol className="basics-timeline">
              {employmentHistory.map((job) => <li key={job.company}>
                <span className="basics-dates">{job.dates}</span>
                <div>
                  <h4>{job.role}</h4>
                  <span className="basics-company">{job.company}</span>
                  <p>{job.summary}</p>
                  <ul>{job.highlights.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </li>)}
            </ol>
            <p className="basics-note">{otherWork}</p>
            <h3>Measured results</h3>
            <div className="basics-metrics">
              {measuredOutcomes.map((outcome) => <article key={outcome.label}>
                <strong>{outcome.value}</strong><span>{outcome.label}</span><small>{outcome.note}</small>
              </article>)}
            </div>
            <div className="basics-two-col">
              <div>
                <h3><GraduationCap size={20} /> Education</h3>
                <ul>{education.map((item) => <li key={item.title}><strong>{item.title}</strong> — {item.detail}</li>)}</ul>
              </div>
              <div>
                <h3>Availability</h3>
                <p>{availability}</p>
                <Link className="button button-primary" href="/contact">Contact Arjun <ArrowRight size={16} /></Link>
              </div>
            </div>
          </section>
          <section className="how-work-section" aria-labelledby="how-i-work">
            <div className="how-work-heading">
              <div><span className="eyebrow">Working method</span><h2 className="how-work-title" id="how-i-work" aria-label="How I work"><span aria-hidden="true">How</span><span aria-hidden="true">I</span><span aria-hidden="true">work</span></h2></div>
              <p>I turn the operating process into a visible, testable system—from first input to final handoff.</p>
            </div>
            <div className="work-flow" aria-label="Five-step system building process">
              {workSteps.map((step) => <article className="work-node" key={step.number}>
                <div className="work-node-top"><span>{step.number}</span><step.icon size={19} /></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>)}
            </div>
          </section>
          <section className="principles-section" aria-labelledby="build-principles">
            <div className="principles-heading"><span className="eyebrow">Build principles</span><h2 id="build-principles">Controls designed in from the start.</h2></div>
            <div className="principle-grid">{principles.map((principle) => <article className="principle-control" key={principle.title}>
              <principle.icon size={20} />
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </article>)}</div>
          </section>
        </div>
      </section>
    </main>
  );
}
