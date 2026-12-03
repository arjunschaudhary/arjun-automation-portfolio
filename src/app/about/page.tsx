import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, CopyCheck, Mail, MapPin, Route, UserCheck } from "lucide-react";
import { availability, measuredOutcomes, site } from "@/data/portfolio";
import { HowWork } from "@/components/how-work";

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
              <p>Location, availability and measured results — the things a first screen needs.</p>
            </div>
            <dl className="basics-facts">
              <div><dt><MapPin size={14} /> Location</dt><dd>{site.location}</dd></div>
              <div><dt><Clock size={14} /> Availability</dt><dd>Open to remote full-time and part-time AI Engineer roles, plus freelance projects</dd></div>
              <div><dt><Mail size={14} /> Contact</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            </dl>
            <h3>Measured results</h3>
            <div className="basics-metrics">
              {measuredOutcomes.map((outcome) => <article key={outcome.label}>
                <strong>{outcome.value}</strong><span>{outcome.label}</span><small>{outcome.note}</small>
              </article>)}
            </div>
            <div className="basics-two-col">
              <div>
                <h3>Availability</h3>
                <p>{availability}</p>
                <Link className="button button-primary" href="/contact">Contact Arjun <ArrowRight size={16} /></Link>
              </div>
            </div>
          </section>
          <HowWork />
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
