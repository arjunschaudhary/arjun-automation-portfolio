import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";
import { exploring, integrationGroups, professionalExperience, projects, site } from "@/data/portfolio";
import { ProjectOrbit } from "@/components/project-orbit";
import { ProjectCard } from "@/components/project-card";
import { SystemMap } from "@/components/system-map";

export default function HomePage() {
  const featured = projects.filter((project) => project.featured);

  return (
    <main>
      <ProjectOrbit />
      <section className="at-a-glance" aria-label="At a glance">
        <div className="shell at-a-glance-row">
          <span><MapPin size={15} /> {site.location}</span>
          <span><Clock size={15} /> Open to remote full-time, freelance and junior roles</span>
          <Link href="/about">Background &amp; results <ArrowRight size={15} /></Link>
        </div>
      </section>
      <section className="section-pad featured-section" aria-labelledby="featured-title">
        <div className="shell">
          <div className="section-heading" data-reveal><h2 id="featured-title">Featured personal projects</h2></div>
          <div className="project-grid featured-grid">
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <section className="section-pad section-tint" id="professional-experience">
        <div className="shell">
          <div className="section-heading" data-reveal><h2>Professional experience</h2></div>
          <div className="exploring-grid">
            {professionalExperience.map((item) => <article key={item.title} data-reveal><h3>{item.title}</h3><p>{item.summary}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell operating-section">
          <div className="section-heading" data-reveal>
            <div><h2>How I build workflows</h2></div>
            <p>I trace how data enters the system, where decisions are made, and when a person needs to review the outcome.</p>
          </div>
          <SystemMap />
        </div>
      </section>
      <section className="section-pad section-tint" id="tools-and-integrations">
        <div className="shell">
          <div className="section-heading" data-reveal><h2>Tools &amp; integrations</h2></div>
          <div className="integration-grid">
            {integrationGroups.map((group, index) => <article key={group.label} data-reveal style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}><h3>{group.label}</h3><ul>{group.items.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <div className="section-heading" data-reveal><h2>Currently exploring</h2></div>
          <div className="exploring-grid">
            {exploring.map((item) => <article key={item.title} data-reveal><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad cta-section">
        <div className="shell cta-card" data-reveal>
          <div><h2>Have a workflow you want to automate?</h2><p>I’m open to AI automation and business systems roles.</p></div>
          <Link className="button button-light" href="/contact">Contact Arjun <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
