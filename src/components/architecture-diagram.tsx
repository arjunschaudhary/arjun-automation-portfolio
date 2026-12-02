import Image from "next/image";
import { ArrowDown, ArrowRight, CircleDot, GitBranch, Network } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { hrLifecycleFlowOverlay } from "@/data/hr-flow";
import { FlowPopup } from "@/components/flow-popup";

export function ArchitectureDiagram({ project }: { project: Project }) {
  // The popup is data-driven: it renders only for projects with a `diagram`.
  // Case Intake carries its diagram and branches in its portfolio entry.
  // The HR entry has no `diagram` or `branches` in src/data/portfolio.ts (a
  // separate open PR touches that file), so the HR popup data lives in
  // src/data/hr-flow.ts and is merged here. The shared FlowPopup component
  // is unchanged, and the entry's own `flow` steps are reused as-is.
  const popupProject: Project | null =
    project.diagram
      ? project
      : project.slug === "hr-lifecycle-recruitment-operations"
        ? { ...project, ...hrLifecycleFlowOverlay }
        : null;
  return <div className="architecture" aria-label={`${project.title} architecture`}>
    <div className="architecture-label"><Network size={17} /> Inputs</div>
    <div className="source-row">{project.sources.map((source) => <span key={source}><CircleDot size={13} />{source}</span>)}</div>
    <ArrowDown className="architecture-down" aria-hidden="true" />
    <div className="flow-grid">{project.flow.map((step, index) => <div className="flow-node-wrap" key={step}><div className={index === project.flow.length - 1 ? "flow-node flow-node-output" : "flow-node"}><small>{String(index + 1).padStart(2,"0")}</small><strong>{step}</strong></div>{index < project.flow.length - 1 && <ArrowRight className="flow-arrow" size={17} aria-hidden="true" />}</div>)}</div>
    {project.diagram && <figure className={`case-diagram${project.diagramMobile ? " has-mobile-diagram" : ""}`}><Image className="flow-diagram-desktop" src={project.diagram.src} alt={project.diagram.alt} width={1672} height={941} />{project.diagramMobile && <Image className="flow-diagram-mobile" src={project.diagramMobile.src} alt={project.diagramMobile.alt} width={800} height={1620} />}</figure>}
    {popupProject && <FlowPopup project={popupProject} />}
    {project.branches && <><div className="branch-divider"><GitBranch size={16} /> Branching paths</div><div className="branch-grid">{project.branches.map((branch) => <div className="branch" key={branch.label}><strong>{branch.label}</strong>{branch.steps.map((step, index) => <span key={step}>{step}{index < branch.steps.length - 1 && <i>→</i>}</span>)}</div>)}</div></>}
  </div>;
}
