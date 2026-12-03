import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Database, MapPin, Network, ShieldCheck, Workflow } from "lucide-react";
import { exploring, integrationGroups, professionalExperience, projects, site } from "@/data/portfolio";
import { ProjectOrbit } from "@/components/project-orbit";
import { ProjectCard } from "@/components/project-card";
import { SystemMap } from "@/components/system-map";

const featuredSlugs = ["hr-lifecycle-recruitment-operations", "crm-enrichment-engine", "personal-ai-job-outreach"];

const beyondIcons = { network: Network, database: Database, workflow: Workflow, shield: ShieldCheck } as const;
const beyondMotion = { network: "nodes", database: "path", workflow: "bars", shield: "stack" } as const;

export default function HomePage() {
  const featured = featuredSlugs.flatMap((slug) => projects.filter((project) => project.slug === slug));

  return (
    <main>
      <ProjectOrbit />
      <section className="at-a-glance" aria-label="At a glance">
        <div className="shell at-a-glance-row">
          <span><MapPin size={15} /> {site.location}</span>
          <span><Clock size={15} /> Open to remote AI Engineer roles and freelance projects</span>
          <Link href="/about">Background &amp; results <ArrowRight size={15} /></Link>
        </div>
      </section>
      <section className="section-pad featured-section" aria-labelledby="featured-title">
        <div className="shell">
          <div className="section-heading"><h2 id="featured-title">Featured projects</h2></div>
          <div className="project-grid featured-grid">
            {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <section className="section-pad section-tint" id="professional-experience">
        <div className="shell">
          <div className="section-heading"><h2>Professional experience</h2></div>
          <div className="exploring-grid experience-grid">
            {professionalExperience.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.summary}</p></article>)}
          </div>
        </div>
      </section>
      <SystemMap />
      <section className="section-pad section-tint" id="tools-and-integrations">
        <div className="shell">
          <div className="section-heading"><h2>Tools &amp; integrations</h2></div>
          <div className="integration-grid">
            {integrationGroups.map((group) => <article key={group.label}><h3>{group.label}</h3><ul>{group.items.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>
      <section className="section-pad" id="beyond-automation">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">Currently exploring</span><h2>Beyond Automation</h2></div>
            <p>Exploring the next generation of intelligent, reliable and connected AI systems.</p>
          </div>
          <div className="beyond-grid">
            {exploring.map((item) => {
              const Icon = beyondIcons[item.icon];
              const motion = beyondMotion[item.icon];
              return (
                <article key={item.title} className={`beyond-card${item.spotlight ? " beyond-card-spotlight" : ""}`}>
                  <div className="beyond-top">
                    <span className="beyond-icon"><Icon size={22} /></span>
                    {item.spotlight && <span className="beyond-spotlight-label">Signature direction</span>}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className={`beyond-motion beyond-motion-${motion}`} aria-hidden="true">
                    {motion === "nodes" && <><span /><span /><span /></>}
                    {motion === "path" && <i />}
                    {motion === "bars" && <><i /><i /><i /></>}
                    {motion === "stack" && <><i /><i /><i /></>}
                  </div>
                  <div className="beyond-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </article>
              );
            })}
          </div>
          <p className="beyond-footer">Active research, learning and experimentation.</p>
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
