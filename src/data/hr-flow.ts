import type { Project } from "@/data/portfolio";

/**
 * HR Lifecycle flow-popup data.
 *
 * The popup is data-driven: ArchitectureDiagram renders FlowPopup only for
 * projects with a `diagram`. Case Intake carries its diagram and branches in
 * its entry in src/data/portfolio.ts. The HR entry has no `diagram` or
 * `branches` there (a separate open PR touches that file), so the HR popup
 * data lives here and is merged in ArchitectureDiagram. The shared FlowPopup
 * component is unchanged, and the entry's own `flow` steps are reused as-is
 * — only `branches` and `diagram` are defined here.
 *
 * Nothing is invented. Branches are the three probation outcomes documented
 * in the HR repo README (Core workflow + business rules): probation can be
 * approved, rejected or extended; rejected candidates can be reconsidered
 * through a new probation attempt; MID is generated only after HR approves
 * the offer process; the candidate becomes active after the offer email is
 * sent. The organisation name is Demo Care.
 */
export const hrLifecycleFlowOverlay: Pick<Project, "branches" | "diagram" | "diagramMobile"> = {
  branches: [
    {
      label: "Probation passed",
      steps: ["Offer approval", "MID generation", "Offer letter sent", "Active intern"],
    },
    {
      label: "Probation rejected",
      steps: ["Reconsideration", "New probation attempt", "HR review again"],
    },
    {
      label: "Probation extended",
      steps: ["Probation continues", "HR review again"],
    },
  ],
  diagram: {
    src: "/projects/hr-lifecycle-flow.svg",
    alt: "HR Lifecycle flow diagram: candidate intake, lead review, probation, offer approval, active intern, leave and performance, exit evaluation, certificate / LOR — probation branches Passed, Rejected and Extended",
  },
  diagramMobile: {
    src: "/projects/hr-lifecycle-flow-mobile.svg",
    alt: "HR Lifecycle flow diagram, vertical layout: candidate intake, lead review, probation, offer approval, active intern, leave and performance, exit evaluation, certificate / LOR, then probation outcomes Passed, Rejected and Extended",
  },
};
