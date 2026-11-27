import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { exploring, integrationGroups, professionalExperience, projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { SystemMap } from "@/components/system-map";

export default function HomePage() {
  const featured = projects.filter((project) => project.featured);

  return (
    <main>
      <section className="hero showcase-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="hero-name">Arjun Choudhary</p>
            <h1>AI &amp; Automation Engineer</h1>
            <p className="hero-lede">I build workflows and business systems that connect APIs, AI, and operational dashboards.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/demos/crm-enrichment.html">Try the CRM demo <ArrowRight size={16} /></Link>
              <Link className="button button-secondary" href="/projects">All projects</Link>
            </div>
          </div>
          <figure className="hero-preview">
            <Image src="/projects/crm-monitor.webp" alt="CRM Enrichment Engine showing event outcomes and an audit timeline" width={960} height={540} sizes="(max-width: 760px) 100vw, 550px" priority />
            <figcaption>CRM Enrichment Engine · synthetic demo</figcaption>
          </figure>
        </div>
      </section>
      <section className="section-pad featured-section" aria-labelledby="featured-title">
        <div className="shell">
          <div className="section-heading"><h2 id="featured-title">Featured personal projects</h2></div>
          <div className="project-grid featured-grid">
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <section className="section-pad section-tint" id="professional-experience">
        <div className="shell">
          <div className="section-heading"><h2>Professional experience</h2></div>
          <div className="exploring-grid">
            {professionalExperience.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.summary}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell operating-section">
          <div className="section-heading">
            <div><h2>How I build workflows</h2></div>
            <p>I trace how data enters the system, where decisions are made, and when a person needs to review the outcome.</p>
          </div>
          <SystemMap />
        </div>
      </section>
      <section className="section-pad section-tint">
        <div className="shell">
          <div className="section-heading"><h2>Tools &amp; integrations</h2></div>
          <div className="integration-grid">
            {integrationGroups.map((group) => <article key={group.label}><h3>{group.label}</h3><ul>{group.items.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <div className="section-heading"><h2>Currently exploring</h2></div>
          <div className="exploring-grid">
            {exploring.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad cta-section">
        <div className="shell cta-card">
          <div><h2>Have a workflow you want to automate?</h2><p>I’m open to AI automation and business systems roles.</p></div>
          <Link className="button button-light" href="/contact">Contact Arjun <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
