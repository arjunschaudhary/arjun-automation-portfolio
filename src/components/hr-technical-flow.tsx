import { ArrowRight, ChevronDown, Database, GitBranch, Workflow } from "lucide-react";

const steps = [
  { title: "Candidate intake", detail: "Validates the form and saves the candidate profile, initial status, and audit entry together." },
  { title: "HR approval", detail: "HR chooses the start date and a 90- or 120-day internship. Approval sets the probation review date." },
  { title: "Probation review", detail: "HR reviews the candidate and chooses to pass, reject, or extend probation once." },
  { title: "MID & offer", detail: "Passing allocates the member ID and queues one offer job. A worker generates and emails the PDF." },
  { title: "Active internship", detail: "A successful send activates the record. Signed-offer verification, leave, and performance are tracked separately." },
  { title: "Exit & documents", detail: "Candidate feedback and HR evaluation close the case. Eligible certificates and letters are issued separately." },
];

const outcomes = [
  { title: "Pass", detail: "Continues to MID and offer.", tone: "pass" },
  { title: "Extend", detail: "Adds seven days once, then returns to review.", tone: "extend" },
  { title: "Reject", detail: "Records the decision without starting the offer.", tone: "reject" },
];

export function HrTechnicalFlow({ walkthroughUrl }: { walkthroughUrl?: string }) {
  return <section className="hr-technical-flow" aria-label="HR lifecycle technical walkthrough">
    <div className="architecture-label"><Workflow size={17} aria-hidden="true" /> Technical flow</div>
    <details className="hr-technical-details">
      <summary><span>What happens behind each step</span><ChevronDown size={20} aria-hidden="true" /></summary>
      <div className="hr-technical-body">
        <p>From the first form submission to the documents issued at exit.</p>
        <ol className="hr-technical-steps">
          {steps.map((step, index) => <li key={step.title}>
            <div className="hr-technical-step">
              <span className="case-number">{String(index + 1).padStart(2, "0")}</span>
              <h4>{step.title}</h4><p>{step.detail}</p>
            </div>
            {index < steps.length - 1 && <ArrowRight className="hr-technical-arrow" size={15} aria-hidden="true" />}
          </li>)}
        </ol>
        <div className="branch-divider"><GitBranch size={16} aria-hidden="true" /> Step 03 · Probation decisions</div>
        <ul className="hr-technical-branches">
          {outcomes.map(({ title, detail, tone }) => <li key={title} data-tone={tone}><strong>{title}</strong><span>{detail}</span></li>)}
        </ul>
        <div className="hr-technical-note"><Database size={17} aria-hidden="true" /><p>Postgres stores workflow state and enforces permissions. Background jobs handle email and document generation separately.</p></div>
      </div>
    </details>
    {walkthroughUrl && <a className="button button-secondary" href={walkthroughUrl} target="_blank" rel="noreferrer">Download technical walkthrough (PDF) <ArrowRight size={16} aria-hidden="true" /></a>}
  </section>;
}
